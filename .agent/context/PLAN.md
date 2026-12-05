# Rencana: sxmail — Inbox Email dari Domain Sendiri via Cloudflare Email Routing

Dibuat: 2026-12-06
Status: disetujui 2026-12-06

## Masalah

Pemilik projek punya 5 domain di Cloudflare dan ingin punya "inbox email" dari
domain-domain itu. Dia ingin web "sxmail" menampilkan daftar domain, bisa membuat
alamat email custom (username bebas + pilih domain), dan ketika dia kirim email
tes ke alamat itu, emailnya masuk ke inbox. Dia juga mau perilaku wildcard
`*@domain` (alamat apa pun tetap diterima).

## Fakta penting (hasil recon ke Cloudflare API)

- Token aktif. Domain terdaftar: `0byte.cloud`, `dalban.my.id`, `hobihub.my.id`,
  `kokojohn.web.id`, `sansekerta.biz.id` — semuanya aktif, plan Free.
- Email Routing **belum diaktifkan** di domain mana pun (`enabled: false`,
  `status: unconfigured`).
- **Cloudflare Email Routing hanya meneruskan (forward) email — tidak menyimpan
  dan tidak menyediakan API untuk membaca isi email.** Tidak ada "inbox" baca di
  Cloudflare. Inilah kendala utama yang menentukan arsitektur.

## Keputusan arsitektur (paling bagus untuk projek simple ini)

Memakai **Cloudflare Email Workers** untuk menangkap email masuk (catch-all)
lalu menyimpannya ke **KV**, dan **web app** membaca KV untuk menampilkan inbox.
Semua di dalam Cloudflare, tanpa mailbox eksternal.

Alur:
1. Email Routing diaktifkan per domain, catch-all diarahkan ke Worker (action
   `worker`).
2. Email Worker menerima setiap email (alamat apa pun = wildcard), mem-parsing
   `from/to/subject/date/teks`, menyimpan ke KV.
3. Web app (Hono di Cloudflare Workers) menyajikan UI + API:
   - daftar domain (dari CF API),
   - "buat email" (catat alias `user@domain` di KV; pengiriman sudah dicakup
     catch-all),
   - inbox (baca KV, filter per alamat).

## Lingkup

Termasuk:
- Aktifkan Email Routing + catch-all (`*@domain`) ke Worker untuk 5 domain.
- Email Worker: terima, parse, simpan ke KV.
- Web app: daftar domain, buat alias, lihat inbox, baca email.
- Login sederhana (password dari env) supaya inbox tidak publik.

Tidak termasuk (sengaja, v1):
- Kirim email (SMTP keluar) — projek ini hanya menerima.
- Lampiran/attachment & email HTML penuh (v1 hanya teks + header inti).
- Forward salinan ke mailbox asli.
- Multi-user / akun banyak.

## Pilihan teknis

| Keputusan | Pilihan | Alasan |
|---|---|---|
| Tangkap email | Cloudflare Email Workers (`email` handler) | Satu-satunya cara menangkap email masuk di Cloudflare |
| Penyimpanan | Workers KV | Gratis, cukup untuk inbox pribadi, API list/pakai simpel |
| Web app | Hono di Cloudflare Workers (TypeScript) | Ringan, bisa serve HTML + JSON API sekaligus |
| Tooling | Wrangler | Standar deploy Workers; secrets via `wrangler secret` |
| Auth | Password tunggal dari env | Simple, cukup untuk pemakaian pribadi |
| Alias | Record logis di KV (bukan routing rule CF) | Catch-all sudah menangani pengiriman; lebih sedikit permission |

## Model data (KV)

- `alias:<domain>:<user>` → `{ user, domain, created_at }` (record alias)
- `email:<ts>-<recipient>-<id>` → `{ from, to, subject, date, text, message_id }`
- Daftar dibaca via `KV.list({ prefix })`.

## Tahapan

### Tahap 1 — Buktikan Email Worker menangkap email (paling berisiko)
Tujuan: email tes ke `tes@<domain>` tersimpan di KV dan terbaca.
- [ ] Siapkan Wrangler + akun CF (login service token).
- [ ] Deploy Email Worker dengan handler `email` + KV.
- [ ] Aktifkan Email Routing + catch-all ke Worker untuk 1 domain.
- [ ] Kirim email tes, pastikan record muncul di KV.
Selesai kalau: ada record KV berisi subject email tes.

### Tahap 2 — Web app (UI + API)
Tujuan: web menampilkan domain, bisa buat alias, tampilkan inbox.
- [ ] Worker Hono: halaman UI + endpoint API.
- [ ] Daftar domain (CF API) + form buat alias.
- [ ] Inbox: list + baca email dari KV.
- [ ] Login password.
Selesai kalau: buka web → buat alias → email tes muncul di inbox.

### Tahap 3 — Aktifkan semua domain + polish
Tujuan: kelima domain catch-all aktif, docs, verifikasi akhir.
- [ ] Aktifkan catch-all untuk 4 domain sisanya.
- [ ] README cara deploy/jalankan.
- [ ] Jalankan `verifikasi.sh`.

## Risiko

| Risiko | Dampak | Penanganan |
|---|---|---|
| Email Workers tidak tersedia di plan Free | Arsitektur gagal | Uji di Tahap 1 paling awal; fallback: forward ke mailbox + IMAP |
| Token kurang permission (Email Routing/Workers/KV Edit) | Tidak bisa aktifkan/deploy | Minta owner tambah scope (lihat daftar) |
| Catch-all jadi sasaran spam | KV penuh | Filter dasar + bisa matikan domain tertentu |

## Pertanyaan terbuka

- Token perlu tambahan scope (lihat laporan). Owner akan menambahkannya?
- Web app di-hosting di Cloudflare (Worker) atau cukup jalan lokal (dev)?
