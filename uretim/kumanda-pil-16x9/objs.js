// Kumanda/pil videosu — çizim nesneleri (lib.js yardımcılarının üstüne). Hepsi deterministik.
const GOLD = '#c98a2b', GOLD2 = '#e3ad4c', SIL = '#c9ccd2', DARK = '#3a3f4b', VIO = '#c9a8ff';
const sofa = (c, x, y) => { box(c, x - 250, y - 190, 500, 170, 36, '#b4563e', 4); box(c, x - 280, y - 110, 70, 130, 24, '#9d4833', 4); box(c, x + 210, y - 110, 70, 130, 24, '#9d4833', 4) };
const sofaFront = (c, x, y) => { box(c, x - 215, y - 90, 430, 90, 24, '#c4614a', 4); box(c, x - 285, y - 110, 76, 135, 26, '#a94d38', 4); box(c, x + 209, y - 110, 76, 135, 26, '#a94d38', 4) };
function tv(c, x, y, s = 1, o = {}) {
  box(c, x - 180 * s, y - 270 * s, 360 * s, 220 * s, 12 * s, '#2b2f3a', 4); line(c, [[x - 40 * s, y - 50 * s], [x - 70 * s, y], [x + 70 * s, y], [x + 40 * s, y - 50 * s]], 5);
  const sx = x - 166 * s, sy = y - 256 * s, sw = 332 * s, sh = 192 * s;
  if (o.on) { c.save(); rr(c, sx, sy, sw, sh, 6 * s); c.clip(); const g = c.createLinearGradient(0, sy, 0, sy + sh); g.addColorStop(0, '#7ec0ee'); g.addColorStop(1, '#d9f0ff'); c.fillStyle = g; c.fillRect(sx, sy, sw, sh); circ(c, sx + sw * .75, sy + sh * .3, 22 * s, '#ffd75a', 0); c.fillStyle = '#6ab36b'; c.beginPath(); c.moveTo(sx, sy + sh); c.quadraticCurveTo(sx + sw * .3, sy + sh * .45, sx + sw * .6, sy + sh); c.fill(); c.fillStyle = '#4e9b5a'; c.beginPath(); c.moveTo(sx + sw * .3, sy + sh); c.quadraticCurveTo(sx + sw * .75, sy + sh * .5, sx + sw + 10, sy + sh); c.fill(); c.restore(); c.save(); c.globalAlpha = .12 + .05 * Math.sin((o.t || 0) * 6); c.fillStyle = '#fff'; c.fillRect(sx - 40 * s, sy - 40 * s, sw + 80 * s, sh + 80 * s); c.restore() }
  else { box(c, sx, sy, sw, sh, 6 * s, '#454b5a', 0); circ(c, x + 152 * s, y - 62 * s, 5 * s, o.led || RED, 0) }
}
// ana kumanda: x,y merkez; s ölçek (s=1 → 90x330 px)
function remote(c, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s);
  box(c, -45, -165, 90, 330, 26, '#4a4f5c', 5); box(c, -18, -172, 36, 12, 4, o.ir ? '#e6d6ff' : '#6b5a85', 3);
  circ(c, -22, -126, 13, o.press === 0 ? '#ff7a6a' : RED, 3);
  let k = 1; for (let r = 0; r < 6; r++) for (let q = 0; q < 3; q++) { circ(c, -28 + q * 28, -78 + r * 38, o.press === k ? 12 : 11, o.press === k ? '#d9dce3' : '#8a90a0', 3); k++ }
  if (o.ir) { const g = c.createRadialGradient(0, -178, 2, 0, -178, 70 * o.ir); g.addColorStop(0, 'rgba(240,225,255,.95)'); g.addColorStop(1, 'rgba(201,168,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, -178, 70 * o.ir, 0, 7); c.fill() }
  c.restore();
}
// kumanda arkası, pil bölmesi açık
function remoteBack(c, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); box(c, -62, -230, 124, 460, 34, '#444958', 5); box(c, -48, -190, 96, 330, 14, '#232730', 4);
  for (let i = 0; i < 2; i++) { const bx = -24 + i * 48; const out = o.out ? -o.out : 0; if (!o.gone) battery(c, bx, -25 + out, .95, { state: o.state, rot: i === (o.rotI == null ? 0 : o.rotI) ? o.rot || 0 : 0, stripe: o.stripe }) }
  line(c, [[-24, -170], [-24, -158]], 4, SIL); line(c, [[24, 112], [24, 124]], 4, SIL); for (const [sx, sy] of [[-24, 128], [24, -176]]) { c.beginPath(); for (let k = 0; k < 5; k++) c.lineTo(sx + (k % 2 ? 8 : -8), sy + k * 3); c.strokeStyle = SIL; c.lineWidth = 3; c.stroke() }
  c.restore();
}
// pil (AAA): dikey; x,y merkez; s ölçek (s=1 → 36x120 px)
function battery(c, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s);
  const tired = o.state === 'tired', nw = o.state === 'new', body = tired ? '#b8a68a' : nw ? GOLD2 : GOLD;
  box(c, -7, -66, 14, 9, 3, SIL, 3);
  if (o.cut) { box(c, -18, -60, 36, 120, 10, 'rgba(255,255,255,.55)', 4); const lv = o.level == null ? .4 : o.level; c.save(); rr(c, -16, -58, 32, 116, 8); c.clip(); c.fillStyle = tired ? '#d9c79f' : '#f0c35a'; c.fillRect(-18, 58 - 116 * lv, 36, 116 * lv); c.restore(); c.save(); rr(c, -18, -60, 36, 120, 10); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); c.restore() }
  else {
    box(c, -18, -58, 36, 116, 10, body, 4); box(c, -18, 30, 36, 28, 10, SIL, 4); box(c, -18, -58, 36, 22, 8, nw ? '#fff1c0' : '#8c6a2a', 0);
    txt(c, '+', 0, -43, 18, nw ? INK : '#fff1c0'); line(c, [[-14, -22], [14, -22]], 3, 'rgba(43,38,34,.35)');
    if (nw) { c.globalAlpha = .55; line(c, [[-9, -12], [-9, 22]], 5, '#fff'); c.globalAlpha = 1 }
    if (tired) { line(c, [[-12, 0], [-4, 14]], 2, 'rgba(43,38,34,.5)'); line(c, [[6, -10], [12, 6]], 2, 'rgba(43,38,34,.5)') }
    if (o.stripe != null) { for (let k = 0; k < 3; k++) line(c, [[-16, -6 + k * 10 + o.stripe % 10], [16, -6 + k * 10 + o.stripe % 10]], 2, 'rgba(43,38,34,.25)') }
  }
  c.restore();
}
function thumb(c, x, y, ang = -.25, s = 1) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); line(c, [[0, 230], [0, 6]], 56, INK); line(c, [[0, 230], [0, 6]], 46, SKIN); c.beginPath(); c.ellipse(0, 22, 14, 19, 0, 0, 7); fs(c, '#fadcc0', 3); c.restore() }
function hand(c, x, y, s = 1, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s); const col = o.glove ? '#bcd6e6' : SKIN; box(c, -34, -10, 68, 84, 26, col, 4); for (let i = 0; i < 4; i++) { const fx = -24 + i * 16; fat(c, [fx, -4], [fx + (i - 1.5) * 2, -48 - (i === 1 || i === 2 ? 8 : 0)], 13, col) } fat(c, [-30, 30], [-56, 0], 15, col); c.restore() }
// grafik: eksen çizer, eşleyici döner
function graph(c, x, y, w, h, xl, yl) {
  line(c, [[x, y - h], [x, y], [x + w, y]], 5); line(c, [[x - 8, y - h + 12], [x, y - h], [x + 8, y - h + 12]], 5); line(c, [[x + w - 12, y - 8], [x + w, y], [x + w - 12, y + 8]], 5);
  txt(c, xl, x + w - 40, y + 26, 22, '#6f655a', 'center', '600'); txt(c, yl, x + 10, y - h - 18, 22, '#6f655a', 'left', '600');
  return (u, v) => [x + 14 + u * (w - 30), y - 10 - v * (h - 30)];
}
function curve(c, g, f, col, lw = 6, upto = 1, steps = 140) { c.beginPath(); for (let i = 0; i <= steps * upto; i++) { const u = i / steps, p = g(u, f(u)); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]) } c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke() }
const gauss = (u, a, w, h) => h * Math.exp(-Math.pow((u - a) / w, 2));
function tag(c, x, y, text, size = 22, fill = '#fff3c4', rot = 0) { c.font = `700 ${size}px ${FONT}`; const w = c.measureText(text).width + 28; sign(c, x, y, w, size + 20, text, size, rot, fill) }
function magnifier(c, x, y, r) { circ(c, x, y, r, 'rgba(255,255,255,.25)', 6); fat(c, [x + r * .72, y + r * .72], [x + r * 1.6, y + r * 1.6], 14, '#6b4a34') }
function table(c) { c.fillStyle = WALL; c.fillRect(0, 0, W, H); c.fillStyle = '#d6b98a'; c.fillRect(0, 440, W, 280); line(c, [[0, 440], [W, 440]], 4); c.fillStyle = 'rgba(120,100,60,.08)'; for (let i = 0; i < 6; i++) c.fillRect(0, 470 + i * 38, W, 3) }
function thumbRing(c, x, y, t0, t) { const u = seg(t, t0, t0 + .6); if (u > 0 && u < 1) { c.save(); c.globalAlpha = 1 - u; circ(c, x, y, 18 + 50 * u, null, 5); c.restore() } }
function pilIcon(c, x, y, s, kind) { c.save(); c.translate(x, y); c.scale(s, s); box(c, -34, -18, 64, 36, 6, PAPER, 5); box(c, 30, -8, 8, 16, 3, INK, 0); if (kind === 'bos') { box(c, -28, -12, 10, 24, 2, RED, 0); cross(c, 0, 0, 24, RED) } c.restore() }
