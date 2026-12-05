# THEME.md — sxmail

Tema visual proyek sxmail (web inbox email). Fondasi & aturan ada di
`.agent/rules/DESIGN.md`. Mode terang saja (pemilik tidak ingin dark mode).

## 1. Klasifikasi proyek

| Item | Isi |
|---|---|
| Arketipe | SaaS B2B / tools internal (utilitas pribadi) |
| Pengguna utama | Pemilik projek saja, pakai sesekali, desktop + mobile |
| Tugas utama | Buat alias email dari domain sendiri dan baca email masuk |
| Alur kunci | 1. Buat alamat (username + domain) → langsung ke inbox · 2. Inbox refresh otomatis tiap 5 detik · 3. Baca email |
| Fitur pembeda | Inbox email dari domain sendiri, catch-all `*@domain`, tanpa login |
| Kosakata domain | alias, domain, inbox, email masuk |
| Brand | belum ada |
| Kompetitor & warna | Gmail (biru/merah), Outlook (biru), Zoho (merah/biru) — hindari biru default |

Posisi nada: formal(1)↔santai(5)=3 · tenang(1)↔energik(5)=3 · lega↔padat=3.
Level ekspresi: aplikasi=1 (karakter dari palet, font, bentuk, detail — bukan animasi).

## 2. Konsep visual

| Item | Isi |
|---|---|
| Konsep | "Surat pagi" — kotak surat pribadi yang terang, hangat, dan rapi |
| Metafora visual | Kertas, amplop, stempel pos (postmark) |
| Momen khas | Logo amplop + stempel coral di wordmark |
| Satu kata | Hangat |

## 3. Palet

Sumber warna: emosi "cerah & kreatif" + pembeda dari kompetitor (biru). Primary
coral/sunrise, sekunder sky-blue, netral warm-white (bukan abu-abu framework).

| Token | Nilai | Alasan |
|---|---|---|
| `--canvas` | `#FBF9F5` | kertas hangat sangat terang, bukan abu-abu |
| `--surface` | `#FFFFFF` | kartu/panel |
| `--sunken` | `#F2EFE9` | latar dalam/label |
| `--overlay` | `rgba(28,34,44,.5)` | scrim |
| `--border` | `#E9E3DA` | garis halus |
| `--border-strong` | `#CFC6BA` | garis input |
| `--text` | `#1E2733` | tinta utama |
| `--text-muted` | `#5A6472` | teks sekunder |
| `--text-subtle` | `#8B93A1` | meta |
| `--text-inverse` | `#FFFFFF` | di atas primary |
| `--primary` | `#E6532E` | coral sunrise (aksi) |
| `--primary-hover` | `#D0431F` | hover |
| `--primary-soft` | `#FDEBE3` | latar lembut primary |
| `--on-primary` | `#FFFFFF` | teks di primary |
| `--secondary` | `#2E86C1` | sky (info/link) |
| `--secondary-soft` | `#E4F0FA` | latar lembut sky |
| `--success` / soft / solid | `#1E9E5A` / `#E6F6ED` / `#178A4C` | status |
| `--warning` / soft | `#C97A0A` / `#FCF1DE` | status |
| `--danger` / soft / solid | `#C63D3D` / `#FBE8E8` / `#B02E2E` | status |
| `--info` / soft | `#2E86C1` / `#E4F0FA` | status |

Kontras: `text`(#1E2733) di `canvas`(#FBF9F5) ≈ 13:1 · `on-primary`(#FFF) di
`primary`(#E6532E) ≈ 3.9:1 (teks besar/aksi) · `text-muted` di `surface` ≈ 6:1.

## 4. Tipografi

| Peran | Font | Bobot | Alasan |
|---|---|---|---|
| Display & text | Plus Jakarta Sans (Google Fonts) | 400/600/700/800 | sans ramah, bernuansa lokal, angka cukup jelas |

Skala: body 15px, small 13px, caption 12px, title 24px.

## 5. Bentuk & elevasi

| Token | Nilai | Alasan |
|---|---|---|
| Karakter bentuk | lembut | produk konsumen/utilitas ramah |
| `--radius-sm/md/lg/xl` | 8/12/16/22px | |
| `--shadow-pop` | `0 8px 24px rgba(31,39,51,.08)` | kartu melayang |
| `--shadow-modal` | `0 16px 48px rgba(31,39,51,.16)` | modal |
| Tekstur | titik halus (kertas) di latar | metafora kertas |

## 6. Heading, label, tombol

| Item | Pilihan |
|---|---|
| Perlakuan heading | Stempel pos (postmark) di wordmark logo |
| Kicker | Alamat email sebagai "kicker" di header inbox |
| Badge & tag | chip kapsul dengan titik |
| Tombol: bentuk | pill (radius penuh) |
| Tombol: material | solid datar + inset highlight halus |
| Tombol: hover | warna + label sedikit naik; press scale(.98) |
| Hasil aksi | "Buat alamat" → "Tersimpan ✓" |

## 7. Motion

Feedback saja (level 1): transisi warna 120ms, press scale(.98). Refresh inbox
tanpa animasi (polling 5 detik). Hormati `prefers-reduced-motion`.

## 8. Aset

- Logo/wordmark: SVG inline (amplop + lingkaran stempel coral), buatan sendiri.
- Set ikon: SVG inline sederhana (amplop, panah, hapus) — satu stroke width.
- Tidak ada foto/video.

## 9. Peta status

| Status | Warna | Bentuk |
|---|---|---|
| Sukses | `--success` | chip |
| Error | `--danger` | chip |
| Info | `--info` | chip |

## 10. Layout aplikasi

Sidebar kiri (buat alamat + daftar alias) + panel inbox kanan. Mobile: kolom
menumpuk, inbox di atas.
