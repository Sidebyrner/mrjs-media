# Quick Hits bed (built from gameday_audio.py). Synthetic bar ambience bed (no music, no licensed audio)
import numpy as np, sys
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
SR = 48000
DUR = float(sys.argv[1]); OUT = sys.argv[2]
CLICK = float(sys.argv[3]) if len(sys.argv) > 3 else 2.05  # quick-hits: 2.05 for hook A, 0.35 for hook B
W = [4.6, 10.2, 16.4, 23.4]  # quick-hits scene starts
N = int(DUR * SR); t = np.arange(N) / SR
rng = np.random.default_rng(7)

def band(x, lo, hi, order=4):
    return sosfilt(butter(order, [lo, hi], btype='band', fs=SR, output='sos'), x)
def env_at(t0, a, d):
    e = np.zeros(N); i0 = int(t0 * SR)
    ia = int(a * SR); idd = int(d * SR)
    seg = np.concatenate([np.linspace(0, 1, max(ia, 1)), np.exp(-np.linspace(0, 6, max(idd, 1)))])
    e[i0:i0 + len(seg)] = seg[:max(0, N - i0)]
    return e
def keyframes(pairs):
    xs, ys = zip(*pairs); return np.interp(t, xs, ys)

mix = np.zeros((N, 2))

# crowd chatter: many murmuring "voices" (band noise with syllable-rate AM)
chat = np.zeros((N, 2))
for v in range(14):
    x = band(rng.standard_normal(N), 250 + rng.random() * 200, 1800 + rng.random() * 1200)
    rate = 3 + rng.random() * 3
    am = np.clip(np.sin(2 * np.pi * rate * t + rng.random() * 6) + 0.3 * np.sin(2 * np.pi * 0.37 * t + v), 0, None) ** 1.5
    phrase = (np.sin(2 * np.pi * (0.15 + rng.random() * 0.2) * t + rng.random() * 6) > -0.2).astype(float)
    pan = rng.random()
    s = x * am * phrase
    chat[:, 0] += s * (1 - pan); chat[:, 1] += s * pan
chat /= np.abs(chat).max()
level = keyframes([(0, .10), (W[0], .18), (W[1], .22), (W[2], .24), (W[2] + 3.8, .30), (W[3], .30), (DUR, .32)])
mix += chat * level[:, None]

# room tone
room = band(rng.standard_normal(N), 60, 400) * 0.05
mix += room[:, None]

# remote click + TV power-on static (scene A)
for c in [CLICK]:
    ck = band(rng.standard_normal(N), 2000, 8000) * env_at(c, 0.001, 0.02) * 0.6
    mix += ck[:, None]
for i in range(3):
    st = band(rng.standard_normal(N), 1500, 9000) * env_at(CLICK + .15 + i * .14, 0.005, 0.25) * 0.18
    mix[:, i % 2] += st

# glass clinks
def clink(t0, amp=.12):
    e = env_at(t0, 0.001, 0.6); s = np.zeros(N)
    for f in (2350, 3900, 5600): s += np.sin(2 * np.pi * f * t) * rng.uniform(.5, 1)
    return s * e * amp
for c in [3.4, 7.9, 13.1, 21.0, 25.4, 28.2]:
    mix += clink(c)[:, None]

# whooshes at wipe midpoints
for w in W:
    x = rng.standard_normal(N)
    e = np.exp(-((t - w) / 0.22) ** 2)
    lo = band(x, 200, 1200) * e; hi = band(x, 1200, 5000) * np.exp(-((t - w - 0.05) / 0.16) ** 2)
    mix[:, 0] += (lo + hi) * 0.5; mix[:, 1] += (lo + hi * 1.2) * 0.5

# knowing laugh from the bar on "1 AND 10. STILL OURS." (scene D + 3.8)
r0 = W[2] + 3.8
laugh = band(rng.standard_normal(N), 300, 2500) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 4.5 * t)))
le = np.clip((t - r0) / 0.2, 0, 1) * np.exp(-np.clip(t - r0 - 0.3, 0, None) / 0.9) * (t >= r0)
mix += (laugh * le * 0.22)[:, None]

mix = mix / np.abs(mix).max() * 0.85
fade = np.clip((DUR - t) / 0.6, 0, 1) * np.clip(t / 0.15, 0, 1)
mix *= fade[:, None]
wavfile.write(OUT, SR, (mix * 32767).astype(np.int16))
print('wrote', OUT)
