"""Score + foley for the PS2 shorts, driven by the page's events.json.
usage: python mix.py events.json out.wav"""
import json, sys
import numpy as np
import os
sys.path.insert(0, os.path.join(os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')), 'core/audio'))
import sfx
from sfx import SR, t_, env_exp, lp, hp, bp, noise, norm, add

ev = json.load(open(sys.argv[1])); DUR = ev['dur']; EV = ev['ev']
N = int((DUR + .5) * SR)
music = np.zeros((N, 2)); fx = np.zeros((N, 2))
rng = np.random.default_rng(7)

def mtof(m): return 440 * 2 ** ((m - 69) / 12)

# ---------- instruments ----------
def epiano(f, d=1.2, v=.5):
    t = t_(d); e = env_exp(d, .45) * (1 - np.exp(-t * 300))
    return (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * 2 * f * t) * env_exp(d, .12) + .12 * np.sin(2 * np.pi * 3.01 * f * t) * env_exp(d, .06)) * e * v
def bass(f, d=.4, v=.7):
    t = t_(d); e = env_exp(d, .18) * (1 - np.exp(-t * 400))
    x = np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * 2 * f * t)
    return lp(x, 900) * e * v
def vib(f, d=1.6, v=.4):
    t = t_(d); e = env_exp(d, .7) * (1 - np.exp(-t * 200)) * (1 + .35 * np.sin(2 * np.pi * 5.5 * t))
    return (np.sin(2 * np.pi * f * t) + .2 * np.sin(2 * np.pi * 4 * f * t) * env_exp(d, .1)) * e * v
def hat(v=.25): return hp(noise(.06), 7000) * env_exp(.06, .012) * v
def kick(v=.8):
    t = t_(.25); f = 50 + 90 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env_exp(.25, .09) * v
def snare(v=.4): return (bp(noise(.2), 1200, 6000) * env_exp(.2, .05) + np.sin(2 * np.pi * 190 * t_(.2)) * env_exp(.2, .03) * .5) * v
def square(f, d, v=.3, duty=.5):
    t = t_(d); return np.where((t * f) % 1 < duty, 1., -1.) * v
def pad(f, d, v=.25):
    t = t_(d); a = np.minimum(1, t / .4) * np.minimum(1, (d - t) / .4)
    x = sum(np.sin(2 * np.pi * f * k * t + k) / k for k in (1, 2, 3)) + np.sin(2 * np.pi * f * 1.004 * t)
    return lp(x, 1400) * a * v

# ---------- score sections ----------
secs = sorted([e for e in EV if e['type'] == 'music'], key=lambda e: e['t'])
def sec_end(i): return secs[i + 1]['t'] if i + 1 < len(secs) else DUR

PROG_HOME = [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71], [57, 60, 64, 67]]  # Dm7 G7 Cmaj7 Am7
PROG_STREET = [[57, 60, 64, 67], [62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71]]
PROG_QUEUE = [[60, 64, 67, 71], [65, 69, 72, 76], [62, 65, 69, 72], [67, 71, 74, 77]]
PROG_SAD = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [52, 55, 59]]

def groove(t0, t1, prog, bpm=100, drums=True, gain=1.0):
    beat = 60 / bpm; bar = beat * 4
    n = 0; t = t0
    while t < t1 - .05:
        ch = prog[n % len(prog)]
        for k, m in enumerate(ch):  # chord stabs on 1 and the and of 2
            for off in (0, beat * 1.5):
                if t + off < t1: add(music, epiano(mtof(m), 1.0, .11), t + off, gain, pan=(k - 1.5) * .25)
        root = ch[0] - 24
        for b, off in enumerate([0, beat * .75, beat * 2, beat * 2.5, beat * 3.5]):
            if t + off < t1: add(music, bass(mtof(root + (7 if b == 3 else 0)), .3, .55), t + off, gain)
        if drums:
            for b in range(4):
                if t + b * beat < t1:
                    add(music, kick(.55), t + b * beat, gain) if b in (0, 2) else add(music, snare(.32), t + b * beat, gain)
                for h in (0, .5):
                    if t + (b + h) * beat < t1: add(music, hat(.12 if h else .18), t + (b + h) * beat, gain, pan=.3)
        t += bar; n += 1

def muzak(t0, t1, prog, bpm=72):
    beat = 60 / bpm; n = 0; t = t0
    while t < t1 - .05:
        ch = prog[n % len(prog)]
        for k, m in enumerate(ch):
            for b in range(4):
                tt = t + b * beat + k * beat / 4
                if tt < t1: add(music, vib(mtof(m + 12), 1.2, .09), tt, 1, pan=(k - 1.5) * .3)
        add(music, bass(mtof(ch[0] - 24), beat * 2, .4), t); add(music, bass(mtof(ch[0] - 17), beat * 2, .35), t + beat * 2)
        t += beat * 4; n += 1

def drone(t0, t1, f=55, v=.35):
    d = t1 - t0
    if d > .1: add(music, pad(f, d, v), t0); add(music, pad(f * 1.5, d, v * .5), t0)

def nostalgia(t0, t1, prog, bpm=84):
    beat = 60 / bpm; n = 0; t = t0
    while t < t1 - .05:
        ch = prog[n % len(prog)]
        seq = ch + [ch[1] + 12, ch[2]]
        for i in range(8):
            tt = t + i * beat / 2
            if tt < t1: add(music, epiano(mtof(seq[i % len(seq)] + 12), .9, .09), tt, 1, pan=((i % 3) - 1) * .3)
        add(music, pad(mtof(ch[0] - 12), min(beat * 4, max(.2, t1 - t)), .1), t)
        t += beat * 4; n += 1

for i, s in enumerate(secs):
    a, b = s['t'], sec_end(i)
    k = s['sec']
    if k == 'home': groove(a, b, PROG_HOME, 100)
    elif k == 'street': groove(a, b, PROG_STREET, 104)
    elif k == 'queue': muzak(a, b, PROG_QUEUE, 70)
    elif k == 'load': drone(a, b, 82.4, .18)
    elif k == 'horror': drone(a, b, 41.2, .5)
    elif k == 'nostalgia': nostalgia(a, b, PROG_HOME, 84)
    elif k == 'boss': groove(a, b, [[57, 60, 64, 67], [58, 62, 65, 69]], 150, True, .9)
    elif k == 'roof': groove(a, b, PROG_STREET, 96, True, .9)
    elif k == 'sad': nostalgia(a, b, PROG_SAD, 60)

# ---------- foley ----------
def blips(d, base, v=.25, seed=0):
    r = np.random.default_rng(seed); out = np.zeros(int(d * SR)); t = 0
    while t < d - .07:
        f = base * (1 + r.random() * .5); l = .055 + r.random() * .03
        s = square(f, l, 1, .4) * env_exp(l, .03); i = int(t * SR); out[i:i + len(s)] += s[:len(out) - i]; t += l + .015
    return lp(out, 3500) * v
def arp(notes, step=.07, v=.35):
    out = np.zeros(int((len(notes) * step + .5) * SR))
    for i, m in enumerate(notes):
        s = (square(mtof(m), .35, 1, .25) * .5 + np.sin(2 * np.pi * mtof(m) * t_(.35))) * env_exp(.35, .12)
        j = int(i * step * SR); out[j:j + len(s)] += s
    return lp(out, 5000) * v
def gliss(f0, f1, d, v=.3):
    t = t_(d); f = np.geomspace(f0, f1, len(t)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) * v

for e in EV:
    t, k = e['t'], e['type']
    if k == 'shout': add(fx, blips(.9, 620, .3, int(t * 10)), t)
    elif k == 'mumble': add(fx, blips(e.get('d', 2), 240, .2, 3), t, .9, -.2)
    elif k == 'mission': add(fx, arp([72, 76, 79, 84, 88], .07, .4), t)
    elif k == 'blip': add(fx, arp([84, 91], .05, .22), t)
    elif k == 'creak': add(fx, sfx.creak(.5), t)
    elif k == 'cloth': add(fx, bp(noise(.5), 600, 3000) * np.sin(np.pi * t_(.5) / .5) * .25, t)
    elif k == 'thud': add(fx, sfx.thump(.7), t)
    elif k == 'yawn': add(fx, gliss(260, 140, .8, .22), t)
    elif k == 'whoosh': add(fx, sfx.whoosh(.35, .5), t - .15)
    elif k == 'loading':
        d = .65; add(fx, bp(noise(d), 2000, 4500) * (.5 + .5 * np.sin(2 * np.pi * 18 * t_(d))) * .08, t)
    elif k == 'step': add(fx, sfx.step(.55), t, 1, rng.random() * .4 - .2)
    elif k == 'door': add(fx, sfx.creak(.5), t, 1, .5); add(fx, sfx.thump(.4), t + .35, 1, .5)
    elif k == 'alert': add(fx, square(1568, .09, .3, .5) * env_exp(.09, .05), t); add(fx, square(2093, .25, .3, .5) * env_exp(.25, .1), t + .1)
    elif k == 'buzz': add(fx, lp(square(110, .35, .35, .5), 1200), t)
    elif k == 'tick': add(fx, sfx.click(1.4, .4), t, 1, .3)
    elif k == 'bag': add(fx, hp(noise(.45), 2500) * env_exp(.45, .15) * .3, t)
    elif k == 'fail':
        add(fx, arp([67, 63, 60, 55], .22, .5), t); add(fx, sfx.thump(.9, 55), t + .66)
    elif k == 'heart': add(fx, sfx.heartbeat(.8), t)
    elif k == 'whisper': add(fx, lp(blips(e.get('d', 1.5), 330, .12, 9), 1500) + bp(noise(e.get('d', 1.5)), 800, 3000) * .05, t)
    elif k == 'wind': d = e.get('d', 4); add(fx, lp(noise(d), 500) * np.minimum(1, t_(d) / 1) * .25, t)
    elif k == 'click': add(fx, sfx.click(1.0, .6), t)
    elif k == 'powerdown': add(fx, gliss(900, 60, .7, .35), t)
    elif k == 'hum': d = e.get('d', 2); add(fx, (np.sin(2 * np.pi * 15734 * t_(d)) * .015 + np.sin(2 * np.pi * 60 * t_(d)) * .05), t)
    elif k == 'pigeon': add(fx, gliss(320, 430, .22, .14), t); add(fx, gliss(330, 260, .3, .12), t + .28); add(fx, bp(noise(.4), 300, 2000) * env_exp(.4, .1) * .2, t)
    elif k == 'cheer': add(fx, bp(noise(1.0), 400, 3000) * np.sin(np.pi * t_(1.0)) * .3, t)
    elif k == 'slap': add(fx, sfx.clack(.7, .8), t)
    elif k == 'sting': add(fx, pad(55, 1.2, .5) + hp(noise(1.2), 3000) * env_exp(1.2, .3) * .3, t)
    elif k == 'achieve': add(fx, arp([79, 83, 86, 91], .08, .35), t)

# duck the music under talking
env = np.ones(N)
for e in EV:
    if e['type'] in ('shout', 'mumble', 'fail', 'whisper'):
        a = int(e['t'] * SR); b = int((e['t'] + e.get('d', 1.0)) * SR)
        env[a:b] = np.minimum(env[a:b], .45)
env = lp(env, 8)
music *= env[:, None]
for i, s_ in enumerate(secs):
    if s_['sec'] == 'stop': music[int(s_['t'] * SR):int(sec_end(i) * SR)] = 0

out = music * .3 + fx  # music kept low under the effects (Adam asked for quieter music)
out = np.stack([sfx.limit(out[:, 0], .95), sfx.limit(out[:, 1], .95)], 1)
import soundfile as sf
sf.write(sys.argv[2], out[:int(DUR * SR)].astype(np.float32), SR)
print('mix ok', DUR)
