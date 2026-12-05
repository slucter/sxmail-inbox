# Peta Repo: sxmail

## Projek ini apa

sxmail — web inbox email pribadi yang menerima email dari domain-domain milik
pemilik projek via Cloudflare Email Routing + Email Workers. Pengguna bisa buka
web, memilih domain, membuat alias email (username bebas), dan membaca email
yang masuk ke alias tersebut. Email apa pun `*@domain` diterima (catch-all).

## Tumpukan teknologi

- **Cloudflare Workers** (runtime), **TypeScript**
- **Hono** (framework web untuk worker web)
- **postal-mime** (parsing MIME email di worker email)
- **Workers KV** (penyimpanan email + alias)
- **Wrangler** (CLI deploy & manajemen secret)
- **Cloudflare Email Routing** (MX + catch-all → worker)

## Struktur folder

```
workers/
  email-inbox/            Worker penangkap email (email handler)
    wrangler.toml         name=sxmail-email-inbox, binding KV "INBOX"
    src/index.ts          parse email → simpan ke KV (key email:<to>:<ts>:<id>)
  web/                    Worker web app (Hono)
    wrangler.toml         name=sxmail-web, binding KV "INBOX"
    src/index.ts          routes UI + API (login, domains, aliases, inbox)
    src/ui.ts             HTML+CSS+JS inline (login page + app page)
package.json              scripts deploy/dev/typecheck
tsconfig.json             TS config (workers/**/*.ts)
.agent/                   Agent Harness (aturan, konteks, skill)
.env                      rahasia (TIDAK di-commit): CF_API_TOKEN, APP_PASSWORD
.env.example              katalog kredensial (di-commit)
```

## Titik masuk

- **Worker email**: `workers/email-inbox/src/index.ts` — `export default { email(message, env) }`
- **Worker web**: `workers/web/src/index.ts` — `export default app` (Hono)
- URL publik web: `https://sxmail.dalban.my.id` (custom domain, bypass blokir
  ISP terhadap `*.workers.dev`)

## Alur utama

1. Email masuk ke `*@<domain>` → MX Cloudflare → Email Routing catch-all →
   action `worker` = `sxmail-email-inbox`.
2. Worker email mem-parse (from/to/subject/date/text) → simpan KV dengan key
   `email:<to>:<ts>:<uuid>`.
3. Web app (tanpa login): pilih domain → buat alias (key
   `alias:<domain>:<user>`) → langsung buka inbox (`KV.list` prefix
   `email:<to>:`) → auto-refresh tiap 5 detik → baca detail email.

## Model data (KV)

- `alias:<domain>:<user>` → `{ user, domain, address, created_at }`
- `email:<to>:<ts>:<uuid>` → `{ id, from, to, subject, date, text, message_id, received_at }`
- `domain:<name>` → `{ name, zone_id, status, name_servers[], email_enabled, created_at }`

## Alur tambah domain (self-serve)

1. UI `POST /api/domains` → `POST /zones` (full) → simpan `domain:<name>` status
   `pending` + nameserver.
2. `GET /api/domains` cek `GET /zones/<id>`; saat status `active`, otomatis
   aktifkan Email Routing + catch-all → worker, set `email_enabled=true`.
3. Dropdown pembuat alias hanya menampilkan domain `email_enabled=true`.
   (Detail di ADR-0002.)

## Perintah

```bash
npm install
npm run typecheck
npm run deploy:email   # deploy worker email
npm run deploy:web     # deploy worker web
npm run dev:web        # dev lokal web worker
```

## Domain & status Cloudflare (live)

| Domain | Email Routing | Catch-all → worker |
|---|---|---|
| dalban.my.id | aktif | ya |
| hobihub.my.id | aktif | ya |
| kokojohn.web.id | aktif | ya |
| sansekerta.biz.id | aktif | ya |
| 0byte.cloud | aktif (MX liqu.id lama ditimpa) | ya |

KV namespace: `INBOX` = `3d1fbfe605b34cad9c7f213c5fd78233`.
Account ID: `b763bc6f189e7bec8f4e470d8dc1c44d`.

## Aturan tak tertulis

- `workers.dev` diblokir ISP (XL Axiata) — selalu akses lewat custom domain
  `sxmail.dalban.my.id`, bukan `*.workers.dev`.
- Secret Workers di-set via `wrangler secret bulk` (format objek JSON
  `{"NAMA": "nilai"}`). Jangan pipe string via PowerShell `|` — bisa menambah
  newline; pakai `[System.IO.File]::WriteAllText` + `wrangler secret bulk`.
- Variabel PowerShell `$pwd` adalah otomatis (current dir) — jangan pakai
  sebagai nama variabel skrip.
- UI mengikuti `THEME.md` (mode terang, primary coral, font Plus Jakarta Sans).
  Tidak ada login — web langsung ke halaman utama.
- `CF_ACCOUNT_ID` dipasang sebagai `[vars]` di `workers/web/wrangler.toml`
  (bukan secret), dipakai untuk `POST /zones` saat tambah domain.

## Area rawan

- **Email handler**: parsing `postal-mime` bisa gagal pada email non-standar;
  sudah di-fallback ke metadata saja.
