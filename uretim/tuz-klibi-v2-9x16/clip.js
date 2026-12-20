// 10 sn Canvas klip (9:16): "Tuz buzu ısıtmadan nasıl eritir?"
// Metin youtubemetin.md, görsel plan Görsellik.md kurallarıyla hazırlandı.
// Saat: ses OFF sn gecikmeyle başlar; kelime zamanları ElevenLabs hizalamasından (+OFF).
const W = 720, H = 1280, DUR = 10, OFF = 0.3;
const WORDS = [["Yola",0.0,0.33],["tuz",0.37,0.5],["atılınca",0.55,0.91],["buz",0.95,1.1],["ısınmaz.",1.15,1.71],["Tuz,",1.81,2.19],["buzun",2.25,2.5],["üstündeki",2.54,2.97],["ince",3.02,3.22],["su",3.26,3.37],["filmine",3.41,3.73],["karışır.",3.77,4.25],["Yüzde",4.35,4.67],["on",4.72,4.83],["tuzlu",4.88,5.19],["su,",5.24,5.46],["sıfırda",5.51,5.89],["değil,",5.93,6.17],["eksi",6.21,6.47],["altıda",6.5,6.8],["donar.",6.85,7.23],["Buz,",7.34,7.69],["o",7.79,7.86],["yüzden",7.88,8.16],["erir.",8.21,8.68]].map(([w, a, b]) => ({ w, a: a + OFF, b: b + OFF }));
// altyazı parçaları (kelime indeks aralıkları)
const CHUNKS = [[0, 2], [3, 4], [5, 7], [8, 11], [12, 15], [16, 17], [18, 20], [21, 24]];
const T = { tuz: WORDS[1].a, isin: WORDS[4].a, tuz2: WORDS[5].a, ince: WORDS[8].a, film: WORDS[10].a, karisir: WORDS[11].a, yuzde: WORDS[12].a, sifirda: WORDS[16].a, degil: WORDS[17].a, eksi: WORDS[18].a, altida: WORDS[19].a, donar: WORDS[20].a, buz2: WORDS[21].a, erir: WORDS[24].a };
const SC = [
  { id: "A", a: 0, b: 2.05, name: "Yol, buz yaması, −2 °C" },
  { id: "B", a: 2.05, b: 4.6, name: "Kesit ve büyüteç" },
  { id: "C", a: 4.6, b: 7.7, name: "Eş koşullu iki bardak" },
  { id: "D", a: 7.7, b: 10, name: "Aynı yol: buz eriyor" }
];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ease = x => x * x * (3 - 2 * x);
const eo = x => 1 - Math.pow(1 - x, 3);
const lerp = (a, b, k) => a + (b - a) * k;
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
const R = rng(11);
const SNOW = Array.from({ length: 50 }, () => ({ x: R() * W, y: R() * 600, s: 30 + R() * 50, r: 1.5 + R() * 2.5, p: R() * 6 }));
const GR = Array.from({ length: 64 }, (_, i) => { const a = R() * 6.283, d = Math.sqrt(R()); return { ts: T.tuz + i * 0.022, sx: 420 + (R() - 0.5) * 70, lx: 360 + Math.cos(a) * d * 270, ly: 950 + Math.sin(a) * d * 88 }; });
const CR = Array.from({ length: 8 }, () => { const a = R() * 6.283, d = R() * 0.7; return { x: 360 + Math.cos(a) * d * 270, y: 950 + Math.sin(a) * d * 80, l: 40 + R() * 70, a: R() * 3.14 }; });
const SC2 = Array.from({ length: 9 }, (_, i) => ({ x: 150 + i * 52 + R() * 20, land: 2.2 + i * 0.07 }));
const FX = Array.from({ length: 26 }, () => ({ x: R(), y: R(), l: 0.05 + R() * 0.1, a: R() * 6.28 }));

function txt(c, s, x, y, size, color, weight = 700, align = "left") { c.font = `${weight} ${size}px system-ui, "Segoe UI", sans-serif`; c.fillStyle = color; c.textAlign = align; c.textBaseline = "middle"; c.fillText(s, x, y); }
function card(c, x, y, w, h, a, bg = "#fffaf0") { if (a <= 0) return false; c.save(); c.globalAlpha = a; c.shadowColor = "rgba(0,0,0,.28)"; c.shadowBlur = 16; c.fillStyle = bg; rr(c, x, y + (1 - a) * 14, w, h, 18); c.fill(); c.shadowBlur = 0; return true; }
function ion(c, x, y, sign, r = 12, a = 1) { c.save(); c.globalAlpha = a; c.fillStyle = sign > 0 ? "#43a368" : "#e9893a"; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); txt(c, sign > 0 ? "+" : "−", x, y + 1, r * 1.5, "#fff", 700, "center"); c.restore(); }

function hand(c, x, y) {
  c.save(); c.translate(x, y); c.rotate(-0.35); c.fillStyle = "#0d121a";
  rr(c, 40, -60, 260, 120, 50); c.fill();                  // kol
  c.beginPath(); c.ellipse(0, 0, 66, 56, 0, 0, 7); c.fill(); // avuç
  for (let i = 0; i < 4; i++) { c.save(); c.translate(-48 + i * 4, -30 + i * 20); c.rotate(-2.7); rr(c, 0, -9, 74 - Math.abs(i - 1.5) * 6, 18, 9); c.fill(); c.restore(); }
  c.save(); c.translate(-10, 44); c.rotate(-2.2); rr(c, 0, -10, 60, 20, 10); c.fill(); c.restore();
  c.restore();
}

// A ve D: yol sahnesi. melt: 0..1
function road(c, t, melt, showHand) {
  const g = c.createLinearGradient(0, 0, 0, 600); g.addColorStop(0, "#16233a"); g.addColorStop(1, "#4a6a8c"); c.fillStyle = g; c.fillRect(0, 0, W, 600);
  c.fillStyle = "#2c3e56"; c.beginPath(); c.moveTo(0, 520); for (let x = 0; x <= W; x += 60) c.lineTo(x, 470 + 36 * Math.sin(x * 0.008 + 1) + 16 * Math.sin(x * 0.02)); c.lineTo(W, 600); c.lineTo(0, 600); c.fill();
  c.fillStyle = "#eef3f8"; c.fillRect(0, 584, W, 30);
  c.fillStyle = "#2d3239"; c.fillRect(0, 614, W, H - 614);
  // lamba
  c.fillStyle = "#0e131a"; c.fillRect(612, 250, 12, 340); c.fillRect(560, 244, 62, 12);
  const gl = c.createRadialGradient(570, 262, 4, 570, 262, 230); gl.addColorStop(0, "rgba(255,226,150,.85)"); gl.addColorStop(1, "rgba(255,226,150,0)"); c.fillStyle = gl; c.fillRect(300, 40, 420, 460);
  c.fillStyle = "rgba(255,255,255,.8)"; for (const s of SNOW) { const y = (s.y + t * s.s) % 620, x = s.x + Math.sin(t * 0.8 + s.p) * 14; c.beginPath(); c.arc(x, y, s.r, 0, 7); c.fill(); }
  // buz yaması ve eriyik
  const k = ease(melt);
  if (k > 0) { c.fillStyle = "#171b21"; c.beginPath(); c.ellipse(360, 950, 306, 110, 0, 0, 7); c.fill(); c.fillStyle = `rgba(140,180,220,${0.35 * k})`; c.beginPath(); c.ellipse(300, 925, 190, 36, 0, 0, 7); c.fill(); }
  const rx = 300 * (1 - 0.93 * k), ry = 105 * (1 - 0.93 * k);
  if (rx > 4) { c.save(); c.fillStyle = "rgba(196,230,247,.92)"; c.beginPath(); c.ellipse(360, 950, rx, ry, 0, 0, 7); c.fill(); c.clip(); c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 3; for (const q of CR) { c.beginPath(); c.moveTo(q.x, q.y); c.lineTo(q.x + Math.cos(q.a) * q.l, q.y + Math.sin(q.a) * q.l * 0.4); c.stroke(); } c.restore(); }
  // tuz taneleri
  c.fillStyle = "#fff";
  for (const q of GR) {
    if (t < q.ts) continue; const f = clamp((t - q.ts) / 0.55), y = lerp(430, q.ly, f * f), x = lerp(q.sx, q.lx, f);
    c.globalAlpha = f < 1 ? 1 : 1 - 0.85 * k; c.fillRect(x, y, 7, 7);
  }
  c.globalAlpha = 1;
  if (showHand) { const hp = ease(seg(t, T.tuz - 0.45, T.tuz)) * (1 - ease(seg(t, 2.0, 2.3))); if (hp > 0) { c.save(); c.globalAlpha = hp; hand(c, 470 + (1 - hp) * 200, 340 - (1 - hp) * 60); c.restore(); } }
  // sıcaklık kartı (−2 °C, değişmez)
  const pulse = 1 + 0.08 * Math.sin(seg(t, T.isin, T.isin + 0.5) * 3.14) * (t > T.isin && t < T.isin + 0.5 ? 1 : 0);
  c.save(); c.translate(40, 60); card(c, 0, 0, 310, 150, 1); c.shadowBlur = 0;
  txt(c, "hava", 28, 36, 26, "#6f655a", 600); c.save(); c.translate(28, 100); c.scale(pulse, pulse); txt(c, "−2 °C", 0, 0, 82, "#2b4a6b", 800); c.restore();
  c.restore();
}

function sceneA(c, t) { road(c, t, 0, true); }
function sceneD(c, t) { road(c, t, seg(t, T.erir, 9.55), false); }

function sceneB(c, t) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#e1f0f8"); g.addColorStop(1, "#8dbbd5"); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // ana kesit: buz bloğu
  c.fillStyle = "#bfe4f3"; c.fillRect(0, 960, W, 320); c.fillStyle = "#e7f6fc"; c.fillRect(0, 954, W, 8);
  c.strokeStyle = "rgba(255,255,255,.7)"; c.lineWidth = 3; for (const q of FX) { c.beginPath(); c.moveTo(q.x * W, 980 + q.y * 280); c.lineTo(q.x * W + Math.cos(q.a) * q.l * W, 980 + q.y * 280 + Math.sin(q.a) * q.l * 120); c.stroke(); }
  SC2.forEach(q => { const f = clamp((t - q.land + 0.45) / 0.45); if (t < q.land - 0.45) return; const y = lerp(180, 940, f * f); const dis = ease(seg(t, T.karisir, T.karisir + 0.6)); const s = 14 * (1 - dis) + 2; c.fillStyle = "#fff"; c.fillRect(q.x, y, s, s); });
  // büyüteç penceresi
  const k = ease(seg(t, T.ince - 0.25, T.ince + 0.15));
  if (k > 0) {
    const cx = 360, cy = 560, r = 300 * (0.7 + 0.3 * k);
    c.save(); c.globalAlpha = k; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.clip();
    c.fillStyle = "#eef7fc"; c.fillRect(cx - r, cy - r, 2 * r, 2 * r);
    c.fillStyle = "#b2dcf0"; c.fillRect(cx - r, cy + 40, 2 * r, r);          // buz
    c.strokeStyle = "rgba(255,255,255,.8)"; c.lineWidth = 4; c.beginPath(); c.moveTo(cx - 180, cy + 190); c.lineTo(cx - 60, cy + 150); c.lineTo(cx + 40, cy + 220); c.stroke();
    const fy = cy - 20, fh = 60 * eo(seg(t, T.ince, T.film + 0.2)); // su filmi (büyütülmüş)
    c.fillStyle = "rgba(50,135,200,.75)"; c.fillRect(cx - r, fy + 60 - fh, 2 * r, fh);
    // tuz kristalleri filmin üstünde → çözünür
    const dis = ease(seg(t, T.karisir, T.karisir + 0.6));
    [-150, -40, 70, 170].forEach((dx, i) => { const s = 34 * (1 - dis); if (s > 1) { c.fillStyle = "#fff"; c.strokeStyle = "rgba(0,0,0,.2)"; c.lineWidth = 2; const x = cx + dx, y = fy + 60 - fh - s + 4; c.fillRect(x, y, s, s); c.strokeRect(x, y, s, s); } });
    if (dis > 0) for (let i = 0; i < 12; i++) { const x = cx - 220 + i * 40 + Math.sin(t * 2 + i) * 8, y = fy + 60 - fh * (0.2 + 0.6 * ((i * 37) % 10) / 10) + Math.cos(t * 2.4 + i) * 4; ion(c, x, y, i % 2 ? -1 : 1, 11, dis); }
    c.restore();
    c.save(); c.globalAlpha = k; c.strokeStyle = "#2b4a6b"; c.lineWidth = 8; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke(); c.restore();
    // etiket
    const la = ease(seg(t, T.film, T.film + 0.25));
    if (card(c, 380, 190, 300, 70, la)) { txt(c, "ince su filmi", 530, 227, 32, "#12304d", 700, "center"); c.restore(); c.save(); c.globalAlpha = la; c.strokeStyle = "#12304d"; c.lineWidth = 3; c.beginPath(); c.moveTo(460, 262); c.lineTo(420, 560 + 20 - 60); c.stroke(); c.restore(); }
  }
}

function glass(c, x, y, w, h, fill, frozen, label, ions) {
  c.save();
  // dolgu
  const top = y + 60;
  c.fillStyle = fill; c.fillRect(x + 6, top, w - 12, h - 66);
  if (frozen > 0) { c.fillStyle = `rgba(236,248,255,${0.92 * frozen})`; c.fillRect(x + 6, top, w - 12, h - 66); c.strokeStyle = `rgba(150,200,225,${frozen})`; c.lineWidth = 3; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(x + 20 + i * 24, top + 10); c.lineTo(x + 40 + i * 20, top + 70 + (i % 3) * 30); c.lineTo(x + 20 + i * 24, top + 150); c.stroke(); } }
  if (ions) for (let i = 0; i < 6; i++) ion(c, x + 36 + (i * 41) % (w - 70), top + 40 + ((i * 59) % 190), i % 2 ? -1 : 1, 9, 0.95 * (1 - 0.5 * frozen));
  c.strokeStyle = "#5f7283"; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 10, y + h); c.lineTo(x + w - 10, y + h); c.lineTo(x + w, y); c.stroke();
  c.restore();
}
function tempAt(t) {
  if (t < T.yuzde) return 2;
  if (t < T.sifirda + 0.3) return lerp(2, 0, ease(seg(t, T.yuzde, T.sifirda + 0.3)));
  if (t < T.degil + 0.1) return 0;
  if (t < T.donar + 0.1) return lerp(0, -6, ease(seg(t, T.degil + 0.1, T.donar + 0.1)));
  return -6;
}
function sceneC(c, t) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#f6efe3"); g.addColorStop(1, "#e3d5bf"); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const T0 = tempAt(t);
  const f1 = ease(seg(t, T.sifirda + 0.1, T.sifirda + 0.6)) * (T0 <= 0.05 ? 1 : 0.0001);
  const f2 = ease(seg(t, T.donar - 0.05, T.donar + 0.4)) * (T0 <= -5.6 ? 1 : 0.0001);
  const showL = ease(seg(t, T.yuzde - 0.1, T.yuzde + 0.2));
  c.save(); c.globalAlpha = showL;
  glass(c, 70, 300, 250, 400, "rgba(120,190,230,.88)", f1 > 0.01 ? f1 : 0, "saf su", false);
  glass(c, 400, 300, 250, 400, "rgba(120,190,230,.88)", f2 > 0.01 ? f2 : 0, "%10 tuz", true);
  c.restore();
  if (card(c, 85, 200, 220, 70, showL)) { txt(c, "saf su", 195, 237, 34, "#12304d", 700, "center"); c.restore(); }
  const tz = ease(seg(t, T.yuzde, T.yuzde + 0.3));
  if (card(c, 415, 200, 220, 70, tz, "#fff3d6")) { txt(c, "%10 tuz", 525, 237, 34, "#6a3d00", 700, "center"); c.restore(); }
  // sıcaklık ölçeği (yatay)
  const x0 = 70, x1 = 650, sx = v => lerp(x0, x1, (v - 4) / (-8 - 4)); // +4 … −8 °C
  c.strokeStyle = "#7a6c5c"; c.lineWidth = 6; c.lineCap = "round"; c.beginPath(); c.moveTo(x0, 900); c.lineTo(x1, 900); c.stroke();
  for (let v = 4; v >= -8; v -= 2) { c.lineWidth = 4; c.beginPath(); c.moveTo(sx(v), 884); c.lineTo(sx(v), 916); c.stroke(); txt(c, String(v).replace("-", "−"), sx(v), 944, 24, "#6f655a", 600, "center"); }
  // 0 ve −6 işaretleri
  const z = ease(seg(t, T.sifirda, T.sifirda + 0.25));
  if (z > 0) { c.globalAlpha = z; c.fillStyle = "#3a8fd1"; c.fillRect(sx(0) - 3, 850, 6, 50); c.globalAlpha = 1; }
  const m6 = ease(seg(t, T.altida, T.altida + 0.25));
  if (m6 > 0) { c.globalAlpha = m6; c.fillStyle = "#c0392b"; c.fillRect(sx(-6) - 3, 850, 6, 50); c.globalAlpha = 1; }
  // imleç
  const ix = sx(T0); c.fillStyle = "#2b2622"; c.beginPath(); c.moveTo(ix, 870); c.lineTo(ix - 16, 836); c.lineTo(ix + 16, 836); c.fill();
  const tv = (Math.abs(T0) < 0.05 ? "0" : T0.toFixed(0)).replace("-", "−");
  txt(c, tv + " °C", ix, 796, 54, "#b5483a", 800, "center");
}

const FADE = 0.25;
function renderAt(c, t) {
  t = clamp(t, 0, DUR - 1e-6); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  const fns = { A: sceneA, B: sceneB, C: sceneC, D: sceneD };
  for (let i = 0; i < SC.length; i++) {
    const s = SC[i]; let a = 0;
    if (t >= s.a && t < s.b) a = 1;
    if (i > 0 && t >= s.a && t < s.a + FADE) a = (t - s.a) / FADE;
    if (a === 0 && i < SC.length - 1 && t >= s.b && t < s.b + FADE) a = 1;
    if (a <= 0) continue;
    c.save(); if (i > 0 && a < 1) c.globalAlpha = ease(a); fns[s.id](c, t); c.restore();
  }
  // altyazı (alt üçte bir)
  const ch = CHUNKS.find(([a, b]) => t >= WORDS[a].a - 0.08 && t <= WORDS[b].b + 0.3);
  if (ch) {
    const ws = WORDS.slice(ch[0], ch[1] + 1);
    c.font = "700 46px system-ui, 'Segoe UI', sans-serif"; const wd = ws.map(w => c.measureText(w.w + " ").width), tot = wd.reduce((a, b) => a + b, 0) - c.measureText(" ").width;
    c.fillStyle = "rgba(10,14,20,.66)"; rr(c, W / 2 - tot / 2 - 26, 1078, tot + 52, 76, 16); c.fill();
    let x = W / 2 - tot / 2; c.textAlign = "left"; c.textBaseline = "middle";
    ws.forEach((w, i) => { c.fillStyle = (t >= w.a && t < w.b + 0.05) ? "#ffd75e" : "#fff"; c.fillText(w.w, x, 1117); x += wd[i]; });
  }
  c.restore();
}
