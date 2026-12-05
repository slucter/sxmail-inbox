# ADR-0002: Onboarding domain custom (self-serve add + auto-activate)

**Tanggal:** 2026-12-06
**Status:** diterima

## Konteks

Pemilik projek ingin menambah domain baru lewat web (bukan dashboard Cloudflare):
masukkan nama domain → dapat nameserver → apply di provider domainnya → domain
muncul di sxmail dengan status "menunggu NS" sampai NS tersambung, lalu otomatis
bisa dipakai untuk membuat alias email.

Token Cloudflare sudah terbukti bisa membuat zone (test `POST /zones` sukses,
status `pending`, nameserver langsung dikembalikan).

## Keputusan

KV `INBOX` jadi sumber kebenaran tunggal untuk daftar domain, dengan alur:

1. `POST /api/domains` → `POST /zones` (type `full`, account terikat) → simpan
   record `domain:<name>` = `{ name, zone_id, status, name_servers, email_enabled, created_at }`.
2. Zone baru berstatus `pending` (NS belum diarahkan); `email_enabled=false`
   sehingga tidak muncul di dropdown pembuat alias.
3. `GET /api/domains` tiap kali mengecek status live tiap zone lewat
   `GET /zones/<id>`; begitu status jadi `active` (NS tersambung & terverifikasi),
   otomatis: aktifkan Email Routing + pasang catch-all → worker, lalu set
   `email_enabled=true`.
4. Jika KV kosong (zone lama yang dibuat manual di dashboard), di-seed dari
   daftar zone Cloudflare yang sudah aktif.

## Alasan

- Onboarding self-serve tanpa perlu menyentuh dashboard Cloudflare.
- "Disabled sampai NS tersambung" dijamin oleh status zone Cloudflare sendiri
  (`pending` → `active`), bukan tebakan sendiri.
- Auto-activate (Email Routing + catch-all) menghilangkan langkah manual setelah
  NS aktif; domain langsung siap dipakai.

## Alternatif yang ditolak

| Pilihan | Kenapa ditolak |
|---|---|
| Simpan domain hanya di memori client | Hilang saat reload; tidak bisa sinkron status |
| Tandai aktif berdasarkan cek DNS manual | Lambat & rentan; status zone CF lebih akurat |
| Minta pemilik aktifkan email routing manual | Menghilangkan nilai "otomatis" |

## Konsekuensi

Yang membaik:
- Tambah domain tinggal ketik nama, sisanya otomatis.

Yang harus diwaspadai:
- `DELETE /api/domains` juga menghapus zone di Cloudflare (destruktif) — sudah
  ada konfirmasi di UI.
- Tanpa login, siapa pun yang tahu URL bisa menambah/hapus domain di akun
  Cloudflare pemilik. Perlu dipertimbangkan kembali jika repo/URL dibagikan.

## Kapan ini perlu ditinjau ulang

Kalau jumlah domain banyak (>50) atau perlu memisahkan hak akses antar pemilik
domain — saat itu pertimbangkan autentikasi per pemilik.
