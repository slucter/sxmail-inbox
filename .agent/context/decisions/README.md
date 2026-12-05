# Catatan Keputusan Arsitektur (ADR)

Folder ini menyimpan **alasan** di balik keputusan arsitektur — hal yang tidak
terbaca dari kode.

Masalah yang diselesaikannya: agent di session berikutnya melihat keputusan lama
yang tampak aneh, lalu "memperbaikinya" — padahal keputusan itu punya alasan
yang kuat.

Penamaan: `NNNN-judul-ringkas.md`, nomor urut empat digit.

Tulis dengan skill `/keputusan`. Cetakannya ada di
`.agent/templates/adr.md`.

## Daftar

| No | Judul | Status | Tanggal |
|---|---|---|---|
| 0001 | Inbox email via Email Workers + KV (bukan forward) | diterima | 2026-12-06 |
| 0002 | Onboarding domain custom (self-serve add + auto-activate) | diterima | 2026-12-06 |
