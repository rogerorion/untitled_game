"""Build the chapter's audio sprite from private WAV takes and an approved cut list.
Run from project root with Python 3, NumPy, SciPy, praat-parselmouth and FFmpeg.
Index keys are only used at mastering time. Runtime cues use the actual text.
"""
import base64
import json
import re
from pathlib import Path
from functools import lru_cache
import shutil
import subprocess
import sys
from voice_performance import performance

import numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly

source = Path("local/VigilOriginals")
audition = Path("local/Untitled-Audition")
review = '--review' in sys.argv
edit = Path('temp/untitled-voice-review' if review else 'local/voice-edit')
edit.mkdir(exist_ok=True, parents=True)
plan = json.loads((source / "cuts.json").read_text(encoding="utf-8-sig"))
ffmpeg = shutil.which("ffmpeg") or str(next(Path("local/vigil-codecs").rglob("ffmpeg*.exe")))
rate = 24000
parts = []
cues = {}
samples = 0

# Exact edit points in the approved dialogue-only mix. Keep each sentence
# independent so the player can advance, mute and replay without doubling BGM.
street_cuts = {
    "村街｜彩旗落下来，缠住了我的剑。": (.130, 2.607),
    "十九｜我把剑往回抽。他也松了手。": (2.637, 5.107),
    "村街｜那头的人把旗子挂回檐下，又举起了断锄。": (5.212, 8.922),
    "布市｜他的锄头缠着布，一层一层，裹得很厚。": (8.967, 12.387),
    "十九｜我认得这个结。跪得久了，我们也这么裹膝盖。": (12.547, 16.382),
    "第一笔｜胸口轻轻响了一声。像笔尖划过纸。": (16.802, 20.298),
    "十九｜我手上还戴着铁手套。是谁替我记的？": (20.368, 23.667),
    "第一笔｜功绩簿上多了一笔。墨还没干。": (23.887, 27.378),
}
assert street_cuts.keys() <= {row[0] for row in plan}
street_hz, street_audio = wavfile.read(audition / "02-The-First-Mark.wav")
assert street_audio.ndim == 1 and len(street_audio) == round(27.718 * street_hz)

@lru_cache(maxsize=4)
def recording(take):
    files = list((source / take).glob("*.wav"))
    assert len(files) == 1, take
    return wavfile.read(files[0])

def filter_audio(x, filters):
    result = subprocess.run([ffmpeg, '-v','error','-f','f32le','-ar',str(rate),'-ac','1','-i','pipe:0',
                             '-af',filters,'-f','f32le','pipe:1'],input=x.astype('float32').tobytes(),stdout=subprocess.PIPE,check=True)
    return np.frombuffer(result.stdout, dtype='float32').astype(float)

def section(take, t0, t1, pitch=1):
    hz, raw = recording(take)
    assert 0 <= t0 < t1 <= len(raw)/hz, take
    x = raw[round(t0*hz):round(t1*hz)].astype(float) / 32768
    if x.ndim == 2:
        x = x.mean(axis=1)
    x = resample_poly(x, rate, hz)
    if pitch == 'fall':
        # Keep the knight's timbre, but give his brief roll-call reply a falling tone.
        t = np.arange(len(x)) / rate
        pos = np.cumsum(np.interp(t, [0,.09,.14,.30,.45], [1,1,1.17,.73,.93]))
        x = np.interp(pos, np.arange(len(x)), x)
    elif pitch != 1:
        filters = f"asetrate={round(rate*pitch)},aresample={rate},atempo={1/pitch}"
        x = filter_audio(x, filters)
    ramp = np.linspace(0,1,72)
    x[:72] *= ramp
    x[-72:] *= ramp[::-1]
    return x

def energy_frames(x):
    block = rate//100
    return np.sqrt(np.mean(x[:len(x)//block*block].reshape(-1, block)**2, axis=1))

def pace(x, line):
    speaker, words = line.split("｜", 1)
    count = len(re.findall(r"[一-鿿]", words))
    if count <= 4 or speaker == "书记官":
        return x
    # Only shorten the middle of long quiet gaps. Preserve consonants, breath
    # and extra time for the farmer's question and the knight's hesitation.
    e = energy_frames(x)
    active = np.flatnonzero(e > max(.001, e.max()*.014))
    held = speaker == "老农" or speaker == "欠役者" or words.endswith("？")
    block = rate//100
    pieces, start = [], 0
    for left, right in zip(active, active[1:]):
        gap = right - left - 1
        if gap < 34:
            continue
        keep = min(42 if held else 32, (23 if held else 17) + gap//6)
        if keep >= gap:
            continue
        end = (left+1+keep//2)*block
        resume = end + (gap-keep)*block
        fade = np.linspace(0,1,rate//100)
        pieces.extend([x[start:end], x[end:end+block]*(1-fade) + x[resume:resume+block]*fade])
        start = resume + block
    x = np.concatenate(pieces+[x[start:]])
    # Preserve pitch and leave brisk lines at their original speed.
    target = 3.55 if speaker == "老农" else 4.05 if held else 4.35
    speed = min(1.19, target*len(x)/(rate*count))
    if speed > 1.02:
        x = filter_audio(x, f"atempo={speed:.3f}")
    return x

def dialogue(line, edit_spec):
    if line in street_cuts:
        t0, t1 = street_cuts[line]
        clip = street_audio[round(street_hz*t0):round(street_hz*t1)]
        return resample_poly(clip.astype(float)/32768, rate, street_hz)
    # Splice diction fixes before trimming so short syllables keep their consonants.
    segments = edit_spec[0] if isinstance(edit_spec[0], list) else [edit_spec]
    x = np.concatenate([section(*s) for s in segments])
    # Leave a short natural lead and breath tail. Use active speech for matching levels.
    block = rate//100
    energy = energy_frames(x)
    speech = np.where(energy > max(.001, energy.max()*.022))[0]
    assert speech.size, line
    x = x[max(0, (speech[0]-12)*block):(speech[-1]+20)*block]
    # Prologue and forest performances were timed to the finished captions.
    if segments[-1][0] not in ('dawn','grovea','groveb','grovec','vow','diction'):
        x = pace(x, line)
    energy = energy_frames(x)
    active = energy[energy > max(.001, energy.max()*.022)]
    return x * min(.83/np.max(abs(x)), .107/np.sqrt(np.mean(active**2)))

assert len(plan)==109, "Review the performance cue sheet before changing the cut order"
prologue = range(75, 79)
assert [plan[i][0].split('｜', 1)[0] for i in prologue] == ['阿尔登', '丰收祭', '守夜礼', '第七夜']
for i, (line, *edit_spec) in enumerate(plan):
    x = performance(i, lambda: dialogue(line, edit_spec), section, rate, energy_frames)
    if i in prologue:
        # Give the illustration time to appear. Keep the narrator's pitch intact.
        x = filter_audio(x, 'atempo=0.92')
    ramp = np.linspace(0, 1, 120)
    x[:120] *= ramp
    x[-120:] *= ramp[::-1]
    if i in prologue:
        # Fade the actual recording before adding silence at the cue edges.
        x = np.pad(x, (round(.65*rate), round(.24*rate)))
    assert line not in cues
    cues[line] = [round(samples/rate,4),round(len(x)/rate,4)]
    parts.extend([x, np.zeros(rate//4)])
    samples += len(x)+rate//4
wav = edit / 'chapter.wav'
mp3 = edit / 'chapter.mp3'
wavfile.write(wav, rate, (np.concatenate(parts)*32767).astype(np.int16))
subprocess.run([ffmpeg, '-y','-v','error','-i',str(wav),'-codec:a','libmp3lame','-b:a','80k',str(mp3)],check=True)
subprocess.run([ffmpeg,'-v','error','-i',str(mp3),'-f','null','-'],check=True)
music = audition / "01-Harvest.mp3"
subprocess.run([ffmpeg,'-v','error','-i',str(music),'-f','null','-'],check=True)
bank = {"cues":cues,"mp3":base64.b64encode(mp3.read_bytes()).decode('ascii'),
        "music":base64.b64encode(music.read_bytes()).decode('ascii')}
path = edit/'review.json' if review else Path('assets/resources/VigilVoices.json')
path.write_text(json.dumps(bank,ensure_ascii=False,separators=(',',':')),encoding='utf8')
(edit/'timings.json').write_text(json.dumps(list(cues.values())),encoding='utf8')
print(len(cues), 'clips,', round(samples/rate,2), 'seconds,', mp3.stat().st_size, 'bytes')
