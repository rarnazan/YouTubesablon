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
