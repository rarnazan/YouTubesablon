// Tuvalet kapısı videosu — Canvas 2D, 1280x720, renderAt(c,t) saf ve deterministik.
// Sahne zamanları data.js (ses hizalamasından). Stil geçici: düz vektör, kalın kontür.
const W = 1280, H = 720;
const INK = '#2b2622', CREAM = '#f4ecd8', WALL = '#efe4c8', FLOOR = '#d9c79f', GREEN = '#78b08a', GREEN2 = '#5a9a72', MUST = '#e8b230', NAVY = '#2d3e66', BROWN = '#6b4a34', RED = '#d4493a', PAPER = '#fffaf0', SKIN = '#f1c9a5', GREY = '#cfc6b2', BLUE = '#6aa3c8', FONT = 'system-ui,"DejaVu Sans",sans-serif';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = x => { x = clamp(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2 };
const eo = x => 1 - Math.pow(1 - clamp(x), 3);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const pop = (t, a, dur = .35) => { const u = clamp((t - a) / dur); return u <= 0 ? 0 : (u >= 1 ? 1 : 1 + Math.sin(u * Math.PI) * .15 - (1 - u) * (1 - u) * .0) * eo(u) };
function rng(s) { s = s >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let r = Math.imul(s ^ s >>> 15, 1 | s); r = r + Math.imul(r ^ r >>> 7, 61 | r) ^ r; return ((r ^ r >>> 14) >>> 0) / 4294967296 } }
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r) }
function fs(c, fill, lw = 4) { if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke() } }
function box(c, x, y, w, h, r, fill, lw = 4) { rr(c, x, y, w, h, r); fs(c, fill, lw) }
function circ(c, x, y, r, fill, lw = 4) { c.beginPath(); c.arc(x, y, Math.max(.1, r), 0, Math.PI * 2); fs(c, fill, lw) }
function line(c, pts, lw = 4, col = INK) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke() }
function fat(c, a, b, lw, col) { line(c, [a, b], lw + 8, INK); line(c, [a, b], lw, col) }
function txt(c, s, x, y, size = 32, col = INK, align = 'center', weight = '700') { c.font = `${weight} ${size}px ${FONT}`; c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y) }
function dash(c, pts, lw, col, d = [10, 10], off = 0) { c.save(); c.setLineDash(d); c.lineDashOffset = off; line(c, pts, lw, col); c.restore() }
function zoom(c, z, cx = W / 2, cy = H / 2) { c.translate(cx, cy); c.scale(z, z); c.translate(-cx, -cy) }

// ---- arka planlar
function bgPlain(c) { c.fillStyle = CREAM; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(120,100,60,.06)'; const r = rng(5); for (let i = 0; i < 70; i++) { c.beginPath(); c.arc(r() * W, r() * 540, 2 + r() * 3, 0, 7); c.fill() } }
function bgCorr(c) { c.fillStyle = WALL; c.fillRect(0, 0, W, H); c.fillStyle = FLOOR; c.fillRect(0, 470, W, 250); line(c, [[0, 470], [W, 470]], 4); c.fillStyle = '#d2c196'; c.fillRect(0, 452, W, 18); line(c, [[0, 452], [W, 452]], 3) }
function bgDark(c) { c.fillStyle = '#243252'; c.fillRect(0, 0, W, H) }

// ---- nesneler
function person(c, x, y, s = 1, o = {}) {
  const shirt = o.shirt || MUST, pants = o.pants || NAVY, hair = o.hair || BROWN, back = !!o.back, t = o.t || 0, pose = o.pose || 'stand', mood = o.mood || 'neutral';
  const legH = 105 * s, bodyH = 118 * s, bw = 90 * s, hr = 46 * s;
  const bob = pose === 'tense' ? Math.abs(Math.sin(t * 7)) * 7 * s : Math.sin(t * 1.7) * 2 * s;
  const hipY = y - legH - bob, shY = hipY - bodyH, hdY = shY - hr * .8, sw = o.walk != null ? Math.sin(o.walk) * 34 * s : 0;
  // bacaklar
  let lf = [-22 * s + sw, y], rf = [22 * s - sw, y];
  if (pose === 'tense') { lf = [16 * s, y]; rf = [-16 * s, y] }
  if (pose === 'lean') { lf = [-30 * s, y]; rf = [26 * s, y] }
  fat(c, [x - 20 * s, hipY], [x + lf[0], lf[1] - 12 * s], 30 * s, pants); fat(c, [x + 20 * s, hipY], [x + rf[0], rf[1] - 12 * s], 30 * s, pants);
  box(c, x + lf[0] - 22 * s, y - 16 * s, 44 * s, 18 * s, 9 * s, '#3a2f2a', 3); box(c, x + rf[0] - 22 * s, y - 16 * s, 44 * s, 18 * s, 9 * s, '#3a2f2a', 3);
  // sırt çantası
  if (back) box(c, x - 40 * s, shY + 8 * s, 80 * s, 92 * s, 16 * s, '#e3d2a8', 4); else { box(c, x - bw / 2 - 12 * s, shY + 22 * s, 20 * s, 70 * s, 8 * s, '#e3d2a8', 3); box(c, x + bw / 2 - 8 * s, shY + 22 * s, 20 * s, 70 * s, 8 * s, '#e3d2a8', 3) }
  // gövde
  box(c, x - bw / 2, shY, bw, bodyH, 26 * s, shirt, 4);
  if (back) { box(c, x - 34 * s, shY + 14 * s, 68 * s, 84 * s, 14 * s, '#ead9ad', 4); line(c, [[x - 20 * s, shY + 48 * s], [x + 20 * s, shY + 48 * s]], 3) }
  // kollar
  const sL = [x - bw / 2 + 8 * s, shY + 22 * s], sR = [x + bw / 2 - 8 * s, shY + 22 * s];
  const P = { stand: [[-56, 100], [56, 100]], phone: [[-50, 102], [-8, 58]], tense: [[34, 62], [-34, 62]], lean: [[-52, 100], [44, 84]], shrug: [[-92, 52], [92, 52]], think: [[-50, 100], [-6, -4]], up: [[-50, 100], [64, 8]], watch: [[-50, 100], [-14, 44]] }[pose] || [[-56, 100], [56, 100]];
  const hL = [sL[0] + P[0][0] * s, sL[1] + P[0][1] * s], hR = [sR[0] + P[1][0] * s, sR[1] + P[1][1] * s];
  if (o.ph) { /* telefon sağ elde, ekran kameraya dönük değil */ }
  fat(c, sL, hL, 26 * s, shirt); fat(c, sR, hR, 26 * s, shirt); circ(c, hL[0], hL[1], 13 * s, SKIN, 3); circ(c, hR[0], hR[1], 13 * s, SKIN, 3);
  if (o.phone) { box(c, hR[0] - 14 * s, hR[1] - 40 * s, 30 * s, 52 * s, 6 * s, NAVY, 3); box(c, hR[0] - 10 * s, hR[1] - 35 * s, 22 * s, 38 * s, 3 * s, '#dbe9f4', 0) }
  // baş
  circ(c, x, hdY, hr, SKIN, 4);
  if (back) circ(c, x, hdY, hr - 1, hair, 4); else {
    c.beginPath(); c.arc(x, hdY, hr, Math.PI * 1.03, Math.PI * 1.97); c.quadraticCurveTo(x + 18 * s, hdY - hr * .45, x - hr, hdY - 4 * s); c.closePath(); fs(c, hair, 4); circ(c, x, hdY, hr, null, 4);
    const lk = (o.look || 0) * 6 * s, ey = hdY + 4 * s;
    circ(c, x - 16 * s + lk, ey, 4.6 * s, INK, 0); circ(c, x + 16 * s + lk, ey, 4.6 * s, INK, 0);
    if (mood === 'worry') { line(c, [[x - 26 * s, ey - 14 * s], [x - 8 * s, ey - 20 * s]], 3); line(c, [[x + 26 * s, ey - 14 * s], [x + 8 * s, ey - 20 * s]], 3) }
    const my = hdY + 24 * s; c.beginPath();
    if (mood === 'happy') c.arc(x, my - 6 * s, 12 * s, .15 * Math.PI, .85 * Math.PI); else if (mood === 'worry') c.arc(x, my + 10 * s, 11 * s, 1.15 * Math.PI, 1.85 * Math.PI); else if (mood === 'calm') c.arc(x, my - 4 * s, 9 * s, .2 * Math.PI, .8 * Math.PI); else { c.moveTo(x - 9 * s, my); c.lineTo(x + 9 * s, my) }
    c.strokeStyle = INK; c.lineWidth = 3.5; c.lineCap = 'round'; c.stroke();
  }
  return { head: [x, hdY - hr], hand: hR, hl: hL, chest: [x, shY + 55 * s] };
}
function door(c, x, y, s = 1, o = {}) {
  const w = 190 * s, h = 330 * s;
  c.fillStyle = '#ffe48a'; c.fillRect(x - w / 2 - 8 * s, y - 3 * s, w + 16 * s, 7 * s);
  box(c, x - w / 2 - 12 * s, y - h - 12 * s, w + 24 * s, h + 12 * s, 6 * s, '#c9b98f', 4);
  if (o.ajar) { box(c, x - w / 2, y - h, w, h, 3, '#33291f', 4); o.ajar(c, x - w / 2, y - h, w, h) }
  const dw = o.ajar ? w * .38 : w; box(c, x - w / 2, y - h, dw, h, 4 * s, GREEN, 4);
  if (!o.ajar) { box(c, x - w / 2 + 24 * s, y - h + 30 * s, w - 48 * s, h * .34, 8 * s, GREEN2, 3); box(c, x - w / 2 + 24 * s, y - h * .5, w - 48 * s, h * .42, 8 * s, GREEN2, 3) }
  const hx = o.ajar ? x - w / 2 + dw - 18 * s : x + w / 2 - 30 * s;
  circ(c, hx, y - h * .46, 11 * s, '#f1e6c5', 3); line(c, [[hx, y - h * .46], [hx - 26 * s, y - h * .46]], 7 * s, INK);
  if (o.ind !== null) { const col = o.ind === 'green' ? '#58b368' : o.ind === 'grey' ? GREY : RED; box(c, hx - 14 * s, y - h * .58, 28 * s, 14 * s, 5 * s, col, 3) }
  if (o.plate) box(c, x - 40 * s, y - h - 70 * s, 80 * s, 36 * s, 6 * s, '#ece3cc', 3);
  return { top: y - h, w, h };
}
function sign(c, x, y, w, h, text, size = 22, rot = 0, fill = '#fff8dc') { c.save(); c.translate(x, y); c.rotate(rot); box(c, -w / 2, -h / 2, w, h, 8, fill, 3); txt(c, text, 0, 1, size, INK); c.restore() }
function phone(c, x, y, s, text, o = {}) {
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s);
  box(c, -95, -190, 190, 380, 30, NAVY, 5); box(c, -80, -166, 160, 332, 16, '#dbe9f4', 3);
  if (text != null) txt(c, text, 0, -20, o.size || 52, NAVY);
  if (o.draw) o.draw(c); c.restore();
}
function clock(c, x, y, r, min, o = {}) {
  circ(c, x, y, r, PAPER, 5); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(c, [[x + Math.sin(a) * r * .84, y - Math.cos(a) * r * .84], [x + Math.sin(a) * r * .94, y - Math.cos(a) * r * .94]], Math.max(2, r * .03)) }
  const m = min * 6 * Math.PI / 180, h = (min / 12) * 6 * Math.PI / 180;
  line(c, [[x, y], [x + Math.sin(h) * r * .5, y - Math.cos(h) * r * .5]], Math.max(4, r * .07)); line(c, [[x, y], [x + Math.sin(m) * r * .78, y - Math.cos(m) * r * .78]], Math.max(3, r * .05));
  if (o.sec != null) { const a = o.sec; line(c, [[x - Math.sin(a) * r * .15, y + Math.cos(a) * r * .15], [x + Math.sin(a) * r * .86, y - Math.cos(a) * r * .86]], Math.max(2, r * .025), RED) }
  circ(c, x, y, Math.max(4, r * .06), INK, 0);
}
function stopw(c, x, y, r, label, o = {}) { box(c, x - r * .12, y - r - r * .3, r * .24, r * .3, 4, '#c9b98f', 4); circ(c, x, y, r, PAPER, 5); txt(c, label, x, y + 2, r * .5, o.col || NAVY); if (o.arc != null) { c.beginPath(); c.arc(x, y, r * .82, -Math.PI / 2, -Math.PI / 2 + o.arc * Math.PI * 2); c.strokeStyle = MUST; c.lineWidth = r * .1; c.lineCap = 'round'; c.stroke() } }
function face(c, kind) { circ(c, 0, 0, 46, '#fff0b8', 4); circ(c, -15, -8, 5, INK, 0); circ(c, 15, -8, 5, INK, 0); c.beginPath(); if (kind === 0) { c.ellipse(0, 18, 9, 12, 0, 0, 7); line(c, [[-26, -22], [-8, -16]], 4); line(c, [[26, -22], [8, -16]], 4) } else if (kind === 1) { c.ellipse(0, 16, 12, 14, 0, 0, 7) } else { c.moveTo(-16, 20); c.quadraticCurveTo(0, 8, 16, 20) } c.strokeStyle = INK; c.lineWidth = 4; c.stroke() }
function eye(c, x, y, s) { c.beginPath(); c.ellipse(x, y, 46 * s, 26 * s, 0, 0, 7); fs(c, PAPER, 5); circ(c, x, y, 16 * s, NAVY, 4); circ(c, x, y, 6 * s, INK, 0) }
function sticker(c, x, y, n, on, k = 1, r = 46) { c.save(); c.translate(x, y); c.scale(k, k); if (on) { c.shadowColor = 'rgba(232,178,48,.9)'; c.shadowBlur = 24 } circ(c, 0, 0, r, on ? MUST : '#e2dccb', 5); c.shadowBlur = 0; txt(c, String(n), 0, 3, r * 1.1, on ? INK : '#b9b09a'); c.restore() }
function bubble(c, x, y, text, tx, ty, o = {}) { c.font = `700 ${o.size || 30}px ${FONT}`; const w = c.measureText(text).width + 44, h = (o.size || 30) + 36; c.save(); c.globalAlpha = o.a == null ? 1 : o.a; box(c, x - w / 2, y - h / 2, w, h, 20, PAPER, 4); c.beginPath(); c.moveTo(x - 12, y + h / 2 - 2); c.lineTo(tx, ty); c.lineTo(x + 14, y + h / 2 - 2); c.closePath(); c.fillStyle = PAPER; c.fill(); line(c, [[x - 12, y + h / 2], [tx, ty], [x + 14, y + h / 2]], 4); txt(c, text, x, y + 2, o.size || 30, INK); c.restore() }
function check(c, x, y, s, col = '#3f9b5a') { line(c, [[x - s * .5, y], [x - s * .12, y + s * .4], [x + s * .55, y - s * .45]], s * .24, col) }
function cross(c, x, y, s, col = RED) { line(c, [[x - s / 2, y - s / 2], [x + s / 2, y + s / 2]], s * .2, col); line(c, [[x + s / 2, y - s / 2], [x - s / 2, y + s / 2]], s * .2, col) }
function qmark(c, x, y, s, a = 1, col = MUST) { c.save(); c.globalAlpha = a; txt(c, '?', x, y, s, col, 'center', '900'); c.restore() }
function headSec(c, x, y, r, tt, speed, o = {}) { circ(c, x, y, r, SKIN, 5); c.beginPath(); c.arc(x, y, r, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); fs(c, BROWN, 4); circ(c, x, y + r * .08, r * .55, PAPER, 5); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(c, [[x + Math.sin(a) * r * .46, y + r * .08 - Math.cos(a) * r * .46], [x + Math.sin(a) * r * .52, y + r * .08 - Math.cos(a) * r * .52]], 2) } const a1 = tt * speed, a2 = a1 / 12; if (o.blur) { c.save(); c.globalAlpha = .25; for (let k = 1; k < 5; k++) line(c, [[x, y + r * .08], [x + Math.sin(a1 - k * .5) * r * .44, y + r * .08 - Math.cos(a1 - k * .5) * r * .44]], 5); c.restore() } line(c, [[x, y + r * .08], [x + Math.sin(a1) * r * .44, y + r * .08 - Math.cos(a1) * r * .44]], 5, RED); line(c, [[x, y + r * .08], [x + Math.sin(a2) * r * .28, y + r * .08 - Math.cos(a2) * r * .28]], 6); circ(c, x, y + r * .08, 5, INK, 0) }

// ---- sahneler (c, t=yerel sn, d=süre)
const friends = (c, t, pos) => pos.forEach(([x, col], i) => person(c, x, 480, .62, { shirt: col, pants: '#4a4a55', hair: i % 2 ? '#2b2622' : '#a0522d', t: t + i, back: false }));
const SC = [];
// 1
SC[1] = (c, t, d) => { bgCorr(c); c.save(); zoom(c, 1 + t * .012, 640, 300); door(c, 860, 470, 1, { ind: 'red' }); person(c, 430, 478, 1.05, { back: true, t }); c.restore() };
// 2-3
const phoneScene = (txtA, txtB, flip) => (c, t, d) => { bgCorr(c); c.save(); c.filter = 'blur(7px)'; door(c, 960, 470, .9, { ind: 'red' }); c.restore(); const s = txtB && t > flip ? txtB : txtA; const k = txtB ? 1 + (t > flip && t < flip + .25 ? .06 * Math.sin((t - flip) / .25 * Math.PI) : 0) : 1;
  fat(c, [820, 780], [620, 530], 70, MUST); circ(c, 604, 512, 44, SKIN, 5); phone(c, 520, 290, 1.3 * k, null, { rot: -.12 }); c.save(); c.translate(520, 290); c.rotate(-.12); txt(c, s, 0, -30 * k, 60 * k, NAVY); txt(c, 'ÇARŞAMBA', 0, 50 * k, 20, '#7d8da6'); c.restore();
  if (txtB && t > flip && t < flip + .6) { c.save(); c.globalAlpha = .5 * (1 - (t - flip) / .6); circ(c, 520, 290, 260 * (1 + (t - flip)), null, 6); c.restore() } };
SC[2] = phoneScene('14.03'); SC[3] = phoneScene('14.03', '14.04', 1.5);
// 4
SC[4] = (c, t, d) => { bgCorr(c); door(c, 860, 470, 1.05, { ajar: (c, x, y, w, h) => { c.save(); c.beginPath(); c.rect(x + 2, y + 2, w - 4, h - 4); c.clip(); c.fillStyle = '#e9dcc0'; c.fillRect(x, y, w, h); c.fillStyle = '#c9a37a'; c.fillRect(x, y + h - 40, w, 40); const u = pop(t, .5), v = pop(t, 1.0), z = pop(t, 1.5);
  c.save(); c.translate(x + 40, y + h - 40); c.scale(u, u); box(c, 0, -80, 70, 80, 14, '#b4563e', 4); box(c, -10, -50, 20, 50, 8, '#b4563e', 4); c.restore();
  c.save(); c.translate(x + 150, y + h - 40); c.scale(v, v); box(c, -20, -50, 40, 50, 6, '#c0623a', 4); line(c, [[0, -50], [-20, -90]], 5, '#3f9b5a'); line(c, [[0, -50], [22, -92]], 5, '#3f9b5a'); line(c, [[0, -50], [0, -104]], 5, '#3f9b5a'); c.restore();
  c.save(); c.translate(x + 100, y + h - 12); c.scale(z, z); box(c, -70, -26, 140, 26, 12, '#c9505a', 4); c.restore(); c.restore() } });
  person(c, 400, 478, 1.05, { pose: 'tense', mood: 'worry', t, look: 1 }); bubble(c, 405, 140, '?!', 420, 175, { a: seg(t, 1, 1.4) }) };
// 5
SC[5] = (c, t, d) => { bgPlain(c); person(c, 360, 480, 1.0, { pose: 'phone', phone: true, t, look: 1 }); const k = eo(seg(t, 0, .4)); c.save(); c.translate(860, 270); c.scale(k, k); c.rotate(.05); box(c, -150, -120, 300, 240, 28, NAVY, 5); box(c, -130, -100, 260, 200, 14, '#dbe9f4', 3); txt(c, '14.04', 0, 0, 84, NAVY); c.restore(); const ck = pop(t, .9, .4); c.save(); c.translate(1020, 160); c.scale(ck, ck); circ(c, 0, 0, 52, '#c8ecd0', 5); check(c, 0, 0, 56); c.restore() };
// 6
SC[6] = (c, t, d) => { bgPlain(c); const hx = 480, hy = 330; circ(c, hx, hy, 150, SKIN, 6); c.beginPath(); c.arc(hx, hy, 150, Math.PI * .95, Math.PI * 1.9); c.closePath(); fs(c, BROWN, 5); circ(c, hx + 40, hy + 2, 8, INK, 0); line(c, [[hx + 146, hy + 24], [hx + 176, hy + 36], [hx + 146, hy + 50]], 5); line(c, [[hx + 50, hy + 92], [hx + 96, hy + 96]], 5); line(c, [[hx - 40, hy + 148], [hx - 40, hy + 240]], 60, SKIN);
  [[760, 190], [910, 300], [1060, 190]].forEach(([x, y], i) => { const k = pop(t, .5 + i * 1.3, .5); if (k <= 0) return; c.save(); c.translate(x, y + Math.sin(t * 1.6 + i) * 6); c.scale(k, k); c.beginPath(); c.arc(0, 0, 60, 0, 7); c.fillStyle = 'rgba(255,255,255,.7)'; c.fill(); c.setLineDash([12, 10]); c.lineDashOffset = -t * 8; c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); c.setLineDash([]); txt(c, String(i + 1), 0, 4, 66, '#a79c80'); c.restore() }) };
// 7
SC[7] = (c, t, d) => { bgCorr(c); c.save(); zoom(c, 1.35 + t * .02, 640, 400); door(c, 640, 480, 1.4, { ind: 'red' }); c.restore(); sticker(c, 130, 110, 1, true, pop(t, .3)); sticker(c, 240, 110, 2, false, 1, 36); sticker(c, 330, 110, 3, false, 1, 36) };
// 8
SC[8] = (c, t, d) => { bgPlain(c); c.fillStyle = '#e1d4b0'; c.fillRect(0, 430, W, 290); line(c, [[0, 430], [W, 430]], 4); box(c, 400, 40, 480, 150, 18, NAVY, 5); txt(c, 'Sizden önce', 640, 85, 32, '#cfe0f5'); const n = t < 1.2 ? 3 : t < 2.2 ? 2 : 2; txt(c, n + ' kişi var', 640, 140, 54, '#ffd75a');
  for (let i = 0; i < 4; i++) { box(c, 120 + i * 100, 400, 80, 40, 8, '#b4a27a', 4); line(c, [[130 + i * 100, 440], [130 + i * 100, 480]], 5); line(c, [[190 + i * 100, 440], [190 + i * 100, 480]], 5) }
  person(c, 820, 480, .95, { t, mood: 'calm' }); const tk = pop(t, .3); c.save(); c.translate(940, 330); c.rotate(.1); c.scale(tk, tk); box(c, -50, -34, 100, 68, 8, PAPER, 4); txt(c, '17', 0, 2, 38, RED); c.restore() };
// 9
SC[9] = (c, t, d) => { bgCorr(c); door(c, 880, 470, 1.05, { ind: 'red' }); box(c, 800, 80, 160, 70, 10, NAVY, 5); txt(c, '—', 880, 114, 60, Math.sin(t * 4) > 0 ? '#ffd75a' : '#7d8da6'); person(c, 420, 478, 1.0, { t, mood: 'worry' }) };
// 10
SC[10] = (c, t, d) => { bgPlain(c); c.fillStyle = '#b98a5c'; c.fillRect(0, 520, W, 200); line(c, [[0, 520], [W, 520]], 5); const u = eo(seg(t, 0, .5)); c.save(); c.translate(640, 300 + (1 - u) * 120); c.rotate(-.035); box(c, -250, -230, 500, 440, 6, '#fffdf2', 5); txt(c, 'Bekleme Kuyruklarının', 0, -170, 36, INK); txt(c, 'Psikolojisi', 0, -126, 40, INK); txt(c, '1985', 0, -70, 30, RED);
  for (let i = 0; i < 7; i++) { line(c, [[-190, -10 + i * 30], [190 - (i % 3) * 50, -10 + i * 30]], 6, '#cdc6b4') } line(c, [[-190, 80], [140, 80]], 6, MUST); c.restore() };
// 11
SC[11] = (c, t, d) => { bgPlain(c); txt(c, 'süresi bilinen', 220, 200, 30, INK, 'left'); box(c, 220, 230, 760, 56, 28, '#fff', 4); const a = ease(seg(t, .3, 1.8)); box(c, 224, 234, Math.max(0, 752 * a * .86), 48, 24, '#78b08a', 0); box(c, 220, 230, 760, 56, 28, null, 4); txt(c, '3 dk', 1040, 258, 36, INK, 'left');
  txt(c, 'süresi bilinmeyen', 220, 380, 30, INK, 'left'); box(c, 220, 410, 760, 56, 28, '#fff', 4); const b = ease(seg(t, .6, 3.2)); box(c, 224, 414, Math.max(0, 752 * b), 48, 24, MUST, 0); dash(c, [[980, 438], [1200 + 40 * b, 438]], 6, INK, [14, 12], -t * 20); box(c, 220, 410, 760, 56, 28, null, 4); qmark(c, 1090, 438, 70, seg(t, 1.5, 2)) };
// 12
SC[12] = (c, t, d) => { bgCorr(c); door(c, 400, 470, .98, { ind: 'red' }); door(c, 880, 470, .98, { ind: 'red' }); const k = pop(t, .6); c.save(); c.translate(400, 300); c.scale(k, k); sign(c, 0, 0, 220, 70, 'kısa bir işlem sürüyor', 20, -.04); c.restore(); box(c, 828, 292, 104, 30, 6, 'rgba(255,248,220,.0)', 0) };
// 13
SC[13] = (c, t, d) => { bgCorr(c); door(c, 860, 470, 1.05, { ind: 'red' }); const a = pop(t, .2), b = pop(t, .9); c.save(); c.translate(860, 110); c.scale(a, a); sign(c, -110, 0, 170, 64, 'süre', 30); line(c, [[-190, 0], [-30, 0]], 7, RED); c.restore(); c.save(); c.translate(860, 110); c.scale(b, b); sign(c, 110, 0, 220, 64, 'açıklama', 30); line(c, [[0, 0], [220, 0]], 7, RED); c.restore(); person(c, 420, 478, 1.0, { pose: 'shrug', mood: 'worry', t }) };
// 14
SC[14] = (c, t, d) => { bgCorr(c); const a = eo(seg(t, 0, .6)); c.save(); c.globalAlpha = a; door(c, 360, 470, .9, { ind: 'red' }); door(c, 920, 470, .9, { ind: 'red' }); person(c, 190, 478, .78, { t, mood: 'neutral' }); person(c, 750, 478, .78, { t: t + 1, mood: 'neutral' }); c.restore();
  const k = pop(t, 2.4, .5); c.save(); c.translate(360, 160); c.scale(k, k); sign(c, 0, 0, 240, 74, 'en geç 3 dk', 32, 0); c.restore(); const h = seg(t, 4.6, 5.4); if (h > 0) { c.save(); c.globalAlpha = h; c.setLineDash([12, 9]); box(c, 852, 124, 136, 64, 10, null, 4); c.restore(); c.setLineDash([]); box(c, 862, 134, 116, 44, 6, '#ece3cc', 3) } };
// 15
SC[15] = (c, t, d) => { bgPlain(c); c.save(); c.globalAlpha = .28; door(c, 280, 470, .8, { ind: 'red' }); door(c, 1000, 470, .8, { ind: 'red' }); c.restore(); const k = pop(t, .2); c.save(); c.translate(640, 300); c.scale(k, k); stopw(c, -170, 0, 120, '3:00', { arc: .98 }); stopw(c, 170, 0, 120, '3:00', { arc: .98 }); c.restore(); txt(c, '=', 640, 300, 100, INK) };
// 16
SC[16] = (c, t, d) => { bgCorr(c); c.save(); c.globalAlpha = .22; door(c, 980, 470, .95, { ind: 'red' }); c.restore(); door(c, 760, 470, 1.0, { ind: 'red' }); sign(c, 760, 120, 240, 70, 'en geç 3 dk', 30); person(c, 420, 478, 1.0, { pose: 'lean', mood: 'happy', t }); bubble(c, 330, 110, 'bir şey değil', 380, 205, { a: seg(t, .5, .9) }) };
// 17
SC[17] = (c, t, d) => { bgCorr(c); c.save(); c.globalAlpha = .22; door(c, 240, 470, .9, { ind: 'red' }); c.restore(); door(c, 960, 470, 1.0, { ind: 'red' }); person(c, 600, 478, 1.0, { pose: 'tense', mood: 'worry', t, look: 1 }); bubble(c, 420, 90, 'şimdi mi çıkar?', 560, 200, { a: seg(t, .2, .5) * (t < 2.6 ? 1 : .35) }); bubble(c, 820, 130, 'hiç çıkmaz mı?', 650, 215, { a: seg(t, 2.0, 2.4) }) };
// 18
SC[18] = (c, t, d) => { bgPlain(c); const g = 1 + Math.sin(t * 4) * .06; c.save(); c.shadowColor = 'rgba(232,178,48,.8)'; c.shadowBlur = 50; qmark(c, 400, 290, 360 * g); c.restore(); c.save(); c.globalAlpha = .35; stopw(c, 900, 320, 110, '3:00'); c.restore(); person(c, 1120, 480, .6, { t, mood: 'worry' }); qmark(c, 1120, 130, 70, seg(t, .6, 1)) };
// 19
SC[19] = (c, t, d) => { bgCorr(c); door(c, 960, 470, .95, { ind: 'red' }); friends(c, t, [[560, '#d86c5f'], [740, '#5b8fb0']]); person(c, 380, 480, .78, { t, mood: 'neutral' }) };
// 20
SC[20] = (c, t, d) => { bgPlain(c); c.fillStyle = '#e1d4b0'; c.fillRect(0, 470, W, 250); line(c, [[0, 470], [W, 470]], 4); box(c, 1030, 300, 150, 170, 12, '#b4a27a', 5); [[880, '#d86c5f'], [680, '#5b8fb0'], [480, MUST]].forEach(([x, col], i) => { person(c, x, 480, .72, { shirt: col, pants: '#4a4a55', hair: '#2b2622', t: t + i }); const k = pop(t, .4 + i * .5); c.save(); c.translate(x, 160); c.scale(k, k); circ(c, 0, 0, 36, MUST, 4); txt(c, String(i + 1), 0, 3, 40, INK); c.restore() }); for (let i = 0; i < 4; i++) line(c, [[360 + i * 180, 478], [400 + i * 180, 478]], 5, '#a89868') };
// 21
SC[21] = (c, t, d) => { bgCorr(c); door(c, 1000, 470, 1, { ind: 'red' }); sign(c, 1000, 110, 90, 54, 'WC', 30, 0, '#cfe3f0'); friends(c, t, [[480, '#d86c5f'], [640, '#5b8fb0'], [800, MUST]]); [[480, 0.5], [640, 0.9], [800, 1.3]].forEach(([x, a]) => qmark(c, x, 130, 80, seg(t, a, a + .3) * (0.6 + .4 * Math.sin(t * 5 + x)))); const k = seg(t, 3.6, 4.2); if (k > 0) { c.save(); c.globalAlpha = k; bubble(c, 640, 60, 'sıra kimde?', 640, 100, { size: 28 }); c.restore() } };
// 22
SC[22] = (c, t, d) => { bgPlain(c); c.save(); c.translate(640, 270); box(c, -340, -200, 680, 400, 20, '#fffdf2', 5); txt(c, 'Bekleme psikolojisi', 0, -150, 36, INK); for (let i = 0; i < 4; i++) box(c, -280, -90 + i * 60, 400 + (i % 2) * 120, 26, 10, '#e5dfd0', 0); const u = pop(t, .8, .5); c.save(); c.translate(0, 110); c.scale(u, u); box(c, -300, -34, 600, 68, 14, '#fff0b8', 5); txt(c, 'haksız bekleme, haklı beklemeden uzun hissedilir', 0, 2, 24, INK); c.restore(); c.restore() };
// 23
SC[23] = (c, t, d) => { bgPlain(c); sticker(c, 130, 110, 1, false, 1, 36); sticker(c, 230, 110, 2, true, pop(t, .2)); sticker(c, 330, 110, 3, false, 1, 36); fat(c, [1180, 650], [800, 400], 110, MUST); box(c, 640, 340, 190, 120, 40, '#3d3a52', 5); clock(c, 560, 400, 150, 4.5, { sec: t * 1.2 }); circ(c, 500, 480, 6, INK, 0) };
// 24-25 şema
const gateScene = (open) => (c, t, d) => { bgPlain(c); const o = open(t); clock(c, 230, 300, 90, 3 + t * .2, { sec: t * 4 }); txt(c, 'zaman', 230, 430, 28, INK); box(c, 880, 180, 270, 250, 50, SKIN, 5); txt(c, 'algılanan süre', 1015, 470, 28, INK); box(c, 930, 240, 170, 90, 14, '#dbe9f4', 4);
  const gap = 20 + 120 * o; line(c, [[560, 150], [560, 300 - gap / 2]], 12, INK); line(c, [[560, 300 + gap / 2], [560, 450]], 12, INK); txt(c, 'dikkat kapısı', 560, 100, 30, INK);
  const n = Math.floor(t * (3 + 12 * o)); let cnt = 0; for (let i = 0; i < 40; i++) { const ph = ((t * (1.2 + o) + i * .21) % 1); const x = 330 + ph * 520; const yy = 300 + Math.sin(i * 7.3) * (10 + 60 * o); const pass = x < 560 || Math.abs(yy - 300) < gap / 2 - 8; if (x > 575 && !pass) continue; if (i % Math.max(1, Math.round(4 - 3 * o)) !== 0) continue; circ(c, x, yy, 7, MUST, 3) }
  txt(c, String(Math.floor(t * (2 + 20 * o))), 1015, 285, 48, NAVY); };
SC[24] = gateScene(t => 0); SC[25] = gateScene(t => eo(seg(t, .3, 1.5)));
// 26
SC[26] = (c, t, d) => { bgCorr(c); c.save(); c.globalAlpha = .25; clock(c, 1100, 140, 60, 4.5); c.restore(); person(c, 520, 480, 1.1, { pose: 'phone', phone: true, mood: 'happy', t, look: 1 }); [[820, 220, 'mesaj'], [900, 330, '😊']].forEach(([x, y, s], i) => { const k = pop(t, .4 + i * .7); c.save(); c.translate(x, y); c.scale(k, k); box(c, -70, -30, 140, 60, 24, PAPER, 4); txt(c, i ? '...' : 'tamam!', 0, 2, 28, INK); c.restore() }) };
// 27
SC[27] = (c, t, d) => { bgPlain(c); clock(c, 800, 290, 250, 22 + t * .15, { sec: t * 1.4 }); person(c, 330, 480, 1.0, { pose: 'stand', mood: 'neutral', t, look: 1 }); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + t * .6; circ(c, 800 + Math.sin(a) * 300, 290 - Math.cos(a) * 300, 8, MUST, 0) } };
// 28
SC[28] = (c, t, d) => { bgPlain(c); box(c, 300, 400, 680, 140, 14, '#c7bda4', 5); line(c, [[300, 430], [980, 430]], 4); circ(c, 440, 410, 28, '#6d6a66', 4); circ(c, 840, 410, 28, '#6d6a66', 4); box(c, 520, 280, 240, 140, 22, '#8d98a8', 5); box(c, 500, 262, 280, 40, 14, '#a9b4c4', 5); circ(c, 640, 250, 14, '#8d98a8', 4);
  const bl = Math.sin(t * 2.2) > .9 ? .2 : 1; clock(c, 1020, 300, 110, 8); c.save(); c.translate(1020, 300); circ(c, -34, -12, 16, '#fff', 4); circ(c, 34, -12, 16, '#fff', 4); circ(c, -30, -12, 6 * bl, INK, 0); circ(c, 38, -12, 6 * bl, INK, 0); c.restore(); box(c, 340, 80, 600, 70, 14, PAPER, 4); txt(c, 'izlenen tencere kaynamaz', 640, 117, 38, INK) };
// 29
SC[29] = (c, t, d) => { bgCorr(c); c.save(); c.globalAlpha = .9; door(c, 1060, 470, .6, { ind: 'red' }); c.restore(); person(c, 380, 480, 1.0, { pose: 'phone', phone: true, mood: 'calm', t, look: 1 }); box(c, 640, 170, 260, 250, 20, PAPER, 5); box(c, 660, 192, 220, 40, 8, MUST, 0); for (let i = 0; i < 4; i++) box(c, 660, 250 + i * 40, 220 - (i % 2) * 50, 20, 8, '#cdc6b4', 0) };
// 30
SC[30] = (c, t, d) => { bgPlain(c); stopw(c, 340, 320, 130, '0:40', { arc: .66 }); stopw(c, 940, 320, 130, '0:40', { arc: .66 }); txt(c, '=', 640, 320, 110, INK); txt(c, 'say', 940, 500, 54, INK); const k = seg(t, .5, 1.1); line(c, [[870, 500], [870 + 140 * k, 500]], 9, RED) };
// 31
SC[31] = (c, t, d) => { bgPlain(c); txt(c, 'meşgul', 200, 220, 36, INK, 'left'); txt(c, 'boş', 200, 400, 36, INK, 'left'); box(c, 360, 190, 760, 60, 30, '#fff', 4); box(c, 364, 194, 750 * .42 * ease(seg(t, .3, 1.5)), 52, 26, GREEN, 0); box(c, 360, 190, 760, 60, 30, null, 4); box(c, 360, 370, 760, 60, 30, '#fff', 4); box(c, 364, 374, 750 * ease(seg(t, 1.2, 3.0)), 52, 26, MUST, 0); box(c, 360, 370, 760, 60, 30, null, 4) };
// 32
SC[32] = (c, t, d) => { bgPlain(c); const P = [[260, .2], [640, 2.6], [1020, 4.6]]; P.forEach(([x, a], i) => { const k = pop(t, a, .5); if (k <= 0) return; c.save(); c.translate(x, 270); c.scale(k, k); box(c, -170, -150, 340, 300, 20, PAPER, 5);
  if (i === 0) { box(c, -130, -100, 200, 60, 20, '#dbe9f4', 4); box(c, -70, 0, 200, 60, 20, '#ffe48a', 4); txt(c, '...', 30, 30, 30, INK) } else if (i === 1) { box(c, -130, -110, 260, 40, 8, MUST, 0); for (let j = 0; j < 3; j++) box(c, -130, -40 + j * 46, 260 - (j % 2) * 70, 20, 8, '#cdc6b4', 0) } else { for (let j = 0; j < 4; j++) { circ(c, -110, -90 + j * 58, 10, null, 4); box(c, -80, -98 + j * 58, 190 - (j % 2) * 50, 18, 8, '#cdc6b4', 0) } check(c, -110, -90, 26) } c.restore() });
  const u = seg(t, 6.0, 6.6); if (u > 0) { c.save(); c.globalAlpha = u; box(c, 330, 490, 620, 64, 18, PAPER, 4); txt(c, 'hiçbir şey yapmıyorum', 640, 524, 38, INK); line(c, [[350, 522], [350 + 580 * seg(t, 6.3, 7.0), 522]], 7, RED); c.restore() } };
// 33
SC[33] = (c, t, d) => { bgCorr(c); door(c, 900, 470, 1.05, { ind: 'red' }); person(c, 480, 478, 1.05, { pose: 'tense', mood: 'worry', t, look: 1 }); sticker(c, 130, 100, 1, false, 1, 36); sticker(c, 230, 100, 2, false, 1, 36); sticker(c, 340, 100, 3, true, pop(t, .2)) };
// 34
SC[34] = (c, t, d) => { bgPlain(c); const p = person(c, 640, 490, 1.15, { pose: 'tense', mood: 'worry', t }); const on = Math.sin(t * 9) > 0; c.save(); if (on) { c.shadowColor = 'rgba(255,60,40,.9)'; c.shadowBlur = 40 } circ(c, p.chest[0], p.chest[1] - 6, 22, on ? '#ff4a3a' : '#8c3a32', 4); c.restore(); if (on) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; line(c, [[p.chest[0] + Math.cos(a) * 34, p.chest[1] - 6 + Math.sin(a) * 34], [p.chest[0] + Math.cos(a) * 54, p.chest[1] - 6 + Math.sin(a) * 54]], 5, RED) } };
// 35
SC[35] = (c, t, d) => { bgPlain(c); headSec(c, 640, 215, 150, t, 14, { blur: true }); [['korku', 0], ['heyecan', 1], ['rahatsızlık', 2]].forEach(([w, e], i) => { const k = pop(t, .6 + i * .9); c.save(); c.translate(280 + i * 360, 450); c.scale(k, k); face(c, e); c.restore(); if (k > 0) txt(c, w, 280 + i * 360, 520, 28, INK) }) };
// 36
SC[36] = (c, t, d) => { bgPlain(c); c.fillStyle = '#e1d4b0'; c.fillRect(0, 470, W, 250); line(c, [[0, 470], [W, 470]], 4); box(c, 160, 410, 460, 60, 8, '#b4a27a', 5); box(c, 300, 200, 230, 170, 14, NAVY, 5); box(c, 316, 216, 198, 138, 8, '#f6e3c3', 3); const sc = .5 + .5 * Math.sin(t * 3) * .1; circ(c, 415, 285, 50, '#ffe48a', 4); circ(c, 398, 275, 6, INK, 0); circ(c, 432, 275, 6, INK, 0); c.beginPath(); c.arc(415, 308, 14, Math.PI, 0); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); line(c, [[392, 262], [404, 266]], 3); line(c, [[438, 262], [426, 266]], 3);
  person(c, 760, 480, .95, { shirt: BLUE, t, mood: 'worry' }); sign(c, 1100, 150, 220, 50, 'temsili canlandırma', 20, 0, '#e8f0f5'); const a = seg(t, 3.4, 4.4); txt(c, 'gerçek süre', 970, 330, 26, INK, 'left'); box(c, 970, 350, 200, 26, 10, '#78b08a', 4); if (a > 0) { txt(c, 'tahmin', 970, 410, 26, INK, 'left'); box(c, 970, 430, 200 + 100 * eo(a), 26, 10, MUST, 4) } };
// 37
SC[37] = (c, t, d) => { bgPlain(c); const u = t % 1.2 / 1.2; txt(c, 'dışarıdaki 1 sn', 340, 70, 34, INK); txt(c, 'içerideki saat', 940, 70, 34, INK); box(c, 160, 110, 360, 70, 16, '#fff', 4); box(c, 760, 110, 360, 70, 16, '#fff', 4); for (let i = 0; i < 3; i++) { const on = u > i / 3 + .05; box(c, 780 + i * 110, 126, 90, 38, 8, on ? MUST : '#eee6d0', 3) } box(c, 180, 126, 320, 38, 8, u > .1 ? MUST : '#eee6d0', 3); txt(c, '1 tik', 340, 215, 32, INK); txt(c, '3 tik', 940, 215, 32, INK); headSec(c, 940, 390, 100, t, 12, { blur: true }); clock(c, 340, 390, 100, t * .2, { sec: t * 6.28 }) };
// 38-39
const labSplit = (solid) => (c, t, d) => { bgPlain(c); c.fillStyle = '#e1d4b0'; c.fillRect(0, 470, W, 250); line(c, [[0, 470], [W, 470]], 4); box(c, 90, 390, 330, 50, 8, '#b4a27a', 5); box(c, 150, 250, 190, 140, 12, NAVY, 5); box(c, 164, 264, 162, 112, 6, '#f6e3c3', 3); circ(c, 245, 320, 32, '#ffe48a', 3); txt(c, 'laboratuvar', 245, 200, 28, INK); door(c, 1000, 470, .8, { ind: 'red' }); txt(c, 'tuvalet kapısı', 1000, 170, 28, INK);
  const s = solid(t); if (s < 1) { c.save(); c.setLineDash([14, 12]); c.lineDashOffset = -t * 20; line(c, [[440, 330], [860, 330]], 6, INK); c.restore(); qmark(c, 650, 270, 70, 1 - s) } else { line(c, [[440, 330], [860, 330]], 10, '#3f9b5a'); line(c, [[820, 300], [870, 330], [820, 360]], 10, '#3f9b5a'); } if (s > 0 && s < 1) { c.save(); c.globalAlpha = s; line(c, [[440, 330], [860, 330]], 10, '#3f9b5a'); c.restore() } };
SC[38] = labSplit(t => 0); SC[39] = labSplit(t => eo(seg(t, .1, .8)));
// 40
SC[40] = (c, t, d) => { bgCorr(c); door(c, 640, 470, 1.0, { ind: 'red' }); stopw(c, 640, 90, 56, '1:30'); person(c, 360, 478, 1.0, { pose: 'tense', mood: 'worry', t }); person(c, 920, 478, 1.0, { shirt: BLUE, pose: 'lean', mood: 'calm', t: t + 2 }) };
// 41
SC[41] = (c, t, d) => { bgPlain(c); headSec(c, 360, 300, 170, t, 16, { blur: true }); headSec(c, 920, 300, 170, t, 3); txt(c, 'sıkışık', 360, 520, 34, INK); txt(c, 'sıkışık değil', 920, 520, 34, INK); stopw(c, 640, 140, 50, '1:30') };
// 42
SC[42] = (c, t, d) => { bgPlain(c); const k = pop(t, .2, .5); c.save(); c.translate(640, 300); c.scale(k, k); box(c, -360, -190, 720, 380, 24, PAPER, 5); c.save(); c.setLineDash([14, 10]); box(c, -330, -160, 660, 320, 14, null, 3); c.restore(); sign(c, 0, -190, 380, 56, 'benim özetim, formül değil', 26, -.03, '#fff0b8'); c.restore() };
// 43
SC[43] = (c, t, d) => { bgPlain(c); const base = pop(t, .1); c.save(); c.translate(640, 520); c.scale(base, base); box(c, -300, -90, 600, 90, 12, NAVY, 5); txt(c, 'gerçek süre', 0, -44, 38, PAPER); c.restore();
  [['belirsizlik', 1.8], ['dikkat', 3.4], ['acele', 4.8]].forEach(([w, a], i) => { const u = eo(seg(t, a, a + .5)); if (u <= 0) return; c.save(); c.translate(640, 520 - 90 - i * 80 - (1 - u) * 200); c.globalAlpha = u; box(c, -250 + i * 0, -80, 500, 80, 12, MUST, 5); txt(c, w, 0, -40, 36, INK); c.restore() }) };
// 44
SC[44] = (c, t, d) => { bgPlain(c); const u = eo(seg(t, .5, 1.4)); box(c, 340, 430, 600, 90, 12, NAVY, 5); txt(c, 'gerçek süre', 640, 476, 38, PAPER); box(c, 390, 350, 500, 80, 12, MUST, 5); txt(c, 'belirsizlik', 640, 390, 36, INK); box(c, 390, 270, 500, 80, 12, MUST, 5); txt(c, 'dikkat', 640, 310, 36, INK);
  c.save(); c.translate(u * 420, -u * 40); c.rotate(u * .5); c.globalAlpha = 1 - u * .6; box(c, 390, 190 + u * 80, 500, 80, 12, MUST, 5); txt(c, 'acele', 640, 230 + u * 80, 36, INK); c.restore(); if (u > .8) { line(c, [[1000, 220], [1000, 320]], 8, '#3f9b5a'); line(c, [[970, 290], [1000, 326], [1030, 290]], 8, '#3f9b5a') } };
// 45
const wallScene = (c, t, extra) => { bgCorr(c); c.fillStyle = '#e6f0f2'; c.fillRect(640, 0, 640, 470); c.fillStyle = '#d3e3e6'; c.fillRect(640, 470, 640, 250); line(c, [[640, 470], [W, 470]], 4); for (let i = 0; i < 9; i++) { c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(660 + i * 70, 0, 28, 470) } box(c, 620, -10, 40, 740, 0, '#c9b98f', 6) };
SC[45] = (c, t, d) => { wallScene(c, t); person(c, 400, 478, 1.0, { t, back: true }) };
// 46
SC[46] = (c, t, d) => { wallScene(c, t); person(c, 300, 478, .95, { t, back: true }); c.save(); c.globalAlpha = .85; box(c, 800, 230, 90, 190, 40, '#8aa3a8', 0); circ(c, 845, 200, 38, '#8aa3a8', 0); box(c, 830, 290, 42, 66, 8, '#40505a', 0); c.restore(); const u = seg(t, 2.2, 2.8); if (u > 0) { c.save(); c.globalAlpha = u; clock(c, 1080, 160, 50, 3, {}); cross(c, 1080, 160, 120); c.restore() } const v = seg(t, 3.8, 4.4); if (v > 0) { c.save(); c.globalAlpha = v; eye(c, 1060, 330, 1); cross(c, 1060, 330, 130); c.restore() } };
// 47
SC[47] = (c, t, d) => { bgPlain(c); [1, 2, 3].forEach((n, i) => { const k = eo(seg(t, i * .3, i * .3 + .6)); c.save(); c.translate(380 + i * 260, 300); c.rotate(Math.PI * k); c.scale(.8 + .2 * (1 - k), .8 + .2 * (1 - k)); circ(c, 0, 0, 80, '#e9e2d0', 5); txt(c, String(n), 0, 4, 90, '#b9b09a'); c.restore(); if (k > .9) { c.save(); c.translate(380 + i * 260, 440); check(c, 0, 0, 50); c.restore() } }) };
// 48
SC[48] = (c, t, d) => { wallScene(c, t); person(c, 300, 478, 1.0, { t, mood: 'worry', pose: 'tense' }); c.save(); c.globalAlpha = .85; box(c, 910, 250, 90, 190, 40, '#8aa3a8', 0); circ(c, 955, 220, 38, '#8aa3a8', 0); c.restore(); bubble(c, 960, 120, 'iki dakika oldu', 955, 200, { a: seg(t, .4, .8) }); bubble(c, 340, 110, 'yarım saat', 320, 190, { a: seg(t, 2.0, 2.4) }) };
// 49
SC[49] = (c, t, d) => { bgPlain(c); headSec(c, 360, 300, 170, t, 3); headSec(c, 920, 300, 170, t, 16, { blur: true }); [360, 920].forEach((x, i) => { const k = pop(t, .5 + i * .6); c.save(); c.translate(x, 540); c.scale(k, k); check(c, 0, 0, 70); c.restore() }) };
// 50
SC[50] = (c, t, d) => { bgPlain(c); [1, 2, 3].forEach((n, i) => { c.save(); c.translate(380 + i * 260, 300); const on = i === 0; c.globalAlpha = on ? 1 : .55; if (on) { c.shadowColor = 'rgba(63,155,90,.8)'; c.shadowBlur = 30 } circ(c, 0, 0, 80, '#fff', 8); c.shadowBlur = 0; c.strokeStyle = '#3f9b5a'; c.lineWidth = 10; c.beginPath(); c.arc(0, 0, 80, 0, 7); c.stroke(); txt(c, String(n), 0, 4, 90, on ? INK : '#9c937c'); c.restore() }) };
// 51
SC[51] = (c, t, d) => { bgCorr(c); door(c, 900, 470, 1.05, { ind: 'red' }); person(c, 440, 480, 1.05, { pose: 'phone', phone: true, mood: 'calm', t, look: 1 }); const k = pop(t, .5); c.save(); c.translate(620, 200); c.scale(k, k); box(c, -80, -50, 160, 80, 14, NAVY, 5); txt(c, '5:00', 0, -8, 52, '#ffd75a'); c.restore(); c.save(); c.globalAlpha = seg(t, 1.6, 2.2); c.setLineDash([10, 8]); sign(c, 900, 100, 160, 56, '5 dk', 30); c.restore() };
// 52
SC[52] = (c, t, d) => { bgCorr(c); box(c, 760, 110, 290, 250, 10, PAPER, 5); c.fillStyle = '#9bc3da'; c.fillRect(780, 130, 250, 160); c.beginPath(); c.moveTo(780, 290); c.lineTo(850, 200); c.lineTo(900, 260); c.lineTo(950, 190); c.lineTo(1030, 290); c.closePath(); fs(c, '#7aa87e', 4); circ(c, 980, 165, 20, MUST, 4); box(c, 800, 308, 210, 18, 8, '#cdc6b4', 0); person(c, 460, 480, 1.0, { t, mood: 'calm', look: 1, pose: 'stand' }) };
// 53
SC[53] = (c, t, d) => { bgCorr(c); door(c, 1050, 470, .85, { ind: 'green' }); sign(c, 1050, 130, 90, 54, 'WC', 30, 0, '#cfe3f0'); door(c, 260, 470, .85, { ind: 'red' }); const u = ease(seg(t, .6, 4.6)); const x = 520 + u * 360; person(c, x, 478, 1.0, { t, walk: u < 1 ? t * 9 : null, mood: 'calm' }); const a = seg(t, .6, 1.2); c.save(); c.globalAlpha = a; line(c, [[600, 70], [940, 70]], 10, '#3f9b5a'); line(c, [[900, 40], [950, 70], [900, 100]], 10, '#3f9b5a'); c.restore() };
// 54
SC[54] = (c, t, d) => { bgCorr(c); door(c, 900, 470, 1.05, { ind: 'red' }); const r = ease(seg(t, 0, .8)); person(c, 440, 480, 1.05, { pose: 'phone', phone: true, mood: 'neutral', t, look: 1 }); c.save(); c.globalAlpha = seg(t, 1.0, 1.5); bubble(c, 620, 130, '...', 560, 210, { size: 40 }); c.restore() };
// 55
SC[55] = (c, t, d) => { bgPlain(c); door(c, 280, 470, .85, { ind: 'red' }); const p = person(c, 740, 500, 1.25, { t, mood: 'calm' }); const k = pop(t, .6, .6); c.save(); c.translate(p.chest[0], p.chest[1] + 6); c.scale(k, k); c.shadowColor = 'rgba(232,178,48,.9)'; c.shadowBlur = 30; circ(c, 0, 0, 52, '#fff6d8', 5); c.shadowBlur = 0; clock(c, 0, 0, 38, 2 + t * .2, { sec: t * 1.5 }); c.restore(); };

// ---- altyazı
const CAPS = (() => { const out = []; let cur = []; WORDS.forEach((w, i) => { cur.push(w); if ((/[.,:;?!]$/.test(w[0]) && cur.length >= 3) || cur.length >= 7 || cur.map(x => x[0]).join(' ').length >= 30) { out.push(cur); cur = [] } }); if (cur.length) out.push(cur); return out.map((ws, i) => ({ ws, s: ws[0][1], e: (out[i + 1] ? out[i + 1][0][1] : ws[ws.length - 1][2] + .6) })) })();
function caption(c, t) {
  const k = CAPS.find(x => t >= x.s && t < x.e); if (!k) return;
  c.font = `800 42px ${FONT}`; const sp = c.measureText(' ').width, ws = k.ws.map(w => c.measureText(w[0]).width); const tot = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1), bw = tot + 64;
  c.save(); c.globalAlpha = .88; box(c, W / 2 - bw / 2, 576, bw, 84, 26, '#223054', 0); c.restore();
  let x = W / 2 - tot / 2; let act = 0; k.ws.forEach((w, i) => { if (t >= w[1]) act = i });
  c.textAlign = 'left'; c.textBaseline = 'middle'; k.ws.forEach((w, i) => { c.fillStyle = i === act ? '#ffd75a' : '#fffaf0'; c.fillText(w[0], x, 620); x += ws[i] + sp });
}
// ---- ana
const SCN = PLAN.map(p => ({ n: p[0], s: p[1], e: p[2], q: p[3], job: p[4] }));
function sceneAt(t) { let i = SCN.length - 1; for (let k = 0; k < SCN.length; k++) if (t < SCN[k].e) { i = k; break } return i }
function renderAt(c, t) {
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.filter = 'none'; c.setLineDash([]); c.shadowBlur = 0;
  t = clamp(t, 0, SCN[SCN.length - 1].e - .001); const i = sceneAt(t), S = SCN[i], lt = t - S.s, d = S.e - S.s, f = 0.25;
  c.clearRect(0, 0, W, H);
  if (i > 0 && lt < f) { const P = SCN[i - 1]; c.save(); SC[P.n](c, P.e - P.s - .001, P.e - P.s); c.restore(); c.save(); c.globalAlpha = ease(lt / f); SC[S.n](c, lt, d); c.restore() } else { c.save(); SC[S.n](c, lt, d); c.restore() }
  if (t > SCN[SCN.length - 1].e - 1.2) { c.save(); c.globalAlpha = seg(t, SCN[SCN.length - 1].e - 1.2, SCN[SCN.length - 1].e - .05) * .9; c.fillStyle = CREAM; c.fillRect(0, 0, W, H); c.restore() }
  c.save(); c.globalAlpha = 1; caption(c, t); c.restore();
}
