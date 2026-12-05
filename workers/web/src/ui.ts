const css = `
  :root {
    --canvas: #FBF9F5;
    --surface: #FFFFFF;
    --sunken: #F2EFE9;
    --border: #E9E3DA;
    --border-strong: #CFC6BA;
    --text: #1E2733;
    --text-muted: #5A6472;
    --text-subtle: #8B93A1;
    --text-inverse: #FFFFFF;
    --primary: #E6532E;
    --primary-hover: #D0431F;
    --primary-soft: #FDEBE3;
    --on-primary: #FFFFFF;
    --secondary: #2E86C1;
    --secondary-soft: #E4F0FA;
    --success: #1E9E5A;
    --success-soft: #E6F6ED;
    --danger: #C63D3D;
    --danger-soft: #FBE8E8;
    --danger-solid: #B02E2E;
    --warning-soft: #FCF1DE;
    --radius-sm: 8px;
    --radius-md: 12px;
    --radius-lg: 16px;
    --radius-xl: 22px;
    --radius-full: 999px;
    --shadow-pop: 0 8px 24px rgba(31,39,51,.08);
    --shadow-modal: 0 16px 48px rgba(31,39,51,.16);
    --ease: cubic-bezier(.2,.8,.2,1);
    --font: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  }

  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    font-family: var(--font);
    background:
      radial-gradient(rgba(31,39,51,.05) 1px, transparent 1px) 0 0 / 22px 22px,
      var(--canvas);
    color: var(--text);
    font-size: 15px;
    line-height: 1.5;
    min-height: 100vh;
  }

  header {
    position: sticky; top: 0; z-index: 10;
    display: flex; align-items: center; justify-content: space-between;
    padding: 14px 26px;
    background: rgba(255,255,255,.9);
    backdrop-filter: blur(8px);
    border-bottom: 1px solid var(--border);
  }
  .brand { display: flex; align-items: center; gap: 12px; }
  .brand .logo { width: 38px; height: 38px; }
  .brand .wordmark { font-size: 20px; font-weight: 800; letter-spacing: -0.02em; }
  .brand .wordmark b { color: var(--primary); }
  .brand .tagline { font-size: 12px; color: var(--text-subtle); margin-left: 2px; }
  .status-pill {
    display: inline-flex; align-items: center; gap: 7px;
    font-size: 12px; font-weight: 600; color: var(--success);
    background: var(--success-soft);
    border-radius: var(--radius-full); padding: 6px 12px;
  }
  .status-pill .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--success); }

  main {
    display: grid; grid-template-columns: 340px 1fr; gap: 22px;
    padding: 24px 26px; max-width: 1240px; margin: 0 auto;
  }
  @media (max-width: 860px) { main { grid-template-columns: 1fr; padding: 16px; } }

  .panel {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-pop);
    padding: 18px;
  }
  .panel h2 { margin: 0 0 4px; font-size: 15px; font-weight: 700; }
  .panel .hint { font-size: 12px; color: var(--text-subtle); margin: 0 0 14px; }

  .field { margin-bottom: 12px; }
  .field label { display: block; font-size: 12px; font-weight: 600; color: var(--text-muted); margin-bottom: 5px; }
  .field input, .field select {
    width: 100%; padding: 10px 12px; font: inherit; font-size: 14px;
    border: 1px solid var(--border-strong); border-radius: var(--radius-md);
    background: var(--surface); color: var(--text);
    transition: border-color var(--ease) 120ms, box-shadow var(--ease) 120ms;
  }
  .field input:focus, .field select:focus {
    outline: none; border-color: var(--primary);
    box-shadow: 0 0 0 3px var(--primary-soft);
  }
  .compose {
    display: flex; align-items: stretch;
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-md);
    background: var(--surface);
    overflow: hidden;
    margin-bottom: 14px;
    transition: border-color var(--ease) 120ms, box-shadow var(--ease) 120ms;
  }
  .compose:focus-within {
    border-color: var(--primary);
    box-shadow: 0 0 0 3px var(--primary-soft);
  }
  .compose input {
    flex: 1 1 55%; min-width: 0; width: 55%;
    border: none; padding: 11px 12px; font: inherit; font-size: 14px;
    background: transparent; color: var(--text);
  }
  .compose input:focus { outline: none; }
  .compose .at {
    align-self: center; flex: 0 0 auto;
    color: var(--text-subtle); font-weight: 700; font-size: 15px;
    padding: 0 2px;
  }
  .compose select {
    flex: 1 1 45%; min-width: 0; width: 45%;
    border: none; border-left: 1px solid var(--border);
    padding: 11px 30px 11px 12px; font: inherit; font-size: 13px;
    background: var(--sunken); color: var(--text);
    appearance: none; -webkit-appearance: none; cursor: pointer;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%235A6472' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
    background-repeat: no-repeat; background-position: right 10px center;
  }
  .compose select:focus { outline: none; }

  .btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    border: none; cursor: pointer; font: inherit; font-weight: 700;
    padding: 10px 18px; border-radius: var(--radius-full);
    background: linear-gradient(180deg, #EF6A3F 0%, var(--primary) 100%);
    color: var(--on-primary);
    box-shadow: inset 0 1px 0 rgba(255,255,255,.25), 0 4px 12px rgba(230,83,46,.28);
    transition: transform var(--ease) 120ms, box-shadow var(--ease) 120ms;
  }
  .btn:hover { transform: translateY(-1px); box-shadow: inset 0 1px 0 rgba(255,255,255,.25), 0 8px 18px rgba(230,83,46,.32); }
  .btn:active { transform: scale(.98); }
  .btn.full { width: 100%; }
  .btn.ghost {
    background: var(--surface); color: var(--text); box-shadow: none;
    border: 1px solid var(--border-strong);
  }
  .btn.ghost:hover { background: var(--sunken); }

  .msg { font-size: 13px; margin-top: 10px; min-height: 18px; }
  .msg.ok { color: var(--success); }
  .msg.err { color: var(--danger); }

  .alias-list { display: flex; flex-direction: column; gap: 8px; margin-top: 4px; }
  .alias-item {
    display: flex; align-items: center; gap: 8px;
    padding: 10px 12px; border: 1px solid var(--border); border-radius: var(--radius-md);
    background: var(--surface); cursor: pointer;
    transition: border-color var(--ease) 120ms, background var(--ease) 120ms;
  }
  .alias-item:hover { border-color: var(--primary); background: var(--primary-soft); }
  .alias-item .addr { flex: 1; font-size: 13px; font-weight: 600; word-break: break-all; }
  .alias-item .del { border: none; background: none; cursor: pointer; color: var(--text-subtle); padding: 4px; border-radius: 6px; }
  .alias-item .del:hover { color: var(--danger); background: var(--danger-soft); }

  .domain-list { display: flex; flex-direction: column; gap: 10px; margin-top: 4px; }
  .domain-item {
    border: 1px solid var(--border); border-radius: var(--radius-md);
    background: var(--surface); padding: 10px 12px;
  }
  .domain-item .row { display: flex; align-items: center; gap: 8px; }
  .domain-item .name { flex: 1; font-size: 13px; font-weight: 700; word-break: break-all; }
  .chip { display: inline-flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: var(--radius-full); white-space: nowrap; }
  .chip .dot { width: 6px; height: 6px; border-radius: 50%; }
  .chip.active { color: var(--success); background: var(--success-soft); }
  .chip.active .dot { background: var(--success); }
  .chip.pending { color: #A05E00; background: var(--warning-soft); }
  .chip.pending .dot { background: #C97A0A; }
  .ns-box { margin-top: 10px; }
  .ns-box .label { font-size: 11px; color: var(--text-muted); margin-bottom: 4px; }
  .ns-box .ns-line {
    display: flex; align-items: center; gap: 8px;
    background: var(--sunken); border: 1px solid var(--border);
    border-radius: 8px; padding: 6px 10px; font-size: 12px;
    font-family: ui-monospace, "SF Mono", monospace;
  }
  .ns-box .ns-line .ns-values { flex: 1; word-break: break-all; }
  .link-btn { border: none; background: none; color: var(--secondary); cursor: pointer; font-size: 12px; font-weight: 600; padding: 2px 6px; border-radius: 6px; }
  .link-btn:hover { background: var(--secondary-soft); }
  .domain-item .del { border: none; background: none; cursor: pointer; color: var(--text-subtle); padding: 2px 6px; border-radius: 6px; font-size: 13px; }
  .domain-item .del:hover { color: var(--danger); background: var(--danger-soft); }

  .inbox-head { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 12px; }
  .inbox-head .title { font-size: 18px; font-weight: 800; letter-spacing: -0.01em; }
  .inbox-head .address {
    font-family: ui-monospace, "SF Mono", monospace; font-size: 13px;
    color: var(--secondary); background: var(--secondary-soft);
    padding: 4px 12px; border-radius: var(--radius-full);
    word-break: break-all;
  }
  .open-row { display: flex; gap: 8px; margin-bottom: 16px; }
  .open-row input {
    flex: 1; min-width: 0; padding: 11px 14px; font: inherit; font-size: 14px;
    border: 1px solid var(--border-strong); border-radius: var(--radius-md);
    background: var(--surface); color: var(--text);
    transition: border-color var(--ease) 120ms, box-shadow var(--ease) 120ms;
  }
  .open-row input:focus { outline: none; border-color: var(--primary); box-shadow: 0 0 0 3px var(--primary-soft); }
  .open-row .btn { flex: 0 0 auto; }

  .email-list { display: flex; flex-direction: column; gap: 10px; }
  .email-item {
    padding: 12px 14px; border: 1px solid var(--border); border-radius: var(--radius-md);
    background: var(--surface); cursor: pointer;
    transition: border-color var(--ease) 120ms, transform var(--ease) 120ms;
  }
  .email-item:hover { border-color: var(--secondary); transform: translateY(-1px); }
  .email-item .top { display: flex; align-items: center; gap: 10px; }
  .email-item .from { font-weight: 700; font-size: 14px; }
  .email-item .date { margin-left: auto; font-size: 12px; color: var(--text-subtle); white-space: nowrap; }
  .email-item .subject { font-size: 14px; color: var(--text); margin-top: 2px; }
  .email-item .snippet { font-size: 13px; color: var(--text-muted); margin-top: 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

  .empty {
    text-align: center; padding: 46px 20px; color: var(--text-muted);
  }
  .empty .icon { width: 54px; height: 54px; margin: 0 auto 12px; color: var(--text-subtle); }
  .empty .title { font-weight: 700; color: var(--text); margin-bottom: 4px; }
  .empty .sub { font-size: 13px; }

  .detail { margin-top: 18px; border-top: 1px solid var(--border); padding-top: 16px; }
  .detail .detail-head { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
  .detail .detail-head h3 { margin: 0; font-size: 18px; letter-spacing: -0.01em; flex: 1; }
  .detail h3 { margin: 0 0 10px; font-size: 18px; letter-spacing: -0.01em; }
  .icon-btn {
    display: inline-flex; align-items: center; justify-content: center;
    width: 30px; height: 30px; border: 1px solid var(--border-strong);
    border-radius: 8px; background: var(--surface); color: var(--text-muted);
    cursor: pointer; font-size: 16px; line-height: 1;
    transition: background var(--ease) 120ms, color var(--ease) 120ms;
  }
  .icon-btn:hover { background: var(--danger-soft); color: var(--danger); border-color: var(--danger); }
  .detail .meta { display: flex; flex-wrap: wrap; gap: 16px; font-size: 13px; color: var(--text-muted); margin-bottom: 12px; }
  .detail .meta b { color: var(--text); font-weight: 600; }
  .detail .body {
    white-space: pre-wrap; word-break: break-word;
    background: var(--sunken); border: 1px solid var(--border);
    border-radius: var(--radius-md); padding: 14px; font-size: 14px; line-height: 1.6;
    max-height: 55vh; overflow: auto;
  }
  .detail .body-html {
    width: 100%; min-height: 260px; border: 1px solid var(--border);
    border-radius: var(--radius-md); background: #FFFFFF;
  }
  .divider { border: none; border-top: 1px solid var(--border); margin: 16px 0; }
`;

const logo = `
<svg class="logo" viewBox="0 0 40 40" fill="none" aria-hidden="true">
  <rect x="2" y="7" width="36" height="26" rx="6" fill="#FDEBE3" stroke="#E6532E" stroke-width="2"/>
  <path d="M3 9l17 12L37 9" stroke="#E6532E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="28" cy="26" r="8" fill="#FFFFFF" stroke="#E6532E" stroke-width="2"/>
  <path d="M24 26h8M28 22v8" stroke="#E6532E" stroke-width="1.6" stroke-linecap="round" transform="rotate(45 28 26)"/>
</svg>`;

const emptyEnvelope = `
<svg class="icon" viewBox="0 0 64 64" fill="none" aria-hidden="true">
  <rect x="6" y="14" width="52" height="36" rx="8" fill="#F2EFE9" stroke="#CFC6BA" stroke-width="2"/>
  <path d="M7 18l25 18 25-18" stroke="#CFC6BA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

export const appHtml = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>sxmail — inbox domain kamu</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>${css}</style>
</head>
<body>
<header>
  <div class="brand">
    ${logo}
    <div>
      <div class="wordmark">sx<b>mail</b></div>
      <div class="tagline">inbox dari domain kamu</div>
    </div>
  </div>
  <span class="status-pill"><span class="dot"></span>disinkronkan tiap 5 detik</span>
</header>

<main>
  <aside>
    <div class="panel">
      <h2>Buat alamat baru</h2>
      <p class="hint">Username bebas, email apa pun @ domain kamu akan diterima.</p>
      <div class="compose">
        <input id="alias-user" placeholder="nama-bebas" autocomplete="off" spellcheck="false">
        <span class="at">@</span>
        <select id="domain-select"></select>
      </div>
      <button class="btn full" id="btn-create">Buat alamat</button>
      <div class="msg" id="alias-msg"></div>
    </div>

    <div class="panel" style="margin-top:18px">
      <h2>Kelola domain</h2>
      <p class="hint">Tambah domain punyamu, arahkan NS ke Cloudflare.</p>
      <div class="compose" style="margin-bottom:10px">
        <input id="new-domain" placeholder="contoh: domainku.com" autocomplete="off" spellcheck="false" style="flex:1">
        <button class="btn" id="btn-add-domain" style="border-radius:0;margin:0">Tambah</button>
      </div>
      <div class="msg" id="domain-msg"></div>
      <div class="domain-list" id="domain-list"></div>
    </div>

    <div class="panel" style="margin-top:18px">
      <h2>Alias tersimpan</h2>
      <p class="hint">Klik untuk membuka inboxnya.</p>
      <div class="alias-list" id="alias-list"></div>
    </div>
  </aside>

  <section class="panel">
    <div class="inbox-head">
      <span class="title">Inbox</span>
      <span class="address" id="inbox-address">belum dipilih</span>
      <button class="btn ghost" id="btn-refresh" style="margin-left:auto">&#x21bb; Sinkron</button>
    </div>
    <div class="open-row">
      <input id="inbox-address-input" placeholder="ketik alamat, mis. bebas@dalban.my.id" autocomplete="off" spellcheck="false">
      <button class="btn ghost" id="btn-open">Buka</button>
    </div>

    <div class="email-list" id="email-list">
      <div class="empty">
        ${emptyEnvelope}
        <div class="title">Belum ada email</div>
        <div class="sub">Buat alamat lalu kirim email ke sana, atau ketik alamat di atas.</div>
      </div>
    </div>

    <div class="detail" id="email-detail" style="display:none"></div>
  </section>
</main>

<script>
var state = { domains: [], aliases: [], current: null, timer: null };

function el(tag, attrs, kids) {
  var n = document.createElement(tag);
  if (attrs) {
    Object.keys(attrs).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'class') n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
  }
  (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
  return n;
}

async function req(path, opts) {
  var res = await fetch(path, opts);
  var data = await res.json().catch(function () { return {}; });
  if (!res.ok) throw new Error(data.error || 'Terjadi kesalahan');
  return data;
}

function fmtDate(iso) {
  if (!iso) return '';
  var d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

async function loadDomains() {
  try {
    var data = await req('/api/domains');
    state.domains = data.domains;
  } catch (e) { state.domains = []; }
  var sel = document.getElementById('domain-select');
  sel.innerHTML = '';
  var usable = state.domains.filter(function (d) { return d.email_enabled; });
  usable.forEach(function (d) { sel.appendChild(el('option', { value: d.name, text: d.name })); });
  if (usable.length === 0) sel.appendChild(el('option', { value: '', text: '(belum ada domain aktif)' }));
  renderDomains();
}

function renderDomains() {
  var box = document.getElementById('domain-list');
  box.innerHTML = '';
  if (state.domains.length === 0) {
    box.appendChild(el('div', { class: 'hint', text: 'Belum ada domain.' }));
    return;
  }
  state.domains.forEach(function (d) {
    var item = el('div', { class: 'domain-item' });
    var row = el('div', { class: 'row' });
    row.appendChild(el('span', { class: 'name', text: d.name }));
    var chip = el('span', { class: 'chip ' + (d.email_enabled ? 'active' : 'pending') });
    chip.appendChild(el('span', { class: 'dot' }));
    chip.appendChild(el('span', { text: d.email_enabled ? 'Aktif' : 'Menunggu NS' }));
    row.appendChild(chip);
    var del = el('button', { class: 'del', text: '\u2715' });
    del.title = 'Hapus domain';
    del.onclick = function () { return delDomain(d); };
    row.appendChild(del);
    item.appendChild(row);
    if (!d.email_enabled && d.name_servers && d.name_servers.length) {
      var ns = el('div', { class: 'ns-box' });
      ns.appendChild(el('div', { class: 'label', text: 'Arahkan nameserver di provider domain kamu ke:' }));
      var line = el('div', { class: 'ns-line' });
      line.appendChild(el('span', { class: 'ns-values', text: d.name_servers.join('  ') }));
      var copy = el('button', { class: 'link-btn', text: 'Salin' });
      copy.onclick = function () { return copyNs(d); };
      line.appendChild(copy);
      ns.appendChild(line);
      item.appendChild(ns);
    }
    box.appendChild(item);
  });
}

async function copyNs(d) {
  var text = d.name_servers.join('\n');
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    var ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); document.body.removeChild(ta);
  }
  var msg = document.getElementById('domain-msg');
  msg.textContent = 'Nameserver disalin.';
  msg.className = 'msg ok';
  setTimeout(function () { msg.textContent = ''; }, 3000);
}

async function addDomain() {
  var input = document.getElementById('new-domain');
  var name = input.value.trim().toLowerCase();
  var msg = document.getElementById('domain-msg');
  var btn = document.getElementById('btn-add-domain');
  msg.className = 'msg'; msg.textContent = '';
  if (!name) { msg.textContent = 'Isi nama domain.'; msg.className = 'msg err'; return; }
  btn.disabled = true; btn.textContent = '...';
  try {
    var r = await req('/api/domains', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: name }) });
    input.value = '';
    msg.textContent = 'Domain ditambahkan. Arahkan NS lalu tunggu aktif.';
    msg.className = 'msg ok';
    loadDomains();
  } catch (e) {
    msg.textContent = e.message; msg.className = 'msg err';
  } finally {
    btn.disabled = false; btn.textContent = 'Tambah';
  }
}

async function delDomain(d) {
  if (!confirm('Hapus domain ' + d.name + ' dari sxmail & Cloudflare?')) return;
  await req('/api/domains', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: d.name }) });
  loadDomains();
}

async function loadAliases() {
  try {
    var data = await req('/api/aliases');
    state.aliases = data.aliases;
  } catch (e) { state.aliases = []; }
  renderAliases();
}

function renderAliases() {
  var box = document.getElementById('alias-list');
  box.innerHTML = '';
  if (state.aliases.length === 0) {
    box.appendChild(el('div', { class: 'hint', text: 'Belum ada alias.' }));
    return;
  }
  state.aliases.forEach(function (a) {
    var item = el('div', { class: 'alias-item' });
    item.appendChild(el('span', { class: 'addr', text: a.address }));
    var del = el('button', { class: 'del', text: '\u2715' });
    del.title = 'Hapus';
    del.onclick = function (ev) { ev.stopPropagation(); return delAlias(a); };
    item.appendChild(del);
    item.onclick = function () { return selectAddress(a.address); };
    box.appendChild(item);
  });
}

async function delAlias(a) {
  if (!confirm('Hapus ' + a.address + '?')) return;
  await req('/api/aliases', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ user: a.user, domain: a.domain }) });
  loadAliases();
}

async function createAlias() {
  var user = document.getElementById('alias-user').value.trim().toLowerCase();
  var domain = document.getElementById('domain-select').value;
  var msg = document.getElementById('alias-msg');
  var btn = document.getElementById('btn-create');
  msg.className = 'msg'; msg.textContent = '';
  if (!user || !domain) { msg.textContent = 'Isi username dan pilih domain.'; msg.className = 'msg err'; return; }
  btn.disabled = true; btn.textContent = 'Menyimpan...';
  try {
    var r = await req('/api/aliases', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ user: user, domain: domain }) });
    document.getElementById('alias-user').value = '';
    msg.textContent = 'Alamat ' + r.alias.address + ' dibuat.';
    msg.className = 'msg ok';
    loadAliases();
    selectAddress(r.alias.address);
  } catch (e) {
    msg.textContent = e.message; msg.className = 'msg err';
  } finally {
    btn.disabled = false; btn.textContent = 'Buat alamat';
  }
}

function selectAddress(address) {
  state.current = address;
  document.getElementById('inbox-address').textContent = address;
  document.getElementById('inbox-address-input').value = address;
  closeDetail();
  refreshInbox();
  startPolling();
}

function startPolling() {
  if (state.timer) clearInterval(state.timer);
  state.timer = setInterval(refreshInbox, 5000);
}

async function refreshInbox() {
  if (!state.current) return;
  var box = document.getElementById('email-list');
  try {
    var data = await req('/api/inbox?to=' + encodeURIComponent(state.current));
    renderEmails(data.emails);
  } catch (e) {
    box.innerHTML = '';
    box.appendChild(el('div', { class: 'empty', text: 'Gagal memuat inbox.' }));
  }
}

function renderEmails(emails) {
  var box = document.getElementById('email-list');
  box.innerHTML = '';
  if (emails.length === 0) {
    var e = el('div', { class: 'empty' });
    e.appendChild(el('div', { class: 'title', text: 'Belum ada email' }));
    e.appendChild(el('div', { class: 'sub', text: 'Kirim email ke ' + (state.current || 'alamat ini') + ' dan emailnya muncul di sini.' }));
    box.appendChild(e);
    return;
  }
  emails.forEach(function (m) {
    var item = el('div', { class: 'email-item' });
    var top = el('div', { class: 'top' });
    top.appendChild(el('span', { class: 'from', text: m.from || '(tanpa pengirim)' }));
    top.appendChild(el('span', { class: 'date', text: fmtDate(m.received_at) }));
    item.appendChild(top);
    item.appendChild(el('div', { class: 'subject', text: m.subject || '(tanpa judul)' }));
    item.appendChild(el('div', { class: 'snippet', text: (m.text || '').replace(/\\s+/g, ' ').slice(0, 120) }));
    item.onclick = function () { return viewEmail(m.key); };
    box.appendChild(item);
  });
}

function closeDetail() {
  var detail = document.getElementById('email-detail');
  detail.style.display = 'none';
  detail.innerHTML = '';
}

async function viewEmail(key) {
  var detail = document.getElementById('email-detail');
  try {
    var data = await req('/api/email?key=' + encodeURIComponent(key));
    var e = data.email;
    detail.innerHTML = '';
    detail.style.display = '';

    var head = el('div', { class: 'detail-head' });
    head.appendChild(el('h3', { text: e.subject || '(tanpa judul)' }));
    var close = el('button', { class: 'icon-btn', text: '\u00d7' });
    close.title = 'Tutup';
    close.setAttribute('aria-label', 'Tutup detail');
    close.onclick = closeDetail;
    head.appendChild(close);
    detail.appendChild(head);

    var meta = el('div', { class: 'meta' });
    meta.appendChild(el('span', { text: 'Dari: ' }));
    meta.appendChild(el('b', { text: e.from || '' }));
    meta.appendChild(el('span', { text: 'Ke: ' + (e.to || '') }));
    meta.appendChild(el('span', { text: 'Tanggal: ' + fmtDate(e.date || e.received_at) }));
    detail.appendChild(meta);

    if (e.html) {
      var frame = document.createElement('iframe');
      frame.className = 'body-html';
      frame.setAttribute('sandbox', '');
      frame.setAttribute('srcdoc', e.html);
      frame.setAttribute('title', 'Isi email');
      detail.appendChild(frame);
    } else if (e.text) {
      detail.appendChild(el('div', { class: 'body', text: e.text }));
    } else {
      detail.appendChild(el('div', { class: 'body', text: '(tidak ada isi)' }));
    }
  } catch (err) {
    detail.style.display = '';
    detail.innerHTML = '';
    detail.appendChild(el('div', { class: 'empty', text: 'Gagal memuat email.' }));
  }
}

window.addEventListener('DOMContentLoaded', function () {
  loadDomains();
  loadAliases();
  document.getElementById('btn-create').onclick = createAlias;
  document.getElementById('btn-add-domain').onclick = addDomain;
  document.getElementById('new-domain').addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter') { document.getElementById('btn-add-domain').click(); }
  });
  document.getElementById('btn-open').onclick = function () {
    var v = document.getElementById('inbox-address-input').value.trim().toLowerCase();
    if (v) selectAddress(v);
  };
  document.getElementById('btn-refresh').onclick = function () {
    if (!state.current) return;
    refreshInbox();
    var pill = document.querySelector('.status-pill');
    if (pill) { pill.style.transition = 'none'; }
  };
  document.getElementById('inbox-address-input').addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter') { document.getElementById('btn-open').click(); }
  });
  setInterval(function () { loadDomains(); }, 30000);
});
</script>
</body>
</html>`;
