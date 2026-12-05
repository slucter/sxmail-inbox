const css = `
  * { box-sizing: border-box; }
  body { font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; margin: 0; background: #0f172a; color: #e2e8f0; }
  a { color: #38bdf8; }
  .muted { color: #94a3b8; font-size: 13px; }
  .login-card { max-width: 360px; margin: 12vh auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 28px; }
  .login-card h1 { margin: 0 0 16px; font-size: 22px; }
  .login-card input { width: 100%; padding: 10px 12px; border-radius: 8px; border: 1px solid #334155; background: #0f172a; color: #e2e8f0; margin-bottom: 12px; }
  .login-card button { width: 100%; padding: 10px; border-radius: 8px; border: none; background: #2563eb; color: #fff; font-weight: 600; cursor: pointer; }
  header { display: flex; align-items: center; justify-content: space-between; padding: 14px 22px; background: #1e293b; border-bottom: 1px solid #334155; }
  header h1 { margin: 0; font-size: 18px; }
  main { display: grid; grid-template-columns: 340px 1fr; gap: 18px; padding: 18px 22px; }
  @media (max-width: 800px) { main { grid-template-columns: 1fr; } }
  .panel { background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 16px; }
  .panel h2 { margin: 0 0 12px; font-size: 15px; color: #cbd5e1; }
  .field { margin-bottom: 10px; }
  .field label { display: block; font-size: 12px; color: #94a3b8; margin-bottom: 4px; }
  .field input, .field select { width: 100%; padding: 8px 10px; border-radius: 8px; border: 1px solid #334155; background: #0f172a; color: #e2e8f0; }
  .btn { padding: 8px 14px; border-radius: 8px; border: none; background: #2563eb; color: #fff; font-weight: 600; cursor: pointer; }
  .btn-sm { padding: 4px 10px; font-size: 12px; border-radius: 6px; border: 1px solid #334155; background: #0f172a; color: #e2e8f0; cursor: pointer; }
  .danger { color: #fca5a5; border-color: #7f1d1d; }
  .row { display: flex; align-items: center; gap: 8px; padding: 6px 0; border-bottom: 1px solid #1f2937; }
  .row .addr { flex: 1; font-family: ui-monospace, monospace; font-size: 13px; }
  .email-item { padding: 10px; border: 1px solid #334155; border-radius: 8px; margin-bottom: 8px; cursor: pointer; }
  .email-item:hover { background: #1f2937; }
  .e-from { font-size: 12px; color: #94a3b8; }
  .e-subject { font-weight: 600; }
  .e-date { font-size: 11px; color: #64748b; }
  .body { white-space: pre-wrap; background: #0f172a; border: 1px solid #334155; border-radius: 8px; padding: 12px; font-size: 13px; max-height: 60vh; overflow: auto; }
  .meta { font-size: 13px; color: #cbd5e1; margin-bottom: 4px; }
  #email-detail h3 { margin: 0 0 8px; }
`;

export const loginHtml = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>sxmail</title>
<style>${css}</style>
</head>
<body>
<div class="login-card">
  <h1>sxmail</h1>
  <form id="login-form">
    <input type="password" id="password" placeholder="Password" autocomplete="current-password" autofocus>
    <button type="submit">Masuk</button>
    <div id="login-msg" class="muted"></div>
  </form>
</div>
<script>
document.getElementById('login-form').onsubmit = async function (e) {
  e.preventDefault();
  var p = document.getElementById('password').value;
  var msg = document.getElementById('login-msg');
  var res = await fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: p }) });
  if (res.ok) { window.location.href = '/'; }
  else { msg.textContent = 'Password salah'; }
};
</script>
</body>
</html>`;

export const appHtml = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>sxmail</title>
<style>${css}</style>
</head>
<body>
<header>
  <h1>sxmail</h1>
  <button class="btn-sm" id="btn-logout">Keluar</button>
</header>
<main>
  <div>
    <div class="panel">
      <h2>Buat email baru</h2>
      <div class="field">
        <label>Username</label>
        <input id="alias-user" placeholder="nama-bebas" autocomplete="off">
      </div>
      <div class="field">
        <label>Domain</label>
        <select id="domain-select"></select>
      </div>
      <button class="btn" id="btn-create">Buat email</button>
      <div id="alias-msg" class="muted"></div>
    </div>
    <div class="panel">
      <h2>Alias tersimpan</h2>
      <div id="alias-list"></div>
    </div>
  </div>
  <div class="panel">
    <h2>Inbox</h2>
    <div class="field">
      <label>Alamat (wildcard: nama apa pun @ domain)</label>
      <input id="inbox-address" placeholder="contoh: bebas@dalban.my.id" autocomplete="off">
    </div>
    <button class="btn" id="btn-open">Lihat inbox</button>
    <h2 id="inbox-title" style="margin-top:16px">Inbox</h2>
    <div id="email-list"><div class="muted">Pilih alamat untuk melihat email masuk.</div></div>
    <hr style="border-color:#334155;margin:16px 0">
    <div id="email-detail"></div>
  </div>
</main>
<script>
var api = { domains: [], aliases: [] };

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
  if (res.status === 401) { window.location.href = '/'; throw new Error('unauthorized'); }
  var data = await res.json();
  if (!res.ok) throw new Error(data.error || 'error');
  return data;
}

async function loadDomains() {
  var data = await req('/api/domains');
  api.domains = data.domains;
  var sel = document.getElementById('domain-select');
  sel.innerHTML = '';
  api.domains.forEach(function (d) { sel.appendChild(el('option', { value: d, text: d })); });
  if (api.domains.length === 0) sel.appendChild(el('option', { value: '', text: '(tidak ada domain)' }));
}

async function loadAliases() {
  var data = await req('/api/aliases');
  api.aliases = data.aliases;
  renderAliases();
}

function renderAliases() {
  var box = document.getElementById('alias-list');
  box.innerHTML = '';
  if (api.aliases.length === 0) { box.appendChild(el('div', { class: 'muted', text: 'Belum ada alias.' })); return; }
  api.aliases.forEach(function (a) {
    var row = el('div', { class: 'row' });
    row.appendChild(el('span', { class: 'addr', text: a.address }));
    var open = el('button', { class: 'btn-sm', text: 'Inbox' });
    open.onclick = function () { document.getElementById('inbox-address').value = a.address; return openInbox(a.address); };
    var del = el('button', { class: 'btn-sm danger', text: 'Hapus' });
    del.onclick = function () { return delAlias(a); };
    row.appendChild(open);
    row.appendChild(del);
    box.appendChild(row);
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
  msg.textContent = '';
  if (!user || !domain) { msg.textContent = 'Isi username dan pilih domain.'; return; }
  try {
    var r = await req('/api/aliases', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ user: user, domain: domain }) });
    document.getElementById('alias-user').value = '';
    msg.textContent = 'Dibuat: ' + r.alias.address;
    loadAliases();
  } catch (e) { msg.textContent = e.message; }
}

async function openInbox(address) {
  var listBox = document.getElementById('email-list');
  document.getElementById('inbox-title').textContent = 'Inbox: ' + address;
  listBox.innerHTML = '';
  listBox.appendChild(el('div', { class: 'muted', text: 'Memuat...' }));
  try {
    var data = await req('/api/inbox?to=' + encodeURIComponent(address));
    renderEmails(data.emails);
  } catch (e) {
    listBox.innerHTML = '';
    listBox.appendChild(el('div', { class: 'muted', text: 'Gagal memuat inbox.' }));
  }
}

function renderEmails(emails) {
  var listBox = document.getElementById('email-list');
  listBox.innerHTML = '';
  if (emails.length === 0) { listBox.appendChild(el('div', { class: 'muted', text: 'Belum ada email.' })); return; }
  emails.forEach(function (e) {
    var item = el('div', { class: 'email-item' });
    item.appendChild(el('div', { class: 'e-from', text: e.from || '(tanpa pengirim)' }));
    item.appendChild(el('div', { class: 'e-subject', text: e.subject || '(tanpa judul)' }));
    item.appendChild(el('div', { class: 'e-date', text: e.received_at }));
    item.onclick = function () { return viewEmail(e.key); };
    listBox.appendChild(item);
  });
}

async function viewEmail(key) {
  var detail = document.getElementById('email-detail');
  try {
    var data = await req('/api/email?key=' + encodeURIComponent(key));
    var e = data.email;
    detail.innerHTML = '';
    detail.appendChild(el('h3', { text: e.subject || '(tanpa judul)' }));
    detail.appendChild(el('div', { class: 'meta', text: 'Dari: ' + (e.from || '') }));
    detail.appendChild(el('div', { class: 'meta', text: 'Ke: ' + (e.to || '') }));
    detail.appendChild(el('div', { class: 'meta', text: 'Tanggal: ' + (e.date || e.received_at || '') }));
    detail.appendChild(el('pre', { class: 'body', text: e.text || '(tidak ada isi teks)' }));
  } catch (err) {
    detail.innerHTML = '';
    detail.appendChild(el('div', { class: 'muted', text: 'Gagal memuat email.' }));
  }
}

async function logout() {
  await req('/api/logout', { method: 'POST' });
  window.location.href = '/';
}

window.addEventListener('DOMContentLoaded', function () {
  loadDomains();
  loadAliases();
  document.getElementById('btn-create').onclick = createAlias;
  document.getElementById('btn-open').onclick = function () {
    var v = document.getElementById('inbox-address').value.trim().toLowerCase();
    if (v) openInbox(v);
  };
  document.getElementById('btn-logout').onclick = logout;
});
</script>
</body>
</html>`;
