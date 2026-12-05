# THEME.md — [NAMA PROYEK]

Tema visual khusus proyek ini. Salin file ini ke root proyek sebagai `THEME.md`, isi semua bagian, lalu patenkan.
Fondasi, proses, dan aturan komponen ada di `DESIGN.md`. Semua halaman (landing, auth, aplikasi, 404, email) hanya memakai nilai dari file ini.

> Setiap pilihan harus punya kolom **alasan** yang merujuk ke bagian 1. Kalau alasannya "karena biasanya begitu", ganti pilihannya.

---

## 1. Klasifikasi proyek

| Item | Isi |
|---|---|
| Arketipe (DESIGN.md bagian 2) | |
| Pengguna utama | (siapa, seberapa ahli, seberapa sering, perangkat apa) |
| Tugas utama | (satu kalimat) |
| Alur kunci | 1. <br> 2. <br> 3. |
| Fitur pembeda | |
| Kosakata domain | (istilah yang dipakai user sehari-hari) |
| Brand yang sudah ada | (logo, warna institusi, font — atau "belum ada") |
| Kompetitor & warnanya | (3 kompetitor terdekat dan warna dominan mereka) |

**Posisi nada**

| Sumbu | Posisi (1–5) | Catatan |
|---|---|---|
| Formal (1) ↔ santai (5) | | |
| Tenang (1) ↔ energik (5) | | |
| Lega (1) ↔ padat (5) | | |
| Perlu sangat meyakinkan (1) ↔ bebas bereksperimen (5) | | |

**Level ekspresi**

| Halaman | Level |
|---|---|
| Landing / marketing | (1–4) |
| Auth | (level landing − 1, maks. 3) |
| Aplikasi | 1 |

---

## 2. Konsep visual

| Item | Isi |
|---|---|
| Konsep (satu kalimat) | |
| Metafora visual dari domain | |
| Momen khas (signature moment) | |
| Satu kata untuk rasa keseluruhan | |

---

## 3. Palet

**Sumber warna:** (brand / material domain / emosi / pembeda kompetitor — jelaskan)

### Ramp

Simpan nilai hex dan OKLCH-nya.

| Step | Netral | Primary | Sekunder (opsional) |
|---|---|---|---|
| 50 | | | |
| 100 | | | |
| 200 | | | |
| 300 | | | |
| 400 | | | |
| 500 | | | |
| 600 | | | |
| 700 | | | |
| 800 | | | |
| 900 | | | |
| 950 | | | |

### Token semantik

| Token | Light | Dark | Alasan |
|---|---|---|---|
| `--canvas` | | | |
| `--surface` | | | |
| `--sunken` | | | |
| `--overlay` | | | |
| `--border` | | | |
| `--border-strong` | | | |
| `--text` | | | |
| `--text-muted` | | | |
| `--text-subtle` | | | |
| `--text-inverse` | | | |
| `--primary` | | | |
| `--primary-hover` | | | |
| `--primary-soft` | | | |
| `--on-primary` | | | |
| `--secondary` | | | |
| `--secondary-soft` | | | |
| `--atmos-1` | | | |
| `--atmos-2` | | | |
| `--atmos-3` | | | |

### Status

| Status | Teks | Latar lembut | Solid | Dark: teks |
|---|---|---|---|---|
| Sukses | | | | |
| Peringatan | | | | |
| Bahaya | | | | |
| Info | | | | |

### Kontras (wajib diisi dari hasil perhitungan)

| Pasangan | Light | Dark | Lolos? |
|---|---|---|---|
| `text` di `canvas` | | | |
| `text` di `surface` | | | |
| `text-muted` di `surface` | | | |
| `text-subtle` di `surface` | | | |
| `on-primary` di `primary` | | | |
| `primary` di `surface` (link) | | | |
| `border-strong` di `surface` (≥ 3) | | | |
| teks status di latar lembutnya | | | |
| teks di atas media hero (dengan scrim) | | | |

---

## 4. Tipografi

| Peran | Font | Sumber / lisensi | Bobot yang dipakai | Alasan |
|---|---|---|---|---|
| Display | | | | |
| Text | | | | |

- Angka tabular (`tnum`) di font text: (sudah dicek? ya/tidak)
- Rasio skala: (misalnya 1.25)

| Token | Ukuran / line-height | Weight | Tracking |
|---|---|---|---|
| `display-xl` | | | |
| `display` | | | |
| `title` | | | |
| `heading` | | | |
| `subheading` | | | |
| `body` | | | |
| `small` | | | |
| `caption` | | | |

---

## 5. Bentuk, elevasi, dan tekstur

| Token | Nilai | Alasan |
|---|---|---|
| Karakter bentuk | (tajam / seimbang / lembut) | |
| `--radius-sm` | | |
| `--radius-md` | | |
| `--radius-lg` | | |
| `--radius-xl` | | |
| `--shadow-pop` | | |
| `--shadow-modal` | | |
| Tekstur / pola domain | (misalnya garis buku besar, kisi cetak biru, grain kertas — atau tidak ada) | |

---

## 6. Heading, label, dan tombol (DESIGN.md bagian 6B)

| Item | Pilihan | Dipakai di | Alasan |
|---|---|---|---|
| Perlakuan heading utama | | | |
| Perlakuan heading pendukung (opsional) | | | |
| Kicker / label bertema | | | |
| Bentuk badge & tag | | | |
| Kepribadian tombol: bentuk | | | |
| Kepribadian tombol: material | | | |
| Kepribadian tombol: efek hover | | | |
| Kepribadian tombol: press & hasil aksi | | | |
| Varian CTA hero (landing) | | | |

---

## 7. Motion

| Item | Isi |
|---|---|
| Library motion | (satu: CSS / Motion / GSAP + ScrollTrigger) |
| Momen hero | |
| Momen scroll (maks. sesuai level) | |
| Parallax | (lapisan, perpindahan maksimum, atau tidak dipakai) |
| Fallback reduced motion | |

---

## 8. Arahan seni & aset

| Item | Isi |
|---|---|
| Konsep hero yang dipertimbangkan (2–3) | |
| Konsep hero terpilih & alasannya | |
| Pola hero (DESIGN.md 7.2) | |
| Momen scroll yang berkesan (min. 2) | |
| Aset dari luar vs buatan sendiri (DESIGN.md 7.5.1) | (daftar aset utama + keputusannya) |
| Log aset luar | `ASSETS.md` |
| Foto: sumber & perlakuan | (grading, duotone, grain) |
| Video: isi, durasi, ukuran | |
| Ilustrasi: gaya | |
| Gambar AI: boleh untuk apa | |
| Set ikon & stroke width | |
| Logo & wordmark: aturan pemakaian | |

---

## 9. Peta status (aplikasi)

| Status | Warna | Bentuk badge |
|---|---|---|
| | | |

---

## 10. Layout per halaman

**Landing — alur cerita section**

1.
2.
3.
4.
5.

**Mobile (DESIGN.md 6C)** — komposisi hero mobile, aset khusus mobile (crop video/gambar), apa yang disederhanakan, menu mobile, CTA sticky atau tidak

**Auth — pola layout (DESIGN.md 8.2) dan isi panel brand**

**Aplikasi — layout dasar (wireframe ASCII)**

```
```

---

## 11. Implementasi

```css
:root {
  /* isi dari bagian 3–5 */
}
.dark {
  /* isi dari bagian 3 kolom Dark */
}
```

---

## 12. Catatan keputusan

| Tanggal | Keputusan | Alasan |
|---|---|---|
| | | |