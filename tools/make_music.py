"""Makes the music and the background sounds in the "music" folder. The game itself never runs this.

Every tune here is our own, and every sound is made from scratch with math: no samples, no recordings.
To change a tune, change its notes below, and run it again:
    pip install numpy scipy      (and ffmpeg has to be installed)
    python3 tools/make_music.py
"""
import subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt
from scipy.io import wavfile

RATE = 44100
OUT = Path(__file__).resolve().parent.parent / "music"
rng = np.random.default_rng(7)

# ---------- Little helpers ----------

def hz(name):
    step = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}[name[0]] + name.count("#") - name.count("b")
    return 440 * 2 ** ((step + 12 * (int(name[-1]) - 4) - 9) / 12)

def seconds(s): return np.arange(int(s * RATE)) / RATE
def low(x, f, order=2): return sosfilt(butter(order, f, "low", fs=RATE, output="sos"), x)
def high(x, f, order=2): return sosfilt(butter(order, f, "high", fs=RATE, output="sos"), x)
def band(x, a, b, order=2): return sosfilt(butter(order, [a, b], "band", fs=RATE, output="sos"), x)
def noise(s): return rng.standard_normal(int(s * RATE))

class Loop:
    """A piece of sound that goes around and around. Whatever rings past the end comes in again at the start."""
    def __init__(self, samples): self.sound = np.zeros((samples, 2))
    def add(self, x, at, loud=1.0, side=0.0):
        n = len(self.sound); start = int(at * RATE)
        left, right = np.cos((side + 1) * np.pi / 4), np.sin((side + 1) * np.pi / 4)
        spots = (start + np.arange(len(x))) % n
        np.add.at(self.sound, spots, np.stack([x * left, x * right], 1) * loud)
    def echo(self, length, wet, bright=4500):
        """A room around it: a cloud of tiny echoes that dies away"""
        t = seconds(length); room = np.stack([low(noise(length), bright) * np.exp(-5.5 * t / length) for _ in range(2)], 1)
        room[: int(.012 * RATE)] = 0; room /= np.sqrt((room ** 2).sum(0))
        n = len(self.sound); out = np.zeros_like(self.sound)
        for c in range(2):
            full = fftconvolve(self.sound[:, c], room[:, c])
            np.add.at(out[:, c], np.arange(len(full)) % n, full)
        self.sound = self.sound + out * wet
        return self

def save(name, loop, loudness, rate="80k"):
    """Saves a loop with a bit extra at both ends, so that it goes around without a click (see sounds.js)"""
    x = loop.sound - loop.sound.mean(0)
    x = x * 10 ** (loudness / 20) / np.sqrt((x ** 2).mean())
    x = np.tanh(x * 1.0)                                    # nothing ever sticks out
    x = np.concatenate([x[-int(.1 * RATE):], x, x[: int(.3 * RATE)]])
    OUT.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as d:
        wavfile.write(f"{d}/a.wav", RATE, (x * 32000).astype(np.int16))
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f"{d}/a.wav", "-map_metadata", "-1", "-c:a", "libmp3lame", "-b:a", rate, str(OUT / f"{name}.mp3")], check=True)
    print(f"{name}: {len(loop.sound) / RATE:.2f} seconds, loudest {np.abs(x).max():.2f}")

# ---------- The instruments ----------

def plucked(f, length=1.6, bright=3800, damp=.992):
    """A string, like a small guitar or a mandolin"""
    size = int(round(RATE / f)); turns = int(length * RATE / size) + 2
    wave = low(np.tile(rng.uniform(-1, 1, size), 3), bright, 1)[size: 2 * size]; wave -= wave.mean()
    out = []
    for _ in range(turns):
        out.append(wave); wave = damp * (.5 * wave + .25 * np.roll(wave, 1) + .25 * np.roll(wave, -1))
    x = np.concatenate(out); real = RATE / size                                  # nudge it to exactly the right pitch
    x = np.interp(np.arange(0, len(x) - 1, f / real), np.arange(len(x)), x)[: int(length * RATE)]
    return x * np.minimum(1, np.arange(len(x)) / 60) * np.minimum(1, (len(x) - np.arange(len(x))) / 3000) / (np.abs(x).max() + 1e-9)

def squeezebox(f, length):
    """A concertina: two reeds that are not quite the same, so it shimmers"""
    t = seconds(length + .12); x = 0
    for off in (.9982, 1.0021):
        wobble = .0012 * np.sin(2 * np.pi * 4.8 * t + off * 90)
        turn = 2 * np.pi * np.cumsum(f * off * (1 + wobble)) / RATE
        for k in range(1, 13):
            if f * k < 9000: x = x + np.sin(k * turn + k) * (1.0 if k % 2 else .55) / k ** 1.25
    shape = np.minimum(1, t / .055) * np.minimum(1, (length + .12 - t) / .11) * (.8 + .2 * np.minimum(1, t / .25))
    return low(x * shape, 3000) / 2.6

def whistle(f, length):
    """A small wooden whistle, with some breath in it"""
    t = seconds(length + .15)
    scoop = 1 - .022 * np.exp(-t / .03); wobble = 1 + .0055 * np.sin(2 * np.pi * 5.1 * t) * np.clip((t - .25) / .3, 0, 1)
    turn = 2 * np.pi * np.cumsum(f * scoop * wobble) / RATE
    x = np.sin(turn) + .16 * np.sin(2 * turn) + .06 * np.sin(3 * turn)
    shape = np.clip(t / .05, 0, 1) * np.clip((length + .15 - t) / .16, 0, 1)
    return (x + .07 * band(noise(length + .15)[: len(t)], f * .9, min(f * 2.4, 9000)) * 2) * shape * .6

def bass(f, length=.9):
    """A big, soft string bass"""
    t = seconds(length); x = sum(np.sin(2 * np.pi * f * k * t) * a * np.exp(-t * d) for k, a, d in ((1, 1, 3.2), (2, .5, 5), (3, .22, 8), (4, .1, 11)))
    return x * np.minimum(1, t / .006) * np.minimum(1, (length - t) / .05) + .1 * low(noise(length), 900) * np.exp(-t * 70)

def woodbar(f, length=.7):
    """A wooden bar, hit with a soft mallet"""
    t = seconds(length)
    return (np.sin(2 * np.pi * f * t) * np.exp(-t * 8) + .3 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 26)) * np.minimum(1, t / .003)

def drum(f=78, length=.6):
    t = seconds(length); turn = 2 * np.pi * np.cumsum(f * (1 + .6 * np.exp(-t * 28))) / RATE
    return np.sin(turn) * np.exp(-t * 8) + .14 * low(noise(length), 700) * np.exp(-t * 32)

def knock(f, length=.16):
    t = seconds(length)
    return sum(np.sin(2 * np.pi * f * r * t) * a for r, a in ((1, 1), (2.41, .45), (3.7, .2))) * np.exp(-t * 42) * np.minimum(1, t / .001)

def shake(length=.09):
    t = seconds(length); return high(noise(length), 5200) * np.minimum(1, t / .018) * np.exp(-t * 46) * .5

def tinkle(length=.3):
    t = seconds(length); return sum(np.sin(2 * np.pi * f * t + f) for f in (5230, 6110, 7340, 8420)) * np.exp(-t * 20) * .16 + high(noise(length), 7000) * np.exp(-t * 34) * .22

# ---------- The pirates: a sneaky little jig ----------
# Six steps in a bar. A note is a name and how many steps it lasts, and "-" is a rest.

STEP = .23
TUNE = ["A4 2 F4 1 D4 3", "E4 1 F4 1 G4 1 A4 3", "G4 2 E4 1 C4 2 E4 1", "A4 2 G4 1 E4 3",
        "A4 2 F4 1 D4 2 F4 1", "B4 2 A4 1 G4 3", "C5 1 B4 1 A4 1 G4 2 E4 1", "D4 3 - 3"]
TUNE_CHORDS = "Dm Dm C Am Dm G Am Dm".split()
SAIL = ["C5 2 A4 1 F4 2 A4 1", "G4 2 C5 1 E5 3", "D5 2 C5 1 A4 3", "C5 1 A4 1 G4 1 E4 3",
        "F4 2 A4 1 C5 3", "E5 2 D5 1 C5 2 G4 1", "B4 2 C5 1 D5 2 B4 1", "C#5 3 A4 3"]
SAIL_CHORDS = "F C Dm Am F C G A".split()
FAR = ["D5 6", "- 3 A4 3", "B4 6", "- 6", "F5 3 E5 3", "D5 3 C5 3", "A4 6", "- 6"]
FAR_CHORDS = "Dm Dm G G Dm C Am Am".split()
TIPTOE = ["D4 1 - 1 F4 1 - 3", "E4 1 - 1 D4 1 - 3", "D4 1 - 1 F4 1 A4 1 - 2", "G4 1 F4 1 E4 1 D4 1 - 2"]
CHORDS = {"Dm": "D2 A2 D4 F4 A4", "C": "C2 G2 C4 E4 G4", "Am": "A1 E2 C4 E4 A4", "G": "G1 D2 B3 D4 G4", "F": "F2 C3 C4 F4 A4", "A": "A1 E2 C#4 E4 A4"}
BARS = 48

def pirates():
    song = Loop(int(BARS * 6 * STEP * RATE + .5))
    def when(bar, step): return (bar * 6 + step) * STEP + rng.uniform(-.006, .006)
    def play(first, tune, instrument, loud, side, up=0):
        for i, line in enumerate(tune):
            words = line.split(); step = 0
            for name, long in zip(words[::2], map(int, words[1::2])):
                if name != "-": song.add(instrument(hz(name) * 2 ** up, long * STEP), when(first + i, step), loud * (1.12 if step == 0 else .95) * rng.uniform(.92, 1.05), side)
                step += long
    def under(first, chords, busy, strum=.2):
        for i, chord in enumerate(chords):
            deep, fifth, *rest = [hz(n) for n in CHORDS[chord].split()]
            song.add(bass(deep if deep > 50 else deep * 2, 1.0), when(first + i, 0), .62)
            if busy: song.add(bass(fifth, .7), when(first + i, 3), .42)
            if strum:
                for step in (2, 5) if busy else (3,):
                    for j, f in enumerate(rest): song.add(plucked(f, .55, 2600, .982), when(first + i, step) + j * .014, strum, .35)
    string = lambda f, long: plucked(f, max(1.1, long + .7))
    high_string = lambda f, long: plucked(f, max(.9, long + .4), 3000)
    short_box = lambda f, long: squeezebox(f, long * .86)
    under(0, TUNE_CHORDS, False);            play(0, TUNE, string, .62, -.15)
    under(8, TUNE_CHORDS, True);             play(8, TUNE, short_box, .34, -.2);   play(8, TUNE, high_string, .16, .3)
    under(16, SAIL_CHORDS, True);            play(16, SAIL, short_box, .34, -.2);  play(16, SAIL, string, .3, .25)
    under(24, TUNE_CHORDS, True, .16);       play(24, TUNE, whistle, .2, .1, 1);   play(24, TUNE, string, .34, -.25)
    under(32, FAR_CHORDS, False, .22);       play(32, FAR, whistle, .2, .1)
    for i, chord in enumerate(FAR_CHORDS):                                       # the squeezebox breathes in and out
        for n in CHORDS[chord].split()[2:]: song.add(squeezebox(hz(n), 5 * STEP) , when(32 + i, 0), .07, -.3)
    bar_hit = lambda f, long: woodbar(f)
    for turn in (0, 4): play(40 + turn, TIPTOE, bar_hit, .5, -.1); play(40 + turn, TIPTOE, lambda f, long: plucked(f / 2, .5, 1800, .975), .3, .2)
    for i in range(8):
        song.add(bass(hz("D2" if i % 4 < 3 else "A1") * (1 if i % 4 < 3 else 1), .8), when(40 + i, 0), .5)
    song.echo(1.5, .3)
    song.sound = np.stack([high(low(song.sound[:, c], 7500), 45) for c in range(2)], 1)
    save("pirates-tune", song, -19)

    crew = Loop(int(8 * 6 * STEP * RATE + .5))                                    # drums: eight bars, so they always fit
    for bar in range(8):
        crew.add(drum(), when(bar, 0), .8); crew.add(drum(92, .4), when(bar, 5 if bar % 2 else 3), .34)
        crew.add(knock(620), when(bar, 3), .3, .3); crew.add(knock(840), when(bar, 2 if bar % 4 == 3 else 5), .15, .4)
        if bar % 2: crew.add(tinkle(), when(bar, 3), .3, -.4)
        for step in range(6): crew.add(shake(), when(bar, step), (.3, .12, .19, .26, .12, .2)[step], -.25)
    for step in (3, 4, 5): crew.add(drum(104, .35), when(7, step), .3)
    crew.echo(1.1, .22)
    save("pirates-drums", crew, -24, "64k")

# ---------- The places: what you hear when nobody is making a sound ----------

def around(n, x):
    """Makes a long noise go around without a seam"""
    over = len(x) - n; fade = np.linspace(0, np.pi / 2, over)
    y = x[:n].copy(); y[:over] = y[:over] * np.sin(fade) + x[n:] * np.cos(fade)
    return y

LONG = 18
def place(): return Loop(LONG * RATE)
def slow(times, low_end=.35, shift=0):
    """Goes up and down this many times in a loop"""
    t = np.arange(LONG * RATE) / (LONG * RATE); return low_end + (1 - low_end) * (.5 - .5 * np.cos(2 * np.pi * (times * t + shift)))
def rush(a, b): return around(LONG * RATE, band(noise(LONG + 2), a, b)) * 1.0
def sea(room, loud=1.0, waves=4):
    for i, (a, b, l, side) in enumerate(((90, 420, 1.6, -.4), (350, 1100, .55, .4), (900, 2600, .16, 0))):
        room.add(rush(a, b) * slow(waves, .3, -.05 * i) ** 1.5, 0, l * loud, side)
def drip(room, at, f, loud, side):
    t = seconds(.16); x = np.sin(2 * np.pi * np.cumsum(f * (1 + .7 * t / .16)) / RATE) * np.exp(-t * 34) * np.minimum(1, t / .002)
    for k in range(4): room.add(x, at + k * .31, loud * .42 ** k, side * (-1) ** k)
def groan(f, length):
    """Old wood that leans a little: many tiny sticks and slips"""
    t = seconds(length); speed = f * (1 + .35 * np.sin(np.pi * t / length) + .05 * np.sin(2 * np.pi * 3.1 * t)); turn = np.cumsum(speed) / RATE
    x = np.where(np.diff(np.floor(turn), prepend=0) > 0, 1.0, 0) * rng.uniform(.6, 1, len(t))
    return (band(x, 280, 520) + .6 * band(x, 700, 1100)) * np.sin(np.pi * t / length) ** 1.3 * 6
def cricket(f):
    t = seconds(.32); return np.sin(2 * np.pi * f * t) * np.clip(np.sin(2 * np.pi * 15.6 * t), 0, 1) ** 1.5 * np.sin(np.pi * t / .32)
def bell(f, length=2.6):
    t = seconds(length); return sum(np.sin(2 * np.pi * f * r * t) * a * np.exp(-t * d) for r, a, d in ((1, 1, 1.6), (2.0, .5, 2.4), (2.76, .35, 3.4), (5.4, .12, 6))) * np.minimum(1, t / .004)
def cluck(f):
    t = seconds(.11); turn = 2 * np.pi * np.cumsum(f * (1.15 - 2.2 * t)) / RATE
    return low(sum(np.sin(k * turn) / k for k in range(1, 7)), 1800) * np.sin(np.pi * t / .11) ** .7

def places():
    cave = place(); cave.add(rush(60, 230) * slow(2), 0, 1.0); cave.add(rush(300, 620) * slow(3, .1, .3), 0, .22, .5)
    for at, f, side in ((1.1, 980, -.6), (3.9, 1320, .5), (5.2, 760, .2), (8.4, 1150, -.3), (11.7, 880, .7), (13.0, 1420, -.7), (15.9, 1010, .1)): drip(cave, at, f, .55, side)
    cave.echo(2.6, .8); save("place-cave", cave, -27, "56k")

    ship = place(); sea(ship, 1.0, 5)
    for at, f, long, side in ((.8, 34, 1.5, -.5), (4.6, 28, 1.9, .4), (9.3, 38, 1.3, -.2), (13.4, 30, 1.8, .5)): ship.add(groan(f, long), at, .5, side)
    for at, side in ((3.0, .7), (7.6, -.7), (11.9, .6), (16.4, -.5)): ship.add(low(drum(52, 1.2), 160), at, .9, side)          # far, far away
    ship.echo(1.8, .35); save("place-ship", ship, -26, "56k")

    town = place(); sea(town, .9, 4)
    for i in range(9): town.add(cricket(3950 + 60 * (i % 2)), .5 + i * 2.0, .045, .6)
    for at in (5.0, 6.1): town.add(bell(392), at, .11, -.6)
    town.add(groan(31, 1.4), 12.2, .3, .4)
    town.echo(1.6, .35); save("place-town", town, -27, "56k")

    market = place(); sea(market, .6, 4)
    for at, f, side in ((.9, 420, .5), (1.12, 440, .5), (1.4, 520, .5), (6.2, 380, -.5), (6.45, 400, -.5), (10.8, 450, .2), (11.0, 430, .2), (11.22, 470, .2), (11.5, 560, .2), (15.7, 390, -.3)): market.add(cluck(f), at, .13, side)
    for i in range(5): market.add(cricket(4010), 1.3 + i * 3.6, .035, -.6)
    market.echo(1.2, .3); save("place-market", market, -27, "56k")

    jail = place(); jail.add(rush(70, 260) * slow(2), 0, .7); sea(jail, .22, 3)
    for at, f, side in ((2.3, 1240, -.5), (7.7, 900, .5), (12.9, 1100, -.2), (16.2, 1350, .4)): drip(jail, at, f, .3, side)
    for i in range(6): jail.add(cricket(3900), .6 + i * 3.0, .05, .7)
    for at in (4.2, 10.2): jail.add(tinkle(.5) + .5 * bell(1870, .5), at, .07, -.5)                                               # somebody's keys
    jail.echo(1.7, .6); save("place-jail", jail, -28, "56k")

if __name__ == "__main__":
    pirates()
    places()
