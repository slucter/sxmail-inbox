import { Hono, type Context } from "hono";
import { loginHtml, appHtml } from "./ui";

interface Env {
  INBOX: KVNamespace;
  CF_API_TOKEN: string;
  APP_PASSWORD: string;
  SESSION_SECRET?: string;
  ALLOWED_DOMAINS?: string;
}

type Ctx = Context<{ Bindings: Env }>;

interface EmailRecord {
  id: string;
  from: string;
  to: string;
  subject: string;
  date: string;
  text: string;
  message_id: string;
  received_at: string;
  key?: string;
}

const app = new Hono<{ Bindings: Env }>();

const SESSION_COOKIE = "sxmail_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const CF_API = "https://api.cloudflare.com/client/v4";

function toHex(buf: ArrayBuffer): string {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function sign(data: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data));
  return toHex(sig);
}

function secretFor(env: Env): string {
  return env.SESSION_SECRET || env.APP_PASSWORD;
}

async function isAuthed(c: Ctx): Promise<boolean> {
  const cookie = c.req.header("Cookie") ?? "";
  const m = cookie.match(new RegExp(`${SESSION_COOKIE}=([^;]+)`));
  if (!m) return false;
  const [expiryStr, sig] = m[1].split(".");
  if (!expiryStr || !sig) return false;
  const expiry = Number(expiryStr);
  if (!Number.isFinite(expiry) || expiry < Date.now()) return false;
  const expected = await sign(expiryStr, secretFor(c.env));
  if (sig.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < sig.length; i++) diff |= sig.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

async function listZones(env: Env): Promise<string[]> {
  const res = await fetch(`${CF_API}/zones?per_page=50`, {
    headers: { Authorization: `Bearer ${env.CF_API_TOKEN}`, "Content-Type": "application/json" },
  });
  if (!res.ok) return [];
  const data = (await res.json()) as { success: boolean; result: { name: string; status: string }[] };
  if (!data.success) return [];
  return data.result.filter((z) => z.status === "active").map((z) => z.name);
}

async function getDomains(env: Env): Promise<string[]> {
  if (env.ALLOWED_DOMAINS) {
    return env.ALLOWED_DOMAINS.split(",").map((d) => d.trim()).filter(Boolean);
  }
  return listZones(env);
}

async function listAliases(env: Env) {
  const list = await env.INBOX.list({ prefix: "alias:", limit: 1000 });
  const aliases = await Promise.all(
    list.keys.map(async (k) => {
      const v = await env.INBOX.get(k.name);
      try {
        return JSON.parse(v ?? "null");
      } catch {
        return null;
      }
    }),
  );
  return aliases.filter(Boolean);
}

app.post("/api/login", async (c) => {
  const body = (await c.req.json().catch(() => ({}))) as { password?: string };
  if (!body.password || body.password !== c.env.APP_PASSWORD) {
    return c.json({ ok: false, error: "Password salah" }, 401);
  }
  const expiry = (Date.now() + SESSION_TTL_MS).toString();
  const sig = await sign(expiry, secretFor(c.env));
  c.header(
    "Set-Cookie",
    `${SESSION_COOKIE}=${expiry}.${sig}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`,
  );
  return c.json({ ok: true });
});

app.post("/api/logout", (c) => {
  c.header("Set-Cookie", `${SESSION_COOKIE}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`);
  return c.json({ ok: true });
});

app.use("/api/*", async (c, next) => {
  if (await isAuthed(c)) return next();
  return c.json({ error: "unauthorized" }, 401);
});

app.get("/api/me", (c) => c.json({ ok: true }));

app.get("/api/domains", async (c) => c.json({ domains: await getDomains(c.env) }));

app.get("/api/aliases", async (c) => c.json({ aliases: await listAliases(c.env) }));

app.post("/api/aliases", async (c) => {
  const body = (await c.req.json().catch(() => ({}))) as { user?: string; domain?: string };
  const user = String(body.user ?? "").trim().toLowerCase();
  const domain = String(body.domain ?? "").trim().toLowerCase();
  if (!/^[a-z0-9._-]+$/.test(user)) return c.json({ error: "Username tidak valid" }, 400);
  const domains = await getDomains(c.env);
  if (!domains.includes(domain)) return c.json({ error: "Domain tidak tersedia" }, 400);

  const key = `alias:${domain}:${user}`;
  if (await c.env.INBOX.get(key)) return c.json({ error: "Alias sudah ada" }, 409);

  const record = { user, domain, address: `${user}@${domain}`, created_at: new Date().toISOString() };
  await c.env.INBOX.put(key, JSON.stringify(record));
  return c.json({ ok: true, alias: record });
});

app.delete("/api/aliases", async (c) => {
  const body = (await c.req.json().catch(() => ({}))) as { user?: string; domain?: string };
  const user = String(body.user ?? "").trim().toLowerCase();
  const domain = String(body.domain ?? "").trim().toLowerCase();
  if (!user || !domain) return c.json({ error: "user dan domain wajib" }, 400);
  await c.env.INBOX.delete(`alias:${domain}:${user}`);
  return c.json({ ok: true });
});

app.get("/api/inbox", async (c) => {
  const to = (c.req.query("to") ?? "").trim().toLowerCase();
  if (!to) return c.json({ error: "query to wajib" }, 400);
  const list = await c.env.INBOX.list({ prefix: `email:${to}:`, limit: 100 });
  const emails = await Promise.all(
    list.keys.map(async (k): Promise<EmailRecord | null> => {
      const v = await c.env.INBOX.get(k.name);
      try {
        return { ...(JSON.parse(v ?? "null") as EmailRecord), key: k.name };
      } catch {
        return null;
      }
    }),
  );
  const clean = emails.filter((e): e is EmailRecord => e !== null).sort((a, b) =>
    a.received_at < b.received_at ? 1 : -1,
  );
  return c.json({ emails: clean });
});

app.get("/api/email", async (c) => {
  const key = c.req.query("key") ?? "";
  if (!key || !key.startsWith("email:")) return c.json({ error: "key tidak valid" }, 400);
  const v = await c.env.INBOX.get(key);
  if (!v) return c.json({ error: "tidak ditemukan" }, 404);
  return c.json({ email: JSON.parse(v) });
});

app.get("/", async (c) => {
  if (await isAuthed(c)) return c.html(appHtml);
  return c.html(loginHtml);
});

app.get("/favicon.ico", (c) => c.body(null, 204));

export default app;
