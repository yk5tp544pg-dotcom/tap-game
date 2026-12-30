"""The songs for five more levels, played by the same orchestra as the pirates (make_music.py), and more background sounds.

    python3 tools/make_songs.py            or just some of them: python3 tools/make_songs.py bay places

Every tune is our own. A line of a tune is one bar: a name and how many steps it lasts, and "-" is a rest.
"""
import re, sys
import numpy as np
import make_music as m
from make_music import Part, key, perform, even_out, save, seconds, noise, low, high, band, place, rush, slow, sea, drip, groan, cricket, bell, RATE, LONG

m.PLAYERS.update({
    "trumpets": (0, 56), "muted trumpet": (0, 59), "brass": (0, 61), "flute": (0, 73), "piccolo": (0, 72), "oboe": (0, 68), "clarinet": (0, 71), "english horn": (0, 69), "pan flute": (0, 75),
    "glockenspiel": (0, 9), "marimba": (0, 12), "xylophone": (0, 13), "celesta": (0, 8), "vibraphone": (0, 11), "steel drums": (0, 114), "tubular bells": (0, 14), "kalimba": (0, 108),
    "ukulele": (8, 24), "guitar": (0, 24), "accordion": (8, 21), "string bass": (0, 32), "whistling": (0, 78), "old piano": (0, 3), "timpani": (0, 47),
    "band kit": (128, 0), "brush kit": (128, 40), "concert kit": (128, 48),
})
KINDS = {"": (0, 4, 7), "m": (0, 3, 7), "7": (0, 4, 7, 10), "m7": (0, 3, 7, 10), "maj7": (0, 4, 7, 11), "6": (0, 4, 7, 9), "dim": (0, 3, 6), "dim7": (0, 3, 6, 9)}
KIT = {"kick": 36, "snare": 38, "clap": 39, "hat": 42, "ride": 51, "crash": 49, "tambourine": 54, "bongo": 60, "low bongo": 61, "conga": 63, "low conga": 64, "shaker": 70, "claves": 75, "block": 76, "low block": 77, "triangle": 81, "cowbell": 56}

def tones(chord):
    root, kind = re.match(r"([A-G][#b]?)(.*)", chord).groups(); return [(key(root + "4") + i) % 12 for i in KINDS[kind]]
def near(tone, lowest):
    base = key(lowest); return base + (tone - base) % 12

class Song:
    def __init__(self, per_bar, step, bars, swing=0, beat=2):
        self.per_bar, self.step, self.bars, self.swing, self.beat, self.parts = per_bar, step, bars, swing, beat, {}
        self.bar = per_bar * step; self.length = bars * self.bar
    def at(self, bar, step):
        """When a step starts. With swing, every second one comes a little late"""
        return bar * self.bar + (step + (self.swing if int(step) % 2 and self.beat == 2 else 0)) * self.step
    def who(self, player, loud, side=0.0, room=1.0, name=None):
        return self.parts.setdefault(name or player, Part(player, loud, side, room))
    def tune(self, part, first, lines, hard=.75, up=0, tight=.95, early=0.0, only=None):
        for i, line in enumerate(lines):
            words = line.split(); step = 0; assert sum(map(int, words[1::2])) == self.per_bar, line
            for name, long in zip(words[::2], map(int, words[1::2])):
                if name != "-" and (only is None or i in only):
                    start = self.at(first + i, step); part.note(max(0, start - early), (self.at(first + i, step + long) - start) * tight, key(name) + 12 * up, hard * (1.08 if step % (self.per_bar // 2) == 0 else .93))
                step += long
    def hold(self, part, first, chords, lowest, hard=.6, voices=None, long=1.0, early=.05):
        """A chord for each bar. One that stays is one long breath"""
        i = 0; chords = chords.split() if isinstance(chords, str) else chords
        while i < len(chords):
            n = 1
            while i + n < len(chords) and chords[i + n] == chords[i]: n += 1
            t = tones(chords[i])
            for v in voices if voices is not None else range(len(t)): part.note(max(0, (first + i) * self.bar - early), n * self.bar * long, near(t[v % len(t)], lowest), hard)
            i += n
    def steps(self, part, first, chords, patterns, lowest, hard=.7, long=.7):
        """A pattern is one bar: 0 is the lowest note of the chord, 1 and 2 are the next ones, 3 is the first one up high, x is the whole chord, and . is a rest"""
        for i, chord in enumerate(chords.split()):
            t = tones(chord)
            for s, what in enumerate(patterns[i % len(patterns)].split()):
                if what == ".": continue
                keys = [near(k, lowest) for k in t[-3:]] if what == "x" else [near(t[int(what) % 3], lowest) + 12 * (int(what) // 3)]
                for k in keys: part.note(self.at(first + i, s), self.step * long, k, hard * (1.1 if s % self.beat == 0 else .85))
    def drum(self, part, first, patterns, what, bars=1, hard=.8, long=.3):
        """X is loud, o is softer, and ' is a whisper"""
        k = KIT.get(what) or key(what)
        for b in range(bars):
            for s, h in enumerate(patterns[b % len(patterns)].replace(" ", "")):
                if h != ".": part.note(self.at(first + b, s), long, k, hard * {"X": 1, "o": .65, "'": .38}[h])
    def roll(self, part, first, last, name, a, b, fast=3):
        n = int((last - first) * self.per_bar * fast)
        for i in range(n): part.note(first * self.bar + i * self.step / fast, .12, key(name), a + (b - a) * i / n)
    def finish(self, name, loudness, rate, echo=.42, even=.45):
        save(name, even_out(perform(list(self.parts.values()), self.length, echo), even), loudness, rate)

# ---------- The odd house: a crooked little march for ghosts who can't behave ----------

CROOKED = ["C4 1 Eb4 1 G4 1 Eb4 1 F#4 2 G4 2", "Ab4 1 G4 1 F#4 1 G4 1 Eb4 2 C4 2", "D4 1 F4 1 Ab4 1 F4 1 B3 2 D4 2", "C4 1 Eb4 1 D4 1 B3 1 C4 2 - 2",
           "F4 1 Ab4 1 C5 1 Ab4 1 B4 2 C5 2", "Db5 1 C5 1 B4 1 C5 1 Ab4 2 Eb4 2", "Ab4 1 G4 1 F4 1 D4 1 B3 1 D4 1 F4 1 Ab4 1", "G4 1 F#4 1 G4 1 B3 1 C4 2 - 2"]
CROOKED_CHORDS = "Cm Cm G7 Cm Fm Ab G7 Cm"
SWOOP = ["Eb5 4 C5 4", "D5 6 B4 2", "Eb5 4 Ab5 4", "G5 8", "F5 4 C5 4", "Eb5 4 G4 4", "F#4 2 A4 2 C5 2 D5 2", "B4 8"]
SWOOP_CHORDS = "Ab G Ab Cm Fm Cm D7 G7"
PARTY = ["G4 2 E4 1 G4 2 A4 1 G4 2", "A4 2 F4 1 A4 2 C5 1 A4 2", "B4 2 G4 1 B4 2 D5 1 B4 2", "C5 2 G4 1 E4 2 - 3", "E5 2 C5 1 E5 2 D5 1 C5 2", "A4 2 C5 1 F5 2 E5 1 D5 2", "D5 1 B4 2 G4 1 A4 2 B4 2", "C5 3 - 5"]
PARTY_CHORDS = "C F G C C F G7 C"

def oddhouse():
    s = Song(8, .18, 48)
    oom = s.who("basses pluck", -7); tuba = s.who("tuba", -11, .2); pah = s.who("violas pluck", -11, .3); pah2 = s.who("second violins pluck", -13, -.4)
    for first, chords in ((0, CROOKED_CHORDS), (8, CROOKED_CHORDS), (16, CROOKED_CHORDS), (24, SWOOP_CHORDS), (40, CROOKED_CHORDS)):
        s.steps(oom, first, chords, ["0 . . . 2 . . ."], "G1", .9)
        if first: s.steps(pah, first, chords, [". . x . . . x ."], "G3", .75)
        if first >= 16: s.steps(tuba, first, chords, ["0 . . . 2 . . ."], "G1", .8, 1.2); s.steps(pah2, first, chords, [". . x . . . x ."], "D4", .75)
    # 0: somebody is coming down the stairs
    low_reed = s.who("low clarinet", -7, -.2); s.tune(low_reed, 0, CROOKED, .75, -1, .6, only=(0, 1, 4, 5)); s.tune(s.who("music box", -10, .5, 1.4), 0, CROOKED, .6, 2, only=(2, 3, 6, 7))
    chill = s.who("violins shiver", -15, -.4); s.hold(chill, 0, "Cm Cm G7 G7 Fm Fm G7 G7", "G4", .5, (0, 1, 2)); s.hold(chill, 24, SWOOP_CHORDS, "C5", .6, (0, 1))
    # 8: the march
    reed = s.who("bassoon", -5.5, .15); s.tune(reed, 8, CROOKED, .85, -1, .68); s.tune(low_reed, 8, CROOKED, .7, -1, .68, only=(4, 5, 6, 7)); s.tune(reed, 40, CROOKED, .85, -1, .68)
    harpsi = s.who("harpsichord", -13, .45); s.steps(harpsi, 8, CROOKED_CHORDS, [". . x . . . x .", ". . x . 3 2 1 2"], "C4", .75); s.steps(harpsi, 40, CROOKED_CHORDS, ["0 1 2 3 2 1 2 1"], "C4", .7)
    # 16: everyone joins in
    slide = s.who("trombones", -7, .35); s.tune(slide, 16, CROOKED, .85, -1, .75); s.tune(slide, 40, CROOKED, .95, -1, .75)
    bow = s.who("violins", -8, -.45); s.tune(bow, 16, CROOKED, .85, 1, .7); s.tune(bow, 40, CROOKED, .9, 1, .7)
    bones = s.who("xylophone", -12, -.1); s.tune(bones, 16, CROOKED, .75, 1, .6, only=(1, 3, 5, 6)); s.tune(bones, 40, CROOKED, .8, 1, .6)
    # 24: a swoop through the attic
    sing = s.who("choir", -6.5, 0, 1.5); s.hold(sing, 24, SWOOP_CHORDS, "G3", .85); s.hold(sing, 40, CROOKED_CHORDS, "G3", .65)
    organ = s.who("organ", -9, 0, 1.3); s.hold(organ, 24, SWOOP_CHORDS, "C3", .7, (0, 1, 2), early=0)
    s.tune(s.who("violins slow", -7.5, -.4), 24, SWOOP, .85, 0, 1.02, .05); s.tune(s.who("horns", -9, .3), 24, SWOOP, .8, -1, .98, .02)
    run = s.who("cellos", -11, .3); s.steps(run, 24, SWOOP_CHORDS, ["0 1 2 3 2 1 2 1"], "C3", .8, .6)
    # 32: the sun comes out for some reason, and there is dancing
    s.steps(oom, 32, PARTY_CHORDS, ["0 . . 2 . . 2 .", "0 . . 2 . . 1 ."], "G1", .9); s.tune(s.who("marimba", -6, -.2), 32, PARTY, .85, 0, .8); s.tune(s.who("steel drums", -10, .3), 32, PARTY, .75, 0, .8, only=(1, 3, 4, 5, 6, 7))
    s.steps(s.who("guitar", -11, .45), 32, PARTY_CHORDS, [". . x . x x . x"], "G3", .7); s.tune(s.who("clarinet", -11, -.4), 36, PARTY[4:], .7, 0, .8); s.drum(s.who("band kit", -17, .4), 32, ["o'.o'.o'"], "shaker", 8)
    boom = s.who("timpani", -9, .1, 1.3); s.roll(boom, 7.5, 8, "G2", .3, .8); s.roll(boom, 23, 24, "G2", .2, .9); s.roll(boom, 39.5, 40, "G2", .4, .9)
    for b in range(16, 24): boom.note(s.at(b, 0), .5, key("C3" if b % 8 not in (2, 6) else "G2"), .7)
    crash = s.who("concert kit", -15, .2, 1.3)
    for b in (16, 24, 40): crash.note(b * s.bar, 2, 49, .7)
    s.finish("oddhouse-tune", -19.3, "96k")
    d = Song(8, .18, 8); kit = d.who("concert kit", -13, .1); wood = d.who("band kit", -16, .45); big = d.who("big drum", -8)
    d.drum(big, 0, ["X...o...", "X...o.o."], "C3", 8, .85); d.drum(kit, 0, ["..o'..o.", "..o.''oo"], "snare", 8, .6); d.drum(wood, 0, ["o.'.o''.", "'.o.X.X."], "block", 8, .8); d.drum(wood, 0, ["........", "......oo"], "low block", 8, .8)
    d.finish("oddhouse-drums", -24, "64k", .35, 0)

# ---------- The bay: an old-time dance band on a sunny pier ----------

BREEZE = ["A4 3 C5 1 D5 2 C5 2", "A4 3 F4 1 D4 4", "Bb4 3 D5 1 F5 2 D5 2", "E5 5 - 3", "E5 3 G5 1 E5 2 C5 2", "F#4 2 A4 2 C5 2 Eb5 2", "D5 3 Bb4 1 G4 2 A4 2", "G4 5 - 3"]
BREEZE_END = BREEZE[:6] + ["D5 3 Bb4 1 G4 2 E4 2", "F4 5 - 3"]
BREEZE_CHORDS, BREEZE_END_CHORDS = "F Dm7 Gm7 C7 Am7 D7 Gm7 C7", "F Dm7 Gm7 C7 Am7 D7 C7 F6"
GLIDE = ["D5 6 F5 2", "D5 3 Bb4 1 F4 4", "C5 6 A4 2", "C5 3 A4 1 F4 4", "Bb4 4 D5 4", "C5 3 Bb4 1 G4 4", "A4 8", "- 8"]
GLIDE_CHORDS = "Bb Bb F F Gm7 C7 F6 C7"

def bay():
    s = Song(8, .24, 36, .28)
    all_of_it = " ".join(["F6 Gm7 F6 C7", BREEZE_CHORDS, BREEZE_END_CHORDS, GLIDE_CHORDS, BREEZE_END_CHORDS])
    s.steps(s.who("string bass", -5.5), 0, all_of_it, ["0 . 1 . 2 . 1 .", "0 . 2 . 3 . 2 ."], "F1", .85, 1.7)
    uke = s.who("ukulele", -9, .4); s.steps(uke, 0, all_of_it, [". . x . . x x .", ". . x . . . x x"], "C4", .75, .8)
    bells = s.who("vibraphone", -10, -.35, 1.3); s.tune(bells, 0, ["C5 2 D5 2 A4 4", "- 2 Bb4 2 D5 4", "C5 2 D5 2 F5 4", "- 2 E5 2 G4 4"], .65, 0, 1.4)
    for first, lines in ((4, BREEZE), (12, BREEZE_END)): s.tune(bells, first, ["- 8", "- 5 F5 1 A5 2", "- 8", "- 3 G5 2 E5 1 C5 2"] * 2, .5, 0, 1.4)
    reed = s.who("clarinet", -5.5, -.15); s.tune(reed, 4, BREEZE, .8, 0, .97, .02); s.tune(reed, 28, BREEZE_END, .7, 0, .95, .02)
    s.tune(s.who("muted trumpet", -7.5, .25), 12, BREEZE_END, .75, 0, .92); sax = s.who("english horn", -11, -.3); s.tune(sax, 12, ["F4 8", "F4 4 A4 4", "D4 8", "Bb4 4 G4 4", "C5 8", "A4 4 C4 4", "Bb4 4 G4 4", "A4 6 - 2"], .6, 0, 1.0)
    warm = s.who("violas slow", -13, .2); s.hold(warm, 12, BREEZE_END_CHORDS, "C4", .55); s.hold(warm, 20, GLIDE_CHORDS, "C4", .65); s.hold(warm, 28, BREEZE_END_CHORDS, "C4", .6)
    sweep = s.who("violins slow", -6, -.4, 1.2); s.tune(sweep, 20, GLIDE, .8, 0, 1.03, .06); s.tune(sweep, 28, BREEZE_END, .75, 1, 1.0, .05)
    s.tune(s.who("horns", -10, .3), 20, ["F4 8", "D4 8", "A4 8", "F4 8", "D4 4 F4 4", "E4 8", "C4 8", "Bb3 4 C4 4"], .65, 0, 1.0, .03)
    s.steps(s.who("harp", -11, .5), 20, GLIDE_CHORDS, ["0 1 2 3 4 3 2 1"], "F3", .65, 1.5); s.tune(s.who("accordion", -9.5, .3), 28, BREEZE_END, .7, 0, .9)
    low_end = s.who("cellos slow", -12, .3); s.hold(low_end, 20, GLIDE_CHORDS, "F2", .6, (0, 2)); s.tune(s.who("glockenspiel", -17, 0, 1.4), 26, ["A5 2 C6 2 F6 4", "- 8"], .5, 0, 1)
    s.finish("bay-tune", -19.3, "96k", .3)
    d = Song(8, .24, 8, .28); kit = d.who("brush kit", -9, -.1); d.drum(kit, 0, ["X..oX..o", "X..oX.oo"], "ride", 8, .55); d.drum(kit, 0, ["..o...o.", "..o..'o'"], "snare", 8, .6); d.drum(kit, 0, ["o...'..."], "kick", 8, .7); d.drum(d.who("band kit", -16, .4), 0, ["'.'.'.'.", "'.''X.'."], "shaker", 8, .7)
    d.finish("bay-drums", -25, "64k", .25, 0)

# ---------- The storybook park: harps and sparkles, a little parade, and a lullaby at the castle ----------

WONDER = ["F#4 3 A4 3", "D5 4 C#5 2", "B4 3 D5 3", "A4 6", "G4 3 B4 3", "E5 4 D5 2", "C#5 2 D5 1 E5 2 C#5 1", "D5 5 - 1"]
WONDER_CHORDS = "D Bm G D Em A7 A7 D"
PARADE = ["D5 2 B4 1 G4 2 B4 1", "D5 2 E5 1 D5 3", "C5 2 A4 1 F#4 2 A4 1", "C5 2 D5 1 C5 3", "B4 2 D5 1 G5 2 F#5 1", "E5 2 C5 1 E5 3", "D5 1 C#5 1 D5 1 F#5 2 A4 1", "G4 3 - 3"]
PARADE_CHORDS = "G G D7 D7 G C D7 G"
STARS = ["A4 4 F#4 2", "E4 6", "D4 4 F#4 2", "C#4 6", "B3 3 D4 3", "A3 6", "G3 3 B3 3", "A3 6"]
STARS_CHORDS = "D A Bm F#m G D Em A7"

def themepark():
    s = Song(6, .2, 60, beat=3)
    harp = s.who("harp", -7, .45, 1.3); wave = ["0 1 2 3 4 5", "5 4 3 2 1 2"]
    s.steps(harp, 0, "D Bm G A7", ["0 1 2 3 4 5"], "D4", .7, 2); s.steps(harp, 4, WONDER_CHORDS, wave, "D4", .55, 2); s.steps(harp, 12, WONDER_CHORDS, wave, "D4", .7, 2); s.steps(harp, 36, STARS_CHORDS, wave, "D4", .55, 2); s.steps(harp, 44, WONDER_CHORDS, wave, "D4", .75, 2); s.steps(harp, 52, "G A7 D Bm G A7 D D", wave, "D4", .6, 2)
    dust = s.who("celesta", -9, -.4, 1.5); s.tune(dust, 0, ["A5 1 D6 1 F#6 1 - 3", "- 3 F#6 1 D6 1 B5 1", "B5 1 D6 1 G6 1 - 3", "- 3 E6 1 C#6 1 A5 1"], .6, 0, 2); s.tune(dust, 4, WONDER, .6, 1, 1.2); s.tune(dust, 52, ["B5 1 D6 1 G6 1 - 3", "- 3 E6 1 C#6 1 A5 1"] + ["A5 1 D6 1 F#6 1 - 3", "- 3 F#6 1 D6 1 B5 1"] + ["B5 1 D6 1 G6 1 - 3", "- 3 E6 1 C#6 1 A5 1", "A5 1 D6 1 F#6 1 A6 3", "- 6"], .6, 0, 2)
    glow = s.who("violins shiver", -14, -.4); s.hold(glow, 0, "D Bm G A7", "A4", .55); s.hold(glow, 36, STARS_CHORDS, "A4", .45); s.hold(glow, 52, "G A7 D Bm G A7 D D", "A4", .55)
    ghosts = s.who("ghosts", -10, .1, 1.5); s.hold(ghosts, 0, "D Bm G A7", "A3", .6); s.hold(ghosts, 36, STARS_CHORDS, "A3", .6); s.hold(ghosts, 52, "G A7 D Bm G A7 D D", "A3", .65)
    deep = s.who("cellos slow", -10, .3); base = s.who("basses pluck", -9)
    for first, chords in ((4, WONDER_CHORDS), (12, WONDER_CHORDS), (36, STARS_CHORDS), (44, WONDER_CHORDS)): s.hold(deep, first, chords, "D2", .6, (0, 2)); s.steps(base, first, chords, ["0 . . 2 . ."], "D2" if first == 4 else "A1", .75)
    # 4 and 12: the wonder of it
    s.tune(s.who("flute", -6.5, .1, 1.2), 4, WONDER, .75, 0, .98, .02); s.steps(s.who("violins pluck", -12, -.4), 4, WONDER_CHORDS, [". 1 2 . 1 2"], "A4", .65)
    sweep = s.who("violins slow", -5, -.4, 1.2); s.tune(sweep, 12, WONDER, .85, 1, 1.03, .06); s.tune(sweep, 44, WONDER, .95, 1, 1.03, .06)
    warm = s.who("violas slow", -11, .1); s.hold(warm, 12, WONDER_CHORDS, "D4", .65); s.hold(warm, 44, WONDER_CHORDS, "D4", .75)
    horn = s.who("horns", -7.5, .3); answer = ["- 3 D4 3", "F#4 6", "- 3 G4 3", "F#4 6", "- 3 E4 3", "G4 6", "- 3 A4 3", "F#4 6"]; s.tune(horn, 12, answer, .7, 0, 1, .02); s.tune(horn, 44, WONDER, .85, 0, 1, .02)
    # 20 and 28: here comes the parade
    for first in (20, 28): s.steps(s.who("tuba", -8, .2), first, PARADE_CHORDS, ["0 . . 2 . ."], "G1", .85, 1.6); s.steps(s.who("accordion", -14, .4), first, PARADE_CHORDS, [". . x . . x"], "D4", .7)
    pipe = s.who("piccolo", -9, -.2); s.tune(pipe, 20, PARADE, .75, 1, .7); s.tune(pipe, 28, ["B5 3 - 3", "- 3 G5 1 B5 1 D6 1", "C6 3 - 3", "- 3 A5 1 C6 1 D6 1", "B5 3 - 3", "C6 1 B5 1 C6 1 E6 3", "D6 3 C6 3", "B5 3 - 3"], .7, 0, .85)
    s.tune(s.who("clarinet", -7.5, .1), 20, PARADE, .75, 0, .7); s.tune(s.who("glockenspiel", -14, -.45), 20, PARADE, .6, 1, .8); horns_up = s.who("trumpets", -7.5, .2); s.tune(horns_up, 28, PARADE, .8, 0, .72); s.tune(s.who("trombones", -11, .4), 28, ["G3 3 B3 3", "D4 3 B3 3", "A3 3 F#3 3", "D3 3 F#3 3", "G3 3 B3 3", "C4 3 G3 3", "F#3 3 D3 3", "G3 3 - 3"], .75, 0, .85)
    # 36: a lullaby by the castle
    s.tune(s.who("music box", -6, .3, 1.4), 36, STARS, .7, 2, 1.3); s.tune(s.who("cello alone", -7, -.25, 1.2), 36, ["D4 6", "C#4 6", "B3 6", "A3 6", "G3 3 B3 3", "D4 6", "E4 3 D4 3", "C#4 6"], .65, 0, 1.03, .04)
    # 44: fireworks
    sing = s.who("choir", -7.5, 0, 1.5); s.hold(sing, 44, WONDER_CHORDS, "D4", .85); s.tune(horns_up, 44, WONDER, .75, 0, .98); s.tune(s.who("tubular bells", -14, -.2, 1.3), 44, ["D5 6", "- 6", "G4 6", "- 6", "E5 6", "- 6", "A4 6", "D5 6"], .6, 0, 1)
    boom = s.who("timpani", -9, .1, 1.3); s.roll(boom, 11, 12, "A2", .15, .7); s.roll(boom, 43, 44, "A2", .15, .9)
    for b in range(44, 52): boom.note(b * s.bar, .6, key("D3" if b != 50 else "A2"), .75)
    crash = s.who("concert kit", -15, .2, 1.3)
    for b in (12, 44, 48): crash.note(b * s.bar, 2.2, 49, .65)
    s.finish("themepark-tune", -19.3, "96k", .45)
    d = Song(6, .2, 8, beat=3); snare = d.who("concert kit", -12, -.1); d.drum(snare, 0, ["o.''.'", "o.'o''"], "snare", 8, .6); d.drum(d.who("big drum", -9), 0, ["X.....", "X..o.."], "C3", 8, .75); jingle = d.who("band kit", -16, .4); d.drum(jingle, 0, ["...o..", "..'o.'"], "tambourine", 8, .7); d.drum(jingle, 0, ["o.....", "......"], "triangle", 8, .6, 1)
    d.finish("themepark-drums", -25, "64k", .35, 0)

# ---------- The jumping kingdom: bouncy, busy, and always in a good mood ----------

HOP = ["D5 1 - 1 B4 1 G4 1 - 1 A4 1 B4 2", "C5 1 - 1 A4 1 E4 1 - 1 G4 1 A4 2", "B4 1 C5 1 D5 1 - 1 G5 1 - 1 E5 2", "D5 3 - 1 C5 1 B4 1 A4 2",
       "D5 1 - 1 B4 1 G4 1 - 1 A4 1 B4 2", "E5 1 - 1 C5 1 A4 1 - 1 B4 1 C5 2", "B4 1 G4 1 A4 1 - 1 F#4 1 D4 1 E4 1 F#4 1", "G4 1 - 1 G4 1 - 1 G4 2 - 2"]
HOP_CHORDS = "G Am C D7 G Am D7 G"
CLOUDS = ["E5 3 G5 1 - 1 E5 1 C5 2", "E5 1 D5 1 C5 1 D5 1 E5 4", "D5 3 G5 1 - 1 D5 1 B4 2", "D5 1 C5 1 B4 1 C5 1 D5 4", "C#5 3 E5 1 - 1 C#5 1 A4 2", "G5 2 E5 2 C#5 2 E5 2", "F#5 3 D5 1 - 1 A4 1 C5 2", "D5 4 - 4"]
CLOUDS_CHORDS = "C C G G A7 A7 D7 D7"
UNDER = ["E4 1 - 1 G4 1 - 1 F#4 1 E4 1 - 2", "B4 1 - 1 A#4 1 - 1 B4 2 - 2", "C5 1 B4 1 A4 1 G4 1 E4 2 - 2", "D#4 1 F#4 1 B4 2 - 4", "E4 1 - 1 G4 1 - 1 F#4 1 E4 1 - 2", "B4 1 - 1 D5 1 - 1 B4 2 - 2", "C5 1 B4 1 A4 1 E4 1 C5 2 - 2", "B4 1 A4 1 F#4 1 D#4 1 B3 2 - 2"]
UNDER_CHORDS = "Em Em C B7 Em Em Am B7"

def jumpgame():
    s = Song(8, .165, 52, .1)
    deep = s.who("string bass", -6); pluck = s.who("violas pluck", -10, .3)
    for first, chords in ((0, "G C G D7"), (4, HOP_CHORDS), (12, HOP_CHORDS), (20, CLOUDS_CHORDS), (28, UNDER_CHORDS), (36, HOP_CHORDS), (44, CLOUDS_CHORDS)):
        s.steps(deep, first, chords, ["0 . . 2 . . 0 .", "0 . . 2 . 1 2 ."] if first != 28 else ["0 . . 0 . . 2 .", "0 . . . 2 . 1 ."], "E1", .9, 1.1)
        if first != 28: s.steps(pluck, first, chords, [". . x . . x . x", ". . x . . x x ."], "G3", .75)
    # 0: ready?
    toy = s.who("marimba", -5.5, -.25); s.tune(toy, 0, ["G4 1 B4 1 D5 1 G5 1 - 4", "- 4 E5 1 C5 1 G4 1 E4 1", "G4 1 B4 1 D5 1 G5 1 - 4", "- 2 F#5 1 D5 1 C5 1 A4 1 F#4 2"], .8, 0, .9)
    # 4: hop
    s.tune(toy, 4, HOP, .85, 0, .85); reed = s.who("clarinet", -6.5, .1); s.tune(reed, 4, HOP, .8, 0, .7); s.tune(s.who("piccolo", -13, .4), 8, HOP[4:], .65, 1, .7); squeeze = s.who("accordion", -11, .4); s.steps(squeeze, 4, HOP_CHORDS, [". . x . . x . ."], "D4", .7); s.steps(squeeze, 12, HOP_CHORDS, [". . x . . x . x"], "D4", .75)
    # 12: with the whole band
    band_up = s.who("brass", -6.5, .2); s.tune(band_up, 12, HOP, .85, 0, .7); s.tune(band_up, 36, HOP, .95, 0, .7); s.tune(s.who("whistling", -12, -.35), 12, HOP, .65, 1, .8); bones = s.who("xylophone", -11, -.4); s.tune(bones, 12, HOP, .75, 1, .6); s.tune(bones, 36, HOP, .8, 1, .6)
    # 20 and 44: up in the clouds
    pipe = s.who("flute", -7, .2, 1.2); s.tune(pipe, 20, CLOUDS, .8, 0, .9); s.tune(pipe, 44, CLOUDS, .8, 1, .9); sweep = s.who("violins", -6.5, -.4, 1.2); s.tune(sweep, 20, CLOUDS, .75, 0, .95, .02); s.tune(sweep, 44, CLOUDS, .9, 0, .95, .02); s.tune(sweep, 36, HOP, .85, 0, .75)
    warm = s.who("violas slow", -13, .1); s.hold(warm, 20, CLOUDS_CHORDS, "G3", .6); s.hold(warm, 44, CLOUDS_CHORDS, "G3", .7); star = s.who("glockenspiel", -13, -.1, 1.3); s.steps(star, 20, CLOUDS_CHORDS, ["3 . 2 . 1 . 2 ."], "G5", .55, 1.5); s.steps(star, 44, CLOUDS_CHORDS, ["3 . 2 . 1 . 2 ."], "G5", .55, 1.5)
    # 28: down in a cave
    s.tune(s.who("bassoon", -5.5, .2), 28, UNDER, .85, -1, .7); s.tune(s.who("vibraphone", -8, -.3, 1.5), 28, UNDER, .65, 0, 1.2, only=(1, 3, 5, 7)); s.steps(s.who("cellos pluck", -9, .3), 28, UNDER_CHORDS, [". . x . . . x ."], "E3", .7); s.tune(s.who("kalimba", -12, .4, 1.5), 28, UNDER, .6, 1, 1, only=(0, 2, 4, 6))
    # 36: everybody
    s.steps(s.who("tuba", -10, .2), 36, HOP_CHORDS, ["0 . . . 2 . . ."], "G1", .85, 1.5); s.steps(s.who("old piano", -11, -.2), 36, HOP_CHORDS, ["0 1 x 2 1 x 2 x"], "G3", .7); s.tune(s.who("trumpets", -9, .3), 44, ["G4 6 - 2", "C5 6 - 2", "B4 6 - 2", "G4 6 - 2", "E4 6 - 2", "A4 6 - 2", "A4 4 C5 4", "F#4 2 A4 2 C5 2 D5 2"], .75, 0, .9)
    s.finish("jumpgame-tune", -19.3, "96k", .25)
    d = Song(8, .165, 8, .1); kit = d.who("band kit", -7, -.05); d.drum(kit, 0, ["X..o..X.", "X..o.oX."], "kick", 8, .75); d.drum(kit, 0, ["....X...", "....X..'"], "snare", 8, .55); d.drum(kit, 0, ["o'o'o'o'"], "hat", 8, .5); hand = d.who("band kit", -13, .45, name="hands"); d.drum(hand, 0, ["..o..o.o", "..o..oo."], "block", 8, .7); d.drum(hand, 0, ["o..'....", "........"], "cowbell", 8, .4)
    d.drum(kit, 7, ["....oXoX"], "low conga"); d.finish("jumpgame-drums", -24.5, "64k", .18, 0)

# ---------- The lost temple: something old is listening, and then a brave march out ----------

HERO = ["C5 3 A4 1 F4 2 C5 2", "D5 3 C5 1 A4 4", "Bb4 3 D5 1 F5 2 D5 2", "C5 6 - 2", "F5 3 E5 1 D5 2 A4 2", "Bb4 3 A4 1 G4 4", "C5 2 D5 1 E5 1 G5 2 E5 2", "F5 6 - 2"]
HERO_CHORDS = "F Dm Bb F Dm Gm C7 F"
BROAD = ["D5 6 F5 2", "E5 4 C5 4", "C5 4 E5 4", "D5 8", "Bb4 4 D5 4", "G5 4 Eb5 4", "E5 4 D5 2 C5 2", "C5 8"]
BROAD_CHORDS = "Bb C Am Dm Gm Eb C7 C7"
SNEAK = ["D4 2 F4 1 E4 1 D4 2 A4 2", "Ab4 3 G4 1 F4 2 D4 2", "Eb4 2 G4 1 F#4 1 G4 2 Bb4 2", "A4 6 - 2", "Bb4 2 A4 1 G4 1 F4 2 D4 2", "F4 3 E4 1 D4 4", "C#4 2 E4 1 G4 1 Bb4 2 G4 2", "A4 4 - 4"]
SNEAK_CHORDS = "Dm Dm Eb Dm Gm Dm A7 A7"
OLD_CHORDS = "Dm Dm Dm Eb Eb Dm A A"

def losttemple():
    s = Song(8, .2, 48)
    # 0: vines, fog, and old stones
    drone = s.who("basses slow", -11); s.hold(drone, 0, "Dm " * 8, "D2", .65, (0,)); s.hold(drone, 0, "Dm " * 8, "A2", .5, (2,))
    s.tune(s.who("pan flute", -6, -.2, 1.6), 0, ["D5 5 F5 1 E5 2", "D5 6 - 2", "A4 3 C5 1 D5 4", "- 2 Eb5 4 D5 2", "Bb4 6 - 2", "- 2 A4 4 F4 2", "E4 3 G4 1 C#5 4", "A4 6 - 2"], .75, 0, 1.0)
    chill = s.who("violas shiver", -13, .3); s.hold(chill, 0, OLD_CHORDS, "D4", .5); s.hold(s.who("ghosts", -11, 0, 1.6), 0, OLD_CHORDS, "A3", .6)
    s.steps(s.who("marimba", -9, .4, 1.2), 0, OLD_CHORDS, ["0 . 2 0 . 3 . 2", "0 . 2 0 . 1 2 ."], "D3", .6); s.steps(s.who("kalimba", -12, -.45, 1.4), 0, OLD_CHORDS, [". . . . 4 . 3 .", ". . 5 . . . . ."], "D4", .6, 2)
    # 8: on tiptoes past the traps
    under = s.who("basses pluck", -8); s.steps(under, 8, SNEAK_CHORDS, ["0 . . . 2 . . ."], "A1", .85); s.steps(s.who("cellos pluck", -9.5, .3), 8, SNEAK_CHORDS, [". . 0 . . 1 2 .", ". . 0 . . 2 1 ."], "D3", .75); s.steps(s.who("violins pluck", -13, -.4), 8, SNEAK_CHORDS, [". . . . . . x ."], "A4", .65)
    s.tune(s.who("bassoon", -6, .2), 8, SNEAK, .8, -1, .8); s.tune(s.who("low clarinet", -9, -.2), 12, SNEAK[4:], .7, 0, .8)
    # 16: run!
    row = s.who("cellos", -7, .35); base = s.who("basses", -9, .15); high_row = s.who("violins", -7, -.45)
    s.steps(row, 16, SNEAK_CHORDS, ["0 0 2 0 0 2 1 2", "0 0 2 0 3 2 1 2"], "D2", .9, .55); s.steps(base, 16, SNEAK_CHORDS, ["0 . 0 . 0 . 0 0"], "A1", .9, .6); s.steps(high_row, 16, SNEAK_CHORDS, ["3 2 1 2 3 2 1 2"], "D4", .65, .55)
    s.tune(s.who("trombones", -6.5, .4), 16, ["D4 3 F4 1 E4 4", "D4 3 Ab4 1 G4 4", "Eb4 3 G4 1 Bb4 4", "A4 4 - 4", "G4 3 Bb4 1 A4 4", "F4 3 A4 1 D4 4", "E4 3 G4 1 C#4 4", "A3 4 - 4"], .9, 0, .85)
    s.tune(s.who("horns", -7.5, -.3), 16, ["- 8", "- 4 D5 2 D5 2", "- 8", "- 4 F4 2 A4 2", "- 8", "- 4 D5 2 D5 2", "- 8", "- 2 E4 2 G4 2 C#5 2"], .85, 0, .6)
    # 24, 32, 40: the brave march
    march = [(24, HERO_CHORDS), (32, BROAD_CHORDS), (40, HERO_CHORDS)]
    for first, chords in march: s.steps(row, first, chords, ["0 . 2 2 0 . 2 ."], "C3", .8, .6); s.steps(base, first, chords, ["0 . . . 2 . . ."], "A1", .9, 1.2); s.steps(s.who("violas", -11, .1), first, chords, [". . x x . . x ."], "G3", .7, .55); s.steps(s.who("tuba", -10, .3), first, chords, ["0 . . . 2 . . ."], "F1", .85, 1.4)
    call = s.who("trumpets", -5, .15); s.tune(call, 24, HERO, .85, 0, .9); s.tune(call, 40, HERO, .95, 0, .9); horn = s.parts["horns"]; s.tune(horn, 24, HERO, .75, -1, .9); s.tune(horn, 32, BROAD, .85, -1, 1, .02); s.tune(horn, 40, HERO, .85, -1, .9)
    sweep = s.who("violins slow", -5.5, -.4, 1.2); s.tune(sweep, 32, BROAD, .9, 0, 1.03, .05); s.tune(high_row, 40, HERO, .85, 1, .9); s.hold(s.parts["trombones"], 40, HERO_CHORDS, "F3", .7, (0, 1, 2), .85, .01)
    sing = s.who("choir", -9.5, 0, 1.5); s.hold(sing, 32, BROAD_CHORDS, "C4", .8); s.hold(sing, 40, HERO_CHORDS, "C4", .75); s.steps(s.who("piccolo", -13, .35), 40, HERO_CHORDS, [". . 3 4 5 4 3 ."], "C5", .65)
    boom = s.who("timpani", -7.5, .1, 1.3)
    for first, chords in [(16, SNEAK_CHORDS)] + march: s.steps(boom, first, chords, ["0 . . . . . 2 2", "0 . . . 2 . . ."], "F2", .75, 1)
    s.roll(boom, 15, 16, "A2", .2, .85); s.roll(boom, 23.5, 24, "C3", .5, .9); s.roll(boom, 3, 4, "D2", .15, .4); s.roll(boom, 39, 40, "C3", .2, .9)
    crash = s.who("concert kit", -15, .2, 1.3)
    for b in (16, 24, 32, 40): crash.note(b * s.bar, 2.2, 49, .7)
    s.finish("losttemple-tune", -19.3, "96k", .42)
    d = Song(8, .2, 8); tall = d.who("taiko", -8, .2); d.drum(tall, 0, ["X..o..o.", "X..o.oo."], "G2", 8, .8); d.drum(tall, 0, ["..'..'.'"], "D3", 8, .8); hand = d.who("band kit", -11, -.4); d.drum(hand, 0, ["o.''o.'o", "o.''oo'o"], "low bongo", 8, .7); d.drum(hand, 0, ["''o'''o'"], "shaker", 8, .6); d.drum(d.who("concert kit", -16), 0, ["o.''o.''"], "snare", 8, .55); d.drum(d.who("big drum", -9), 0, ["X.......", "X...o..."], "C3", 8, .8)
    d.finish("losttemple-drums", -24, "64k", .35, 0)

# ---------- More places ----------

def chirp(f, notes, side_noise=0):
    """A little bird, saying the same thing it always says"""
    out = []
    for up, long in notes:
        t = seconds(long); turn = 2 * np.pi * np.cumsum(f * (1 + (up - 1) * t / long) + 90 * np.sin(2 * np.pi * 28 * t)) / RATE; out += [np.sin(turn) * np.sin(np.pi * t / long) ** .8, np.zeros(int(.05 * RATE))]
    return np.concatenate(out)
def birds(room, loud, times):
    songs = [[(1.25, .09), (.8, .12)], [(.75, .07)] * 4, [(1.1, .16), (1.3, .08), (1.3, .08)], [(.9, .22)], [(1.4, .06), (.7, .1), (1.4, .06)]]
    for i, at in enumerate(times): room.add(chirp((2500, 3300, 2100, 2900, 3700)[i % 5], songs[(i * 3) % 5]), at, loud * (.6 + .4 * ((i * 7) % 5) / 4), (-.7, .5, .1, -.3, .8)[i % 5])
def gull(room, at, loud, side):
    for k, f in enumerate((1250, 1180, 1100)):
        t = seconds(.3); turn = 2 * np.pi * np.cumsum(f * (1 + .28 * np.sin(np.pi * t / .3) - .2 * t / .3)) / RATE
        room.add(band(sum(np.sin(n * turn) / n for n in range(1, 6)), 900, 4200) * np.sin(np.pi * t / .3), at + k * .42, loud * (1 - .2 * k), side)
def leaves(room, loud, times=3): room.add(rush(700, 2600) * slow(times, .2) ** 1.5, 0, loud * .5, -.4); room.add(rush(250, 900) * slow(times, .3, .1), 0, loud * .7, .4)
def bubbles(room, at, loud, side):
    t0 = 0
    for i in range(7):
        f = 380 + 130 * ((i * 5) % 7); t = seconds(.09); room.add(np.sin(2 * np.pi * np.cumsum(f * (1 + 1.1 * t / .09)) / RATE) * np.sin(np.pi * t / .09), at + t0, loud * (.5 + .5 * ((i * 3) % 4) / 3), side); t0 += .07 + .03 * (i % 3)
def tick(f):
    t = seconds(.05); return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.7 * t)) * np.exp(-t * 110) * np.minimum(1, t / .001)
def crackle(room, loud, n=70):
    for _ in range(n): t = seconds(.02); room.add(high(noise(.02), 1200) * np.exp(-t * 300), m.rng.uniform(0, LONG), loud * m.rng.uniform(.2, 1), m.rng.uniform(-.5, .5))

def places():
    def done(name, room, length, wet, loudness=-27): room.echo(length, wet); save("place-" + name, room, loudness, "56k")
    r = place(); leaves(r, .5); birds(r, .1, (.7, 2.9, 5.2, 6.1, 8.8, 11.4, 12.2, 15.3)); done("garden", r, 1.2, .3)
    r = place(); sea(r, .9, 4); gull(r, 2.2, .09, -.6); gull(r, 9.6, .06, .6); r.add(groan(33, 1.2), 13.2, .2, .3); done("shore", r, 1.2, .25)
    r = place(); r.add(rush(50, 200) * slow(2), 0, 1); r.add(rush(200, 480) * slow(3, .4), 0, .3); [bubbles(r, a, l, d) for a, l, d in ((1.2, .22, -.5), (5.1, .15, .6), (8.8, .25, .1), (13.4, .18, -.4), (16.0, .12, .5))]; r.add(bell(880, 3), 7, .035, .4); done("deep", r, 2.4, .6)
    r = place(); r.add(rush(260, 640) * slow(3, .15) ** 1.4, 0, .9, -.3); r.add(rush(600, 1300) * slow(2, .1, .4) ** 1.6, 0, .4, .4); r.add(rush(80, 240), 0, .4); done("wind", r, 1.8, .35)
    r = place(); r.add(rush(50, 190) * slow(2), 0, .9); r.add(rush(300, 700) * slow(4, .4), 0, .16); crackle(r, .5); drip(r, 6.3, 940, .22, .5); drip(r, 14.1, 1180, .18, -.5); done("hall", r, 2.6, .7)
    r = place(); leaves(r, .5, 2); [r.add(cricket(4300 + 130 * (i % 3)), i * .75 + .1, .05, (-.8, .7, .2)[i % 3]) for i in range(24)]; birds(r, .08, (1.6, 4.4, 7.7, 10.1, 13.6, 16.2)); [r.add(m.cluck(260 + 20 * i), 9 + .2 * i, .12, -.6) for i in range(5)]; done("jungle", r, 1.6, .4)
    r = place(); r.add(rush(60, 210) * slow(2), 0, .8); r.add(rush(300, 560) * slow(3, .05) ** 2, 0, .35, .5); [r.add(tick(900 if i % 2 else 1150), i * .9, .17, .55) for i in range(20)]; [r.add(groan(f, l), a, .42, d) for a, f, l, d in ((2.0, 42, 1.1, -.6), (7.2, 30, 1.8, .2), (12.9, 50, .9, -.3))]
    t = seconds(2.4); r.add(np.sin(2 * np.pi * np.cumsum(520 + 60 * np.sin(2 * np.pi * 5 * t) + 90 * np.sin(np.pi * t / 2.4)) / RATE) * np.sin(np.pi * t / 2.4) ** 2, 9.6, .07, .6); done("oddhouse", r, 2.2, .5)
    r = place(); r.add(rush(70, 260), 0, .7); [r.add(tick(1500 + 80 * (i % 2)) * .8, i * .125, .05, .3) for i in range(144)]; r.add(rush(1200, 2600), 0, .05); done("theater", r, 1.4, .35, -29)
    r = place(); leaves(r, .3, 2); [r.add(cricket(4000 + 90 * (i % 2)), .3 + i * 1.5, .07, (-.6, .6)[i % 2]) for i in range(12)]; [r.add(bell(f, 2), a, .02, d) for a, f, d in ((2.5, 1568, -.5), (8.1, 2093, .4), (13.7, 1760, .1))]; done("night", r, 1.8, .4)
    r = place(); r.add(rush(70, 240) * slow(2), 0, .7); drip(r, 2.6, 1010, .25, -.5); drip(r, 11.2, 1240, .2, .5); r.add(rush(2400, 5200) * np.clip(slow(2, 0, .2) - .6, 0, 1), 0, .22, .5); [r.add(bell(330), a, .09, -.6) for a in (5.5, 7.0)]; done("lane", r, 1.9, .5)
    r = place(); leaves(r, .25, 2); r.add(rush(500, 1500) * slow(6, .75), 0, .35, .3); [bubbles(r, .6 + i * 1.5, .05, (-.3, .4)[i % 2]) for i in range(11)]; birds(r, .06, (3.3, 7.9, 13.1)); done("plaza", r, 1.3, .3)

if __name__ == "__main__":
    songs = {f.__name__: f for f in (oddhouse, bay, themepark, jumpgame, losttemple, places)}
    for name in sys.argv[1:] or songs: songs[name]()
