// ---------- shared building blocks ----------
const AV = { EX: '#8764b8', YO: '#6b4fbb', DT: '#ff5a1f' };
const mac = (parent, title, w, h, inner, bar = true, dark = false) => {
  const barCss = dark
    ? 'background:#2b2c2f;border-bottom:1px solid rgba(255,255,255,.08);color:#d4d4d8'
    : 'background:#ececec;border-bottom:1px solid #d9d9d9;color:#4a4a4a';
  const m = el('div', dark ? 'mw dark abs' : 'mw abs', parent, `${bar ? `<div style="height:46px;display:flex;align-items:center;gap:16px;padding:0 16px;${barCss};font:600 16px var(--mac)"><div class="lights"><i></i><i></i><i></i></div><span style="margin:0 auto;transform:translateX(-30px)">${title}</span></div>` : ''}${inner}`);
  gsap.set(m, { width: w, height: h }); return m;
};
const WAF = '<svg class="waf" viewBox="0 0 18 18"><g fill="currentColor"><circle cx="3" cy="3" r="1.6"/><circle cx="9" cy="3" r="1.6"/><circle cx="15" cy="3" r="1.6"/><circle cx="3" cy="9" r="1.6"/><circle cx="9" cy="9" r="1.6"/><circle cx="15" cy="9" r="1.6"/><circle cx="3" cy="15" r="1.6"/><circle cx="9" cy="15" r="1.6"/><circle cx="15" cy="15" r="1.6"/></g></svg>';
// inline icons. The Unicode glyphs they replace (⌄ ⟳ ⌕ ✉ ＋ ✓ 🔒) weren't in the web fonts: Chrome drew them from whatever the render
// machine had (DejaVu, Adwaita Mono, Noto CJK, colour emoji), off-style and sitting on the baseline instead of the cap centre
const CHEV = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5 8 9.5l4-4"/></svg>';   // Outlook Send ▾
const THIN_CHEV = '<svg viewBox="0 0 16 16" width="13" height="13" style="display:block;flex:none" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.2 6.2 8 10l3.8-3.8"/></svg>';   // vertically centred thin dropdown/model-picker chevron
const PLANE = '<svg viewBox="0 0 24 24" style="width:18px;fill:#fff"><path d="M3 20.5 21 12 3 3.5v6.6L15 12 3 13.9z"/></svg>';
const SRCH = '<svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor"><path d="M8.5 3a5.5 5.5 0 0 1 4.23 9.02l4.12 4.13a.5.5 0 0 1-.63.76l-.07-.06-4.13-4.12A5.5 5.5 0 1 1 8.5 3Zm0 1a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z"/></svg>';   // Fluent Search20Regular (MIT)
const MAILI = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.6 7.6 12 13l8.4-5.4"/></svg>';   // the rail's envelope
const PLUS = '<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M10 3.5v13M3.5 10h13"/></svg>';
// the arc is centred on its 18 px box, so the "checks again" spin turns about the icon's own centre
const REFRESH = '<svg viewBox="0 0 24 24" width="18" height="18" style="display:block" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>';
const CK = (px, va = -1) => `<svg viewBox="0 0 24 24" width="${px}" height="${px}" style="vertical-align:${va}px" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
// Slack's private-channel lock: monochrome, in the text colour
const LOCK = (s) => `<svg class="lk" viewBox="0 0 16 16" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="7" width="10" height="7.5" rx="1.6" fill="currentColor" stroke="none"/><path d="M5.2 7V5a2.8 2.8 0 0 1 5.6 0v2"/></svg>`;
const SCHEV = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-top:1px"><path d="M4 6.2 8 10.2l4-4"/></svg>';   // Slack workspace ⌄
const CRUMB = '<svg viewBox="0 0 16 16" width="14" height="14" style="vertical-align:1px;margin:0 6px" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5 10.5 8 6 12.5"/></svg>';   // OneDrive breadcrumb chevron
// Lucide 'sunrise' (ISC), orange; vertical-align -3px puts its ink centre on the 25 px label's cap centre
const SUNRISE = '<svg viewBox="0 0 24 24" width="24" height="24" style="vertical-align:-3px;margin-right:10px" fill="none" stroke="#ff5a1f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/></svg>';
// OneDrive list icons, same boxes as the old flat tiles (30x24 folder, 26x32 PDF) so rows don't move
const FOLD = '<svg class="fico" viewBox="0 0 30 24" width="30" height="24"><path d="M3 1h8.2l2.6 2.6H27a2 2 0 0 1 2 2V21a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2z" fill="#e2a61b"/><rect x="1" y="6" width="28" height="17" rx="2" fill="#f6c443"/></svg>';
const PDFI = '<svg class="fico" viewBox="0 0 26 32" width="26" height="32"><path d="M3.5.75h13l8.75 8.75V29.5a1.75 1.75 0 0 1-1.75 1.75h-20A1.75 1.75 0 0 1 1.75 29.5v-27A1.75 1.75 0 0 1 3.5.75z" fill="#fff" stroke="#c4c4c4"/><path d="M16.5.75V7.5a2 2 0 0 0 2 2h6.75" fill="#ececec" stroke="#c4c4c4"/><rect x="0" y="15" width="19" height="9" rx="1.6" fill="#d13438"/><text x="9.5" y="22" text-anchor="middle" font-size="6.6" font-weight="700" fill="#fff" font-family="SF Pro">PDF</text></svg>';
// Outlook on the web, light theme: blue suite bar, ribbon tabs, app rail (from the captured reference)
const olTop = (title = 'Outlook', tabs = ['*Home', 'View', 'Help']) => `<div class="top"><div class="lights"><i></i><i></i><i></i></div><div class="srch">${SRCH}Search</div></div>
  <div class="rib">${tabs.map((t) => (t[0] === '*' ? `<span class="on">${t.slice(1)}</span>` : `<span>${t}</span>`)).join('')}</div>`;
// app rail: Mail (active), Calendar, People, To Do, OneDrive as line icons (they were flat coloured squares that read as placeholders)
const olRail = `<div class="arail">${['<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.6 7.6 12 13l8.4-5.4"/>',
  '<rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9.5h17M8 3v3M16 3v3"/>',
  '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="17" cy="9.5" r="2.4"/><path d="M16.4 14.3c2.2.1 3.7 1.6 4.1 3.9"/>',
  '<circle cx="12" cy="12" r="8.5"/><path d="M8.3 12.3l2.5 2.5 5-5.2"/>',
  '<path d="M7 18.5h10.5a3.8 3.8 0 0 0 .6-7.55A5.6 5.6 0 0 0 7.4 9.6 4.5 4.5 0 0 0 7 18.5z"/>'].map((d, k) => `<i${k ? '' : ' class="on"'}><svg viewBox="0 0 24 24">${d}</svg></i>`).join('')}</div>`;
const INBOX = []; // Populate with fictional rows in the scene, never inside a builder.
const olRows = (rows, sel = -1) => rows.map(([i, f, s, p, d, un], k) => `<div class="r${un && k !== sel ? ' un' : ''}${k === sel ? ' sel' : ''}"><div class="av" style="background:${AV[i] || '#8764b8'}">${i}</div><span class="fr">${f}</span><span class="dt">${d}</span><span class="sj">${s} <span style="font-weight:400;color:#8a8a8a">· ${p}</span></span></div>`).join('');
const olNav = (unread = 0) => `<div class="nav"><span class="new">${MAILI}New mail</span><div class="on">Inbox<span>${unread}</span></div><div>Drafts</div><div>Sent Items</div><div>Deleted Items</div><div>Archive</div><div>Clients</div></div>`;
const OLACTS = [['Reply', '<path d="M9 7 4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 6 6v1"/>'], ['Reply all', '<path d="M11 7 6 12l5 5"/><path d="M7 7l-5 5 5 5"/><path d="M6 12h8a6 6 0 0 1 6 6v1"/>'], ['Forward', '<path d="M15 7l5 5-5 5"/><path d="M20 12H10a6 6 0 0 0-6 6v1"/>']].map(([n, d]) => `<span><svg viewBox="0 0 24 24">${d}</svg>${n}</span>`).join('');   // the reading pane's message actions
const outlook = (parent, w, h, { rows = INBOX, sel = -1, read = null, title } = {}) => mac(parent, '', w, h, `<div class="ol" style="height:100%">${olTop(title)}
  <div class="body" style="grid-template-columns:${read ? '52px 230px 520px 1fr' : '52px 230px 1fr'}">${olRail}${olNav(rows.filter(r => r[5]).length)}
    <div class="list"><div class="tabs"><span class="on">Focused</span><span>Other</span><span class="rf">${REFRESH}</span></div><div class="rows">${olRows(rows, sel)}</div></div>
    ${read ? `<div class="read"><div class="acts">${OLACTS}</div>${read}</div>` : ''}</div></div>`, false);
const FILES = [];
// optional 5th field: a real file size (the filed bank statement keeps the 218 KB its email attachment shows)
const odRow = ([k, n, m, b, sz], extra = '') => `<div class="f"${extra}><span class="nm">${k === 'f' ? FOLD : PDFI}${n}</span><span>${m}</span><span>${b}</span><span>${k === 'f' ? '' : (sz || `${(n.length * 7 % 300) + 96} KB`)}</span></div>`;
const onedrive = (parent, w, h, files = FILES, lead = '', crumb = ['My files', 'Clients', 'Example Co'], here = 'Documents') => mac(parent, '', w, h, `<div class="od" style="height:100%"><div class="top"><div class="lights"><i></i><i></i><i></i></div>${WAF}<img src="${LOGO.onedrive}"><b>OneDrive</b><div class="srch">${SRCH}Search</div></div>
  <div class="odb"><div class="onav"><span class="cu">${PLUS}Create or upload</span><div>Home</div><div class="on">My files</div><div>Shared</div><div>Favorites</div><div>Recycle bin</div></div>
  <div class="main"><div class="crumb"><span>${crumb.join(CRUMB)}${CRUMB}</span>${here}</div>
  <div class="cmd"><span>Share</span><span>Copy link</span><span>Download</span><span>Automate</span></div>
  <div class="hdr"><span>Name</span><span>Modified</span><span>Modified By</span><span>File size</span></div><div class="fl">${lead}${files.map((f) => odRow(f)).join('')}</div></div></div></div>`, false);
// d: {co, h, m:[], per, rows:[[label,amount]], currency?}. All content is fictional.
const doc = (parent, d) => { return el('div', 'doc abs', parent, `<div class="co">${d.co}</div><h2>${d.h}</h2><div class="m">${d.m.join('<br>')}<br><b class="per">${d.per}</b></div>
  <table><tr><th>Summary</th><th>${d.currency || "USD"}</th></tr>${d.rows.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table>
  <div class="m" style="margin-top:40px;font-size:15px">Fictional demonstration data</div>`); };
const pdfWin = (parent, name, data) => { const m = mac(parent, name, 560, 640, '<div class="pg" style="position:relative;height:594px;background:#7b7b7b;overflow:hidden"></div>'); const d = doc(m.querySelector('.pg'), data); gsap.set(d, { scale: 0.56, transformOrigin: '0 0', x: 39, y: 22 }); return m; };
const cursor = (parent) => el('div', 'cursor abs', parent, '<svg viewBox="0 0 24 24" width="30" height="30"><path d="M4 2.5v17l4.6-4.4 3 6.6 3-1.3-3-6.5H18z" fill="#111" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>');
const notif = (parent, icon, title, body) => el('div', 'notif abs', parent, `<div class="ic"><img src="${icon}"></div><div style="flex:1"><div class="tt">${title}<span>now</span></div><div class="bd">${body}</div></div>`);
const scrim = (parent, x, y, sx = 1, sy = 1) => { const s = el('div', 'scrim abs', parent); place(s, x, y, 0, { scaleX: sx, scaleY: sy }); return s; };
const clockStr = (mins) => { const h = Math.floor(mins / 60), m = Math.floor(mins % 60), ap = h >= 12 ? 'PM' : 'AM', hh = ((h + 11) % 12) + 1; return `${hh}:${String(m).padStart(2, '0')} ${ap}`; };


// Generic Excel and menu icons extracted from the first act.
const PERSON = '<svg viewBox="0 0 24 24"><circle cx="12" cy="8.2" r="4.2"/><path d="M3.8 20.4c.9-4.2 4.2-6.6 8.2-6.6s7.3 2.4 8.2 6.6c.1.5-.3.9-.8.9H4.6c-.5 0-.9-.4-.8-.9z"/></svg>';
const FILEI = (ext = 'PDF', col = '#d13438') => `<svg viewBox="0 0 26 32"><path d="M3.5.75h13l8.75 8.75V29.5a1.75 1.75 0 0 1-1.75 1.75h-20A1.75 1.75 0 0 1 1.75 29.5v-27A1.75 1.75 0 0 1 3.5.75z" fill="#fff" stroke="#c4c4c4" stroke-width=".8"/><path d="M16.5.75V7.5a2 2 0 0 0 2 2h6.75" fill="#ececec" stroke="#c4c4c4" stroke-width=".8"/><rect x="0" y="15" width="19" height="9" rx="1.6" fill="${col}"/><text x="9.5" y="22" text-anchor="middle" font-size="6.4" font-weight="700" fill="#fff" font-family="SF Pro">${ext}</text></svg>`;
const FOLDER = '<svg viewBox="0 0 30 24"><path d="M3 1h8.2l2.6 2.6H27a2 2 0 0 1 2 2V21a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2z" fill="#3d8fe0"/><rect x="1" y="6" width="28" height="17" rx="2" fill="#6cb2f5"/></svg>';
const CLOCKI = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
const BELL = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20.5h4"/></svg>';
const st = (spec) => { if (!spec) return ''; const [k, ...r] = spec.split(':'); const txt = r.join(':'); return `<span class="st ${k}">${k === 'rc' || k === 'ok' ? CK(15, -2) : ''}${k === 'pr' ? CLOCKI : ''}${txt}</span>`; };
const DOCCOLS = ['Bank statement', 'Purchase invoices', 'Sales report', 'Payroll report']; // Example default; pass columns for another domain.
// Excel for Mac. rows: [client, [spec x4]]; returns the window and its body cells (cells[r][c], c = 0..3 are the document columns)
const xlWin = (parent, w, h, rows, { title = 'Client tracker.xlsx', columns = DOCCOLS, colW = [380, 250, 250, 240, 240], rn0 = 1 } = {}) => {
  const head = `<tr class="hd"><td class="rn">${rn0}</td><td>Client</td>${columns.map((c) => `<td>${c}</td>`).join('')}</tr>`;
  const body = rows.map(([c, cs], i) => `<tr><td class="rn">${rn0 + 1 + i}</td><td class="cl">${c}</td>${cs.map((s) => `<td><div style="position:relative;height:30px;display:flex;align-items:center">${st(s)}</div></td>`).join('')}</tr>`).join('');
  const m = mac(parent, '', w, h, `<div class="xl"><div class="tt"><div class="lights"><i></i><i></i><i></i></div><div class="ttl"><img src="${LOGO['microsoft-excel']}">${title}</div></div>
    <div class="rib">${['*Home', 'Insert', 'Draw', 'Page Layout', 'Formulas', 'Data', 'Review', 'View'].map((t) => (t[0] === '*' ? `<span class="on">${t.slice(1)}</span>` : `<span>${t}</span>`)).join('')}</div>
    <div class="fx"><span class="nb">B2</span><i>fx</i><span class="fxv"></span></div>
    <div class="grid"><table><colgroup><col style="width:46px">${colW.map((x) => `<col style="width:${x}px">`).join('')}</colgroup>
      <tr><th></th>${Array.from({ length: columns.length + 1 }, (_, i) => String.fromCharCode(65 + i)).map((l) => `<th>${l}</th>`).join('')}</tr>${head}${body}</table></div></div>`, false);
  const cells = [...m.querySelectorAll('tr:not(.hd)')].slice(1).map((tr) => [...tr.querySelectorAll('td')].slice(2).map((td) => td.firstChild));
  return { m, cells, trs: [...m.querySelectorAll('tr:not(.hd)')].slice(1) };
};
// a cell that changes state on cue: each new state pops in over the old one (pure function of time)
const cellTo = (box, spec, t, pop = true) => {
  const n = el('span', 'abs', box, st(spec)); gsap.set(n, { top: '50%', yPercent: -50, opacity: 0 });
  const prev = [...box.children].filter((c) => c !== n);
  tl.set(prev, { opacity: 0 }, t);
  if (pop) tl.fromTo(n, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'enter', immediateRender: false }, t);
  else tl.set(n, { opacity: 1 }, t);
  return n;
};
const MBI = {
  bat: '<svg viewBox="0 0 29 14" width="29" height="14"><rect x=".6" y=".6" width="24.6" height="12.8" rx="3.8" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/><rect x="2.4" y="2.4" width="17" height="9.2" rx="2.2" fill="currentColor"/><path d="M26.9 4.6v4.8c.9-.3 1.6-1.3 1.6-2.4s-.7-2.1-1.6-2.4z" fill="currentColor" fill-opacity=".5"/></svg>',
  wifi: '<svg viewBox="0 0 22 16" width="22" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M2.2 6.6a12.4 12.4 0 0 1 17.6 0"/><path d="M5.6 9.9a7.6 7.6 0 0 1 10.8 0"/><path d="M11 15.2 8.3 12.5a3.8 3.8 0 0 1 5.4 0z" fill="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>',
  srch: '<svg viewBox="0 0 18 18" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="7.4" cy="7.4" r="5.6"/><path d="M11.6 11.6l5 5"/></svg>',
  cc: '<svg viewBox="0 0 20 17" width="20" height="17"><rect x="1" y="1" width="18" height="6.4" rx="3.2" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="4.3" cy="4.2" r="1.9" fill="currentColor"/><rect x=".25" y="9.2" width="19.5" height="7.6" rx="3.8" fill="currentColor"/><circle cx="15.9" cy="13" r="2.2" fill="#1d1512"/></svg>',
};

const menuBar = (parent, { app = 'Finder', date = 'Mon 2 Nov', time = '9:12 AM' } = {}) =>
  el('div', 'menubar abs', parent, `<img src="${LOGO.apple}"><b class="app">${app}</b><span>File</span><span>Edit</span><span>View</span><span>Window</span><span>Help</span><div class="r"><i class="st">${MBI.bat}</i><i class="st">${MBI.wifi}</i><i class="st">${MBI.srch}</i><i class="st">${MBI.cc}</i><span class="date">${date}</span><span class="clk">${time}</span></div>`);
