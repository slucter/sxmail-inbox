# Status Kerja Saat Ini

> **File ini adalah penyelamat saat konteks session habis atau ter-compact.**
>
> Agent: perbarui file ini **setiap kali menyelesaikan satu langkah berarti** —
> jangan tunggu akhir session. Kalau konteks tiba-tiba terpotong, file ini
> satu-satunya yang tahu kamu sedang di mana.
>
> Isinya ditimpa (bukan ditambah). Riwayat panjang tempatnya di `JOURNAL.md`.

---

**Diperbarui:** 2026-12-06
**Agent:** Kilo
**Branch:** main

## Sedang mengerjakan
Finalisasi sxmail: docs + ADR + jurnal (pengerjaan inti selesai).

## Kenapa
Projek inbox email via Cloudflare Email Workers + KV diminta pemilik, sudah
di-deploy & diverifikasi, tinggal dua hal yang butuh input pemilik.

## Sudah dilakukan di session ini
- Scaffold 2 Workers + typecheck lulus.
- Deploy email-inbox & web (custom domain `sxmail.dalban.my.id`).
- Aktifkan Email Routing + catch-all → worker untuk 4 domain.
- Secret Workers `CF_API_TOKEN` & `APP_PASSWORD` di-set.
- Verifikasi API web: login, domains, create alias, list alias — ok.
- Git: 2 commit + push.

## Langkah berikutnya yang konkret
1. Konfirmasi ke pemilik: MX `0byte.cloud` (liqu.id) boleh ditimpa?
2. Pemilik kirim email tes ke alias dan cek inbox.

## Yang sudah dicoba dan gagal
- Pipe secret via `|` (newline) → pakai `wrangler secret bulk` objek JSON.
- Variabel `$pwd` PowerShell otomatis → pakai nama variabel lain.

## Berkas yang sedang disentuh
- (tidak ada — pending input pemilik)

## Catatan penting
- `*.workers.dev` diblokir ISP XL Axiata → selalu custom domain.

---

## Cara memakai file ini

**Saat konteks baru saja ter-compact atau session baru dimulai di tengah kerja:**
baca file ini lebih dulu, sebelum apa pun. Dia memberi tahu posisimu persis.

**Saat selesai satu langkah:** perbarui bagian "Sudah dilakukan" dan "Langkah
berikutnya". Cukup beberapa detik, tapi menyelamatkan session kalau terpotong.

**Saat session benar-benar selesai:** jalankan `/handoff` — isinya dipindahkan
ke `JOURNAL.md` sebagai entri permanen, lalu file ini dikosongkan kembali.
