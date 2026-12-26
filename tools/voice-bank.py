"""Build the chapter's audio sprite from private WAV takes and an approved cut list.
Run from project root with Python 3, NumPy, SciPy and FFmpeg.
Index keys are only used at mastering time. Runtime cues use the actual text.
"""
import base64
import json
from pathlib import Path
from functools import lru_cache
import shutil
import subprocess

import numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly

source = Path("local/VigilOriginals")
edit = Path("local/voice-edit")
edit.mkdir(exist_ok=True)
plan = json.loads((source / "cuts.json").read_text(encoding="utf-8-sig"))
ffmpeg = shutil.which("ffmpeg") or str(next(Path("local/vigil-codecs").rglob("ffmpeg*.exe")))
rate = 24000
parts = []
cues = {}
samples = 0
@lru_cache(maxsize=4)
def recording(take):
    files = list((source / take).glob("*.wav"))
    assert len(files) == 1, take
    return wavfile.read(files[0])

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
        result = subprocess.run([ffmpeg, '-v','error','-f','f32le','-ar',str(rate),'-ac','1','-i','pipe:0',
                                 '-af',filters,'-f','f32le','pipe:1'],input=x.astype('float32').tobytes(),stdout=subprocess.PIPE,check=True)
        x = np.frombuffer(result.stdout, dtype='float32').astype(float)
    ramp = np.linspace(0,1,72)
    x[:72] *= ramp
    x[-72:] *= ramp[::-1]
    return x

for line, *edit_spec in plan:
    # Splice diction fixes before trimming so short syllables keep their consonants.
    segments = edit_spec[0] if isinstance(edit_spec[0], list) else [edit_spec]
    x = np.concatenate([section(*s) for s in segments])
    # Leave a short natural lead and breath tail. Use active speech for matching levels.
    block = rate//100
    energy = np.sqrt(np.mean(x[:len(x)//block*block].reshape(-1, block)**2, axis=1))
    speech = np.where(energy > max(.001, energy.max()*.022))[0]
    assert speech.size, line
    x = x[max(0, (speech[0]-12)*block):(speech[-1]+20)*block]
    x *= min(.86/np.max(abs(x)), .107/np.sqrt(np.mean(energy[speech]**2)))
    ramp = np.linspace(0, 1, 120)
    x[:120] *= ramp
    x[-120:] *= ramp[::-1]
    assert line not in cues
    cues[line] = [round(samples/rate,4),round(len(x)/rate,4)]
    parts.extend([x, np.zeros(rate//4)])
    samples += len(x)+rate//4
wav = edit / 'chapter.wav'
mp3 = edit / 'chapter.mp3'
wavfile.write(wav, rate, (np.concatenate(parts)*32767).astype(np.int16))
subprocess.run([ffmpeg, '-y','-v','error','-i',str(wav),'-codec:a','libmp3lame','-b:a','80k',str(mp3)],check=True)
subprocess.run([ffmpeg,'-v','error','-i',str(mp3),'-f','null','-'],check=True)
bank = {"cues":cues,"mp3":base64.b64encode(mp3.read_bytes()).decode('ascii')}
Path('assets/resources/VigilVoices.json').write_text(json.dumps(bank,ensure_ascii=False,separators=(',',':')),encoding='utf8')
print(len(cues), 'clips,', round(samples/rate,2), 'seconds,', mp3.stat().st_size, 'bytes')
