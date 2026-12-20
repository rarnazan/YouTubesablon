// Uzun videolar için: kareleri diske yazmadan doğrudan ffmpeg'e akıtır, sesi ekler, ilerlemeyi progress.json'a yazar.
// Kullanım: node render_pipe.js <index.html> <voice.mp3> <çıktı.mp4> <ilerleme_klasörü> [fps=30] [süre] [canvasId=cv]
// progress.json: {frame,total,ms,stage}; preview.txt: küçük JPEG data URL; bitince render_done.
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path');
(async () => {
  const [page, voice, out, pdir, fpsA, durA, idA] = process.argv.slice(2);
  const fps = +(fpsA || 30), id = idA || 'cv'; fs.mkdirSync(pdir, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1300, height: 800 } });
  await p.goto('file://' + path.resolve(page));
  const dur = +(durA || await p.evaluate(() => DUR)), total = Math.ceil(fps * dur);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-', '-i', voice, '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-af', 'apad', '-t', String(total / fps), out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now(); const wr = (j, o) => fs.writeFileSync(path.join(pdir, 'progress.json'), JSON.stringify(Object.assign({ total, ms: Date.now() - t0 }, o)));
  for (let i = 0; i < total; i++) {
    const d = await p.evaluate(([i, fps, id]) => { const c = document.getElementById(id); renderAt(c.getContext('2d'), i / fps); return c.toDataURL('image/png'); }, [i, fps, id]);
    if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 30 === 0 || i === total - 1) {
      const pv = await p.evaluate(([id]) => { const c = document.getElementById(id), s = document.createElement('canvas'); s.width = 200; s.height = 112; s.getContext('2d').drawImage(c, 0, 0, 200, 112); return s.toDataURL('image/jpeg', 0.5); }, [id]);
      fs.writeFileSync(path.join(pdir, 'preview.txt'), pv); wr(0, { frame: i + 1, stage: 'Kareler' });
    }
  }
  ff.stdin.end(); wr(0, { frame: total, stage: 'Kodlama' });
  await new Promise(r => ff.on('close', r)); await b.close();
  fs.writeFileSync(path.join(pdir, 'render_done'), '1'); wr(0, { frame: total, stage: 'Yayın', done: true });
})();
