# DESIGN.md

Panduan desain untuk semua web dan aplikasi. Wajib dibaca oleh siapa pun — manusia atau AI agent — sebelum membuat atau mengubah UI.

**Targetnya:** indah, modern, punya karakter, dan jelas dibuat untuk produk itu. Bukan template generik ("AI slop") yang bisa muncul di proyek mana saja.

---

## 0. Cara memakai dokumen ini

Desain dibangun dari dua lapis:

| Lapis | File | Isi | Berubah per proyek? |
|---|---|---|---|
| **Fondasi** | `DESIGN.md` (file ini) | prinsip, proses, struktur token, aturan komponen, motion, aksesibilitas, larangan | Tidak |
| **Tema** | `THEME.md` di root proyek (salin dari `THEME.template.md`) | palet, font, bentuk, tingkat ekspresi, konsep visual, aset | Ya — dibuat untuk setiap proyek |

Urutan kerja di proyek baru:

1. **Klasifikasikan proyek** (bagian 2): jenis website, pengguna, alur, fitur utama.
2. **Turunkan tema** (bagian 3–5 dan 6B: palet, font, token, perlakuan heading, kepribadian tombol) dan tulis di `THEME.md`, lengkap dengan alasannya.
3. **Bangun halaman** dengan token dari `THEME.md` saja: landing (bagian 7), auth (bagian 8), aplikasi (bagian 9) — masing-masing dirancang untuk desktop **dan** mobile (bagian 6C).
4. **Cek** dengan checklist (bagian 13).

> Kalau `THEME.md` belum ada, jangan mulai membuat UI. Buat tema dulu.
> Kalau `THEME.md` sudah ada, jangan mengganti palet atau font tanpa mencatatnya di bagian "Catatan keputusan" pada file itu.

---

## 1. Prinsip universal

1. **Mulai dari subjek, bukan dari template.** Warna, tipografi, layout, dan aset diambil dari dunia produk itu: industrinya, materialnya, kosakata penggunanya, dan suasana tempat produk itu dipakai.
2. **Satu sistem, banyak suara.** Semua halaman memakai token yang sama. Yang berbeda antar-halaman hanya *volume*-nya: landing page boleh lantang, aplikasi tenang, dan auth berada di tengahnya.
3. **Berani di satu tempat per layar.** Satu elemen menjadi bintang; sisanya mendukung dan disiplin.
4. **Struktur adalah informasi.** Border, nomor, label, dan ikon hanya dipakai kalau memberi tahu sesuatu.
5. **Motion punya alasan.** Setiap gerakan menjelaskan sesuatu, mengarahkan perhatian, atau menjawab aksi user. Gerakan yang hanya "biar hidup" dibuang.
6. **Data dan konten asli sejak awal.** Desain diuji dengan teks panjang, angka besar, foto asli, dan kondisi kosong.
7. **Kualitas dasar tidak bisa ditawar:** aksesibel, cepat, dan responsif (bagian 12).

---

## 2. Klasifikasi proyek

Sebelum memilih warna atau font, jawab pertanyaan ini di `THEME.md`:

- **Jenis website** — pilih arketipe terdekat dari tabel di bawah (boleh gabungan dua).
- **Pengguna utama** — siapa, seberapa ahli, seberapa sering memakai, di perangkat apa.
- **Tugas utama** — satu kalimat tentang apa yang harus bisa mereka lakukan.
- **Alur kunci** — 2–4 alur terpenting (misalnya daftar → verifikasi → isi profil → transaksi pertama).
- **Fitur pembeda** — apa yang membuat produk ini berbeda; ini bahan utama landing page.
- **Nada** — di mana posisinya pada skala berikut:

| Sumbu | ← | → |
|---|---|---|
| Nada | formal, institusional | santai, playful |
| Energi | tenang | energik |
| Kepadatan | lega | padat data |
| Kepercayaan | perlu sangat meyakinkan (uang, kesehatan, negara) | bebas bereksperimen |
| Ekspresi landing | level 1 | level 4 |

### Arketipe dan arah desainnya

Tabel ini titik awal, bukan aturan mati. Arah akhirnya selalu ditulis dan dijustifikasi di `THEME.md`.

| Arketipe | Karakter | Ekspresi landing | Kepadatan app | Arah warna | Arah tipografi | Bentuk | Hero yang cocok |
|---|---|---|---|---|---|---|---|
| **ERP / tools internal** | presisi, tenang, bisa dipercaya | 1–2 | padat | netral dominan, satu aksen tegas, warna status sangat jelas | sans dengan angka tabular, hierarki kuat | radius kecil–sedang | produk bergerak (UI asli dirakit) |
| **Instansi / pemerintahan / militer** | berwibawa, tertib, jelas | 1–2 | sedang | warna institusi sebagai jangkar, netral hangat atau sejuk, sedikit aksen | sans tegas, mungkin serif untuk judul resmi | tajam, radius kecil | foto dokumenter asli, tipografi besar, peta/data |
| **SaaS B2B** | cerdas, efisien | 2–3 | sedang–padat | satu warna brand yang khas (hindari biru/ungu default), netral bertint | sans modern dengan karakter, bisa dipadu mono hanya untuk kode | sedang | produk bergerak, demo interaktif |
| **Fintech / keuangan** | aman, jernih, modern | 2–3 | sedang | kontras tinggi, aksen yang tidak "berteriak", hijau/merah hanya untuk naik/turun | sans dengan angka tabular | sedang | visual produk + angka nyata, objek 3D sederhana |
| **Edukasi / LMS** | ramah, terarah, memotivasi | 2–3 | sedang | 1 warna utama + 1 warna sekunder hangat, latar terang | sans yang ramah, terbaca di layar kecil | sedang–bulat | ilustrasi adegan berlapis (parallax), foto kelas asli |
| **Company profile / korporat** | percaya diri, mapan | 3 | — | dari brand; netral kaya, warna atmosfer untuk section gelap | display yang khas + sans body | bebas, konsisten | video sinematik, editorial foto besar |
| **E-commerce / retail** | menggoda, jelas, cepat | 2–3 | sedang | netral supaya produk yang berwarna; aksen untuk aksi beli | sans jelas, display untuk kampanye | sedang | produk sebagai pahlawan: foto besar, 360°, video pendek |
| **F&B / hospitality / travel** | sensorik, hangat, mengundang | 3–4 | lega | dari material: bahan makanan, alam, interior | display ekspresif (serif atau grotesk berkarakter) | bebas | video atmosfer, foto full-bleed, parallax lapisan |
| **Kreatif / portfolio / agensi** | personal, berani | 4 | lega | bebas, bisa sangat terbatas (1–2 warna) atau berani | tipografi sebagai elemen utama | bebas | kinetic typography, karya sebagai hero, WebGL bila perlu |
| **Event / kampanye / launch** | energik, sementara, mendesak | 4 | lega | palet kampanye yang kuat, boleh kontras tinggi | display besar, condensed/wide | bebas | scroll-scrubbed sequence, countdown nyata, video |
| **Media / berita / blog** | terbaca, kredibel | 1–2 | sedang | netral, satu aksen untuk navigasi & kategori | serif atau sans yang nyaman untuk bacaan panjang | kecil | headline + foto utama, tanpa efek |
| **Kesehatan** | tenang, empatik, jelas | 2 | sedang | lembut tapi kontras cukup; hindari merah kecuali bahaya | sans humanis, ukuran besar | bulat | foto manusia asli, ilustrasi tenang |
| **Komunitas / nonprofit** | hangat, tulus | 2–3 | lega | dari identitas komunitas | sans/serif humanis | bebas | foto dokumenter, cerita, angka dampak bersumber |

**Halaman aplikasi (dashboard, form, tabel) selalu di level ekspresi 1**, apa pun arketipenya. Yang membawa karakter di aplikasi adalah palet, font, bentuk, dan kualitas detail — bukan animasi.

---

## 3. Palet warna per proyek

Fondasi **tidak menetapkan warna**. Setiap proyek membuat dan mematenkan paletnya sendiri di `THEME.md`. Yang ditetapkan fondasi adalah **cara membuatnya** dan **nama tokennya**, supaya semua halaman tetap konsisten.

### 3.1 Sumber warna (pilih yang paling kuat, tulis alasannya)

1. **Brand yang sudah ada** — logo, warna institusi, warna seragam. Ini jangkar utama kalau ada.
2. **Material dan dunia domain** — contoh: ERP konstruksi → beton, baja, oranye keselamatan; aplikasi kopi → biji sangrai, susu, kertas kraft; kesehatan → linen, hijau daun, biru langit pagi.
3. **Emosi yang dituju** — dari sumbu nada di bagian 2.
4. **Pembeda dari kompetitor** — lihat 3 kompetitor terdekat; kalau semuanya biru, biru bukan pilihan netral lagi.

### 3.2 Struktur palet

Setiap tema memiliki:

| Kelompok | Isi | Aturan |
|---|---|---|
| **Netral** | ramp 11 langkah (`50`–`950`) | **Diberi tint** ke arah hue brand (chroma kecil). Abu-abu bawaan framework yang belum diubah dilarang. |
| **Primary / brand** | ramp 11 langkah | Warna aksi utama, fokus, state aktif. |
| **Sekunder** (opsional) | ramp atau 2–3 nilai | Untuk ekspresi di marketing (ilustrasi, highlight, kategori). **Tidak** untuk tombol aksi. |
| **Atmosfer** (opsional, marketing) | 1–3 nilai | Warna latar section yang dalam/gelap, overlay video, gradien sinematik. Harus diturunkan dari palet, bukan warna baru. |
| **Status** | sukses, peringatan, bahaya, info — masing-masing teks + latar lembut + solid | Hue tetap dikenali (hijau, kuning/amber, merah, biru), tapi lightness dan chroma diselaraskan dengan palet. |

### 3.3 Cara membuat ramp

- Bangun ramp di **OKLCH**: hue (H) dijaga hampir konstan, lightness (L) turun bertahap dari ±0.98 ke ±0.20, chroma (C) naik ke puncak di tengah ramp lalu turun lagi di ujung.
- Netral: chroma 0.005–0.02 dengan hue brand (atau komplemennya untuk kesan sejuk/hangat).
- Konversi ke hex untuk dipakai, simpan juga nilai OKLCH-nya di `THEME.md`.
- Mode gelap **diturunkan**, bukan dibalik: latar memakai netral 900–950 (bukan hitam murni), teks netral 100, primary digeser 1–2 langkah lebih terang supaya kontrasnya tetap cukup.

### 3.4 Validasi wajib

Setiap pasangan teks–latar dan komponen UI dicek kontrasnya, lalu hasilnya ditulis di tabel `THEME.md`:

- Teks normal ≥ 4.5 : 1, teks besar (≥ 24px, atau ≥ 18.66px bold) ≥ 3 : 1, border input dan ikon fungsional ≥ 3 : 1.
- Teks di atas video atau foto: overlay atau scrim yang menjamin ≥ 4.5 : 1 di bagian tergelap maupun terterang gambar.
- Warna yang harus dibedakan (status, seri grafik) juga berbeda lightness-nya, bukan hanya hue — aman untuk buta warna.

Fungsi singkat untuk mengecek:

```js
const lum = h => { const c = [1,3,5].map(i => parseInt(h.slice(i,i+2),16)/255)
  .map(x => x <= .03928 ? x/12.92 : ((x+.055)/1.055)**2.4);
  return .2126*c[0] + .7152*c[1] + .0722*c[2]; };
const contrast = (a,b) => { const [x,y] = [lum(a),lum(b)].sort((m,n)=>n-m); return (x+.05)/(y+.05); };
```

### 3.5 Palet yang dilarang sebagai default

Boleh dipakai **hanya** kalau brand atau brief memintanya, dengan alasan tertulis:

- Gradient ungu–indigo / biru–ungu.
- Latar krem (~`#F4F1EA`) + serif besar + aksen terakota (~`#D97757`).
- Latar hitam + satu aksen hijau neon / oranye menyala.
- Biru bawaan framework (`blue-500`/`indigo-600`) + abu-abu bawaan.
- Tema default shadcn (zinc/slate) yang tidak diubah.

---

## 4. Tipografi per proyek

Font dipilih per proyek di `THEME.md`. Yang ditetapkan fondasi adalah strukturnya.

### Aturan memilih

- Maksimal dua family: **display** (karakter) dan **text** (keterbacaan). Satu family pun boleh kalau cukup kaya.
- Pilih dengan sengaja, sesuai arketipe. Inter, Roboto, atau system font hanya kalau ada alasan yang ditulis.
- Untuk aplikasi data: font text **wajib** punya angka tabular (`tnum`). Cek file fontnya, jangan berasumsi.
- Font harus berlisensi bebas atau sudah dibeli, dan di-*self-host* (Fontsource atau file sendiri) untuk produksi.
- Cek huruf yang dibutuhkan konten (misalnya é, ü pada nama orang) dan bobot yang benar-benar dipakai saja.

### Struktur skala

Nama token tetap; ukurannya ditentukan tema. Pakai rasio konsisten (1.2–1.333).

| Token | Peran | Kisaran app | Kisaran marketing |
|---|---|---|---|
| `display-xl` | hero landing | — | 56–120px (pakai `clamp()`) |
| `display` | judul section landing | — | 36–64px |
| `title` | judul halaman app | 24–32px | — |
| `heading` | judul section, modal | 18–22px | 22–28px |
| `subheading` | judul panel, grup form | 15–17px | 18–20px |
| `body` | teks umum | 14–15px | 16–18px |
| `small` | label, header tabel, meta | 12–13px | 14px |
| `caption` | badge, hint | 11–12px | 12–13px |

### Aturan tetap

- Sentence case di semua UI. Huruf kapital penuh hanya untuk singkatan (PDF, NPWP).
- Display besar memakai tracking negatif (-0.02 sampai -0.04em) dan line-height rapat (1.0–1.1).
- Panjang baris teks bacaan maksimal ±72 karakter.
- Angka di tabel, ringkasan, dan nominal: `tabular-nums`, rata kanan.
- Format Indonesia: `Rp 1.250.000`, `05 Nov 2026`, `14.30`.

---

## 5. Token: nama tetap, nilai dari tema

Semua halaman dan komponen **hanya** memakai token berikut. Nilainya diisi dari `THEME.md`. Inilah yang menjaga landing, auth, dan aplikasi tetap satu keluarga.

```css
:root {
  /* Warna — semantik (nilai dari THEME.md) */
  --canvas; --surface; --sunken; --overlay;
  --border; --border-strong;
  --text; --text-muted; --text-subtle; --text-inverse;
  --primary; --primary-hover; --primary-soft; --on-primary;
  --secondary; --secondary-soft;              /* opsional, marketing */
  --atmos-1; --atmos-2; --atmos-3;            /* opsional, marketing */
  --success; --success-soft; --warning; --warning-soft;
  --danger; --danger-soft; --danger-solid; --info; --info-soft;

  /* Tipografi */
  --font-display; --font-text;

  /* Bentuk (nilai dari THEME.md, sesuai karakter) */
  --radius-sm; --radius-md; --radius-lg; --radius-xl; --radius-full: 999px;

  /* Elevasi — hanya untuk elemen melayang */
  --shadow-pop; --shadow-modal;

  /* Motion */
  --ease-out: cubic-bezier(.2,.8,.2,1);
  --ease-in-out: cubic-bezier(.65,0,.35,1);
  --ease-expo: cubic-bezier(.16,1,.3,1);       /* reveal sinematik */
  --dur-fast: 120ms; --dur-base: 200ms; --dur-slow: 320ms; --dur-scene: 900ms;
}
```

**Spasi tetap untuk semua proyek** (berbasis 4px): `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128, 160`.

**Bentuk sesuai karakter:**

| Karakter | `sm` / `md` / `lg` / `xl` |
|---|---|
| Tajam (instansi, keuangan, media) | 2 / 4 / 6 / 8 |
| Seimbang (SaaS, ERP, e-commerce) | 4–6 / 8 / 12 / 16 |
| Lembut (edukasi, kesehatan, konsumen) | 8 / 12 / 16 / 24 |

Di Tailwind v4, petakan token ini ke `@theme inline` (`--color-primary: var(--primary);` dst.). Di shadcn/ui, petakan ke variabel shadcn (`--background` → `--canvas`, `--primary` → `--primary`, `--ring` → `--primary`, dst.). **Tidak ada warna, ukuran, atau radius hardcode di komponen.**

---

## 6. Konsistensi lintas halaman

Semua halaman berbagi palet, font, bentuk, ikon, logo, dan gaya aset yang sama. Yang berbeda hanya volumenya:

| Aspek | Landing / marketing | Auth | Aplikasi |
|---|---|---|---|
| Ekspresi | level tema (1–4) | level tema − 1 (maks. 3) | selalu 1 |
| Tipografi | `display-xl`, `display` | `display` atau `title` | `title` ke bawah |
| Warna atmosfer | boleh | boleh di panel brand | tidak (kecuali empty state/ilustrasi) |
| Video / 3D / parallax | boleh | ambient ringan di panel brand | tidak |
| Motion | adegan + scroll | satu momen masuk + feedback | feedback saja |
| Kepadatan | lega | lega | sesuai arketipe |

Jembatan yang wajib sama di semua halaman:

- Logo dan wordmark identik, ukuran dari skala yang sama.
- Tombol utama identik (warna, radius, tinggi, weight) — user harus mengenali "ini aksi" di mana pun.
- Set ikon yang sama, dengan stroke width yang sama.
- Gaya ilustrasi/foto yang sama (perlakuan warna, grain, sudut pengambilan).
- Halaman pendukung (404, 500, maintenance, email transaksional) memakai token yang sama, di level ekspresi auth.

---

## 6B. Elemen bertema: heading, label, tombol

Heading, label, dan tombol adalah tempat kepribadian tema paling sering terlihat. Elemen ini **boleh dan sebaiknya kreatif** — dengan satu syarat: hiasannya lahir dari konsep dan domain proyek, bukan hiasan yang sama untuk semua proyek. Kreatif berarti spesifik; generik berarti bisa dipindah ke proyek lain tanpa terasa aneh.

### Aturan main

- Setiap proyek memilih **satu perlakuan heading utama** dan maksimal **satu perlakuan pendukung** dari menu di bawah (atau menciptakan sendiri dari domain), lalu menuliskannya di `THEME.md`.
- **Maksimal satu heading berhias per layar** (satu viewport). Heading lain polos, supaya yang berhias benar-benar bersinar.
- Hiasan menandai **kata yang memang inti kalimat**, bukan kata acak.
- Teks tetap teks asli: bisa diseleksi, terbaca screen reader, dan terindeks. Dekorasi (SVG, gambar) diberi `aria-hidden="true"`. Kontras tetap memenuhi bagian 3.4.
- Volume mengikuti halaman: **landing** penuh; **auth** versi ringan di judul saja; **aplikasi** hanya di empty state dan halaman sambutan, atau tidak sama sekali.
- Animasi hiasan (garis tergambar, stabilo menyapu) terjadi **sekali** saat terlihat, dan mati di reduced motion — hiasan tetap tampil statis.

### Menu perlakuan heading

| Perlakuan | Seperti apa | Cocok untuk |
|---|---|---|
| **Garis domain** | garis yang punya arti di domainnya: garis ganda akuntansi (tanda total) di bawah kata kunci, garis kisi cetak biru, kontur peta, jalur rute | ERP, fintech, konstruksi, logistik, travel |
| **Coretan / anotasi tangan** | garis bawah sketsa, lingkaran, panah tangan, catatan kecil di margin; digambar dengan `stroke-dashoffset` saat terlihat | edukasi, komunitas, kreatif, produk konsumen |
| **Stabilo / marker** | blok warna sekunder yang sedikit miring di belakang kata, seperti stabilo di buku | edukasi, media, konsumen |
| **Gambar dalam teks** | kapsul kecil berisi foto/video di antara kata-kata judul | F&B, hospitality, travel, korporat, kreatif |
| **Teks ber-mask media** | huruf raksasa berisi video/foto | event, kreatif, travel — hanya di `display-xl`, dengan warna fallback |
| **Outline + solid** | sebagian kata hanya garis luar, sebagian penuh | event, olahraga, kampanye |
| **Kontras gaya** | satu–dua kata bermakna diset dengan gaya berbeda (serif italic di antara sans, atau width berbeda dari variable font) | korporat premium, hospitality, kreatif |
| **Stempel / cap / segel** | elemen berbentuk cap resmi dengan rotasi kecil di samping judul | instansi, legal, dokumen, arsip |
| **Angka sebagai elemen** | angka/tanggal raksasa di belakang atau di samping judul | hanya untuk urutan nyata, timeline, event, hitung mundur |
| **Variable font hidup** | weight/width bergerak halus saat hover atau scroll | kreatif, teknologi, kampanye |
| **Reveal per baris** | baris judul muncul dari balik mask satu per satu | level ekspresi 3+, hanya di hero |
| **Sintaks / caret** | highlight seperti editor kode, kursor berkedip sekali | dev tools saja |

### Label dan kicker

- Eyebrow huruf kapital generik di atas setiap judul tetap dilarang. Gantinya, **kicker bertema** boleh dipakai bila membawa informasi: nomor dokumen (`PO/2026/11/0214`) di ERP, label berbentuk tab map arsip, tanggal berbentuk stempel, kategori dengan penanda berbentuk logo-mark.
- Kicker ditulis dalam sentence case dan tidak muncul di setiap section — pilih section yang memang butuh konteks.
- Badge dan tag mengikuti bentuk tema: misalnya badge status berbentuk cap di produk dokumen, chip dengan titik di SaaS, tag kapsul di produk konsumen. Di aplikasi tetap tenang dan mudah dipindai.

### Kepribadian tombol

Tulis di `THEME.md` satu kepribadian tombol, lalu terapkan di semua halaman:

| Aspek | Pilihan |
|---|---|
| **Bentuk** | tajam (instansi, keuangan), seimbang (SaaS, ERP), pill (konsumen, F&B), mengikuti radius tema |
| **Material** | *solid datar*; *taktil* — border bawah 2–3px lebih gelap yang "turun" saat ditekan (edukasi, konsumen, gamifikasi); *outline tebal* (kreatif, brutalist); *inset highlight halus* — kilau 1px di tepi atas (premium, fintech) |
| **Hover** | perubahan warna + **satu** efek bertema: isi warna menyapu dari kiri, label bergulir berganti, ikon bergeser 2–3px, garis domain tergambar di bawah label |
| **Press** | turun 1–2px atau `scale(.98)`, `--dur-fast` |
| **Hasil aksi** | label berubah sesuai hasil ("Simpan" → "Tersimpan" + centang) lalu kembali |

Aturan tombol:
- Tombol primary identik di semua halaman (warna, radius, font, tinggi). Landing boleh memakai varian **CTA hero** yang lebih besar dengan efek bertema, tapi tetap jelas satu keluarga.
- Ikon arah hanya untuk CTA yang memang berpindah halaman di marketing, sebagai ikon dari set ikon (bukan karakter `→`), dan bergerak saat hover. Tombol aksi di aplikasi tidak memakai ikon arah.
- Tinggi minimal 44px di perangkat sentuh, fokus terlihat, state disabled tetap terbaca.

### Contoh sistem per arketipe

| Arketipe | Heading | Kicker / label | Tombol |
|---|---|---|---|
| ERP | garis ganda akuntansi di bawah kata kunci | nomor dokumen | solid seimbang, press turun 1px, "Tersimpan" + centang |
| Instansi | judul tegas + stempel/segel di samping | tanggal & nomor surat berbentuk cap | tajam solid, tanpa efek berlebihan |
| Edukasi | stabilo + coretan tangan | label berbentuk tab buku catatan | taktil bulat |
| F&B / hospitality | gambar dalam teks + serif italic | kategori berbentuk label menu | pill, isi warna menyapu |
| Event / kampanye | outline + solid, mask video di hero | tanggal & lokasi berbentuk tiket | besar, kontras tinggi, label bergulir |
| Fintech | kurva grafik halus di bawah kata kunci | angka nyata dengan sumber | inset highlight, ikon bergeser |
| Kreatif | variable font hidup + reveal per baris | nomor karya (urutan nyata) | outline tebal |

---

## 6C. Mobile: dirancang, bukan sekadar muat

Sebagian besar pengunjung landing page datang dari HP. Versi mobile harus **sama indah dan sama "wah"**-nya dengan desktop — dirancang sebagai komposisi sendiri, bukan versi desktop yang dipersempit sampai muat.

### Prinsip

- **Rancang dua komposisi.** Untuk setiap section penting, buat sketsa desktop **dan** mobile. Mobile bukan sekadar "kolom ditumpuk": urutan, ukuran, dan titik fokusnya boleh berbeda.
- **Konsep tetap sama, eksekusi disesuaikan.** Kapal udara di atas awan tetap ada di mobile — komposisinya vertikal, lapisannya lebih sedikit, gerakannya lebih ringan.
- **Satu hal per layar.** Di layar kecil, setiap viewport punya satu fokus yang jelas.
- **Jempol dulu.** Aksi utama berada di jangkauan jempol (sepertiga bawah layar) kalau memungkinkan.

### Breakpoint & ukuran yang diuji

| Lebar | Perangkat |
|---|---|
| 360px | Android kecil–menengah (paling umum di Indonesia) |
| 390–430px | iPhone dan Android besar |
| 768px | tablet potret |
| 1024px | tablet lanskap / laptop kecil |
| 1280px+ | desktop |

Uji juga **mode lanskap** di HP dan layar pendek (tinggi ±640px).

### Tipografi mobile

- Semua ukuran display memakai `clamp()` supaya mengecil dengan halus: misalnya `display-xl: clamp(40px, 11vw, 112px)`.
- Judul hero di 360px tetap besar dan berani (biasanya 40–52px), dipecah menjadi 2–4 baris yang enak dibaca — atur baris dengan `text-wrap: balance`.
- Body teks minimal 16px di mobile (mencegah zoom otomatis iOS pada input dan menjaga keterbacaan).
- Hiasan heading (6B) tetap ada, disesuaikan ukurannya; kalau hiasan mengganggu keterbacaan di layar kecil, pakai versi yang lebih sederhana.

### Hero di mobile

- **Video:** sediakan versi potret / crop khusus mobile (misalnya 720×1280) dan versi desktop terpisah, pilih lewat `<source media="...">` atau JavaScript. Ukuran target ≤ 2 MB di mobile.
- **Gambar:** pakai `<picture>` dengan art direction — crop yang berbeda untuk mobile, bukan gambar desktop yang mengecil. Atur titik fokus dengan `object-position`.
- **Tinggi:** pakai `100svh` / `100dvh` (bukan `100vh`) supaya tidak tertutup bar browser; sisakan sedikit konten section berikutnya agar terlihat bisa di-scroll.
- **Lapisan:** kurangi jumlah lapisan parallax (maksimal 2–3) dan jarak gerakannya.
- **3D / WebGL:** versi lebih ringan (resolusi render lebih kecil, partikel lebih sedikit), atau ganti dengan video/gambar pra-render kalau perangkat lemah.
- **Hemat data:** hormati `Save-Data` dan koneksi lambat — tampilkan poster statis yang tetap indah, putar video hanya kalau kondisi memungkinkan.

### Motion & interaksi di mobile

- Tidak ada hover di layar sentuh. Setiap efek hover harus punya padanan: state `:active` saat ditekan, atau efek yang terjadi saat elemen terlihat.
- Efek yang mengikuti kursor (parallax kursor, tilt) dimatikan di sentuh; ganti dengan respons scroll atau giroskop hanya kalau benar-benar menambah nilai dan ada izin.
- Momen scroll tetap ada, tapi lebih pendek jaraknya; sticky storytelling bisa berubah menjadi urutan visual → teks yang bergantian.
- Galeri horizontal memakai `scroll-snap`, dengan petunjuk visual bahwa bisa digeser (kartu berikutnya terlihat sebagian).
- Animasi tetap 60fps di HP menengah; kalau tidak, sederhanakan.

### Layout & navigasi mobile

- Padding sisi 16–24px; jarak antar-section 64–96px (lebih rapat dari desktop, tapi tetap lega).
- Menu mobile dirancang sebagai layar penuh yang indah (tipografi besar, transisi masuk yang halus, CTA di bawah), bukan daftar link polos.
- Boleh ada **CTA sticky di bawah** setelah hero lewat dari layar, kalau tujuan halaman sangat jelas — tidak menutupi konten penting, dan menghormati `env(safe-area-inset-bottom)`.
- Hormati safe area (notch, home indicator) dengan `env(safe-area-inset-*)`.
- Target sentuh minimal 44×44px, jarak antar-target cukup.

### Auth di mobile

- Form di atas fold, langsung bisa diisi; panel brand menjadi pita atau header bergambar di atas form, atau latar penuh di belakang form dengan scrim.
- Input memakai `type` dan `inputmode` yang tepat (`email`, `tel`, `numeric`) supaya keyboard yang muncul sesuai.
- Pastikan form tidak tertutup keyboard: tombol utama tetap terlihat atau mudah dijangkau saat keyboard terbuka.

### Aplikasi di mobile

- Tabel lebar: kolom pertama sticky dengan scroll horizontal, **atau** berubah menjadi daftar kartu yang menampilkan 2–4 kolom terpenting — tentukan per tabel.
- Navigasi menjadi bottom bar (maks. 5 item) atau drawer, sesuai jumlah modul.
- Aksi utama halaman bisa menjadi tombol yang tetap terlihat di bawah.
- Filter dan form panjang dibuka sebagai sheet dari bawah.

---

## 7. Landing page: kreatif dengan tujuan

Landing page adalah tempat tema berbicara paling lantang. Kreatif di sini bukan "menambah efek", tapi **punya konsep** — lalu setiap section, aset, dan gerakan melayani konsep itu.

### 7.0 Mandat kreatif

Untuk landing page, agent **wajib berambisi tinggi**. Target hasilnya: orang yang membuka halaman berhenti sejenak dan berkata "wah". Hasil yang aman, rapi, tapi biasa saja dianggap **belum selesai**.

**Standar "wow" — setiap landing page harus punya:**

1. **Satu adegan hero yang sinematik.** Ada kedalaman (minimal 3 lapisan: depan, tengah, latar), ada cahaya dan suasana (waktu, cuaca, arah cahaya yang konsisten), ada gerak yang hidup (video, parallax, objek melayang, atau produk yang bergerak). Contoh: kapal udara yang melayang pelan di atas lautan awan senja, lembah berkabut dengan cahaya pagi, kota malam dengan lampu yang menyala satu per satu, dokumen yang terbuka dan menyusun angka sendiri.
2. **Minimal dua momen scroll yang berkesan,** masing-masing berbeda tekniknya: misalnya sticky storytelling, gambar yang terungkap dengan mask, garis yang tergambar mengikuti scroll, objek yang berputar, atau transisi warna dari terang ke atmosfer gelap.
3. **Detail yang dipoles:** hover yang dirancang (bukan default), transisi masuk hero yang mulus (poster/blur placeholder, tanpa kedip), heading bertema (bagian 6B), dan ritme section yang bervariasi.

**Cara berpikir:**
- Mulai dari pertanyaan: *"Adegan apa yang paling menggambarkan dunia produk ini kalau dijadikan film pembuka 5 detik?"* Itu bahan hero.
- Riset dulu 5–10 situs terbaik di arketipe yang sama (misalnya di Awwwards, Godly, Siteinspire, Land-book). Catat teknik dan komposisinya. **Jangan menyalin** layout, aset, atau identitas mereka.
- Buat 2–3 konsep hero secara singkat (kalimat + sketsa ASCII), pilih yang paling kuat dan paling spesifik ke produk, lalu tulis alasannya di `THEME.md`.
- Komposisi seperti sinematografer: satu titik fokus, ruang negatif untuk teks, aturan sepertiga, perspektif atmosfer (lapisan jauh lebih pucat dan dingin), grading warna yang selaras palet.
- Uji di layar sungguhan. Kalau hasilnya terasa seperti template, ulangi — ganti konsep, bukan hanya warna.

**Ambisi tetap punya rem:** semua aturan aksesibilitas, performa (7.6), reduced motion, dan larangan (7.7) tetap berlaku. Wah yang membuat halaman lambat, tidak terbaca, atau membuat pusing bukan wah.

### 7.1 Mulai dari konsep

Tulis di `THEME.md` sebelum membuat layout:

- **Konsep dalam satu kalimat.** Contoh: "Laporan keuangan yang menyusun dirinya sendiri", "Pagi di kebun kopi Gayo", "Ruang kontrol yang tenang".
- **Metafora visual** yang diambil dari domain (lembar, peta, arsip, cahaya pagi, cetak biru, papan tulis).
- **Momen khas (signature moment):** satu hal yang akan diingat orang setelah menutup halaman.
- **Alur cerita halaman:** urutan section sebagai cerita — masalah → cara kerja → bukti → ajakan — bukan daftar fitur.

### 7.2 Pola hero

Pilih satu sesuai konsep dan arketipe. Jangan menggabungkan beberapa pola dalam satu hero.

| Pola | Seperti apa | Cocok untuk | Teknik |
|---|---|---|---|
| **Produk bergerak** | UI produk asli dirakit di depan mata: baris tabel muncul, angka terhitung, status berganti | SaaS, ERP, fintech | CSS/Motion, komponen asli (bukan gambar), 1.5–3 detik lalu diam |
| **Video sinematik** | video latar yang menunjukkan dunia produk: dapur, gudang, lapangan, kelas | F&B, travel, korporat, instansi | `<video autoplay muted loop playsinline poster>`, scrim untuk kontras teks, tombol jeda |
| **Kinetic typography** | judul raksasa yang bergerak, terpecah, atau berubah | kreatif, event, kampanye | split teks per kata/baris, satu kali saat masuk |
| **Adegan berlapis (parallax)** | ilustrasi/foto 2–4 lapis yang bergerak beda kecepatan saat scroll atau gerak kursor | edukasi, konsumen, travel | `transform` saja, perpindahan maks. 40–120px |
| **Objek interaktif** | objek 3D/kanvas yang bisa diputar atau bereaksi (kartu, perangkat, produk) | fintech, hardware, e-commerce | Three.js / react-three-fiber, Rive; model ringan, fallback gambar |
| **Editorial** | foto besar full-bleed + tipografi besar dengan komposisi asimetris | korporat, instansi, media, hospitality | gambar AVIF/WebP responsif, tanpa efek |
| **Demo langsung** | user bisa mencoba fitur inti di hero (kalkulator, pencarian, simulasi) | SaaS, fintech, edukasi | komponen asli dengan data contoh |
| **Scroll-scrubbed sequence** | adegan yang bergerak mengikuti scroll (produk berputar, dokumen terbuka) | launch, kampanye, produk premium | image sequence / video scrub / ScrollTrigger, ada fallback statis |

### 7.3 Pola section (alternatif dari deretan kartu)

- **Sticky storytelling** — teks di satu sisi tetap (sticky), visual di sisi lain berganti mengikuti langkah. Bagus untuk "cara kerja".
- **Horizontal scroll** — galeri karya, lokasi, atau langkah. Harus tetap bisa dipakai dengan keyboard dan touch.
- **Perbandingan sebelum/sesudah** — slider atau toggle yang menunjukkan perubahan nyata.
- **Tipografi besar sebagai section** — satu kalimat kuat di layar penuh, sebagai jeda ritme.
- **Full-bleed media** — foto/video selebar layar di antara section teks.
- **Komposisi asimetris & overlap** — gambar keluar grid, elemen saling menimpa dengan kedalaman yang disengaja.
- **Data yang hidup** — grafik atau angka dari data nyata, bergerak saat terlihat, dengan sumber.
- **Testimoni sebagai cerita** — satu kutipan besar dengan foto dan nama asli, bukan carousel enam kartu.
- **Interaktif kecil** — kalkulator harga, pemilih paket, pencarian contoh.
- **Bento grid** — hanya kalau setiap sel berisi tipe konten yang berbeda (video, angka, kutipan, UI). Bento dengan ikon + judul + teks di setiap sel adalah slop.

Ritme halaman: variasikan kepadatan dan skala — section lega diikuti section padat, terang diikuti gelap (warna atmosfer), teks diikuti media. Section yang semua tingginya sama dan semua isinya kartu terasa generik.

### 7.4 Layout

- Grid 12 kolom sebagai dasar, lalu **langgar dengan sengaja**: gambar yang keluar ke tepi layar, judul yang melintasi kolom, elemen yang menimpa batas section.
- Kontras skala yang berani: judul 96px di samping teks 16px lebih menarik daripada semuanya 24–40px.
- Ruang kosong adalah elemen desain. Jarak antar-section 96–160px di desktop.
- Rata kiri sebagai default; rata tengah hanya untuk momen pendek.

### 7.5 Aset

Aset adalah separuh dari kesan "indah". Semua aset dalam satu proyek mengikuti satu **arahan seni** yang ditulis di `THEME.md`.

#### 7.5.1 Ambil dari luar atau buat sendiri?

Agent memutuskan sendiri untuk setiap aset, dengan urutan ini:

```
Apakah konsep butuh dunia nyata yang spesifik dan fotorealistis
(tempat, orang, produk fisik, alam yang harus terlihat asli)?
│
├─ Ya ── User punya aset asli? ── Ya ──→ PAKAI ASET USER
│                                └─ Tidak ─→ CARI DI SUMBER BEBAS (7.5.2)
│                                             └─ tidak ada yang cocok/berkualitas
│                                                ─→ BUAT VERSI ILUSTRATIF SENDIRI
│                                                   + tulis brief aset untuk user
│
└─ Tidak (abstrak, atmosfer, ilustrasi, data, UI, pola, objek bergaya)
   ──→ BUAT SENDIRI (7.5.3) — default, karena selaras palet, ringan, dan bisa dianimasikan
```

**Pola hibrida sering menghasilkan wah yang paling unik:** footage dari luar + lapisan buatan sendiri di atasnya (scrim warna tema, grain, line-art SVG yang tergambar, objek ilustratif, tipografi besar). Dengan begitu footage stok tidak lagi terasa stok.

**Kriteria aset dari luar:**
- Lisensi jelas dan mengizinkan pemakaian komersial di web (cek di halaman aset itu sendiri, bukan hanya halaman umum situsnya).
- Relevan dan spesifik ke konsep — bukan "video bisnis" generik.
- Kualitas: minimal 1080p, stabil, pencahayaan bagus, tanpa watermark.
- Tanpa logo/brand yang terlihat dan tanpa orang yang bisa dikenali, kecuali ada izin (model release).
- Bisa di-grading ke palet tema (lewat overlay warna, `mix-blend-mode`, atau filter).
- **Diunduh dan di-host sendiri** (dikompres, dibuat poster), bukan hotlink.

**Catat setiap aset luar** di `ASSETS.md` di root proyek: nama file, URL sumber, pembuat, lisensi, tanggal unduh, dan modifikasi yang dilakukan.

**Kalau agent tidak bisa mengunduh** (jaringan dibatasi, atau tidak ada akses): buat versi buatan sendiri yang tetap indah sebagai pengganti, **dan** tulis brief aset untuk user — kata kunci pencarian, sumber yang disarankan, durasi, komposisi, suasana, warna, dan resolusi — lengkap dengan tempat file itu harus diletakkan. Jangan pernah menulis kode yang merujuk ke file yang belum ada seolah-olah sudah ada.

**Dilarang:** memakai aset dari situs lain yang tidak berlisensi bebas (shot Dribbble, aset situs Awwwards, gambar hasil Google), logo/brand pihak lain, atau foto tokoh publik.

#### 7.5.2 Sumber aset bebas

Lisensi bisa berubah dan beberapa situs mencampur lisensi per item. **Selalu baca lisensi di halaman item sebelum memakai.** Ringkasan per November 2026:

| Kebutuhan | Sumber | Lisensi (ringkas) | Catatan |
|---|---|---|---|
| Video & foto | **Pexels** | Pexels License: bebas untuk personal & komersial, tanpa atribusi | Pilihan pertama untuk footage alam, kota, suasana |
| Video, foto, ilustrasi | **Pixabay** | Content License: bebas, tanpa atribusi | Tidak boleh dijual apa adanya; konten dengan merek atau orang yang dikenali bisa butuh izin tambahan |
| Foto | **Unsplash** | Unsplash License: sangat luas, tanpa atribusi | Tidak boleh dikumpulkan untuk membuat layanan serupa; kalau lewat API, atribusi **wajib** |
| Video | **Mixkit** | Per klip: *Free License* (boleh komersial) atau *Restricted License* (hanya personal) | Pakai hanya klip berlisensi Free |
| Video untuk latar web | **Coverr** | Coverr License: boleh komersial | Sebagian koleksinya kini hasil AI — cek apakah sesuai kebutuhan |
| HDRI, tekstur, model 3D | **Poly Haven** | CC0 (public domain) | Ideal untuk adegan Three.js: langit HDRI, tekstur realistis |
| Material/tekstur PBR | **ambientCG** | CC0 | |
| Aset 3D bergaya / low-poly | **Kenney** | CC0 | Cocok untuk adegan ilustratif |
| Ikon | **Lucide** (ISC), **Phosphor** (MIT), **Tabler** (MIT) | open source | Pilih satu set per proyek |
| Font | **Google Fonts**, **Fontsource**, **Fontshare** | umumnya OFL / lisensi gratis masing-masing | Cek lisensi tiap family |
| Animasi vektor | **LottieFiles**, **Rive Community** | berbeda per animasi | Cek lisensi per file |

#### 7.5.3 Membuat aset sendiri (SVG, CSS, Canvas, WebGL)

Aset buatan sendiri bukan pilihan kelas dua — kalau dikerjakan dengan serius, justru inilah yang membuat halaman terasa unik. Katalog teknik:

| Teknik | Hasil | Cara |
|---|---|---|
| **Langit & atmosfer prosedural** | langit senja/pagi/malam berlapis, awan yang bergerak pelan | gradien berlapis dari token `atmos-*`, awan SVG dengan `feTurbulence` + `feDisplacementMap`, lapisan bergerak dengan kecepatan berbeda |
| **Lanskap berlapis** | gunung, bukit, hutan, gedung kota, ombak sebagai siluet 3–5 lapis | path SVG, warna dari ramp (lapisan jauh lebih pucat), parallax saat scroll |
| **Objek ilustratif hero** | kapal udara, balon udara, kapal laut, kereta, burung, pesawat kertas | SVG buatan sendiri dengan detail (baling-baling berputar, bendera berkibar), animasi melayang (bobbing) + parallax |
| **Garis yang tergambar** | line-art produk, peta, rute perjalanan, cetak biru yang terbentuk saat scroll | `stroke-dasharray` / `stroke-dashoffset` terikat ke scroll |
| **Air & cairan** | ombak, riak, kopi yang dituang | path SVG beranimasi, atau shader |
| **Shader WebGL** | permukaan yang mengalir, kabut, cahaya, distorsi gambar saat hover, terrain | GLSL dengan noise; warna dari palet tema, **bukan** blob gradien ungu |
| **Adegan 3D** | objek produk yang bisa diputar, diorama bertema | Three.js / react-three-fiber; model dari Poly Haven / Kenney atau dibangun dari primitive; HDRI untuk cahaya |
| **Partikel bermakna** | daun berguguran, salju, kunang-kunang, butiran kopi, kertas beterbangan, gelembung | Canvas 2D, jumlah terbatas, diambil dari domain — **bukan** jaringan titik yang menyambung |
| **Mask & clip** | gambar terungkap dari bentuk tertentu, teks berisi video | `clip-path`, `mask-image`, animasi terikat scroll |
| **Kinetic typography** | huruf yang tersusun, terpecah, berubah weight | split per kata/huruf, variable font |
| **UI produk hidup** | dashboard/dokumen yang merakit dirinya | komponen asli dengan data contoh realistis |
| **Tekstur & grain** | kesan film/kertas yang halus | SVG noise overlay dengan opacity rendah, pola domain |
| **Transisi halaman** | perpindahan halus antar-halaman/section | View Transitions API (dengan fallback) |
| **CSS 3D** | dokumen yang terbuka, kartu yang berputar, buku | `perspective`, `transform-style: preserve-3d` |

Aturan untuk aset buatan sendiri:
- Warna **hanya** dari token tema; tidak ada warna baru.
- Satu gaya ilustrasi untuk seluruh proyek (ketebalan garis, tingkat detail, bentuk sudut).
- Detail itu penting: objek ilustratif yang "wah" punya bayangan, highlight, dan bagian yang bergerak — bukan bentuk datar seadanya.
- SVG dioptimalkan (SVGO), animasi memakai `transform`/`opacity`, Canvas/WebGL berhenti saat tidak terlihat (`IntersectionObserver`) dan saat tab tidak aktif.
- Selalu ada versi statis yang tetap indah untuk reduced motion dan perangkat lemah.

#### 7.5.4 Aturan per jenis aset

**Foto**
- Prioritas: foto asli produk/tempat/orang → foto yang dipesan khusus → stok yang dikurasi ketat.
- Satu perlakuan untuk semua foto: grading warna yang selaras palet, duotone, atau grain halus.
- Dilarang: stok generik (jabat tangan, orang menunjuk layar, tim tertawa di depan laptop).

**Gambar hasil AI**
- Boleh untuk latar, tekstur, dan suasana, **bukan** untuk menggambarkan orang, tempat, atau produk nyata seolah-olah asli.
- Wajib satu gaya konsisten dan diberi perlakuan warna yang sama dengan foto lain. Buang yang memiliki ciri khas AI (kilau plastik, detail meleleh, komposisi simetris berlebihan).

**Video**
- Pendek (6–15 detik), loop mulus, tanpa audio, 1080p, H.264 MP4 + WebM/AV1, target ≤ 4 MB untuk hero.
- Selalu ada `poster` (frame pertama yang bagus) — ini juga yang tampil saat reduced motion.
- Video yang bergerak > 5 detik wajib punya tombol jeda (WCAG 2.2.2).
- Video di bawah fold dimuat lazy.

**Ilustrasi dan grafik**
- Satu gaya untuk seluruh proyek (garis, flat, isometrik, tekstur — pilih satu).
- Warna hanya dari palet tema.
- Pola dan tekstur diambil dari domain: garis buku besar, kisi cetak biru, kontur peta, serat kertas.

**Ikon**
- Satu set (misalnya Lucide, Phosphor, Tabler), satu stroke width, satu ukuran dasar.
- Ikon dipakai kalau membantu mengenali, bukan untuk mengisi slot.

**Format & performa**
- Gambar: AVIF/WebP dengan `srcset`, `width`/`height` eksplisit (mencegah CLS), `loading="lazy"` di bawah fold, `fetchpriority="high"` untuk gambar hero.
- 3D: model terkompres (glTF + Draco/Meshopt), ≤ 1–2 MB, dimuat setelah konten utama.

### 7.6 Motion di marketing

**Level ekspresi** (ditetapkan di `THEME.md`):

| Level | Yang boleh |
|---|---|
| 1 — Tenang | feedback interaksi saja, tanpa animasi masuk |
| 2 — Terarah | satu momen hero + maks. 2 momen scroll yang menjelaskan konten |
| 3 — Ekspresif | hero beranimasi/video + parallax ringan + sticky storytelling + transisi section |
| 4 — Sinematik | scroll-scrubbed sequence, kinetic typography, WebGL — tetap dengan fallback penuh |

**Aturan koreografi**
- Satu hero moment yang terorkestrasi (≤ 1.2 detik untuk teks, produk boleh sampai 3 detik), lalu diam.
- Setiap momen scroll terikat ke konten: sesuatu muncul **karena** sedang dijelaskan.
- **Dilarang:** fade-and-slide-up yang sama di setiap section. Kalau satu section memakai reveal, section berikutnya tidak.
- Parallax: hanya `transform`, 2–4 lapis, perpindahan wajar; dimatikan di reduced motion dan boleh dimatikan di perangkat lemah.
- **Tidak ada scroll-jacking**: scroll tetap terasa native. Smooth scroll (misalnya Lenis) opsional dan harus tetap menghormati keyboard, anchor link, dan reduced motion.
- Animasikan hanya `transform` dan `opacity`. Tidak ada layout shift.

**Teknik** — pilih satu library motion per proyek:
- CSS scroll-driven animations (`animation-timeline: view()`) untuk efek sederhana — cek dukungan browser dan sediakan fallback statis.
- Motion (motion.dev, untuk React) atau GSAP + ScrollTrigger untuk koreografi.
- Rive atau Lottie untuk animasi vektor; Three.js / react-three-fiber untuk 3D, hanya kalau konsepnya butuh.

**Reduced motion**
`prefers-reduced-motion: reduce` → video diganti poster, parallax mati, sequence menjadi gambar akhir, reveal menjadi tampil langsung. Halaman tetap utuh dan indah tanpa motion.

**Anggaran performa**
LCP < 2.5 detik, CLS < 0.1, INP < 200ms di perangkat menengah. Kalau efek merusak angka ini, efeknya yang dikorbankan.

### 7.7 Ciri landing page generik (dilarang)

- Blob gradien, orb bercahaya, mesh gradient sebagai latar.
- Jaringan partikel / garis yang menyambung di latar.
- Teks dengan gradient ungu, atau kata di judul yang diwarnai aksen tanpa sistem. Hiasan heading hanya dari perlakuan yang dipilih di `THEME.md` (bagian 6B).
- Efek mengetik (typewriter) di headline.
- Cahaya yang mengikuti kursor di setiap kartu.
- Dashboard palsu berisi grafik tanpa makna sebagai hero.
- "Trusted by" dengan logo palsu, atau marquee logo yang berjalan terus.
- Tiga kartu fitur dengan ikon dalam lingkaran berwarna lembut.
- Statistik tanpa sumber ("10.000+ pengguna puas", "99,9% uptime").
- Bentuk 3D abstrak (torus, bola kaca) yang tidak terkait produk.
- Foto orang hasil AI yang dipakai seolah-olah pelanggan asli.
- Eyebrow huruf kapital di atas setiap judul, penomoran 01/02/03 yang bukan urutan, karakter `→` di setiap tombol.

---

## 8. Halaman auth

Auth adalah pintu pertama ke produk. Harus **cepat dipakai, terasa aman, dan indah** — jembatan antara landing yang ekspresif dan aplikasi yang tenang.

### 8.1 Halaman yang termasuk

Masuk, daftar, lupa kata sandi, atur ulang kata sandi, verifikasi email, kode OTP / 2FA, undangan tim, sesi berakhir, dan keluar. Semuanya memakai layout dan komponen yang sama.

### 8.2 Pola layout (pilih sesuai arketipe)

| Pola | Seperti apa | Cocok untuk |
|---|---|---|
| **Split** | form 400–480px di satu sisi, panel brand di sisi lain (40–60% lebar) | SaaS, fintech, korporat, edukasi |
| **Lembar di atas latar tematik** | form di tengah, di atas latar berpola domain yang halus (kisi, kontur, tekstur) | ERP, tools internal |
| **Full-bleed media** | foto/video atmosfer penuh layar, form di atas panel solid | hospitality, travel, kreatif |
| **Institusional** | logo dan nama instansi jelas, form, informasi resmi dan kontak helpdesk | instansi, pemerintahan, militer |

Di mobile, panel brand menyusut menjadi pita/header kecil atau hilang; form selalu di atas fold.

### 8.3 Panel brand: isi yang bermakna

Panel brand bukan tempat slogan kosong. Isi dengan salah satu:

- Visual produk asli yang bergerak pelan (ambient), sesuai level ekspresi auth.
- Foto atau video atmosfer dari dunia produk, dengan perlakuan warna tema.
- Informasi yang berguna: pengumuman sistem, jadwal pemeliharaan, periode aktif, rilis terbaru.
- Satu kutipan pelanggan asli dengan nama dan perusahaan.
- Ilustrasi berlapis dengan parallax halus mengikuti kursor (level 3+), mati di reduced motion.

### 8.4 Aturan form

- Judul spesifik: "Masuk ke Lembar", bukan "Welcome back 👋" atau "Sign in to your account".
- Label di atas field; atribut `autocomplete` yang benar: `email` / `username`, `current-password`, `new-password`, `one-time-code`.
- Tombol lihat kata sandi (dengan `aria-label` dan `aria-pressed`) dan peringatan Caps Lock.
- Tombol utama lebar penuh di form, label kata kerja: "Masuk", "Buat akun", "Kirim tautan atur ulang".
- Loading: tombol `disabled`, label tetap, spinner kecil; jangan menghapus isi form saat gagal.
- Error yang jelas tapi aman: "Email atau kata sandi tidak cocok." — tidak membocorkan apakah akun ada.
- Pembatasan percobaan dijelaskan: "Terlalu banyak percobaan. Coba lagi dalam 5 menit."
- Daftar: syarat kata sandi tampil sebagai checklist langsung saat mengetik, bukan error setelah submit.
- OTP: 6 kotak (atau satu input dengan pemisah visual), mendukung tempel kode, `inputmode="numeric"`, `autocomplete="one-time-code"`, hitung mundur kirim ulang.
- SSO: hanya penyedia yang benar-benar didukung (biasanya 1–2), di atas atau di bawah form dengan pemisah "atau".
- Tautan sekunder (lupa kata sandi, daftar) jelas tapi tidak bersaing dengan tombol utama.
- Fokus otomatis ke field pertama; Enter mengirim form.

### 8.5 Motion di auth

- Satu momen masuk yang halus untuk form (≤ 400ms).
- Panel brand boleh punya gerakan ambient pelan (video, parallax halus) dengan tombol jeda kalau > 5 detik.
- Feedback: field error bergetar halus sekali (atau tidak sama sekali), sukses berpindah ke halaman berikutnya dengan transisi singkat.
- Semua mati di reduced motion.

### 8.6 Ciri auth generik (dilarang)

- Kartu glassmorphism di atas gradient ungu/biru atau blob berwarna.
- Ilustrasi orang dengan laptop / gembok raksasa / perisai centang.
- "Welcome back 👋", "Let's get started 🚀".
- Lima tombol login sosial yang tidak dipakai.
- Placeholder sebagai pengganti label.
- Panel brand berisi slogan generik ("Manage your business smarter").

---

## 9. Halaman aplikasi

Aplikasi selalu di level ekspresi 1. Karakter datang dari palet, font, bentuk, dan ketelitian detail.

### Komponen (nilai dari token)

**Tombol** — Primary (`primary`/`on-primary`), Secondary (`surface` + `border-strong`), Ghost, Danger (`danger-solid`). Tinggi 32 / 36 / 44px. Label kata kerja + objek. Satu primary per area.

**Input** — tinggi 36–40px, border `border-strong`, fokus border `primary` + ring `primary-soft`. Label di atas, error di bawah. Field nominal rata kanan dengan `tabular-nums`.

**Panel** — `surface`, border `border`, radius `lg`, tanpa bayangan. Tidak semua konten harus dibungkus panel.

**Tabel** — komponen utama aplikasi data. Header `sunken`, sentence case, header sticky. Baris 44px (normal) / 36px (rapat). Angka rata kanan + `tabular-nums`. Hover `sunken`, terpilih `primary-soft`. Aksi baris yang sering tampil langsung, sisanya di menu `⋯`.

**Badge status** — latar `*-soft`, teks warna status. Peta status tetap di seluruh aplikasi dan ditulis di `THEME.md`.

**Navigasi** — sidebar menyatu dengan `canvas` (bukan kolom gelap terpisah, kecuali tema memutuskan lain dengan alasan). Item aktif jelas tanpa bergantung pada warna saja.

**Modal / drawer / toast** — satu-satunya pemakai `shadow-pop` / `shadow-modal`. Toast error tidak hilang otomatis.

**Empty / loading / error** — empty: judul + satu kalimat + aksi. Loading: skeleton berbentuk konten, hanya kalau > 300ms. Error: apa yang terjadi + cara memperbaiki.

### Aturan khusus aplikasi data (ERP, admin, dashboard)

- Desain tabel dan form lebih dulu, widget belakangan.
- Kelompokkan field sesuai dokumen kertas yang dikenal user, bukan struktur database.
- Form panjang punya bar aksi (Simpan / Batal) yang tetap terlihat.
- Keyboard-first: Tab berurutan logis, `Ctrl+S` menyimpan, `Esc` menutup.
- Aksi yang tidak bisa dibatalkan minta konfirmasi yang menyebut objek dan dampaknya: "Posting 12 jurnal ke buku besar? Jurnal yang sudah diposting tidak bisa diubah."
- Dashboard dimulai dari pertanyaan user. Angka tanpa pembanding jarang berguna.

---

## 10. Copy (teks di UI)

- Ditulis dari sudut pandang user, dengan istilah domain mereka.
- Kalimat aktif, sentence case, tanpa basa-basi atau bahasa iklan ("Supercharge", "Seamless", "Kelola bisnis Anda dengan mudah dan efisien").
- Tombol menyebut apa yang terjadi, konsisten sepanjang alur: "Posting jurnal" → toast "Jurnal diposting" → badge "Diposting".
- Error menjelaskan apa yang terjadi dan cara memperbaikinya, tidak minta maaf, tidak samar.
- Empty state adalah ajakan bertindak.
- Landing: headline spesifik tentang apa yang dilakukan produk, bukan janji abstrak. Tidak ada statistik tanpa sumber; yang belum ada ditulis sebagai placeholder `[ANGKA]`.
- Satu bahasa per layar.

---

## 11. Daftar larangan universal

Berlaku di semua halaman, kecuali brief memintanya secara eksplisit (tulis alasannya):

- Konten dipotong jadi kartu identik dengan radius dan bayangan sama.
- Deretan kartu KPI sebagai pembuka default dashboard.
- Label HURUF KAPITAL dengan tracking lebar (eyebrow) di atas judul — gunakan kicker bertema (bagian 6B) bila perlu konteks.
- Kata di headline diberi warna/italic/gradient tanpa sistem — hiasan heading hanya dari perlakuan yang dipilih di `THEME.md`, maksimal satu heading berhias per layar.
- Penomoran `01 / 02 / 03` untuk konten yang bukan urutan.
- Meta `A · B · C`, label `KATA — potongan`, karakter `→` di akhir tombol.
- Font monospace untuk label data sebagai gaya.
- Emoji di UI.
- Ikon dalam lingkaran/kotak berwarna di atas setiap fitur.
- Fade-and-slide-up di setiap section; kartu yang naik saat hover.
- Data contoh terlalu rapi (John Doe, Rp 1.234.567, "+12,5%").
- Palet default dari bagian 3.5.

---

## 12. Standar kualitas minimum

- [ ] Indah di mobile, bukan sekadar muat (bagian 6C): diuji di 360, 390–430, 768, 1024, dan 1280px+, termasuk lanskap HP.
- [ ] Hero mobile memakai aset yang di-crop/dirender khusus mobile dan tinggi `svh`/`dvh`.
- [ ] Setiap efek hover punya padanan di layar sentuh.
- [ ] Fokus keyboard terlihat di semua elemen interaktif; semua aksi bisa dilakukan dengan keyboard.
- [ ] `prefers-reduced-motion` dihormati: halaman tetap utuh tanpa motion.
- [ ] Kontras sesuai tabel di `THEME.md`, termasuk teks di atas foto/video.
- [ ] Media bergerak > 5 detik punya tombol jeda.
- [ ] Ikon tanpa label punya `aria-label` dan tooltip.
- [ ] State loading, kosong, error, dan sukses sudah didesain.
- [ ] Core Web Vitals: LCP < 2.5s, CLS < 0.1, INP < 200ms.
- [ ] Teks panjang, angka besar, dan data kosong tidak merusak layout.

---

## 13. Proses & checklist

**Proses untuk setiap halaman**

1. **Rencanakan** — tujuan layar, konten/data, aksi utama, wireframe ASCII; untuk landing: konsep, pola hero, alur cerita section.
2. **Cek terhadap `THEME.md` dan dokumen ini** — apakah setiap pilihan bisa dijelaskan dari klasifikasi proyek? Tanyakan: *"Kalau prompt-nya mirip untuk produk lain, apakah hasilnya akan sama?"* Kalau ya, revisi bagian itu.
3. **Bangun** dengan token dan komponen yang ada.
4. **Lihat hasilnya** di browser: light dan dark, desktop dan mobile (360px dan 390–430px), dengan dan tanpa reduced motion. Nilai versi mobile dengan standar yang sama dengan desktop: apakah tetap "wah"?
5. **Buang satu hal** yang tidak perlu.

**Checklist sebelum merge**

- [ ] `THEME.md` ada, terisi, dan halaman ini hanya memakai tokennya.
- [ ] Level ekspresi halaman sesuai tabel bagian 6.
- [ ] Heading, kicker, dan tombol memakai sistem yang dipilih di `THEME.md` (bagian 6B); maksimal satu heading berhias per layar.
- [ ] Tidak ada item dari daftar larangan (bagian 7.7, 8.6, 11), atau alasannya tertulis di PR.
- [ ] Aset mengikuti arahan seni di `THEME.md`; setiap aset luar tercatat di `ASSETS.md` dengan lisensinya.
- [ ] Landing page memenuhi standar "wow" (bagian 7.0): adegan hero sinematik, minimal dua momen scroll, detail yang dipoles — **di desktop dan di mobile**.
- [ ] Copy sudah dicek terhadap bagian 10.
- [ ] Standar kualitas minimum (bagian 12) terpenuhi.