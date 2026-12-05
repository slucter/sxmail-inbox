# Jurnal Session

Entri terbaru di **paling atas**. Ditulis oleh skill `/handoff` di akhir tiap
session, dibaca oleh `/lanjut` di awal session berikutnya.

Aturan: jangan pernah menulis nilai rahasia di sini. Sebut namanya saja
("kredensial DB staging tersedia sebagai `DATABASE_URL`").

---

<!-- Entri baru ditambahkan tepat di bawah baris ini -->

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
