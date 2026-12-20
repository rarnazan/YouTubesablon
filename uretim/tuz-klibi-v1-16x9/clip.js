// 10 sn Canvas 2D klip: "Yola atılan tuz buzu neden eritir?"
// Saat: ses dosyası 0,4 sn gecikmeyle başlar. Kelime zamanları ElevenLabs hizalamasından (+OFF).
const W = 1280, H = 720, DUR = 10, OFF = 0.4;
const WORDS = [["Kışın",0.0,0.44],["yola",0.52,0.73],["tuz",0.78,0.94],["atılır.",1.0,1.43],["Tuz",1.49,1.74],["suya",1.76,1.97],["karışınca,",2.03,2.79],["su",2.87,3.04],["moleküllerinin",3.11,3.9],["buz",3.96,4.13],["kafesine",4.2,4.63],["dizilmesi",4.68,5.22],["zorlaşır.",5.27,5.92],["Su",6.07,6.24],["sıfır",6.29,6.58],["derecede",6.65,7.08],["donamaz",7.13,7.61],["ve",7.67,7.77],["buz",7.81,8.01],["erir.",8.08,8.59]].map(([w,a,b]) => ({ w, a: a + OFF, b: b + OFF }));
const PHRASES = [[0, 3], [4, 6], [7, 12], [13, 19]];
// tetik zamanları (kelime indeksinden)
const TR = { yola: WORDS[1].a, tuz: WORDS[2].a, tuz2: WORDS[4].a, suya: WORDS[5].a, karisinca: WORDS[6].a, su: WORDS[7].a, molekul: WORDS[8].a,
  buz: WORDS[9].a, kafes: WORDS[10].a, dizil: WORDS[11].a, zor: WORDS[12].a, sifir: WORDS[14].a, donamaz: WORDS[16].a, buz2: WORDS[18].a, erir: WORDS[19].a };
// sahne sınırları
const SC = [
  { id: "A", a: 0, b: 1.85, name: "Yol ve tuz serpme", trig: "Kışın yola tuz atılır", job: "Somut durumu göster: buzlu yol, tuz serpen kamyon" },
  { id: "B", a: 1.85, b: 3.2, name: "Buz kesiti", trig: "Tuz suya karışınca", job: "Tuzun su filminde iyonlara ayrıştığını göster (Na⁺ + Cl⁻ kartı)" },
  { id: "C", a: 3.2, b: 6.4, name: "Molekül kafesi", trig: "su moleküllerinin buz kafesine dizilmesi zorlaşır", job: "Düzen kurulurken iyonların kafesi bozduğunu göster" },
  { id: "D", a: 6.4, b: 9.15, name: "Termometre ve buz", trig: "Su sıfır derecede donamaz ve buz erir", job: "0 °C etiketi, donamayan su, eriyen küp" },
  { id: "E", a: 9.15, b: 10, name: "Yola dönüş", trig: "(sessiz bitiş)", job: "A'nın yolu buzsuz: sonucu eski kadrajla göster" }
];
// yardımcılar
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ease = x => x * x * (3 - 2 * x);
const eo = x => 1 - Math.pow(1 - x, 3);
const lerp = (a, b, k) => a + (b - a) * k;
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
// sabit rastlantı verileri (tohumlu)
const R = rng(7);
const SNOW = Array.from({ length: 90 }, () => ({ x: R() * W, y: R() * H, s: 40 + R() * 70, r: 1.5 + R() * 3, p: R() * 6 }));
const GRAINS = Array.from({ length: 70 }, (_, i) => ({ ts: 0.75 + i * 0.016, dx: (R() - 0.5) * 30, vx: (R() - 0.5) * 60, ly: R() * 26 }));
const BGR = Array.from({ length: 9 }, (_, i) => ({ x: 300 + i * 80 + R() * 30, land: 1.95 + i * 0.07 }));
const CRACKS = Array.from({ length: 7 }, () => ({ x: 160 + R() * 960, y: 400 + R() * 200, l: 40 + R() * 80, a: R() * 3 }));
const FREE = Array.from({ length: 15 }, () => ({ x: 180 + R() * 900, y: 160 + R() * 380, ax: 12 + R() * 14, ay: 10 + R() * 14, ph: R() * 6.28, w: 1.4 + R() * 1.2 }));
const LAT = []; for (let r = 0; r < 3; r++) for (let q = 0; q < 5; q++) LAT.push({ x: 300 + q * 170 + (r % 2) * 85, y: 230 + r * 130 });
const IONS = Array.from({ length: 8 }, (_, i) => ({ x: 330 + i * 105 + R() * 40, y: 200 + R() * 330, sign: i % 2 ? -1 : 1, d: R() * 0.25 }));
const BIONS = Array.from({ length: 18 }, (_, i) => ({ gx: i >> 1, sign: i % 2 ? -1 : 1, ox: (R() - 0.5) * 60, oy: R() * 20, ph: R() * 6.28 }));

function txt(c, s, x, y, size, color, weight = 600, align = "left") { c.font = `${weight} ${size}px system-ui, "Segoe UI", sans-serif`; c.fillStyle = color; c.textAlign = align; c.textBaseline = "middle"; c.fillText(s, x, y); }
function card(c, s, x, y, w, h, a, bg = "#fffaf0", fg = "#2b2622", size = 40) {
  if (a <= 0) return; c.save(); c.globalAlpha = a; const dy = (1 - a) * 14;
  c.shadowColor = "rgba(0,0,0,.25)"; c.shadowBlur = 16; c.fillStyle = bg; rr(c, x, y + dy, w, h, 16); c.fill(); c.shadowBlur = 0;
  txt(c, s, x + w / 2, y + dy + h / 2 + 2, size, fg, 700, "center"); c.restore();
}
function ion(c, x, y, sign, r = 12, a = 1) { c.save(); c.globalAlpha = a; c.fillStyle = sign > 0 ? "#43a368" : "#e9893a"; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); txt(c, sign > 0 ? "+" : "−", x, y + 1, r * 1.5, "#fff", 700, "center"); c.restore(); }
function snow(c, t, alpha = 1) { c.save(); c.fillStyle = `rgba(255,255,255,${0.8 * alpha})`; for (const s of SNOW) { const y = (s.y + t * s.s) % (H + 20), x = s.x + Math.sin(t * 0.8 + s.p) * 18; c.beginPath(); c.arc(x, y, s.r, 0, 7); c.fill(); } c.restore(); }

// A ve E: yol sahnesi
function road(c, t, o) {
  const g = c.createLinearGradient(0, 0, 0, 470); g.addColorStop(0, "#1b2a42"); g.addColorStop(1, "#4a6a8c"); c.fillStyle = g; c.fillRect(0, 0, W, 470);
  c.fillStyle = "#2c3e56"; c.beginPath(); c.moveTo(0, 430); for (let x = 0; x <= W; x += 80) c.lineTo(x, 380 + 40 * Math.sin(x * 0.006) + 18 * Math.sin(x * 0.017)); c.lineTo(W, 470); c.lineTo(0, 470); c.fill();
  c.fillStyle = "#eef3f8"; c.fillRect(0, 452, W, 26);
  c.fillStyle = o.wet ? "#1f2329" : "#2d3239"; c.fillRect(0, 478, W, 242);
  if (o.wet) { const sh = c.createLinearGradient(0, 478, 0, 720); sh.addColorStop(0, "rgba(120,160,200,.35)"); sh.addColorStop(1, "rgba(120,160,200,0)"); c.fillStyle = sh; c.fillRect(0, 478, W, 242); }
  // lamba
  c.fillStyle = "#11161d"; c.fillRect(1040, 250, 10, 210); c.fillRect(1010, 244, 46, 10);
  const gl = c.createRadialGradient(1020, 262, 4, 1020, 262, 190); gl.addColorStop(0, "rgba(255,230,160,.8)"); gl.addColorStop(1, "rgba(255,230,160,0)"); c.fillStyle = gl; c.fillRect(840, 80, 360, 360);
  // buz yaması
  if (o.ice > 0) { c.save(); c.globalAlpha = o.ice; c.fillStyle = "rgba(196,230,247,.9)"; c.beginPath(); c.ellipse(700, 610, 360 * o.ice, 44 * o.ice, 0, 0, 7); c.fill(); c.strokeStyle = "rgba(255,255,255,.7)"; c.lineWidth = 3; c.beginPath(); c.moveTo(500, 600); c.lineTo(620, 625); c.lineTo(700, 595); c.moveTo(820, 610); c.lineTo(900, 630); c.stroke(); c.restore(); }
  // kamyon
  if (o.truck) {
    const tx = -420 + (t - 0.15) * 780;
    if (tx > -460 && tx < W + 40) {
      c.save(); c.translate(tx, 0); c.fillStyle = "#0e1319";
      rr(c, 0, 520, 250, 90, 8); c.fill();           // kasa
      rr(c, 250, 548, 110, 62, 8); c.fill();           // kabin
      c.fillStyle = "#c9d6e2"; c.fillRect(300, 558, 44, 26);   // cam
      c.fillStyle = "#0e1319"; c.beginPath(); c.moveTo(0, 520); c.lineTo(-40, 480); c.lineTo(80, 520); c.fill(); // serpme kanalı
      for (const wx of [50, 190, 310]) { c.beginPath(); c.arc(wx, 618, 28, 0, 7); c.fill(); c.fillStyle = "#6c7a89"; c.beginPath(); c.arc(wx, 618, 11, 0, 7); c.fill(); c.fillStyle = "#0e1319"; }
      c.fillStyle = "#ffd67a"; c.beginPath(); c.moveTo(360, 585); c.lineTo(520, 640); c.lineTo(520, 560); c.fill();
      c.restore();
    }
    // tuz taneleri (kamyonun bıraktığı iz)
    c.fillStyle = "#fff";
    for (const g2 of GRAINS) {
      if (t < g2.ts) continue; const dt = t - g2.ts, sx = -420 + (g2.ts - 0.15) * 780 - 20 + g2.dx;
      const y0 = 520, gy = 640 + g2.ly, y = Math.min(gy, y0 + 0.5 * 900 * dt * dt), x = sx + g2.vx * Math.min(dt, 0.4);
      c.fillRect(x, y, 6, 6);
    }
  } else if (o.grains) { c.fillStyle = "rgba(255,255,255,.9)"; for (const g2 of GRAINS) c.fillRect(260 + (g2.ts * 1300) % 800 + g2.dx, 640 + g2.ly, 5, 5); }
}

function sceneA(c, t) { const ice = 1 - 0 * t; road(c, t, { ice, truck: true, wet: false }); snow(c, t); }
function sceneE(c, t) { const k = ease(seg(t, 9.15, 9.9)); road(c, t, { ice: 1 - k, truck: false, wet: true, grains: true }); snow(c, t, 0.7); }

function sceneB(c, t) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#d9edf7"); g.addColorStop(1, "#86b6d1"); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = "#bfe4f3"; c.fillRect(120, 400, 1040, 260);
  c.strokeStyle = "rgba(255,255,255,.7)"; c.lineWidth = 3; for (const k of CRACKS) { c.beginPath(); c.moveTo(k.x, k.y); c.lineTo(k.x + Math.cos(k.a) * k.l, k.y + Math.sin(k.a) * k.l); c.stroke(); }
  c.fillStyle = "#e7f6fc"; c.fillRect(120, 392, 1040, 10);
  const film = eo(seg(t, TR.suya, TR.suya + 0.5)) * 46;
  if (film > 0) { c.fillStyle = "rgba(60,140,200,.55)"; c.fillRect(150, 400 - film + 8, 980, film); }
  const dis = seg(t, TR.karisinca, TR.karisinca + 0.55);
  BGR.forEach((b, i) => {
    const dt = t - (b.land - 1.2);
    const fall = clamp((t - (b.land - 0.35)) / 0.35), y = lerp(120, 372, fall * fall);
    if (t < b.land - 0.35) return;
    const s = 20 * (1 - ease(dis)); if (s > 0.5) { c.fillStyle = "#fff"; c.fillRect(b.x - s / 2, y - s, s, s); c.strokeStyle = "rgba(0,0,0,.15)"; c.strokeRect(b.x - s / 2, y - s, s, s); }
  });
  const ia = ease(dis);
  BIONS.forEach(n => { const b = BGR[n.gx]; if (ia <= 0) return; const x = b.x + n.ox + Math.sin(t * 2 + n.ph) * 8, y = 380 - 22 + n.oy + Math.cos(t * 2.4 + n.ph) * 5 - (1 - ia) * 10; ion(c, x, y, n.sign, 11, ia); });
  card(c, "NaCl  →  Na⁺ + Cl⁻", 720, 90, 440, 84, ease(seg(t, TR.karisinca, TR.karisinca + 0.35)), "#fffaf0", "#2b2622", 38);
}

function mol(c, x, y, rot, s = 1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = "#f2f6fa"; for (const a of [-0.9, 0.9]) { c.beginPath(); c.arc(Math.sin(a) * 36, Math.cos(a) * 26 + 6, 13, 0, 7); c.fill(); } c.fillStyle = "#e5524a"; c.beginPath(); c.arc(0, -4, 24, 0, 7); c.fill(); c.restore(); }
function sceneC(c, t) {
  c.fillStyle = "#0f2238"; c.fillRect(0, 0, W, H);
  const o1 = ease(seg(t, TR.buz, TR.dizil + 0.5)), dropk = ease(seg(t, TR.zor, TR.zor + 0.5));
  const o = o1 * (1 - 0.72 * dropk);
  // kafes çizgileri
  c.save(); c.lineWidth = 5; c.lineCap = "round";
  const broke = dropk;
  c.strokeStyle = broke > 0.3 ? `rgba(255,120,100,${0.9 - 0.6 * broke})` : "#7fd0ff"; c.globalAlpha = Math.min(1, o1 * 1.3 * (1 - 0.7 * broke)); if (broke > 0.3) c.setLineDash([10, 18]);
  for (let i = 0; i < LAT.length; i++) for (let j = i + 1; j < LAT.length; j++) { const dx = LAT[i].x - LAT[j].x, dy = LAT[i].y - LAT[j].y; if (Math.hypot(dx, dy) < 190) { c.beginPath(); c.moveTo(LAT[i].x, LAT[i].y); c.lineTo(LAT[j].x, LAT[j].y); c.stroke(); } }
  c.restore();
  // moleküller
  FREE.forEach((f, i) => {
    const fx = f.x + Math.sin(t * f.w + f.ph) * f.ax, fy = f.y + Math.cos(t * f.w * 0.8 + f.ph) * f.ay;
    const L = LAT[i], jit = dropk * 26;
    const x = lerp(fx, L.x, o) + Math.sin(t * 9 + i) * jit * 0.5, y = lerp(fy, L.y, o) + Math.cos(t * 8 + i) * jit * 0.5;
    mol(c, x, y, Math.sin(t * f.w + f.ph) * 0.5 * (1 - o), 1);
  });
  // iyonlar
  IONS.forEach(n => { const k = ease(seg(t, TR.zor + n.d, TR.zor + n.d + 0.4)); if (k <= 0) return; ion(c, n.x + Math.sin(t * 3 + n.x) * 10, lerp(-30, n.y, k) + Math.sin(t * 4 + n.y) * 6, n.sign, 16, k); });
  // etiketler
  const tag = ease(seg(t, TR.molekul, TR.molekul + 0.3)) * (1 - ease(seg(t, TR.buz, TR.buz + 0.3)));
  if (tag > 0) { c.save(); c.globalAlpha = tag; c.strokeStyle = "#cfe8ff"; c.lineWidth = 2; c.beginPath(); c.moveTo(FREE[3].x + 20, FREE[3].y - 20); c.lineTo(FREE[3].x + 90, FREE[3].y - 70); c.stroke(); c.restore(); card(c, "H₂O", FREE[3].x + 80, FREE[3].y - 126, 120, 56, tag, "#e8f4ff", "#12304d", 30); }
  card(c, "BUZ KAFESİ", 470, 40, 340, 74, ease(seg(t, TR.kafes, TR.kafes + 0.3)) * (1 - ease(seg(t, 6.0, 6.3))), "#e8f4ff", "#12304d", 36);
}

function sceneD(c, t) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#f6efe3"); g.addColorStop(1, "#e3d5bf"); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // termometre
  c.fillStyle = "#fff"; c.strokeStyle = "#7a6c5c"; c.lineWidth = 4; rr(c, 270, 120, 60, 450, 30); c.fill(); c.stroke();
  c.beginPath(); c.arc(300, 600, 46, 0, 7); c.fill(); c.stroke();
  const lvl = lerp(300, 360, ease(seg(t, TR.sifir - 0.25, TR.sifir + 0.35)));
  c.fillStyle = "#3a8fd1"; c.beginPath(); c.arc(300, 600, 36, 0, 7); c.fill(); c.fillRect(290, lvl, 20, 600 - lvl);
  c.strokeStyle = "#7a6c5c"; c.lineWidth = 3; for (let i = -4; i <= 6; i++) { const y = 360 - i * 30; c.beginPath(); c.moveTo(338, y); c.lineTo(i === 0 ? 372 : 356, y); c.stroke(); }
  const pop = eo(seg(t, TR.sifir, TR.sifir + 0.3));
  if (pop > 0) { c.save(); c.translate(430, 360); c.scale(0.6 + 0.4 * pop, 0.6 + 0.4 * pop); c.globalAlpha = pop; txt(c, "0 °C", 0, 0, 84, "#b5483a", 800, "left"); c.restore(); }
  // kap
  const bx = 760, by = 290, bw = 330, bh = 330;
  const melt = ease(seg(t, TR.erir, 9.1));
  const wl = by + 70 - melt * 14;
  c.fillStyle = "rgba(120,190,230,.85)"; c.fillRect(bx + 4, wl, bw - 8, by + bh - wl - 4);
  // tuzlu su iyonları
  for (let i = 0; i < 8; i++) { const x = bx + 40 + (i * 37) % (bw - 80), y = wl + 40 + ((i * 53) % 150) + Math.sin(t * 2 + i) * 6; ion(c, x, y, i % 2 ? -1 : 1, 9, 0.9); }
  // buz küpü
  const s = 1 - melt;
  if (s > 0.02) { c.save(); c.translate(bx + bw / 2, wl - 18 * s + 10); c.rotate(Math.sin(t * 1.5) * 0.05); c.fillStyle = "rgba(235,248,255,.95)"; c.strokeStyle = "#9bcbe3"; c.lineWidth = 3; rr(c, -60 * s, -60 * s, 120 * s, 120 * s, 12); c.fill(); c.stroke(); c.restore(); }
  // damlalar
  if (melt > 0 && melt < 1) { c.fillStyle = "#7cc0e6"; for (let i = 0; i < 4; i++) { const dtt = ((t * 1.6 + i * 0.27) % 1), x = bx + bw / 2 - 40 + i * 28; c.beginPath(); c.arc(x, by + bh + 14 + dtt * 40, 6 * (1 - dtt), 0, 7); c.fill(); } }
  c.strokeStyle = "#5f7283"; c.lineWidth = 6; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx, by + bh); c.lineTo(bx + bw, by + bh); c.lineTo(bx + bw, by); c.stroke();
  // kar tanesi ve çarpı (donamaz)
  const k = ease(seg(t, TR.donamaz, TR.donamaz + 0.35));
  if (k > 0) {
    c.save(); c.translate(bx + bw / 2, 190); c.globalAlpha = k; c.strokeStyle = "#3a8fd1"; c.lineWidth = 6; c.lineCap = "round";
    for (let i = 0; i < 6; i++) { c.rotate(Math.PI / 3); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -52); c.moveTo(0, -30); c.lineTo(-14, -44); c.moveTo(0, -30); c.lineTo(14, -44); c.stroke(); }
    c.setTransform(1, 0, 0, 1, 0, 0); c.restore();
    c.save(); c.translate(bx + bw / 2, 190); c.strokeStyle = "#c0392b"; c.lineWidth = 9; c.lineCap = "round"; const p = seg(t, TR.donamaz + 0.15, TR.donamaz + 0.5);
    c.beginPath(); c.moveTo(-60, -60); c.lineTo(lerp(-60, 60, p), lerp(-60, 60, p)); c.stroke(); c.restore();
  }
}

const FADE = 0.25;
function renderAt(c, t) {
  t = clamp(t, 0, DUR - 1e-6); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  const fns = { A: sceneA, B: sceneB, C: sceneC, D: sceneD, E: sceneE };
  for (let i = 0; i < SC.length; i++) {
    const s = SC[i]; let a = 0;
    if (t >= s.a && t < s.b) a = 1;
    if (i > 0 && t >= s.a && t < s.a + FADE) a = (t - s.a) / FADE;
    if (a === 0 && i < SC.length - 1 && t >= s.b && t < s.b + FADE) a = 1; // sonraki sahne üstüne biner
    if (a <= 0) continue;
    c.save(); if (i > 0 && a < 1) c.globalAlpha = ease(a); fns[s.id](c, t); c.restore();
  }
  // altyazı
  const ph = PHRASES.find(([a, b]) => t >= WORDS[a].a - 0.1 && t <= WORDS[b].b + 0.35);
  if (ph) {
    const ws = WORDS.slice(ph[0], ph[1] + 1);
    c.font = "600 40px system-ui, 'Segoe UI', sans-serif"; const widths = ws.map(w => c.measureText(w.w + " ").width), tot = widths.reduce((a, b) => a + b, 0);
    c.fillStyle = "rgba(10,14,20,.62)"; rr(c, W / 2 - tot / 2 - 24, 628, tot + 48, 62, 14); c.fill();
    let x = W / 2 - tot / 2; c.textAlign = "left"; c.textBaseline = "middle";
    ws.forEach((w, i) => { c.fillStyle = (t >= w.a && t < w.b + 0.05) ? "#ffd75e" : "#ffffff"; c.fillText(w.w, x, 660); x += widths[i]; });
  }
  c.restore();
}
