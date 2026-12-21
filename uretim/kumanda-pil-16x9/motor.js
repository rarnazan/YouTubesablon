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
