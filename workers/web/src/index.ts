import { Hono } from "hono";
import { appHtml } from "./ui";

interface Env {
  INBOX: KVNamespace;
  CF_API_TOKEN: string;
  CF_ACCOUNT_ID?: string;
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

interface DomainRecord {
  name: string;
  zone_id: string;
  status: string;
  name_servers: string[];
  email_enabled: boolean;
  created_at: string;
}

interface ZoneResult {
  id: string;
  name: string;
  status: string;
  name_servers?: string[];
}

const app = new Hono<{ Bindings: Env }>();

const CF_API = "https://api.cloudflare.com/client/v4";
const EMAIL_WORKER = "sxmail-email-inbox";

function cfHeaders(env: Env): HeadersInit {
  return { Authorization: `Bearer ${env.CF_API_TOKEN}`, "Content-Type": "application/json" };
}

async function cfFetch(env: Env, path: string, init?: RequestInit): Promise<Response> {
  return fetch(`${CF_API}${path}`, { ...init, headers: { ...cfHeaders(env), ...(init?.headers ?? {}) } });
}

async function listZones(env: Env): Promise<ZoneResult[]> {
  const res = await cfFetch(env, "/zones?per_page=50");
  if (!res.ok) return [];
  const data = (await res.json()) as { success: boolean; result: ZoneResult[] };
  if (!data.success) return [];
  return data.result;
}

async function getZone(env: Env, zoneId: string): Promise<ZoneResult | null> {
  const res = await cfFetch(env, `/zones/${zoneId}`);
  if (!res.ok) return null;
  const data = (await res.json()) as { success: boolean; result: ZoneResult };
  return data.success ? data.result : null;
}

async function enableEmailRouting(env: Env, zoneId: string): Promise<boolean> {
  const res = await cfFetch(env, `/zones/${zoneId}/email/routing/enable`, { method: "POST" });
  if (!res.ok) return false;
  const data = (await res.json()) as { success: boolean };
  return data.success;
}

async function setCatchAll(env: Env, zoneId: string): Promise<boolean> {
  const body = {
    name: "main",
    enabled: true,
    matchers: [{ type: "all" }],
    actions: [{ type: "worker", value: [EMAIL_WORKER] }],
  };
  const res = await cfFetch(env, `/zones/${zoneId}/email/routing/rules/catch_all`, {
    method: "PUT",
    body: JSON.stringify(body),
  });
  if (!res.ok) return false;
  const data = (await res.json()) as { success: boolean };
  return data.success;
}

async function listDomainRecords(env: Env): Promise<DomainRecord[]> {
  const list = await env.INBOX.list({ prefix: "domain:", limit: 1000 });
  const recs = await Promise.all(
    list.keys.map(async (k) => {
      const v = await env.INBOX.get(k.name);
      try {
        return JSON.parse(v ?? "null") as DomainRecord;
      } catch {
        return null;
      }
    }),
  );
  return recs.filter((r): r is DomainRecord => r !== null);
}

async function seedFromCloudflare(env: Env): Promise<DomainRecord[]> {
  const zones = await listZones(env);
  const recs: DomainRecord[] = [];
  for (const z of zones) {
    const rec: DomainRecord = {
      name: z.name,
      zone_id: z.id,
      status: z.status,
      name_servers: z.name_servers ?? [],
      email_enabled: z.status === "active",
      created_at: new Date().toISOString(),
    };
    await env.INBOX.put(`domain:${z.name}`, JSON.stringify(rec));
    recs.push(rec);
  }
  return recs;
}

async function activateZone(env: Env, rec: DomainRecord): Promise<DomainRecord> {
  if (rec.email_enabled) return rec;
  const zone = await getZone(env, rec.zone_id);
  if (!zone) return rec;
  const ns = zone.name_servers ?? rec.name_servers;
  if (zone.status !== "active") {
    const updated = { ...rec, status: zone.status, name_servers: ns };
    await env.INBOX.put(`domain:${rec.name}`, JSON.stringify(updated));
    return updated;
  }
  await enableEmailRouting(env, rec.zone_id);
  await setCatchAll(env, rec.zone_id);
  const updated: DomainRecord = { ...rec, status: "active", name_servers: ns, email_enabled: true };
  await env.INBOX.put(`domain:${rec.name}`, JSON.stringify(updated));
  return updated;
}

async function getDomains(env: Env): Promise<DomainRecord[]> {
  if (env.ALLOWED_DOMAINS) {
    return env.ALLOWED_DOMAINS.split(",").map((d) => ({
      name: d.trim(),
      zone_id: "",
      status: "active",
      name_servers: [],
      email_enabled: true,
      created_at: "",
    }));
  }
  let recs = await listDomainRecords(env);
  if (recs.length === 0) recs = await seedFromCloudflare(env);
  const out: DomainRecord[] = [];
  for (const rec of recs) {
    out.push(await activateZone(env, rec));
  }
  out.sort((a, b) => a.name.localeCompare(b.name));
  return out;
}

function validApexDomain(name: string): boolean {
  return /^(?=.{1,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/.test(name);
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

app.post("/api/domains", async (c) => {
  const body = (await c.req.json().catch(() => ({}))) as { name?: string };
  const name = String(body.name ?? "").trim().toLowerCase();
  if (!validApexDomain(name)) return c.json({ error: "Domain tidak valid (contoh: domainku.com)" }, 400);

  if (!c.env.CF_ACCOUNT_ID) return c.json({ error: "CF_ACCOUNT_ID belum dikonfigurasi" }, 500);

  const existing = await c.env.INBOX.get(`domain:${name}`);
  if (existing) return c.json({ error: "Domain sudah terdaftar" }, 409);

  const res = await cfFetch(c.env, "/zones", {
    method: "POST",
    body: JSON.stringify({ name, account: { id: c.env.CF_ACCOUNT_ID }, type: "full" }),
  });
  const data = (await res.json()) as { success: boolean; errors: { code: number; message: string }[]; result?: ZoneResult };
  if (!res.ok || !data.success) {
    const msg = (data.errors ?? []).map((e) => e.message).join("; ") || "Gagal menambah domain";
    return c.json({ error: msg }, 400);
  }

  const zone = data.result!;
  const rec: DomainRecord = {
    name,
    zone_id: zone.id,
    status: zone.status,
    name_servers: zone.name_servers ?? [],
    email_enabled: zone.status === "active",
    created_at: new Date().toISOString(),
  };
  await c.env.INBOX.put(`domain:${name}`, JSON.stringify(rec));
  return c.json({ ok: true, domain: rec });
});

app.delete("/api/domains", async (c) => {
  const body = (await c.req.json().catch(() => ({}))) as { name?: string };
  const name = String(body.name ?? "").trim().toLowerCase();
  if (!name) return c.json({ error: "nama domain wajib" }, 400);
  const raw = await c.env.INBOX.get(`domain:${name}`);
  if (!raw) return c.json({ error: "Domain tidak ditemukan" }, 404);
  const rec = JSON.parse(raw) as DomainRecord;
  if (rec.zone_id) {
    try {
      await cfFetch(c.env, `/zones/${rec.zone_id}`, { method: "DELETE" });
    } catch {
      // zone may already be gone; proceed
    }
  }
  await c.env.INBOX.delete(`domain:${name}`);
  return c.json({ ok: true });
});

app.get("/api/aliases", async (c) => c.json({ aliases: await listAliases(c.env) }));

app.post("/api/aliases", async (c) => {
  const body = (await c.req.json().catch(() => ({}))) as { user?: string; domain?: string };
  const user = String(body.user ?? "").trim().toLowerCase();
  const domain = String(body.domain ?? "").trim().toLowerCase();
  if (!/^[a-z0-9._-]+$/.test(user)) return c.json({ error: "Username tidak valid" }, 400);
  const domains = await getDomains(c.env);
  const usable = domains.filter((d) => d.email_enabled);
  if (!usable.some((d) => d.name === domain)) {
    return c.json({ error: "Domain tidak tersedia atau belum aktif" }, 400);
  }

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
