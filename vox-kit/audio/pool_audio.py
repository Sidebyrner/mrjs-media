# Synthetic pool-night ambience: bar chatter, ball sounds, hush, room scream. No music, no licensed audio.
import json, sys
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
SR = 48000
spec = json.load(open(sys.argv[1])); OUT = sys.argv[2]
DUR = spec['duration']; N = int(DUR * SR); t = np.arange(N) / SR
rng = np.random.default_rng(11)

def band(x, lo, hi, order=4):
    return sosfilt(butter(order, [lo, hi], btype='band', fs=SR, output='sos'), x)
def env(t0, a, d, shape=6):
    e = np.zeros(N); i0 = int(t0 * SR)
    seg = np.concatenate([np.linspace(0, 1, max(int(a * SR), 1)), np.exp(-np.linspace(0, shape, max(int(d * SR), 1)))])
    n = max(0, min(len(seg), N - i0)); e[i0:i0 + n] = seg[:n]; return e
def tone(freqs, t0, d, amp, shape=8):
    s = np.zeros(N)
    for f in freqs: s += np.sin(2 * np.pi * f * t)
    return s * env(t0, .001, d, shape) * amp
mix = np.zeros((N, 2))

# chatter bed with a hush while the 8 hangs on the lip
chat = np.zeros((N, 2))
for v in range(16):
    x = band(rng.standard_normal(N), 250 + rng.random() * 200, 1800 + rng.random() * 1200)
    am = np.clip(np.sin(2 * np.pi * (3 + rng.random() * 3) * t + rng.random() * 6) + .3 * np.sin(2 * np.pi * .37 * t + v), 0, None) ** 1.5
    ph = (np.sin(2 * np.pi * (.15 + rng.random() * .2) * t + rng.random() * 6) > -.2).astype(float)
    p = rng.random(); s = x * am * ph; chat[:, 0] += s * (1 - p); chat[:, 1] += s * p
chat /= np.abs(chat).max()
S = spec.get('starts')
lvl = np.interp(t, [0, S[2], S[2]+2.6, S[2]+6, S[3], S[5], S[5]+2.0, S[6]+.05, S[7], S[8], DUR],
                   [.14, .2, .24, .32, .1, .03, .03, .34, .3, .22, .24])
mix += chat * lvl[:, None]
mix += (band(rng.standard_normal(N), 60, 400) * .05)[:, None]

def roar(t0, amp, length):
    x = band(rng.standard_normal(N), 300, 3800)
    vow = band(rng.standard_normal(N), 700, 1200) * .8
    e = np.clip((t - t0) / .08, 0, 1) * np.exp(-np.clip(t - t0 - .35, 0, None) / length) * (t >= t0)
    return (x + vow) * e * amp

for tc, kind in spec['cues']:
    if kind == 'door':
        mix += (tone([2620, 3310, 4170], tc, .9, .05, 5) * (1 + .6 * np.sin(2 * np.pi * 14 * t)))[:, None]
        mix += (band(rng.standard_normal(N), 60, 300) * env(tc, .002, .15) * .5)[:, None]
    elif kind == 'wind':
        w = band(rng.standard_normal(N), 300, 2500) * np.exp(-((t - tc - .4) / .35) ** 2) * .25
        mix[:, 0] += w; mix[:, 1] += w * .7
    elif kind == 'click':
        mix += (band(rng.standard_normal(N), 1500, 7000) * env(tc, .0005, .03) * .6 + tone([1150], tc, .05, .15))[:, None]
    elif kind in ('clack', 'tap'):
        a = .9 if kind == 'clack' else .3
        mix += (tone([3150, 4700, 6900], tc, .06, a * .35, 10) + band(rng.standard_normal(N), 2000, 9000) * env(tc, .0003, .02) * a)[:, None]
    elif kind == 'rail':
        mix += (band(rng.standard_normal(N), 80, 400) * env(tc, .001, .1) * .7 + tone([140], tc, .12, .25))[:, None]
    elif kind == 'drop':
        mix += (band(rng.standard_normal(N), 70, 350) * env(tc, .001, .14) * .8 + tone([110], tc, .2, .3))[:, None]
        for k in range(5):
            mix += tone([1900 + 400 * k, 2900], tc + .05 + k * .045 + rng.random() * .01, .04, .12 * (1 - k * .15), 10)[:, None]
    elif kind == 'thump':
        for o in (0, .16):
            mix += (tone([55, 82], tc + o, .14, .55 if o == 0 else .35, 7))[:, None]
    elif kind == 'roar':
        r = roar(tc, .95, 1.6); mix[:, 0] += r; mix[:, 1] += np.roll(r, 300)
    elif kind == 'cheer':
        r = roar(tc, .45, .8); mix[:, 0] += r; mix[:, 1] += np.roll(r, 200)
    elif kind == 'whoosh':
        x = rng.standard_normal(N); e = np.exp(-((t - tc) / .22) ** 2)
        w = (band(x, 200, 1200) * e + band(x, 1200, 5000) * np.exp(-((t - tc - .05) / .16) ** 2)) * .45
        mix[:, 0] += w; mix[:, 1] += w * 1.1
    elif kind == 'break':
        for k in range(14):
            mix += tone([2800 + rng.random() * 2200, 5000 + rng.random() * 1500], tc + k * .018 + rng.random() * .015, .06, .32 * (1 - k * .05), 10)[:, None]
        mix += (band(rng.standard_normal(N), 1500, 8000) * env(tc, .0005, .05) * .9)[:, None]
    elif kind == 'roll':
        x = band(rng.standard_normal(N), 40, 220)
        e = np.clip((t - tc) / 1.7, 0, 1) ** 2 * (t < tc + 1.72)
        mix += (x * e * 1.4)[:, None]
    elif kind == 'rack':
        for k in range(9):
            mix += tone([3000 + rng.random() * 1500, 5200], tc + k * .035 + rng.random() * .02, .05, .18, 10)[:, None]

mix = mix / np.abs(mix).max() * .88
mix *= (np.clip((DUR - t) / .7, 0, 1) * np.clip(t / .1, 0, 1))[:, None]
wavfile.write(OUT, SR, (mix * 32767).astype(np.int16)); print('wrote', OUT)
