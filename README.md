# sxmail

Web inbox email pribadi dari domain milik sendiri, dibangun di atas Cloudflare
Email Routing + Email Workers. Buka web, pilih domain, buat alias email dengan
username bebas (`apa-saja@domain.com`), lalu baca email yang masuk ke inbox.
Alamat apa pun (`*@domain`) diterima karena catch-all diarahkan ke Worker.

## Cara kerja

1. Email masuk ke `*@<domain>` → MX Cloudflare → Email Routing catch-all →
   action `worker` = `sxmail-email-inbox`.
2. Worker email mem-parse (from/to/subject/date/isi) lalu menyimpan ke Workers
   KV (key `email:<to>:<ts>:<uuid>`).
3. Worker web (Hono) menyajikan UI + API: login, daftar domain, buat alias,
   dan baca inbox dari KV.

## Struktur

```
workers/email-inbox/   Worker penangkap email (email handler → KV)
workers/web/           Web app (Hono: UI + API + auth) → KV yang sama
```

## Setup & deploy

Prasyarat: Node 20+, akun Cloudflare, token API dengan permission
Workers Scripts (Edit), Workers KV Storage (Edit), Email Routing Rules/Addresses
(Edit), Zone/DNS (Read).

```bash
npm install

# buat KV namespace lalu isi id-nya di kedua wrangler.toml
npx wrangler kv namespace create INBOX

# deploy worker email (penangkap)
npm run deploy:email

# deploy worker web + set secret
npm run deploy:web
npx wrangler secret bulk secrets.json   # format {"CF_API_TOKEN":"...","APP_PASSWORD":"..."}
```

Lalu aktifkan Email Routing dan arahkan catch-all ke worker `sxmail-email-inbox`
di dashboard Cloudflare (Email → Email Routing) atau via API:

```
POST /zones/<zone_id>/email/routing/enable
PUT  /zones/<zone_id>/email/routing/rules/catch_all
     { "matchers":[{"type":"all"}],
       "actions":[{"type":"worker","value":["sxmail-email-inbox"]}],
       "enabled":true, "name":"main" }
```

## Akses web

- Dev lokal: `npm run dev:web`
- Produksi: custom domain yang dipasang ke worker `sxmail-web` (mis.
  `https://sxmail.dalban.my.id`). Catatan: `*.workers.dev` bisa diblokir ISP
  tertentu, jadi pakai custom domain.

Login memakai password yang di-set sebagai secret Workers `APP_PASSWORD`.

---

# Agent Harness

Kerangka kerja pengembangan berbantuan AI agent. Salin seluruh isi folder ini ke
akar projek mana pun, dan agent apa pun yang kamu pakai — Claude Code, Cursor,
Copilot, Kilo, Windsurf — akan bekerja dengan aturan, prosedur, dan konteks yang
sama.

Masalah yang diselesaikan: AI agent tidak mengingat apa pun antar-session. Ganti
session, ganti model, atau ganti vendor, dan semua konteks hilang. Harness ini
memindahkan konteks itu dari ingatan agent ke **file yang ikut repo**.

---

## Cara memasang ke projek

Cukup satu perintah, dengan folder tujuan sebagai argumen:

```powershell
# Windows / PowerShell
.\install.ps1 D:\kerja\projek-saya
```

```bash
# Git Bash, macOS, Linux
bash install.sh ~/kerja/projek-saya
```

Installer menyalin seluruh isi harness ke folder tujuan (dibuat otomatis kalau
belum ada), lalu langsung menjalankan bootstrap di sana — memasang hook git
pengaman rahasia, melindungi `.gitignore`, dan menyiapkan skill.

**File yang sudah ada di tujuan tidak disentuh.** Kalau projek kamu sudah punya
`README.md` atau `.gitignore` sendiri, keduanya dilewati dan dilaporkan di akhir
supaya kamu bisa gabungkan manual. Khusus `.gitignore`, bootstrap tetap
menambahkan pola pelindung rahasia ke file yang sudah ada tanpa menimpanya.

Opsi yang tersedia:

| Opsi | Kegunaan |
|---|---|
| `--force` / `-Force` | Timpa file yang sudah ada di tujuan |
| `--no-bootstrap` / `-NoBootstrap` | Salin saja, jangan jalankan bootstrap |
| `--dry-run` / `-DryRun` | Tampilkan apa yang akan terjadi, tanpa menulis apa pun |

Kalau kamu lebih suka menyalin manual, salin seluruh isi folder ini (termasuk
file tersembunyi) lalu jalankan `bash .agent/scripts/bootstrap.sh` dari akar
projek.

Setelah terpasang, buka projek dengan AI agent kamu dan jalankan:

- **`/projek-baru`** kalau projeknya mulai dari nol
- **`/peta`** kalau kodenya sudah ada

---

## Prosedur yang tersedia

**Kamu tidak perlu mengetik `/nama-skill`.** Agent mengenali sendiri dari
kalimatmu prosedur mana yang berlaku, lalu menjalankannya. Mengetik manual tetap
bisa, dan mengalahkan deteksi otomatis.

| Perintah | Dipicu ketika kamu… |
|---|---|
| `/lanjut` | membuka session, bilang "lanjut", "kemarin sampai mana" |
| `/projek-baru` | menjelaskan projek atau ide baru |
| `/perbaiki` | melaporkan sesuatu rusak, **dengan** pesan error jelas |
| `/debug-bot` | melaporkan bot bermasalah **tanpa** error jelas — hasil salah, kosong, berhenti sendiri |
| `/recon` | menjelaskan target automasi: situs, API, platform, polanya |
| `/amankan` | menyebut keamanan, celah, audit, hardening |
| `/simpan-rahasia` | menyebut kredensial apa pun |
| `/handoff` | bilang "sudah dulu", "simpan", "besok lanjut" |
| `/tinjau` | minta tinjauan kode |
| `/git-flow` | menyebut commit, push, branch, merge |
| `/peta` | mengubah struktur projek |
| `/kerjakan` | bilang "kerjakan", "jalankan rencananya" — eksekusi bertahap mandiri |
| `/loop` | minta sesuatu dipantau berulang: CI, deploy, log bot |
| `/keputusan` | mengambil keputusan arsitektur |

Empat jalan **sendiri tanpa diminta**: `/lanjut` di awal session,
`/simpan-rahasia` begitu kredensial disebut, `/keputusan` saat keputusan
arsitektur diambil, `/peta` saat struktur berubah.

Tabel pemicu lengkap ada di `.agent/rules/05-pemicu-skill.md`.

---

## Untuk projek bot / automation

Harness ini tidak hanya untuk web dan aplikasi. Bot, scraper, automation, dan
*scheduled job* punya cara gagal yang berbeda — dan ditangani terpisah.

**Masalahnya beda.** Aplikasi biasa melempar *exception* dengan *stack trace*
yang menunjuk barisnya. Bot sering jalan terus tanpa error tapi hasilnya salah,
berhenti tanpa jejak, atau rusak karena **target di luar kode** yang berubah.

**`/recon`** — kamu jelaskan targetnya (situs, API, platform chat, bursa), agent
memetakan polanya jadi model tertulis di `.agent/context/TARGET-*.md`: alur
normal, bentuk data, rate limit, pola kegagalan, bagian yang rapuh, dan apa yang
masih dugaan. Session berikutnya tidak perlu kamu jelaskan ulang.

**`/debug-bot`** — untuk kegagalan tanpa *stack trace*. Memasang titik observasi
di tiap batas tahap, merekam alur nyata, membandingkan jumlah data tahap demi
tahap sampai ketemu tahap pertama yang menyimpang. Lalu memisahkan: yang rusak
kodenya, atau targetnya yang berubah.

**`.agent/rules/40-bot.md`** — aturan penulisan kode bot: kegagalan harus
berisik (bukan `except: pass`), validasi hasil bukan cuma ketiadaan error,
*timeout* di semua operasi jaringan, retry bertahap dan terbatas, state tahan
restart, log jumlah di tiap tahap, dan menghormati target.

---

## Bagaimana kontinuitas bekerja

Masalahnya ada tiga, dan semuanya terjadi tanpa peringatan: session berakhir,
konteks ter-*compact* di tengah percakapan panjang, atau session terputus
mendadak. Dalam ketiganya, yang selamat hanya apa yang sudah ditulis ke file.

**`WORKING-STATE.md`** — status kerja saat ini. Diperbarui setiap kali satu
langkah berarti selesai, bukan di akhir session. **Ini penyelamat saat konteks
habis atau ter-compact** — agent membacanya dan langsung tahu posisi persisnya.

**`REPO-MAP.md`** — peta arsitektur. Agent baru membacanya dan langsung paham
bentuk projek tanpa menjelajah ratusan file. Bagian paling berharga: *aturan tak
tertulis* dan *area rawan*.

**`JOURNAL.md`** — jurnal session. Tiap session ditutup dengan catatan: apa yang
selesai, apa yang menggantung, jalan buntu apa yang sudah dicoba, langkah
berikutnya apa.

**`decisions/`** — catatan keputusan arsitektur (ADR). Menyimpan **alasan** di
balik keputusan, supaya agent berikutnya tidak membongkar keputusan lama yang
tampak aneh tapi sebenarnya punya sebab.

### Yang membuatnya otomatis

| Mekanisme | Cara kerja | Jalan di |
|---|---|---|
| `muat-konteks.sh` | Satu perintah mencetak seluruh konteks projek | semua agent |
| `simpan-konteks.sh` | Merekam kondisi sekarang ke jurnal | semua agent |
| Hook `post-commit` | Dokumen konteks ikut tersimpan tiap commit kode | semua agent (git) |
| Hook `SessionStart` | Konteks disuntik otomatis di awal session | Claude Code |
| Hook `PreCompact` | Agent diingatkan menyimpan status sebelum diringkas | Claude Code |

Tiga yang pertama adalah skrip shell dan git hook biasa — jalan di Claude Code,
Cursor, Kilo, OpenCode, Windsurf, Copilot, Aider, model apa pun. Dua terakhir
memanfaatkan fitur Claude Code untuk pengalaman yang lebih mulus, tapi bukan
syarat.

### Git otomatis dari nol

Kalau folder projek belum pernah di-`git init`, bootstrap membuatnya sendiri
(branch `main`) dan langsung membuat commit awal. Tanpa remote, alur berjalan
**lokal saja** — commit rutin, tanpa mencoba push yang pasti gagal.

Begitu kamu menambahkan remote (`git remote add origin <url>`), agent otomatis
beralih ke mode penuh: commit, push, dan merge berjalan sendiri. Seluruh riwayat
lokal ikut terdorong, tidak ada yang hilang.

---

## Bagaimana kredensial disimpan

Dua file dengan pembagian tegas:

| File | Isi | Git |
|---|---|---|
| `.env` | Nilai asli: password, key, token | tidak pernah di-commit |
| `.env.example` | Katalog: nama, kegunaan, host, format — tanpa nilai | di-commit |

Katalog itu yang membuat agent *paham* akses apa yang tersedia tanpa kamu
menjelaskan ulang tiap session. `.env` yang membuat agent *bisa memakai*.

Tiga lapis pelindung: `.gitignore`, hook `pre-commit` yang memblokir file dan
pola kunci yang tampak asli, dan aturan agent untuk memeriksa `git status`
sebelum tiap commit.

Kalau suatu saat repo jadi publik, pindahkan nilainya ke luar — caranya ada di
`.agent/rules/20-secrets.md`.

---

## Struktur

```
.agent/                     SUMBER KEBENARAN
├── rules/                  aturan yang mengikat agent
│   ├── 00-core.md          aturan inti
│   ├── 05-pemicu-skill.md  deteksi otomatis skill dari prompt
│   ├── 10-git.md           alur git (auto-init, lokal & remote)
│   ├── 20-secrets.md       penanganan rahasia
│   ├── 30-konteks.md       menjaga konteks tidak hilang
│   └── 40-bot.md           aturan bot & automation
├── skills/                 prosedur (/projek-baru, /perbaiki, dll)
├── context/                pengetahuan tentang projek ini
│   ├── REPO-MAP.md         peta arsitektur
│   ├── WORKING-STATE.md    status kerja — penyelamat saat konteks habis
│   ├── TARGET-*.md         model target eksternal (bot/automation)
│   ├── JOURNAL.md          jurnal session
│   ├── PLAN.md             rencana (dibuat /projek-baru)
│   └── decisions/          ADR
├── memory/                 preferensi & fakta lintas-session
├── templates/              cetakan ADR & jurnal
└── scripts/                bootstrap, muat&simpan konteks, verifikasi, hook git

AGENTS.md                   adapter — Cursor, Copilot, Windsurf, Aider
CLAUDE.md                   adapter — Claude Code
.claude/skills/             skill Claude Code (disalin dari .agent/skills/)
.cursor/rules/              adapter — Cursor
.kilo/rules.md              adapter — Kilo
.opencode/AGENTS.md         adapter — OpenCode
.windsurf/rules/            adapter — Windsurf
.github/copilot-*.md        adapter — GitHub Copilot

.env                        nilai rahasia (TIDAK di-commit)
.env.example                katalog kredensial (di-commit)
```

Semua adapter menunjuk ke `.agent/`. Kalau kamu ganti agent, isi `.agent/` tetap
berlaku.

---

## Mengubah harness

Edit di `.agent/` — itu sumber kebenaran. Setelah mengubah skill:

```bash
bash .agent/scripts/sync-skills.sh
```

Skrip itu menyalin ulang ke `.claude/skills/` dan membersihkan skill yang
sumbernya sudah dihapus.

---

## Pengaturan yang berlaku

Harness ini dikonfigurasi dengan pilihan berikut (bisa diubah di
`.agent/rules/`):

- **Git otomatis** — commit, branch, push, merge jalan tanpa bertanya.
  Konfirmasi tetap wajib untuk `push --force`, `reset --hard`, dan hapus branch,
  karena ketiganya tidak bisa dibatalkan.
- **Rahasia di `.env` dalam repo**, dilindungi gitignore + hook pre-commit.
- **Bahasa** — komunikasi Bahasa Indonesia, kode dan pesan commit Bahasa Inggris.
