"""Makes the music and the background sounds in the "music" folder. The game itself never runs this.

Every tune here is our own. The orchestra is made of recordings of real instruments, and the places (waves, drips) are made with math.
To change a tune, change its notes below, and run it again:
    pip install numpy scipy mido
    apt install ffmpeg fluidsynth musescore-general-soundfont-lossless
    python3 tools/make_music.py           or just one of them: python3 tools/make_music.py pirates
"""
import subprocess, sys, tempfile, warnings
from pathlib import Path
import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt
from scipy.io import wavfile

RATE = 44100
OUT = Path(__file__).resolve().parent.parent / "music"
rng = np.random.default_rng(7)
warnings.filterwarnings("ignore", message="Chunk")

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

# ---------- Small sounds, made with math ----------

def drum(f=78, length=.6):
    t = seconds(length); turn = 2 * np.pi * np.cumsum(f * (1 + .6 * np.exp(-t * 28))) / RATE
    return np.sin(turn) * np.exp(-t * 8) + .14 * low(noise(length), 700) * np.exp(-t * 32)

def tinkle(length=.3):
    t = seconds(length); return sum(np.sin(2 * np.pi * f * t + f) for f in (5230, 6110, 7340, 8420)) * np.exp(-t * 20) * .16 + high(noise(length), 7000) * np.exp(-t * 34) * .22

# ---------- The orchestra: recordings of real instruments ----------
# From MuseScore General, a free set of recorded instruments (MIT license, by S. Christian Collins, Frank Wen, Michael Cowgill and others).

ORCHESTRA = "/usr/share/sounds/sf2/MuseScore_General_Full.sf2"
PLAYERS = {                                         # which set, and which one in it
    "violins": (20, 48), "violins slow": (20, 49), "violins shiver": (20, 44), "violins pluck": (20, 45), "second violins pluck": (25, 45), "second violins": (25, 48),
    "violas": (30, 48), "violas shiver": (30, 44), "violas slow": (30, 49), "violas pluck": (30, 45),
    "cellos": (40, 48), "cellos slow": (40, 49), "cellos shiver": (40, 44), "cellos pluck": (40, 45),
    "basses": (50, 48), "basses slow": (50, 49), "basses pluck": (50, 45),
    "cello alone": (0, 42), "fiddle": (0, 110), "choir": (0, 52), "ghosts": (0, 53), "organ": (8, 19), "harpsichord": (0, 6), "music box": (0, 10),
    "horns": (0, 60), "trombones": (0, 57), "tuba": (0, 58), "bassoon": (0, 70), "low clarinet": (0, 71), "harp": (0, 46),
    "kettle drums": (0, 47), "church bell": (8, 14), "taiko": (0, 116), "big drum": (8, 116), "castanets": (8, 115), "cymbals": (128, 48), "snare": (128, 48),
}

def key(name): return int(round(69 + 12 * np.log2(hz(name) / 440)))

class Part:
    """What one player plays. Notes are (when, how long, which key, how hard from 0 to 1), and swells are (when, how loud)."""
    def __init__(self, player, loud, side=0.0, room=1.0):
        self.player, self.loud, self.side, self.room, self.notes, self.swells = player, loud, side, room, [], []
    def note(self, at, long, name, hard=.7):
        self.notes.append((at, long, name if isinstance(name, int) else key(name), hard))
    def swell(self, *points): self.swells += points
    def record(self, length, folder, number):
        """Plays the notes on the real instrument. Returns the sound, always equally loud, so that "loud" means the same for everybody"""
        import mido
        rng = np.random.default_rng(number)
        tick = 960; song = mido.MidiFile(ticks_per_beat=tick); track = mido.MidiTrack(); song.tracks.append(track)          # a beat is half a second
        bank, program = PLAYERS[self.player]; ch = 9 if bank == 128 else 0
        events = [(0, 0, mido.Message("control_change", channel=ch, control=0, value=0 if ch else bank)), (0, 1, mido.Message("program_change", channel=ch, program=program)),
                  (0, 2, mido.Message("control_change", channel=ch, control=11, value=100))]
        for at, long, k, hard in self.notes:
            at = max(0, at + rng.uniform(-.007, .009)); hard = int(np.clip(hard * rng.uniform(.93, 1.07) * 127, 8, 127))
            events += [(at, 4, mido.Message("note_on", channel=ch, note=k, velocity=hard)), (at + long, 3, mido.Message("note_off", channel=ch, note=k))]
        for (a, x), (b, y) in zip(self.swells, self.swells[1:]):
            for t in np.arange(a, b, .06): events.append((t, 2, mido.Message("control_change", channel=ch, control=11, value=int(127 * (x + (y - x) * (t - a) / (b - a))))))
        now = 0
        for at, _, message in sorted(events, key=lambda e: (e[0], e[1])):
            when = int(at * 2 * tick); track.append(message.copy(time=when - now)); now = when
        track.append(mido.MetaMessage("end_of_track", time=int(6 * 2 * tick)))
        song.save(f"{folder}/{number}.mid")
        subprocess.run(["fluidsynth", "-ni", "-q", "-R", "0", "-C", "0", "-g", ".6", "-r", str(RATE), "-O", "float", "-T", "wav", "-F", f"{folder}/{number}.wav", ORCHESTRA, f"{folder}/{number}.mid"],
                       check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        x = wavfile.read(f"{folder}/{number}.wav")[1].astype(float); bits = x[: len(x) // 2205 * 2205].reshape(-1, 2205, 2); power = (bits ** 2).mean((1, 2)); busy = power > power.max() * .003
        if not power.max() > 1e-9: raise SystemExit(f"{self.player} made no sound")
        return x / np.sqrt(power[busy].mean())

def hall(length=2.7):
    """The echo of a big stone hall: the high part dies away first"""
    t = seconds(length); sides = []
    for _ in range(2):
        x = sum(band(noise(length), a, b, 1) * np.exp(-6.9 * t / (length * k)) for a, b, k in ((150, 600, 1), (600, 2200, .85), (2200, 6500, .5)))
        x[: int(.022 * RATE)] = 0; sides.append(x / np.sqrt((x ** 2).sum()))
    return sides

def perform(parts, length, echo=.42):
    """Everybody plays together, in the same hall"""
    from concurrent.futures import ThreadPoolExecutor
    n = int(length * RATE + .5); out = np.zeros((n, 2)); far = np.zeros((n, 2))
    with tempfile.TemporaryDirectory() as d, ThreadPoolExecutor(4) as pool:
        for part, x in zip(parts, pool.map(lambda e: e[1].record(length, d, e[0]), enumerate(parts))):
            x = x * 10 ** (part.loud / 20) * [np.sqrt((1 - part.side) / 2 + .15), np.sqrt((1 + part.side) / 2 + .15)]
            spots = np.arange(len(x)) % n; whole = np.zeros((n, 2)); np.add.at(whole, spots, x)          # whatever rings on goes around
            out += whole; far += whole * part.room
    for c, room in enumerate(hall()):
        wet = fftconvolve(far[:, c], room); np.add.at(out[:, c], np.arange(len(wet)) % n, wet * echo)
    loop = Loop(n); loop.sound = np.stack([high(out[:, c], 40) for c in range(2)], 1); return loop

def even_out(loop, amount=.4):
    """Brings the quiet parts and the loud parts a bit closer together, so that nothing gets lost and nothing is a shock"""
    x = loop.sound; n = len(x); size = int(1.5 * RATE); power = (x ** 2).mean(1)
    smooth = np.convolve(np.concatenate([power[-size:], power, power[:size]]), np.hanning(size) / np.hanning(size).sum(), "same")[size: size + n]
    level = np.sqrt(smooth) + 1e-6; loop.sound = x * ((level / np.median(level)) ** -amount)[:, None]; return loop

# ---------- The pirates: mist, tiptoes, and then the whole crew ----------
# Six steps in a bar. A note is a name and how many steps it lasts, and "-" is a rest.

STEP = .21
THEME = ["G4 2 Bb4 1 D5 2 Eb5 1", "D5 3 - 1 D5 1 C#5 1", "C5 2 Eb5 1 C5 2 Ab4 1", "Bb4 3 G4 3",
         "C5 2 Eb5 1 G5 2 F5 1", "Eb5 2 D5 1 Bb4 3", "A4 2 Bb4 1 C5 1 Bb4 1 F#4 1", "G4 4 - 2"]
THEME_CHORDS = "Gm Gm Ab Gm Cm Gm D Gm".split()
SAILS = ["Bb4 4 G4 2", "C5 4 A4 2", "D5 3 Bb4 3", "F#4 3 A4 3", "G4 3 Bb4 3", "C5 3 Eb5 3", "Eb5 2 D5 1 C5 3", "D5 6"]
SAILS_CHORDS = "Eb F Gm D Eb Cm Ab D".split()
MIST_CHORDS = "Gm Gm Ab Ab Gm Gm D D".split()
GHOST_CHORDS = "Cm Cm Gm Gm Ab Ab D D".split()
CHORDS = {"Gm": "G Bb D", "Ab": "Ab C Eb", "Cm": "C Eb G", "D": "D F# A", "Eb": "Eb G Bb", "F": "F A C"}

def near(note_name, lowest):
    """The first key with this name from "lowest" up"""
    k = key(note_name + "4") % 12; base = key(lowest); return base + (k - base) % 12

def pirates():
    bars, bar = 56, 6 * STEP
    crew = {}
    def who(player, loud, side=0.0, room=1.0): crew[player] = Part(player, loud, side, room); return crew[player]
    def tune(part, first, lines, hard=.75, up=0, tight=.97, early=0.0, only=None):
        for i, line in enumerate(lines):
            if only and i not in only: continue
            words = line.split(); step = 0
            for name, long in zip(words[::2], map(int, words[1::2])):
                if name != "-": part.note((first + i) * bar + step * STEP - early, long * STEP * tight, key(name) + 12 * up, hard * (1.08 if step in (0, 3) else .92))
                step += long
    def hold(part, first, chords, lowest, hard=.55, long=1.0, voices=(0, 1, 2), early=.05):
        i = 0
        while i < len(chords):                                           # a chord that stays is one long breath
            n = 1
            while i + n < len(chords) and chords[i + n] == chords[i]: n += 1
            for v in voices: part.note((first + i) * bar - early, n * bar * long, near(CHORDS[chords[i]].split()[v], lowest), hard)
            i += n
    def steps(part, first, chords, pattern, lowest, hard, long=.6):
        """pattern: for each of the six steps, a part of the chord (0, 1, 2, or 3 for the first one up high) and how hard, or None"""
        for i, chord in enumerate(chords):
            for s, p in enumerate(pattern[i % len(pattern)]):
                if p: v, h = p; part.note((first + i) * bar + s * STEP, STEP * long, near(CHORDS[chord].split()[v % 3], lowest) + 12 * (v // 3), hard * h)

    # 0 to 7: mist. Something is out there
    low_strings = who("basses slow", -13); hold(low_strings, 0, ["Gm"] * 8, "G1", .6, voices=(0,)); hold(low_strings, 40, GHOST_CHORDS, "C2", .6, voices=(0,))
    shiver = who("violas shiver", -14.5, .3); hold(shiver, 0, MIST_CHORDS, "D4", .5); hold(shiver, 40, GHOST_CHORDS, "D4", .5)
    high_shiver = who("violins shiver", -17, -.45); hold(high_shiver, 2, MIST_CHORDS[2:], "G5", .45, voices=(0, 2)); hold(high_shiver, 40, GHOST_CHORDS, "G5", .5, voices=(0, 1))
    ghosts = who("ghosts", -11.5, -.2, 1.6); hold(ghosts, 2, MIST_CHORDS[2:], "G3", .6); hold(ghosts, 40, GHOST_CHORDS, "C4", .6)
    ghosts.swell((0, .5), (4 * bar, .95), (8 * bar, .6), (40 * bar, .6), (44 * bar, .95), (48 * bar, .7))
    box = who("music box", -11, .5, 1.5); tune(box, 0, THEME, .6, 1, only=(0, 2)); tune(box, 4, THEME, .6, 1, only=(0, 6)); tune(box, 40, ["G5 1 Eb5 1 C5 1 - 3", "- 6", "D5 1 Bb4 1 G4 1 - 3", "- 6"], .55, 1)
    toll = who("church bell", -15, .15, 1.6)
    for at in (0, 16, 32, 44): toll.note(at * bar, 4, "G3" if at != 44 else "Ab3", .6)
    alone = who("cello alone", -8, -.25, 1.2)
    tune(alone, 4, ["D4 4 Eb4 2", "D4 3 Bb3 3", "A3 4 C4 2", "F#3 6"], .65, 0, 1.03, .04)
    tune(alone, 40, ["C4 4 Eb4 2", "G4 4 F4 2", "D4 6", "- 6", "Eb4 4 C4 2", "Ab3 6", "A3 3 C4 3", "D4 6"], .7, 0, 1.03, .04)

    # 8 to 15: tiptoes
    tiptoe = [[(0, 1), None, (2, .7), None, (1, .8), None], [(0, 1), None, None, (2, .8), (1, .7), (0, .6)]]
    steps(who("cellos pluck", -11, .25), 8, THEME_CHORDS, tiptoe, "G2", .8)
    steps(who("violins pluck", -14.5, -.4), 8, THEME_CHORDS, [[None, None, (1, .8), None, None, (2, .8)]], "G4", .7)
    under = who("basses pluck", -11)
    for i, chord in enumerate(THEME_CHORDS): under.note((8 + i) * bar, .5, near(CHORDS[chord].split()[0], "G1"), .85); under.note((8 + i) * bar + 3 * STEP, .4, near(CHORDS[chord].split()[2], "G1"), .6)
    sneaky = who("bassoon", -7.5, .2); tune(sneaky, 8, THEME, .8, -1, .72)
    tune(who("low clarinet", -11.5, -.2), 12, THEME[4:], .65, 0, .75)
    strum = who("harpsichord", -17, .45)
    for first in (8, 24): steps(strum, first, THEME_CHORDS, [[None, None, (0, .8), None, None, (1, .8)], [None, None, (0, .8), None, (2, .8), (1, .7)]], "D4", .7, .8); steps(strum, first, THEME_CHORDS, [[None, None, (1, .7), None, None, (2, .7)]], "D4", .7, .8)

    # 16 to 39 and 48 to 55: the crew charges in
    galley = [[(0, 1), (0, .55), (2, .7), (0, .95), (0, .55), (1, .7)], [(0, 1), (0, .55), (0, .9), (2, .6), (3, .95), (2, .6)]]          # 3 and 3, then 2 and 2 and 2
    charge = [(16, THEME_CHORDS), (24, THEME_CHORDS), (32, SAILS_CHORDS), (48, THEME_CHORDS)]
    row, row_low, pull = who("cellos", -8.5, .35), who("basses", -10, .15), who("violas", -14, .1)
    for first, chords in charge: steps(row, first, chords, galley, "C2", .9, .55); steps(row_low, first, chords, [[(0, 1), None, None, (0, .85), None, (0, .6)], [(0, 1), None, (0, .8), None, (0, .85), None]], "G1", .95, .7); steps(pull, first, chords, [[None, (1, .7), (2, .7), None, (1, .7), (2, .7)]], "G3", .75, .5)
    song = who("cellos slow", -8, .3); tune(song, 16, THEME, .85, -1, 1.02, .05); tune(song, 48, THEME[:7], .85, -1, 1.02, .05)
    horns = who("horns", -9, -.35); tune(horns, 16, THEME, .7, -1, .95, .02); tune(horns, 24, THEME, .75, -1, .95, .02); tune(horns, 32, SAILS, .92, 0, 1.0, .02); tune(horns, 48, THEME[:7], .85, -1, .95, .02)
    lead = who("violins", -8.5, -.45); tune(lead, 24, THEME, .88, 0, .98, .02); tune(lead, 48, THEME[:7], .92, 0, .98, .02)
    steps(lead, 32, SAILS_CHORDS, [[(0, 1), (1, .7), (2, .75), (3, .9), (2, .7), (1, .7)]], "G4", .6, .8)
    tune(who("fiddle", -12, -.1), 24, THEME, .8, 0, .9); tune(crew["fiddle"], 48, THEME[:7], .8, 1, .9)
    seconds_part = who("violins slow", -14, -.5); tune(seconds_part, 32, SAILS, .75, 1, 1.03, .05)
    sing = who("choir", -11.5, 0, 1.5); hold(sing, 24, THEME_CHORDS, "D4", .75); hold(sing, 32, SAILS_CHORDS, "D4", .85); hold(sing, 48, THEME_CHORDS[:6] + ["D", "D"], "D4", .9)
    sing.swell((23.9 * bar, .6), (28 * bar, .9), (40 * bar, 1), (48 * bar, .75), (56 * bar, 1))
    blast = who("trombones", -12, .4); hold(blast, 32, SAILS_CHORDS, "G2", .75, .9, (0, 2), .02)
    for first in (24, 48):
        for i, chord in enumerate(THEME_CHORDS):
            for s, l in ((0, 1.6), (3, .8)) if i % 2 else ((0, 1.6),): blast.note((first + i) * bar + s * STEP, l * STEP, near(CHORDS[chord].split()[0], "G2"), .85); blast.note((first + i) * bar + s * STEP, l * STEP, near(CHORDS[chord].split()[2], "G2"), .8)
    hold(who("tuba", -13, .3), 32, SAILS_CHORDS, "C2", .75, .92, (0,), .02)

    # 40 to 47: the ghosts, and an organ in the dark
    organ = who("organ", -10.5, 0, 1.4); hold(organ, 40, GHOST_CHORDS, "G3", .6, 1.0, early=0); hold(organ, 40, GHOST_CHORDS, "C2", .6, 1.0, (0,), 0); hold(organ, 6, ["D", "D"], "D3", .45, 1.0, early=0)

    # Thunder under it all
    thunder = who("kettle drums", -10, .1, 1.3)
    for first, chords in charge:
        for i, chord in enumerate(chords):
            root = near(CHORDS[chord].split()[0], "F2"); thunder.note((first + i) * bar, .8, root, .85)
            if i % 2: thunder.note((first + i) * bar + 4 * STEP, .4, root, .55); thunder.note((first + i) * bar + 5 * STEP, .4, root, .7)
    def roll(first, last, name, a, b):
        t = first * bar
        while t < last * bar: thunder.note(t, .12, name, a + (b - a) * (t - first * bar) / ((last - first) * bar)); t += STEP / 3
    roll(15, 16, "D2", .25, .8); roll(46.5, 48, "D2", .15, .85); roll(54.5, 56, "D2", .3, .8); roll(2, 3, "G2", .3, .12)
    last = who("cellos shiver", -11, .3); hold(last, 54, ["D", "D"], "D3", .8); last.swell((54 * bar, .6), (56 * bar, 1))
    crash = who("cymbals", -17, .2, 1.3)
    for at in (16, 24, 32, 48): crash.note(at * bar, 2.5, 49 if at != 24 else 57, .7)

    loop = even_out(perform(list(crew.values()), bars * bar))
    save("pirates-tune", loop, -19.3, "96k")

    # The drums: eight bars, so they always fit
    crew = {}
    big, tall, click, snare = who("big drum", -8), who("taiko", -9, .25), who("castanets", -24, .5), who("snare", -21, -.35)
    for b in range(8):
        big.note(b * bar, 1, "C3", .85)
        for s, h in (((0, .9), (3, .7), (5, .5)), ((0, .9), (2, .6), (4, .75)))[b % 2]: tall.note(b * bar + s * STEP, .5, "C3" if s else "G2", h)
        for s in (2, 5) if b % 4 < 3 else (1, 2, 4, 5): click.note(b * bar + s * STEP, .1, "C4", .55)
        for s, h in ((0, .4), (1, .22), (2, .3), (3, .5), (4, .22), (5, .3)): snare.note(b * bar + s * STEP, .1, 38, h)
    for i, s in enumerate((2, 3, 3.5, 4, 4.5, 5, 5.5)): tall.note(7 * bar + s * STEP, .3, "E3" if i % 2 else "C3", .45 + .06 * i)
    save("pirates-drums", perform(list(crew.values()), 8 * bar, .35), -24, "64k")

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
    songs = {"pirates": pirates, "places": places}
    for name in sys.argv[1:] or songs: songs[name]()
