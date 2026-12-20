// Canvas klibini kare kare PNG'ye döker, ilerlemeyi progress.json'a yazar.
// Kullanım: node render_clip.js <index.html yolu> <çıktı klasörü> [fps=30] [süre=10] [canvasId=cv]
// Canlı panel için: progress.json ve preview.txt (küçük JPEG data URL) her 10 karede güncellenir.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => {
  const [page, out, fpsA, durA, idA] = process.argv.slice(2);
  const fps = +(fpsA || 30), dur = +(durA || 10), id = idA || 'cv', total = Math.round(fps * dur);
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 900, height: 1500 } });
  await p.goto('file://' + path.resolve(page));
  const t0 = Date.now();
  for (let i = 0; i < total; i++) {
    const d = await p.evaluate(([i, fps, id]) => { renderAt(document.getElementById(id).getContext('2d'), i / fps); return document.getElementById(id).toDataURL('image/png'); }, [i, fps, id]);
    fs.writeFileSync(path.join(out, String(i).padStart(4, '0') + '.png'), Buffer.from(d.split(',')[1], 'base64'));
    if (i % 10 === 0 || i === total - 1) {
      const pv = await p.evaluate(([id]) => { const c = document.getElementById(id), s = document.createElement('canvas'); const k = 150 / c.width; s.width = 150; s.height = Math.round(c.height * k); s.getContext('2d').drawImage(c, 0, 0, s.width, s.height); return s.toDataURL('image/jpeg', 0.5); }, [id]);
      fs.writeFileSync(path.join(out, '..', 'preview.txt'), pv);
      fs.writeFileSync(path.join(out, '..', 'progress.json'), JSON.stringify({ frame: i + 1, total, ms: Date.now() - t0 }));
    }
  }
  await b.close(); fs.writeFileSync(path.join(out, '..', 'render_done'), '1');
})();
