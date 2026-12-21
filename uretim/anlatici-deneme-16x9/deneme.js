// Anlatıcı + hareketli arka plan + araya dış görsel (yer tutucu çizim) + üstüne fikir animasyonu. 10 sn deneme.
const OFF = 26.39, DUR = 10;
const DW = WORDS.filter(w => w[1] >= OFF - .05 && w[1] < OFF + DUR).map(w => [w[0], w[1] - OFF, w[2] - OFF]);
function movingBg(c, t) {
  c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, W, H);
  const r = rng(11);
  for (let i = 0; i < 9; i++) { const x = (r() * W + t * (8 + i * 3)) % (W + 300) - 150, y = 80 + r() * 520 + Math.sin(t * .6 + i) * 18, rad = 60 + r() * 90; c.fillStyle = i % 3 === 0 ? 'rgba(120,176,138,.16)' : i % 3 === 1 ? 'rgba(232,178,48,.14)' : 'rgba(106,163,200,.14)'; c.beginPath(); c.arc(x, y, rad, 0, 7); c.fill() }
  c.strokeStyle = 'rgba(43,38,34,.07)'; c.lineWidth = 2; const o = (t * 14) % 60; for (let x = -60 + o; x < W + 60; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x - 180, H); c.stroke() }
  c.fillStyle = '#e8dcc0'; c.fillRect(0, 548, W, 172); line(c, [[0, 548], [W, 548]], 4);
}
function narrator(c, t) {
  const act = DW.find(w => t >= w[1] && t < w[2] + .05), open = act ? .55 + .45 * Math.abs(Math.sin(t * 17)) : 0;
  const pose = (Math.floor(t / 1.7) % 3 === 1 && act) ? 'up' : 'stand';
  const p = person(c, 200, 548, 1.1, { shirt: BLUE, pose, mood: 'neutral', t });
  const hr = 46 * 1.1, hy = p.head[1] + hr, my = hy + 24 * 1.1;
  if (open > 0) { c.beginPath(); c.ellipse(200, my + 2, 10 * 1.1, (3 + 10 * open) * 1.1, 0, 0, 7); c.fillStyle = '#4a1f1a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke() }
}
function insertCard(c, t) {
  const a = 4.5, u = eo(seg(t, a, a + .55)); if (u <= 0) return;
  const cx = 800 + (1 - u) * 700, cy = 335; c.save(); c.translate(cx, cy); c.rotate(-.025 * u); c.shadowColor = 'rgba(0,0,0,.25)'; c.shadowBlur = 24; c.shadowOffsetY = 10;
  box(c, -300, -230, 600, 460, 10, PAPER, 5); c.shadowBlur = 0; c.shadowOffsetY = 0;
  box(c, -30, -250, 60, 28, 4, 'rgba(232,178,48,.8)', 2); // bant
  // yer tutucu «makale» çizimi
  box(c, -230, -190, 460, 370, 6, '#fff', 3); txt(c, 'THE PSYCHOLOGY OF', 0, -140, 30, NAVY); txt(c, 'WAITING LINES', 0, -100, 40, NAVY); txt(c, '1985', 185, -172, 22, '#7d8da6');
  for (let i = 0; i < 7; i++) line(c, [[-190, -40 + i * 30], [190 - (i % 3) * 40, -40 + i * 30]], 6, '#d6cdb8');
  txt(c, 'dış görsel yer tutucu (temsili çizim)', 0, 208, 18, '#8a7f6a', 'center', '600');
  // üstüne fikir animasyonu: çember → altı çizgi → etiket
  const k1 = seg(t, 5.6, 6.2); if (k1 > 0) { c.beginPath(); c.ellipse(185, -172, 46, 24, -.05, -Math.PI / 2, -Math.PI / 2 + k1 * Math.PI * 2); c.strokeStyle = RED; c.lineWidth = 6; c.lineCap = 'round'; c.stroke() }
  const k2 = seg(t, 6.4, 7.2); if (k2 > 0) line(c, [[-190, -78], [-190 + 380 * k2, -78]], 7, MUST);
  c.restore();
  const k3 = pop(t, 7.0); if (k3 > 0) { c.save(); c.translate(800, 52); c.scale(k3, k3); sign(c, 0, 0, 430, 56, 'Bekleme psikolojisi · Maister', 24, -.03, '#fff3c4'); c.restore() }
}
function renderAt(c, t) {
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.filter = 'none'; c.setLineDash([]); c.shadowBlur = 0;
  t = clamp(t, 0, DUR - .001); movingBg(c, t); narrator(c, t); insertCard(c, t);
  c.save(); caption(c, t + OFF); c.restore();
}
