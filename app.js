/* FinnCollage – collage app (PWA) */
'use strict';
(() => {
const $ = s => document.querySelector(s);
const MAX = 9;

/* ---------- Iconen ---------- */
const P = {
  x: 'M18 6L6 18M6 6l12 12',
  back: 'M15 6l-6 6l6 6',
  undo: 'M9 14l-4-4l4-4M5 10h11a4 4 0 1 1 0 8h-1',
  redo: 'M15 14l4-4l-4-4M19 10H8a4 4 0 1 0 0 8h1',
  shuffle: 'M18 4l3 3l-3 3M18 20l3-3l-3-3M3 7h3a5 5 0 0 1 5 5a5 5 0 0 0 5 5h5M21 7h-5a4.98 4.98 0 0 0-3 1M9 16a4.98 4.98 0 0 1-3 1H3',
  plus: 'M12 5v14M5 12h14',
  photoplus: 'M15 8h.01M12.5 21H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6.5M3 16l5-5c.93-.9 2.07-.9 3 0l4 4M14 14l1-1c.67-.64 1.45-.82 2.18-.54M16 19h6M19 16v6',
  layout: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  photo: 'M15 8h.01M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM3 16l5-5c.93-.9 2.07-.9 3 0l5 5M14 14l1-1c.93-.9 2.07-.9 3 0l3 3',
  aspect: 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM7 12V9h3M17 12v3h-3',
  border: 'M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM9 9h6v6H9z',
  palette: 'M12 21a9 9 0 0 1 0-18c4.97 0 9 3.58 9 8c0 1.06-.47 2.08-1.32 2.83c-.84.75-1.99 1.17-3.18 1.17H14a2 2 0 0 0-1 3.75A1.3 1.3 0 0 1 12 21M8.5 10.5h.01M12.5 7.5h.01M16.5 10.5h.01',
  text: 'M4 20h3M14 20h7M6.9 15h6.9M10.2 6.3l5.8 13.7M5 20l6-16h2l7 16',
  trash: 'M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3',
  swap: 'M16 3l4 4l-4 4M10 7h10M8 13l-4 4l4 4M4 17h9',
  replace: 'M20 11a8.1 8.1 0 0 0-15.5-2M4 5v4h4M4 13a8.1 8.1 0 0 0 15.5 2M20 19v-4h-4',
  download: 'M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M7 11l5 5l5-5M12 4v12',
  share: 'M8 9H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1M12 14V3M9 6l3-3l3 3',
  edit: 'M4 20h4L18.5 9.5a2.83 2.83 0 1 0-4-4L4 16v4M13.5 6.5l4 4'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
document.querySelectorAll('[data-i]').forEach(el => el.insertAdjacentHTML('afterbegin', ic(el.dataset.i)));

/* ---------- Instellingen ---------- */
const FMTS = [['1:1',1,1],['4:5',4,5],['3:4',3,4],['2:3',2,3],['9:16',9,16],['4:3',4,3],['16:9',16,9]];
const BGS = ['#FFFFFF','#F2F4F8','#F7F3EC','#E3E8EF','#000000','#0B1B3F','#1E6BFF','#FFD3DB','#CDEBD3','#FFE8A3','#B08D57'];
const TCOLS = ['#FFFFFF','#000000','#0B1B3F','#1E6BFF','#E9677E','#F5C542','#3DDC97','#B08D57'];
const FONTS = [
  {k:'modern', n:'Modern', f:'system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif', w:700},
  {k:'chic',   n:'Chique', f:'Didot,"Bodoni 72",Georgia,serif', w:400},
  {k:'hand',   n:'Hand',   f:'"Snell Roundhand","Apple Chancery","Brush Script MT",cursive', w:400},
  {k:'fun',    n:'Speels', f:'"Marker Felt","Chalkboard SE","Comic Sans MS",cursive', w:400}
];
const TABS = [['layout','Layout','layout'],['photos',"Foto's",'photo'],['format','Formaat','aspect'],['border','Rand','border'],['color','Kleur','palette'],['text','Tekst','text']];

/* ---------- Layouts (templates) ---------- */
const SPECIAL = {
  3: ['aab/aac'],
  4: ['aab/aac/aad','ab/cb/cd','aab/cdd','ab/ac/dc'],
  5: ['aab/aac/dde','abc/ddc/dde','aab/cdb/cee','abb/abb/cde','abc/abd/eee'],
  6: ['aab/aac/def','abb/acc/def','aabc/aade/ffff','abcc/abdd/eeff'],
  7: ['aabc/aade/fggg','aab/aac/def/ggg','abcd/eefg/eefg'],
  8: ['aab/aac/def/ghh','aabc/aade/fghh','abcd/eeff/gghh/gghh'],
  9: ['aabc/aade/fghi','aab/aac/def/ghi','abcd/eefg/eehi']
};
function parseAreas(s){
  const rows = s.split('/'), R = rows.length, C = rows[0].length, m = {}, order = [];
  rows.forEach((row, y) => [...row].forEach((ch, x) => {
    if (!m[ch]) { m[ch] = {x0:x, x1:x, y0:y, y1:y, n:0}; order.push(ch); }
    const o = m[ch]; o.x0 = Math.min(o.x0, x); o.x1 = Math.max(o.x1, x); o.y0 = Math.min(o.y0, y); o.y1 = Math.max(o.y1, y); o.n++;
  }));
  const out = [];
  for (const ch of order) {
    const o = m[ch];
    if ((o.x1 - o.x0 + 1) * (o.y1 - o.y0 + 1) !== o.n) return null;
    out.push([o.x0 / C, o.y0 / R, (o.x1 - o.x0 + 1) / C, (o.y1 - o.y0 + 1) / R]);
  }
  return out;
}
function comps(n, maxPart, maxLen){
  const out = [];
  (function rec(rem, arr){
    if (rem === 0) { out.push(arr.slice()); return; }
    if (arr.length >= maxLen) return;
    for (let p = 1; p <= Math.min(maxPart, rem); p++) { arr.push(p); rec(rem - p, arr); arr.pop(); }
  })(n, []);
  return out;
}
function lines(parts, weights){
  const W = weights.reduce((a, b) => a + b, 0); let y = 0; const r = [];
  parts.forEach((p, i) => { const h = weights[i] / W; for (let k = 0; k < p; k++) r.push([k / p, y, 1 / p, h]); y += h; });
  return r;
}
const tr = r => r.map(([x, y, w, h]) => [y, x, h, w]);
const mh = r => r.map(([x, y, w, h]) => [1 - x - w, y, w, h]);
const mv = r => r.map(([x, y, w, h]) => [x, 1 - y - h, w, h]);
function scoreLayout(r){
  const n = r.length, m = 1 / n;
  const sd = Math.sqrt(r.reduce((s, c) => s + (c[2] * c[3] - m) ** 2, 0) / n) / m;
  let asp = 0, worst = 1;
  r.forEach(c => { const a = Math.max(c[2] / c[3], c[3] / c[2]); worst = Math.max(worst, a); asp += Math.max(0, Math.log(a) - Math.log(1.7)); });
  return {s: sd * 0.6 + asp / n, worst};
}
function readOrder(r){ return r.slice().sort((a, b) => (Math.round(a[1] * 1000) - Math.round(b[1] * 1000)) || (a[0] - b[0])); }
function buildLayouts(){
  const L = {};
  for (let n = 1; n <= MAX; n++) {
    const seen = new Set(), list = [];
    const add = (r, bonus = 0) => {
      const sig = r.map(c => c.map(v => v.toFixed(3)).join(',')).sort().join('|');
      if (seen.has(sig)) return;
      const sc = scoreLayout(r);
      if (sc.worst > 4.01) return;
      seen.add(sig); list.push({r: readOrder(r), s: sc.s - bonus});
    };
    (SPECIAL[n] || []).forEach(s => {
      const r = parseAreas(s);
      if (!r || r.length !== n) return;
      [r, mh(r), mv(r), mh(mv(r)), tr(r), mh(tr(r)), mv(tr(r)), mh(mv(tr(r)))].forEach(v => add(v, 0.22));
    });
    comps(n, 4, 4).forEach(parts => {
      const len = parts.length, ws = [parts.map(() => 1)];
      if (len >= 2) { ws.push(parts.map((_, i) => i === 0 ? 2 : 1)); ws.push(parts.map((_, i) => i === len - 1 ? 2 : 1)); }
      if (len === 2) { ws.push([3, 1]); ws.push([1, 3]); }
      if (len === 3) ws.push([1, 2, 1]);
      ws.forEach(w => { const r = lines(parts, w); add(r); add(tr(r)); });
    });
    list.sort((a, b) => a.s - b.s);
    L[n] = list.slice(0, 24).map(o => o.r);
  }
  return L;
}
const LAYS = buildLayouts();

/* ---------- Status ---------- */
let pool = [];        // alle geladen foto's {url, thumb, w, h, img}
let doc = newDoc();   // de collage
let past = [], future = [], last = '';
let sel = -1, selText = null, swapMode = false;
let tab = 'layout', cur = 'start';
let layPs = [], laySel = 0;
let fileMode = null;
let saveFile = null, saveUrl = null;

function newDoc(){ return {lay:0, cells:[], format:'1:1', gap:30, radius:15, bg:'#FFFFFF', texts:[]}; }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const fmtWH = () => { const f = FMTS.find(f => f[0] === doc.format) || FMTS[0]; return [f[1], f[2]]; };
const usedPs = () => doc.cells.map(c => c.p);
const fontOf = k => FONTS.find(f => f.k === k) || FONTS[0];
function isLight(hex){ const n = parseInt(hex.slice(1), 16); const r = n >> 16, g = (n >> 8) & 255, b = n & 255; return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6; }

/* ---------- Slimme verdeling ---------- */
function assign(rects, ps, rnd){
  const [fw, fh] = fmtWH();
  const cs = rects.map((r, i) => ({i, a: Math.log((r[2] * fw) / (r[3] * fh))})).sort((a, b) => a.a - b.a);
  const pp = ps.map(p => ({p, a: Math.log(pool[p].w / pool[p].h) + (rnd ? (Math.random() - .5) * .3 : 0)})).sort((a, b) => a.a - b.a);
  const out = []; let cost = 0;
  cs.forEach((c, k) => { out[c.i] = pp[k].p; cost += Math.abs(c.a - pp[k].a); });
  return {out, cost};
}
function bestLayout(ps, rnd, exclude){
  const n = ps.length, L = LAYS[n];
  const sc = L.map((r, i) => ({i, c: assign(r, ps).cost / n + i * 0.004})).filter(o => o.i !== exclude).sort((a, b) => a.c - b.c);
  if (!sc.length) return 0;
  if (rnd) { const top = sc.slice(0, Math.min(6, sc.length)); return top[Math.floor(Math.random() * top.length)].i; }
  return sc[0].i;
}
function applyLayout(i, ps, rnd){
  doc.lay = i;
  doc.cells = assign(LAYS[ps.length][i], ps, rnd).out.map(p => ({p, z:1, cx:.5, cy:.5}));
}
const resetCell = c => { c.z = 1; c.cx = .5; c.cy = .5; };

/* ---------- Ongedaan maken ---------- */
function startHistory(){ past = []; future = []; last = JSON.stringify(doc); updHist(); }
function commit(){
  const s = JSON.stringify(doc);
  if (s === last) return;
  past.push(last); if (past.length > 80) past.shift();
  future = []; last = s; updHist();
}
function undo(){ if (!past.length) return; future.push(last); last = past.pop(); doc = JSON.parse(last); clearSel(); renderAll(); }
function redo(){ if (!future.length) return; past.push(last); last = future.pop(); doc = JSON.parse(last); clearSel(); renderAll(); }
function updHist(){ $('#ed-undo').disabled = !past.length; $('#ed-redo').disabled = !future.length; }
function clearSel(){ sel = -1; selText = null; swapMode = false; }

/* ---------- Kleine hulpjes ---------- */
let toastT;
function toast(msg){ const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 1900); }
function loading(on, text){ $('#load-text').textContent = text || 'Laden…'; $('#loading').classList.toggle('show', on); }
function sheet(title, text, ok, onOk){
  $('#sh-title').textContent = title; $('#sh-text').textContent = text; $('#sh-ok').textContent = ok;
  $('#sheet').classList.add('show');
  $('#sh-ok').onclick = () => { $('#sheet').classList.remove('show'); onOk(); };
}
$('#sh-cancel').onclick = () => $('#sheet').classList.remove('show');
$('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet') $('#sheet').classList.remove('show'); });

function show(name){
  cur = name;
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === 's-' + name));
  if (name === 'editor') requestAnimationFrame(renderAll);
}

/* ---------- Foto's laden ---------- */
const loadImg = url => new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = url; });
const toBlob = (c, q) => new Promise(r => c.toBlob(r, 'image/jpeg', q));
async function loadFile(file){
  const src = URL.createObjectURL(file);
  try {
    const im = await loadImg(src);
    const iw = im.naturalWidth, ih = im.naturalHeight;
    const s = Math.min(1, 2400 / Math.max(iw, ih));
    const w = Math.round(iw * s), h = Math.round(ih * s);
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    c.getContext('2d').drawImage(im, 0, 0, w, h);
    const big = await toBlob(c, 0.92);
    const ts = Math.min(1, 320 / Math.max(w, h));
    const t = document.createElement('canvas'); t.width = Math.round(w * ts); t.height = Math.round(h * ts);
    t.getContext('2d').drawImage(c, 0, 0, t.width, t.height);
    const small = await toBlob(t, 0.8);
    c.width = c.height = t.width = t.height = 0;
    const url = URL.createObjectURL(big);
    const img = await loadImg(url);
    return {url, thumb: URL.createObjectURL(small), w, h, img};
  } finally { URL.revokeObjectURL(src); }
}
async function loadFiles(files, room){
  const list = [...files];
  if (!list.length) return [];
  const take = list.slice(0, Math.max(0, room));
  const added = [];
  loading(true, "Foto's laden…");
  for (const f of take) {
    try { pool.push(await loadFile(f)); added.push(pool.length - 1); } catch (e) { /* overslaan */ }
  }
  loading(false);
  if (list.length > take.length) toast("Max 9 foto's per collage");
  else if (added.length < take.length) toast('Een foto kon niet laden');
  return added;
}
function resetAll(){
  pool.forEach(p => { URL.revokeObjectURL(p.url); URL.revokeObjectURL(p.thumb); });
  pool = []; doc = newDoc(); layPs = []; clearSel(); tab = 'layout';
}

$('#file-multi').addEventListener('change', async e => {
  const files = [...(e.target.files || [])]; const mode = fileMode; e.target.value = '';
  if (!files || !files.length) return;
  if (mode === 'start') {
    resetAll();
    const added = await loadFiles(files, MAX);
    if (!added.length) return;
    layPs = added; laySel = bestLayout(layPs); renderLayoutScreen(); show('layout');
  } else if (mode === 'lay-add') {
    const added = await loadFiles(files, MAX - layPs.length);
    if (!added.length) return;
    layPs = layPs.concat(added); laySel = bestLayout(layPs); renderLayoutScreen();
  } else if (mode === 'ed-add') {
    const added = await loadFiles(files, MAX - doc.cells.length);
    if (!added.length) return;
    relayout(usedPs().concat(added));
  }
});
$('#file-one').addEventListener('change', async e => {
  const files = [...(e.target.files || [])]; e.target.value = '';
  if (!files || !files.length || sel < 0) return;
  const ci = sel;
  const added = await loadFiles(files, 1);
  if (!added.length) return;
  doc.cells[ci].p = added[0]; resetCell(doc.cells[ci]);
  commit(); renderAll();
});
const pickMany = mode => { fileMode = mode; $('#file-multi').click(); };

/* ---------- 1. Start ---------- */
$('#pick').onclick = () => pickMany('start');
(() => {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  let hidden = false; try { hidden = localStorage.getItem('fc-install') === '1'; } catch (e) {}
  if (ios && !standalone && !hidden) $('#install').classList.remove('hidden');
  $('#install-x').onclick = () => { $('#install').classList.add('hidden'); try { localStorage.setItem('fc-install', '1'); } catch (e) {} };
})();

/* ---------- Mini voorbeeld van een layout ---------- */
function mini(rects, ps, box, ratio){
  const w = ratio >= 1 ? box : box * ratio, h = ratio >= 1 ? box / ratio : box;
  return `<div class="mini" style="width:${w}px;height:${h}px">` + rects.map((r, k) =>
    `<i style="left:calc(${r[0] * 100}% + 1px);top:calc(${r[1] * 100}% + 1px);width:calc(${r[2] * 100}% - 2px);height:calc(${r[3] * 100}% - 2px);background-image:url('${pool[ps[k]].thumb}')"></i>`
  ).join('') + '</div>';
}

/* ---------- 2. Layout kiezen ---------- */
function renderLayoutScreen(){
  const n = layPs.length;
  $('#lay-count').textContent = n === 1 ? '1 foto' : n + " foto's";
  $('#lay-strip').innerHTML = layPs.map((p, k) =>
    `<div class="th" style="background-image:url('${pool[p].thumb}')"><button class="x" data-k="${k}" aria-label="Verwijder">${ic('x')}</button></div>`
  ).join('') + (n < MAX ? `<button class="th add" id="lay-add" aria-label="Foto toevoegen">${ic('plus')}</button>` : '');
  const box = Math.floor((Math.min(innerWidth, 600) - 56) / 3) - 22;
  const [fw, fh] = fmtWH();
  $('#lay-grid').innerHTML = LAYS[n].map((r, i) =>
    `<button class="lt${i === laySel ? ' on' : ''}" data-l="${i}">${mini(r, assign(r, layPs).out, box, fw / fh)}</button>`
  ).join('');
}
$('#lay-strip').addEventListener('click', e => {
  const x = e.target.closest('.x');
  if (x) {
    layPs.splice(+x.dataset.k, 1);
    if (!layPs.length) { resetAll(); show('start'); return; }
    laySel = bestLayout(layPs); renderLayoutScreen(); return;
  }
  if (e.target.closest('#lay-add')) pickMany('lay-add');
});
$('#lay-grid').addEventListener('click', e => {
  const b = e.target.closest('.lt'); if (!b) return;
  laySel = +b.dataset.l;
  document.querySelectorAll('#lay-grid .lt').forEach(el => el.classList.toggle('on', el === b));
});
$('#lay-shuffle').onclick = () => {
  if (layPs.length < 2) { toast("Shuffle werkt vanaf 2 foto's"); return; }
  laySel = bestLayout(layPs, true, laySel); renderLayoutScreen();
  const el = document.querySelector('#lay-grid .lt.on'); if (el) el.scrollIntoView({block:'nearest', behavior:'smooth'});
};
$('#lay-back').onclick = () => { resetAll(); show('start'); };
$('#lay-go').onclick = () => {
  const fmt = doc.format;
  doc = newDoc(); doc.format = fmt;
  applyLayout(laySel, layPs, false);
  clearSel(); tab = 'layout'; startHistory(); show('editor');
};

/* ---------- 3. Editor: tekenen ---------- */
const board = $('#board'), tlayer = $('#tlayer'), stage = $('#stage');
let G = null, cellEls = [];

function fit(w, h, iw, ih, z, cx, cy){
  const s = Math.max(w / iw, h / ih) * z, dw = iw * s, dh = ih * s;
  let dx = w / 2 - cx * dw, dy = h / 2 - cy * dh;
  dx = Math.min(0, Math.max(w - dw, dx)); dy = Math.min(0, Math.max(h - dh, dy));
  return {dw, dh, dx, dy, cx: (w / 2 - dx) / dw, cy: (h / 2 - dy) / dh};
}
function geom(W, H){
  const S = Math.min(W, H), g = doc.gap / 100 * 0.07 * S;
  const rects = LAYS[doc.cells.length][doc.lay].map(([x, y, w, h]) => ({
    x: x * (W - g) + g, y: y * (H - g) + g, w: Math.max(1, w * (W - g) - g), h: Math.max(1, h * (H - g) - g)
  }));
  return {W, H, rects, rad: doc.radius / 100 * 0.12 * S};
}
function renderBoard(){
  if (!doc.cells.length) return;
  const aw = stage.clientWidth - 32, ah = stage.clientHeight - 24 - 48;
  const [fw, fh] = fmtWH();
  let W = aw, H = aw * fh / fw;
  if (H > ah) { H = ah; W = ah * fw / fh; }
  W = Math.floor(W); H = Math.floor(H);
  board.style.width = W + 'px'; board.style.height = H + 'px'; board.style.background = doc.bg;
  G = geom(W, H);
  while (cellEls.length > doc.cells.length) cellEls.pop().remove();
  while (cellEls.length < doc.cells.length) {
    const d = document.createElement('div'); d.className = 'cell';
    const im = new Image(); im.alt = ''; im.draggable = false; d.appendChild(im);
    board.insertBefore(d, tlayer); cellEls.push(d);
  }
  doc.cells.forEach((c, i) => {
    const d = cellEls[i], r = G.rects[i];
    d.dataset.i = i;
    d.style.left = r.x + 'px'; d.style.top = r.y + 'px'; d.style.width = r.w + 'px'; d.style.height = r.h + 'px';
    d.style.borderRadius = Math.min(G.rad, r.w / 2, r.h / 2) + 'px';
    d.classList.toggle('sel', i === sel);
    const im = d.firstChild;
    if (im.dataset.p !== String(c.p)) { im.src = pool[c.p].url; im.dataset.p = c.p; }
    styleImg(i);
  });
  renderTexts();
}
function styleImg(i){
  const c = doc.cells[i], r = G.rects[i], ph = pool[c.p];
  const f = fit(r.w, r.h, ph.w, ph.h, c.z, c.cx, c.cy);
  c.cx = f.cx; c.cy = f.cy;
  const im = cellEls[i].firstChild;
  im.style.width = f.dw + 'px'; im.style.height = f.dh + 'px';
  im.style.transform = `translate(${f.dx}px,${f.dy}px)`;
}
function renderTexts(){
  tlayer.innerHTML = '';
  doc.texts.forEach(t => {
    const F = fontOf(t.font), px = t.size * G.W;
    const d = document.createElement('div');
    d.className = 'txt' + (t.id === selText ? ' sel' : '');
    d.dataset.id = t.id; d.textContent = t.t;
    d.style.left = t.x * G.W + 'px'; d.style.top = t.y * G.H + 'px';
    d.style.fontFamily = F.f; d.style.fontWeight = F.w; d.style.fontSize = px + 'px'; d.style.color = t.color;
    d.style.textShadow = isLight(t.color) ? `0 ${px * .03}px ${px * .15}px rgba(0,0,0,.35)` : 'none';
    tlayer.appendChild(d);
  });
}
function renderAll(){ renderBoard(); renderTabs(); renderPanel(); updCellbar(); updHist(); }
addEventListener('resize', () => { if (cur === 'editor') renderBoard(); else if (cur === 'layout') renderLayoutScreen(); });

/* ---------- Editor: aanraken ---------- */
const ptrs = new Map(); let gst = null, ghost = null;
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

function panCell(ci, dx, dy){
  const c = doc.cells[ci], r = G.rects[ci], ph = pool[c.p];
  const f = fit(r.w, r.h, ph.w, ph.h, c.z, c.cx, c.cy);
  c.cx -= dx / f.dw; c.cy -= dy / f.dh;
  styleImg(ci);
}
board.addEventListener('pointerdown', e => {
  const tEl = e.target.closest('.txt');
  board.setPointerCapture(e.pointerId);
  ptrs.set(e.pointerId, {x: e.clientX, y: e.clientY});
  if (ptrs.size === 1) {
    if (tEl) {
      const t = doc.texts.find(t => t.id === tEl.dataset.id);
      gst = {type:'tpend', t, el:tEl, sx:e.clientX, sy:e.clientY, x0:t.x, y0:t.y}; return;
    }
    const cEl = e.target.closest('.cell');
    if (!cEl) { gst = {type:'bg'}; return; }
    const ci = +cEl.dataset.i;
    gst = {type:'pend', ci, sx:e.clientX, sy:e.clientY, lx:e.clientX, ly:e.clientY};
    gst.timer = setTimeout(() => { if (gst && gst.type === 'pend') startSwapDrag(); }, 420);
  } else if (ptrs.size === 2 && gst && (gst.type === 'pend' || gst.type === 'pan')) {
    clearTimeout(gst.timer);
    const [a, b] = [...ptrs.values()];
    gst = {type:'pinch', ci:gst.ci, d0:dist(a, b) || 1, z0:doc.cells[gst.ci].z, mx:(a.x + b.x) / 2, my:(a.y + b.y) / 2};
  }
});
board.addEventListener('pointermove', e => {
  if (!ptrs.has(e.pointerId)) return;
  ptrs.set(e.pointerId, {x: e.clientX, y: e.clientY});
  if (!gst) return;
  if (gst.type === 'tpend' || gst.type === 'tdrag') {
    const dx = e.clientX - gst.sx, dy = e.clientY - gst.sy;
    if (gst.type === 'tpend' && Math.hypot(dx, dy) > 6) gst.type = 'tdrag';
    if (gst.type === 'tdrag') {
      gst.t.x = clamp(gst.x0 + dx / G.W, 0, 1); gst.t.y = clamp(gst.y0 + dy / G.H, 0, 1);
      gst.el.style.left = gst.t.x * G.W + 'px'; gst.el.style.top = gst.t.y * G.H + 'px';
    }
    return;
  }
  if (gst.type === 'pend') {
    if (Math.hypot(e.clientX - gst.sx, e.clientY - gst.sy) > 8) { clearTimeout(gst.timer); gst.type = 'pan'; }
    else return;
  }
  if (gst.type === 'pan') { panCell(gst.ci, e.clientX - gst.lx, e.clientY - gst.ly); gst.lx = e.clientX; gst.ly = e.clientY; return; }
  if (gst.type === 'pinch' && ptrs.size >= 2) {
    const [a, b] = [...ptrs.values()], c = doc.cells[gst.ci];
    c.z = clamp(gst.z0 * dist(a, b) / gst.d0, 1, 6);
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    panCell(gst.ci, mx - gst.mx, my - gst.my); gst.mx = mx; gst.my = my;
    return;
  }
  if (gst.type === 'swap') ghostMove(e.clientX, e.clientY, gst.ci);
});
function pointerEnd(e){
  if (!ptrs.has(e.pointerId)) return;
  ptrs.delete(e.pointerId);
  if (!gst) return;
  const t = gst.type;
  if (t === 'tpend') { const id = gst.t.id; gst = null; if (e.type !== 'pointercancel') tapText(id); return; }
  if (t === 'tdrag') { gst = null; commit(); return; }
  if (t === 'bg') { if (!ptrs.size) { gst = null; if (sel >= 0 || selText) { clearSel(); renderBoard(); updCellbar(); renderPanel(); } } return; }
  if (t === 'pend') { clearTimeout(gst.timer); const ci = gst.ci; gst = null; if (e.type !== 'pointercancel') tapCell(ci); return; }
  if (t === 'pan') { if (!ptrs.size) { gst = null; commit(); } return; }
  if (t === 'pinch') {
    if (ptrs.size === 1) { const [p] = [...ptrs.values()]; gst = {type:'pan', ci:gst.ci, lx:p.x, ly:p.y}; }
    else if (!ptrs.size) { gst = null; commit(); }
    return;
  }
  if (t === 'swap') {
    const target = ghostEnd(), from = gst.ci; gst = null;
    if (e.type !== 'pointercancel' && target >= 0 && target !== from) swapCells(from, target);
    else renderBoard();
  }
}
board.addEventListener('pointerup', pointerEnd);
board.addEventListener('pointercancel', pointerEnd);
board.addEventListener('lostpointercapture', e => { if (ptrs.has(e.pointerId)) pointerEnd(e); });

/* sleep-foto (ghost) */
function ghostStart(url, x, y){
  ghost = document.createElement('div'); ghost.className = 'ghost-drag';
  ghost.style.backgroundImage = `url('${url}')`;
  document.body.appendChild(ghost); ghost.dataset.t = -1;
  ghostMove(x, y, -1);
}
function ghostMove(x, y, from){
  if (!ghost) return -1;
  ghost.style.left = x + 'px'; ghost.style.top = y + 'px';
  const el = document.elementFromPoint(x, y);
  const c = el && el.closest ? el.closest('.cell') : null;
  const t = c ? +c.dataset.i : -1;
  if (String(t) !== ghost.dataset.t) {
    cellEls.forEach(d => d.classList.remove('tgt'));
    if (t >= 0 && t !== from) cellEls[t].classList.add('tgt');
    ghost.dataset.t = t;
  }
  return t;
}
function ghostEnd(){
  if (!ghost) return -1;
  const t = +ghost.dataset.t; ghost.remove(); ghost = null;
  cellEls.forEach(d => d.classList.remove('tgt', 'lift'));
  return t;
}
function startSwapDrag(){
  if (doc.cells.length < 2) return;
  const p = [...ptrs.values()][0]; if (!p) return;
  gst.type = 'swap';
  cellEls[gst.ci].classList.add('lift');
  if (navigator.vibrate) navigator.vibrate(10);
  ghostStart(pool[doc.cells[gst.ci].p].thumb, p.x, p.y);
}

function swapCells(a, b){
  const A = doc.cells[a], B = doc.cells[b];
  [A.p, B.p] = [B.p, A.p]; resetCell(A); resetCell(B);
  clearSel(); commit(); renderAll();
}
function placePhoto(ci, p){
  const j = doc.cells.findIndex(c => c.p === p);
  if (j === ci) return;
  if (j >= 0) { doc.cells[j].p = doc.cells[ci].p; resetCell(doc.cells[j]); }
  doc.cells[ci].p = p; resetCell(doc.cells[ci]);
  commit(); renderAll();
}
function relayout(ps, rnd){
  applyLayout(bestLayout(ps, rnd), ps, rnd);
  clearSel(); commit(); renderAll();
}
function tapCell(ci){
  if (swapMode) {
    swapMode = false;
    if (sel >= 0 && ci !== sel) { swapCells(sel, ci); return; }
  }
  sel = sel === ci ? -1 : ci; selText = null;
  renderBoard(); updCellbar();
  if (tab === 'photos' || tab === 'text') renderPanel();
}
function tapText(id){
  if (selText === id) { openTextEdit(id); return; }
  selText = id; sel = -1; swapMode = false; tab = 'text';
  renderBoard(); renderTabs(); renderPanel(); updCellbar();
}

/* actiebalk bij een geselecteerde foto */
function updCellbar(){
  const on = sel >= 0;
  $('#cellbar').classList.toggle('hidden', !on);
  const many = doc.cells.length > 1;
  $('#cb-swap').classList.toggle('hidden', !many);
  $('#cb-del').classList.toggle('hidden', !many);
}
$('#cb-swap').onclick = () => { swapMode = true; toast('Tik op een andere foto'); };
$('#cb-replace').onclick = () => { $('#file-one').click(); };
$('#cb-del').onclick = () => {
  if (sel < 0 || doc.cells.length < 2) return;
  relayout(usedPs().filter((_, i) => i !== sel));
};

/* bovenbalk */
$('#ed-undo').onclick = undo;
$('#ed-redo').onclick = redo;
$('#ed-shuffle').onclick = () => {
  const ps = usedPs();
  if (ps.length < 2) { toast("Shuffle werkt vanaf 2 foto's"); return; }
  applyLayout(bestLayout(ps, true, doc.lay), ps, true);
  clearSel(); commit(); renderAll();
};
$('#ed-close').onclick = () => sheet('Collage sluiten?', 'Niet bewaarde wijzigingen gaan verloren.', 'Sluiten', () => { resetAll(); show('start'); });

/* ---------- Editor: tabbladen ---------- */
function renderTabs(){
  $('#tabs').innerHTML = TABS.map(([k, n, i]) => `<button class="tab${k === tab ? ' on' : ''}" data-t="${k}">${ic(i)}${n}</button>`).join('');
}
$('#tabs').addEventListener('click', e => {
  const b = e.target.closest('.tab'); if (!b) return;
  tab = b.dataset.t;
  if (tab !== 'text' && selText) { selText = null; renderBoard(); }
  renderTabs(); renderPanel();
});
const panel = $('#panel');
function setRangeFill(inp){ inp.style.setProperty('--p', ((inp.value - inp.min) / (inp.max - inp.min) * 100) + '%'); }

function renderPanel(){
  const ps = usedPs(), n = ps.length;
  if (!n) return;
  const [fw, fh] = fmtWH();
  if (tab === 'layout') {
    panel.innerHTML = `<div class="lgrid noscroll">${LAYS[n].map((r, i) =>
      `<button class="lt${i === doc.lay ? ' on' : ''}" data-l="${i}">${mini(r, assign(r, ps).out, 44, fw / fh)}</button>`).join('')}</div>`;
    const on = panel.querySelector('.lt.on'); if (on) on.scrollIntoView({inline:'nearest', block:'nearest'});
  }
  else if (tab === 'photos') {
    const cp = sel >= 0 ? doc.cells[sel].p : -1;
    panel.innerHTML = `<div class="tray noscroll" id="tray">${pool.map((ph, p) =>
      `<div class="th${ps.includes(p) ? '' : ' off'}${p === cp ? ' cur' : ''}" data-p="${p}" style="background-image:url('${ph.thumb}')"></div>`).join('')}
      ${n < MAX ? `<button class="th add" id="tray-add" aria-label="Foto toevoegen">${ic('plus')}</button>` : ''}</div>
      <p class="hint">Sleep een foto naar een vak.</p>`;
  }
  else if (tab === 'format') {
    panel.innerHTML = `<div class="fmts noscroll">${FMTS.map(([k, a, b]) => {
      const s = 30 / Math.max(a, b);
      return `<button class="fmt${k === doc.format ? ' on' : ''}" data-f="${k}"><span style="width:${Math.round(a * s)}px;height:${Math.round(b * s)}px"></span>${k}</button>`;
    }).join('')}</div>`;
  }
  else if (tab === 'border') {
    panel.innerHTML = `
      <div class="sl"><label>Ruimte</label><input type="range" min="0" max="100" step="1" value="${doc.gap}" data-k="gap"><output>${doc.gap}</output></div>
      <div class="sl"><label>Hoeken</label><input type="range" min="0" max="100" step="1" value="${doc.radius}" data-k="radius"><output>${doc.radius}</output></div>`;
    panel.querySelectorAll('input[type=range]').forEach(setRangeFill);
  }
  else if (tab === 'color') {
    const custom = !BGS.includes(doc.bg.toUpperCase());
    panel.innerHTML = `<div class="sw">${BGS.map(c => `<button class="dot${c === doc.bg.toUpperCase() ? ' on' : ''}" data-c="${c}" style="background:${c}" aria-label="Kleur"></button>`).join('')}
      <label class="dot custom${custom ? ' on' : ''}" aria-label="Eigen kleur"><input type="color" id="bg-custom" value="${doc.bg}"></label></div>`;
  }
  else if (tab === 'text') {
    const t = doc.texts.find(t => t.id === selText);
    if (!t) {
      panel.innerHTML = `<div class="center"><button class="btn soft" id="tx-add" data-i="plus">${ic('plus')}Tekst toevoegen</button>
        ${doc.texts.length ? '<p class="hint">Tik op een tekst om hem aan te passen.</p>' : ''}</div>`;
    } else {
      const v = Math.round(t.size * 100);
      panel.innerHTML = `<div class="tpanel">
        <div class="chips noscroll">
          <button class="chip" id="tx-edit">${ic('edit')}Bewerk</button>
          <div class="mini-sl"><input type="range" min="3" max="25" step="1" value="${v}" id="tx-size"></div>
          <button class="chip red" id="tx-del" aria-label="Verwijder">${ic('trash')}</button>
        </div>
        <div class="chips noscroll">${FONTS.map(f => `<button class="chip${f.k === t.font ? ' on' : ''}" data-font="${f.k}" style="font-family:${f.f.replace(/"/g, '&quot;')};font-weight:${f.w}">${f.n}</button>`).join('')}</div>
        <div class="chips noscroll">${TCOLS.map(c => `<button class="cdot${c === t.color ? ' on' : ''}" data-tc="${c}" style="background:${c}" aria-label="Tekstkleur"></button>`).join('')}</div>
      </div>`;
      setRangeFill($('#tx-size'));
    }
  }
}

/* klikken in het paneel */
panel.addEventListener('click', e => {
  const t = e.target;
  const lt = t.closest('.lt');
  if (lt) { applyLayout(+lt.dataset.l, usedPs(), false); clearSel(); commit(); renderAll(); return; }
  const fm = t.closest('.fmt');
  if (fm) { doc.format = fm.dataset.f; commit(); renderBoard(); renderPanel(); return; }
  const dot = t.closest('.dot[data-c]');
  if (dot) { doc.bg = dot.dataset.c; commit(); renderBoard(); renderPanel(); return; }
  if (t.closest('#tray-add')) { pickMany('ed-add'); return; }
  if (t.closest('#tx-add')) { openTextEdit(null); return; }
  if (t.closest('#tx-edit')) { openTextEdit(selText); return; }
  if (t.closest('#tx-del')) { doc.texts = doc.texts.filter(x => x.id !== selText); selText = null; commit(); renderBoard(); renderPanel(); return; }
  const fb = t.closest('[data-font]');
  if (fb) { const tx = doc.texts.find(x => x.id === selText); if (tx) { tx.font = fb.dataset.font; commit(); renderBoard(); renderPanel(); } return; }
  const cb = t.closest('[data-tc]');
  if (cb) { const tx = doc.texts.find(x => x.id === selText); if (tx) { tx.color = cb.dataset.tc; commit(); renderBoard(); renderPanel(); } return; }
});
panel.addEventListener('input', e => {
  const t = e.target;
  if (t.matches('input[type=range]')) setRangeFill(t);
  if (t.dataset.k) { doc[t.dataset.k] = +t.value; t.nextElementSibling.textContent = t.value; renderBoard(); }
  else if (t.id === 'tx-size') { const tx = doc.texts.find(x => x.id === selText); if (tx) { tx.size = +t.value / 100; renderTexts(); } }
  else if (t.id === 'bg-custom') { doc.bg = t.value.toUpperCase(); renderBoard(); }
});
panel.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.k || t.id === 'tx-size') commit();
  if (t.id === 'bg-custom') { commit(); renderPanel(); }
});

/* foto's slepen vanuit het fotovak */
let tst = null;
panel.addEventListener('pointerdown', e => {
  const th = e.target.closest('.tray .th[data-p]'); if (!th) return;
  tst = {p: +th.dataset.p, el: th, id: e.pointerId, sx: e.clientX, sy: e.clientY, drag: false};
});
panel.addEventListener('pointermove', e => {
  if (!tst || e.pointerId !== tst.id) return;
  if (!tst.drag) {
    const dy = tst.sy - e.clientY, dx = Math.abs(e.clientX - tst.sx);
    if (dy > 12 && dy > dx) {
      tst.drag = true;
      try { tst.el.setPointerCapture(e.pointerId); } catch (er) {}
      ghostStart(pool[tst.p].thumb, e.clientX, e.clientY);
    } else return;
  }
  ghostMove(e.clientX, e.clientY, -1);
});
function trayEnd(e){
  if (!tst || e.pointerId !== tst.id) return;
  const s = tst; tst = null;
  if (s.drag) {
    const target = ghostEnd();
    if (e.type !== 'pointercancel' && target >= 0) placePhoto(target, s.p);
    return;
  }
  if (e.type === 'pointercancel') return;
  if (Math.hypot(e.clientX - s.sx, e.clientY - s.sy) > 10) return;
  tapTray(s.p);
}
panel.addEventListener('pointerup', trayEnd);
panel.addEventListener('pointercancel', trayEnd);
function tapTray(p){
  const ps = usedPs();
  if (sel >= 0) { placePhoto(sel, p); return; }
  const j = ps.indexOf(p);
  if (j >= 0) { sel = j; renderBoard(); updCellbar(); renderPanel(); return; }
  if (ps.length >= MAX) { toast("Max 9 foto's per collage"); return; }
  relayout(ps.concat(p));
}

/* ---------- Tekst typen ---------- */
let teId = null;
function openTextEdit(id){
  teId = id;
  const t = doc.texts.find(x => x.id === id);
  const inp = $('#te-input');
  inp.value = t ? t.t : '';
  const F = fontOf(t ? t.font : 'modern');
  inp.style.fontFamily = F.f; inp.style.fontWeight = F.w;
  $('#textedit').classList.add('show');
  inp.focus();
}
function closeTextEdit(){ $('#te-input').blur(); $('#textedit').classList.remove('show'); }
$('#te-cancel').onclick = closeTextEdit;
$('#te-done').onclick = () => {
  const v = $('#te-input').value.replace(/^\s+|\s+$/g, '');
  if (teId) {
    const t = doc.texts.find(x => x.id === teId);
    if (t) { if (v) t.t = v; else { doc.texts = doc.texts.filter(x => x.id !== teId); selText = null; } }
  } else if (v) {
    const id = 't' + Date.now().toString(36);
    doc.texts.push({id, t: v, x: .5, y: .5, size: .09, color: '#FFFFFF', font: 'modern'});
    selText = id; sel = -1;
  }
  closeTextEdit(); commit(); tab = 'text'; renderAll();
};

/* ---------- 4. Opslaan ---------- */
function roundRect(x, X, Y, w, h, r){
  r = Math.min(r, w / 2, h / 2);
  x.beginPath();
  x.moveTo(X + r, Y); x.lineTo(X + w - r, Y); x.quadraticCurveTo(X + w, Y, X + w, Y + r);
  x.lineTo(X + w, Y + h - r); x.quadraticCurveTo(X + w, Y + h, X + w - r, Y + h);
  x.lineTo(X + r, Y + h); x.quadraticCurveTo(X, Y + h, X, Y + h - r);
  x.lineTo(X, Y + r); x.quadraticCurveTo(X, Y, X + r, Y); x.closePath();
}
async function exportBlob(){
  const [fw, fh] = fmtWH(), LONG = 2400;
  const W = fw >= fh ? LONG : Math.round(LONG * fw / fh);
  const H = fw >= fh ? Math.round(LONG * fh / fw) : LONG;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  x.fillStyle = doc.bg; x.fillRect(0, 0, W, H);
  x.imageSmoothingQuality = 'high';
  const g = geom(W, H);
  doc.cells.forEach((cell, i) => {
    const r = g.rects[i], ph = pool[cell.p];
    const f = fit(r.w, r.h, ph.w, ph.h, cell.z, cell.cx, cell.cy);
    x.save(); roundRect(x, r.x, r.y, r.w, r.h, g.rad); x.clip();
    x.drawImage(ph.img, r.x + f.dx, r.y + f.dy, f.dw, f.dh);
    x.restore();
  });
  doc.texts.forEach(t => {
    const F = fontOf(t.font), px = t.size * W, lines = t.t.split('\n'), lh = px * 1.15;
    x.save();
    x.font = `${F.w} ${px}px ${F.f}`; x.fillStyle = t.color; x.textAlign = 'center'; x.textBaseline = 'middle';
    if (isLight(t.color)) { x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = px * .15; x.shadowOffsetY = px * .03; }
    lines.forEach((ln, k) => x.fillText(ln, t.x * W, t.y * H + (k - (lines.length - 1) / 2) * lh));
    x.restore();
  });
  const blob = await toBlob(c, 0.92);
  c.width = c.height = 0;
  return blob;
}
const canShareFiles = f => { try { return !!(navigator.canShare && navigator.canShare({files: [f]})); } catch (e) { return false; } };
$('#ed-save').onclick = async () => {
  clearSel(); renderBoard(); updCellbar();
  loading(true, 'Collage maken…');
  try {
    const blob = await exportBlob();
    const d = new Date(), pad = v => String(v).padStart(2, '0');
    const name = `FinnCollage-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}.jpg`;
    saveFile = new File([blob], name, {type: 'image/jpeg'});
    if (saveUrl) URL.revokeObjectURL(saveUrl);
    saveUrl = URL.createObjectURL(blob);
    $('#save-img').src = saveUrl;
    $('#save-hint').textContent = canShareFiles(saveFile) ? "Kies daarna 'Bewaar afbeelding'." : 'Of houd de foto ingedrukt om te bewaren.';
    show('save');
  } catch (e) { toast('Er ging iets mis. Probeer opnieuw.'); }
  loading(false);
};
$('#save-btn').onclick = () => {
  if (!saveFile) return;
  if (canShareFiles(saveFile)) {
    navigator.share({files: [saveFile]}).catch(() => {});
  } else {
    const a = document.createElement('a'); a.href = saveUrl; a.download = saveFile.name;
    document.body.appendChild(a); a.click(); a.remove();
    toast('Gedownload');
  }
};
$('#save-back').onclick = () => show('editor');
$('#new-btn').onclick = () => { resetAll(); show('start'); };

/* ---------- Telefoon-gedrag ---------- */
document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('dblclick', e => e.preventDefault());
document.addEventListener('contextmenu', e => { if (!e.target.closest('#save-img')) e.preventDefault(); });

if ('serviceWorker' in navigator) {
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
})();
