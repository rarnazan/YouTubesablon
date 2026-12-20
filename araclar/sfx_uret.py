#!/usr/bin/env python3
"""Sentezlenmiş ses efektleri (SFX) üretir ve sese karıştırır. Dış API gerekmez (numpy yeter).
Kullanım: python3 sfx_uret.py <sfx.json> <voice.mp3> <video_giris.mp4> <video_cikis.mp4> [sfx_ham.wav]
sfx.json: {"dur": 206.67, "events": [[t, "tur", gain], ...],
           "loops": [{"from":a,"to":b,"tur":"tick","rate":1.0,"rate_end":1.0,"gain":0.2}, ...]}
Türler: tick tock swish pop ding bip clunk blip thump lubdub riser chime
Video akışı yeniden kodlanmaz (-c:v copy); yalnız ses yerine karışık ses konur.
"""
import sys, json, subprocess, wave
import numpy as np

SR = 44100
rng = np.random.default_rng(7)


def env(n, a=0.002, d=0.05):
    t = np.arange(n) / SR
    e = np.minimum(1, t / a) * np.exp(-t / d)
    return e


def lp(x, k):  # basit alçak geçiren (hareketli ortalama)
    k = max(1, int(k))
    return np.convolve(x, np.ones(k) / k, mode='same')


def snd(kind):
    if kind == 'tick':
        n = int(.06 * SR); t = np.arange(n) / SR
        x = np.sin(2 * np.pi * 2400 * t) * env(n, .0005, .012) * .6 + (rng.standard_normal(n) - lp(rng.standard_normal(n), 6)) * env(n, .0003, .004) * .5
    elif kind == 'tock':
        n = int(.08 * SR); t = np.arange(n) / SR
        x = np.sin(2 * np.pi * 1500 * t) * env(n, .0005, .016) * .7 + lp(rng.standard_normal(n), 3) * env(n, .0003, .006) * .4
    elif kind == 'swish':
        n = int(.45 * SR); t = np.arange(n) / SR
        w = rng.standard_normal(n)
        x = lp(w, 4) - lp(w, 40)
        e = np.sin(np.pi * np.clip(t / .45, 0, 1)) ** 2
        x = x * e * 1.2
    elif kind == 'pop':
        n = int(.18 * SR); t = np.arange(n) / SR
        f = 380 + 900 * np.clip(t / .07, 0, 1)
        x = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .001, .05)
    elif kind == 'ding':
        n = int(1.1 * SR); t = np.arange(n) / SR
        x = (np.sin(2 * np.pi * 988 * t) + .4 * np.sin(2 * np.pi * 1976 * t) + .2 * np.sin(2 * np.pi * 2960 * t)) * env(n, .001, .28) * .6
    elif kind == 'bip':
        n = int(.22 * SR); t = np.arange(n) / SR
        f = np.where(t < .1, 1320, 1760)
        x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (np.minimum(1, t / .004) * (np.where(t < .1, 1, 0) + np.where(t >= .11, 1, 0)) * np.exp(-(t % .11) / .06))
    elif kind == 'clunk':
        n = int(.4 * SR); t = np.arange(n) / SR
        x = np.sin(2 * np.pi * 95 * t) * env(n, .001, .09) + lp(rng.standard_normal(n), 8) * env(n, .0005, .02) * .8
    elif kind == 'blip':
        n = int(.4 * SR); t = np.arange(n) / SR
        g = ((t % .2) < .12) * (t < .4)
        x = np.sign(np.sin(2 * np.pi * 170 * t)) * .35 * g * np.exp(-t / .5)
        x = lp(x, 3)
    elif kind == 'thump':
        n = int(.3 * SR); t = np.arange(n) / SR
        x = np.sin(2 * np.pi * (60 + 40 * np.exp(-t / .03)) * t) * env(n, .001, .09) + lp(rng.standard_normal(n), 10) * env(n, .0005, .015) * .4
    elif kind == 'lubdub':
        n = int(.7 * SR); x = np.zeros(n)
        for off, g in ((0, 1), (int(.22 * SR), .7)):
            m = int(.18 * SR); t = np.arange(m) / SR
            x[off:off + m] += np.sin(2 * np.pi * (55 + 35 * np.exp(-t / .03)) * t) * env(m, .002, .05) * g
    elif kind == 'riser':
        n = int(2.6 * SR); t = np.arange(n) / SR
        f = 180 + 520 * (t / 2.6) ** 2
        x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (t / 2.6) ** 2 * .5 + (lp(rng.standard_normal(n), 3) - lp(rng.standard_normal(n), 30)) * (t / 2.6) ** 3 * .3
    elif kind == 'chime':
        n = int(1.8 * SR); t = np.arange(n) / SR
        x = (np.sin(2 * np.pi * 659 * t) + .5 * np.sin(2 * np.pi * 988 * t)) * env(n, .002, .5) * .6
    else:
        raise SystemExit('bilinmeyen tür: ' + kind)
    pk = np.max(np.abs(x)) or 1
    return x / pk * .9


def main():
    cfg, voice, vin, vout = sys.argv[1:5]
    raw = sys.argv[5] if len(sys.argv) > 5 else '/tmp/sfx_ham.wav'
    C = json.load(open(cfg)); dur = C['dur']
    out = np.zeros(int((dur + 2) * SR))
    cache = {}

    def put(t, kind, g):
        if kind not in cache: cache[kind] = snd(kind)
        s = cache[kind]; i = int(t * SR)
        if i < 0 or i >= len(out): return
        j = min(len(out), i + len(s)); out[i:j] += s[:j - i] * g

    for t, kind, g in C['events']: put(t, kind, g)
    for L in C.get('loops', []):
        a, b = L['from'], L['to']; r0, r1 = L.get('rate', 1.0), L.get('rate_end', L.get('rate', 1.0)); t = a; k = 0
        alt = L.get('alt', ['tick', 'tock'])
        while t < b:
            put(t, alt[k % len(alt)], L.get('gain', .2)); k += 1
            r = r0 + (r1 - r0) * (t - a) / max(.001, b - a); t += 1.0 / r
    out = out[:int(dur * SR)]
    # kenar yumuşatma
    pk = np.max(np.abs(out)); print('tepe', round(float(pk), 3))
    out = np.clip(out, -1, 1)
    with wave.open(raw, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype('<i2').tobytes())
    subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-i', vin, '-i', voice, '-i', raw,
                           '-filter_complex', '[1:a]apad[v];[2:a]apad[s];[v][s]amix=inputs=2:normalize=0,alimiter=limit=0.95[a]',
                           '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-t', str(dur), vout])


main()
