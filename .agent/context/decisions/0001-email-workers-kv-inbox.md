# ADR-0001: Inbox email via Email Workers + KV (bukan forward ke mailbox)

**Tanggal:** 2026-12-06
**Status:** diterima

## Konteks

Pemilik projek ingin web "sxmail" menampilkan inbox email dari domain-domain
miliknya (di Cloudflare), dengan kemampuan membuat alias email username bebas
(`*@domain` diterima lewat catch-all). Kendala utama: **Cloudflare Email
Routing hanya meneruskan (forward) email — tidak menyimpan isi dan tidak punya
API baca**. Artinya kalau hanya pakai Email Routing standar, web tidak bisa
menampilkan isi email; isinya baru terlihat kalau diteruskan ke mailbox eksternal
(Gmail/IMAP).

## Keputusan

Menangkap email masuk memakai **Cloudflare Email Workers** (handler `email`),
menyimpannya ke **Workers KV**, dan web app (Hono di Workers) membaca KV untuk
menampilkan inbox. Catch-all per domain diarahkan ke worker email.

## Alasan

- Satu-satunya cara menangkap email masuk di dalam Cloudflare adalah Email
  Workers.
- KV gratis dan cukup untuk inbox pribadi; API `list`/`get` sederhana.
- Tidak butuh mailbox eksternal; seluruhnya di Cloudflare.
- Catch-all `*@domain` memenuhi kebutuhan wildcard; "buat alias" jadi catatan
  logis di KV (tidak perlu rule routing per alamat).

## Alternatif yang ditolak

| Pilihan | Kenapa ditolak |
|---|---|
| Email Routing → forward ke Gmail/IMAP | Web tidak bisa membaca isi email; hanya jadi pengelola alias |
| R2 sebagai penyimpanan | Token belum punya akses R2; KV cukup dan lebih simpel |

## Konsekuensi

Yang membaik:
- Inbox benar-benar tersimpan & bisa dibaca di web.
- Semua berjalan di Cloudflare tanpa layanan tambahan.

Yang memburuk:
- KV punya batas ukuran value (25 MB) & bukan database relasional; pencarian
  terbatas pada prefix list. Lampiran besar tidak diakomodasi (v1 hanya teks).
- Email handler parsing `postal-mime` bisa gagal pada email non-standar
  (sudah fallback ke metadata).

Yang harus diwaspadai:
- `*.workers.dev` diblokir ISP tertentu (XL Axiata) — wajib custom domain.
- Catch-all jadi sasaran spam; perlu filter dasar nanti.

## Kapan ini perlu ditinjau ulang

Kalau volume email melampaui batas KV, butuh lampiran, atau butuh pencarian
teks penuh — pertimbangkan D1 (database relasional) atau R2 + index.
