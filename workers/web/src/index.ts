import { Hono } from "hono";
import { appHtml } from "./ui";

interface Env {
  INBOX: KVNamespace;
  CF_API_TOKEN: string;
  ALLOWED_DOMAINS?: string;
}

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

const CF_API = "https://api.cloudflare.com/client/v4";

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

app.get("/", (c) => c.html(appHtml));

app.get("/favicon.ico", (c) => c.body(null, 204));

export default app;
