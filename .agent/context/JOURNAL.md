# Jurnal Session

Entri terbaru di **paling atas**. Ditulis oleh skill `/handoff` di akhir tiap
session, dibaca oleh `/lanjut` di awal session berikutnya.

Aturan: jangan pernah menulis nilai rahasia di sini. Sebut namanya saja
("kredensial DB staging tersedia sebagai `DATABASE_URL`").

---

<!-- Entri baru ditambahkan tepat di bawah baris ini -->

## 2026-12-06 · sxmail — fitur tambah domain custom (self-serve)

**Agent:** Kilo (deepseek-v4-pro)
**Branch:** main · **Commit:** (mengikuti)

### Selesai
- Token CF terbukti bisa buat zone (`POST /zones` sukses, status pending + NS).
- Backend: `POST /api/domains` (tambah zone), `GET /api/domains` (list + status
  live + auto-activate), `DELETE /api/domains`. KV `domain:*` jadi sumber
  kebenaran; di-seed dari zone CF aktif bila kosong.
- Auto-activate: saat zone jadi `active`, otomatis enable Email Routing +
  catch-all → worker, set `email_enabled=true`.
- Frontend: panel "Kelola domain" (tambah, status chip aktif/menunggu NS,
  salin NS, hapus), dropdown alias hanya domain aktif, refresh domain tiap 30s.
- `CF_ACCOUNT_ID` ditambah sebagai `[vars]` wrangler web.
- Verifikasi: e2e tambah+hapus domain lewat endpoint sukses; typecheck lulus;
  deploy sukses.

### Belum selesai
- (tidak ada — fitur inti rampung)

### Keputusan
- Onboarding domain self-serve dengan auto-activate (ADR-0002).

### Jalan buntu
- (tidak ada)

### Langkah berikutnya
1. Pemilik coba tambah domain asli → apply NS → tunggu aktif → buat email.

### Catatan
- Tanpa login, tambah/hapus domain membuka akun CF ke siapa pun yang tahu URL
  (catatan di ADR-0002).

## 2026-12-06 · sxmail — revamp UI + aktifkan 0byte.cloud

**Agent:** Kilo (deepseek-v4-pro)
**Branch:** main · **Commit:** (mengikuti)

### Selesai
- Login dihapus — web langsung ke halaman utama (tidak ada autentikasi).
- UI dirombak: mode terang, palet coral + sky, font Plus Jakarta Sans, mengikuti
  `THEME.md` + `DESIGN.md`. Tidak ada dark mode.
- Alur baru: buat alamat → langsung buka inbox alamat itu → auto-refresh tiap
  5 detik (`setInterval` di client).
- Secret `APP_PASSWORD` dihapus (sudah tidak dipakai).
- 0byte.cloud diaktifkan: MX liqu.id lama dihapus → Email Routing aktif →
  catch-all → worker. MX sekarang Cloudflare.
- Verifikasi: `/` menampilkan halaman utama langsung, `/api/domains` tanpa
  login, typecheck lulus, deploy sukses; 0byte.cloud status `ready`.

### Keputusan
- Tanpa login (sesuai permintaan; konsekuensi: inbox publik bagi yang tahu URL).
- Timpa MX 0byte.cloud (pemilik setuju).

### Jalan buntu
- (tidak ada baru — melanjutkan dari entri sebelumnya)

### Langkah berikutnya
1. Uji kirim email nyata (mis. ke `kitacoba123@0byte.cloud` atau
   `bebas@dalban.my.id`) lalu cek muncul di inbox web.

### Catatan
- Kredensial tersedia: `CF_API_TOKEN` saja (nilai di `.env` & secret Workers;
  katalog di `.env.example`).

## 2026-12-06 · sxmail — inbox email via Cloudflare Email Workers + KV

**Agent:** Kilo (deepseek-v4-pro)
**Branch:** main · **Commit:** b56562a

### Selesai
- Projek sxmail di-scaffold: 2 Workers (email-inbox + web), TypeScript, Hono,
  postal-mime, Wrangler. Typecheck lulus (`npm run typecheck`).
- Worker email `sxmail-email-inbox` ter-deploy; handler `email` mem-parse dan
  simpan ke KV. Verifikasi: dry-run + deploy sukses.
- Worker web `sxmail-web` ter-deploy di custom domain
  `https://sxmail.dalban.my.id` (karena `*.workers.dev` diblokir ISP). Login,
  daftar domain, buat alias, list alias, dan inbox dicek via API — semua `ok`.
- Email Routing diaktifkan + catch-all → worker untuk 4 domain: dalban.my.id,
  hobihub.my.id, kokojohn.web.id, sansekerta.biz.id. MX Cloudflare terpasang.
- KV namespace `INBOX` dibuat. Secret Workers `CF_API_TOKEN` & `APP_PASSWORD`
  di-set via `wrangler secret bulk`.
- Git: init, remote, 2 commit, push ke `origin/main`.

### Belum selesai
- **0byte.cloud**: Email Routing tidak bisa aktif karena ada MX eksternal
  (`mx1/mx2.liqu.id`) — perlu keputusan pemilik apakah MX itu boleh ditimpa.
- **Uji kirim-email ujung-ke-ujung belum dilakukan** — catch-all & worker sudah
  siap, tapi belum ada email nyata yang dikirim untuk membuktikan email masuk
  ke KV/inbox. Butuh pemilik kirim email tes.

### Keputusan
- Arsitektur: Email Workers + KV (ADR-0001), bukan forward ke mailbox.
- Custom domain untuk web (bypass blokir workers.dev).

### Jalan buntu
- Pipe secret via PowerShell `|` menambah newline → login gagal. Solusi:
  `[System.IO.File]::WriteAllText` + `wrangler secret bulk` (objek JSON).
- Variabel PowerShell `$pwd` adalah otomatis (current dir) → login tes gagal
  padahal secret benar. Gunakan nama variabel lain (`$appPass`).
- Format `wrangler secret bulk` yang benar = objek `{"NAMA":"nilai"}`, bukan
  array.

### Langkah berikutnya
1. Minta pemilik putuskan nasib MX `0byte.cloud` (timpa → aktifkan routing).
2. Pemilik kirim email tes ke `bebas@dalban.my.id`, lalu cek muncul di inbox
   web (`/api/inbox?to=bebas@dalban.my.id`).
3. (Opsional) tambah filter spam / hapus email di UI.

### Catatan
- Kredensial tersedia: `CF_API_TOKEN`, `APP_PASSWORD` (nilai di `.env` &
  secret Workers; katalog di `.env.example`).
