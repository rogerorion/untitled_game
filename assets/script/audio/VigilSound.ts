import { AudioSettings, referenceMaster, SettingsStorage } from './AudioSettings';

type Cue = [
    string | number,
    number
];
export type Section = 'title' | 'road' | 'street' | 'forest' | 'ending';
export interface Playback {
    setLevels(voice: number, effects: number): void;
    music(section: Section, level: number): void;
    voice(clip: string): void;
    effect(id: string, volume: number, delay: number): void;
    readonly pending: boolean;
    readonly playing: boolean;
    readonly voicePaused: boolean;
}
// Chapter tests use the same cue table without needing a device or engine.

export class VigilSound {
    readonly settings: AudioSettings;
    constructor(storage?: SettingsStorage) { this.settings = new AudioSettings(storage); }
    get muted() { return this.settings.muted; }
    line = '';
    playback?: Playback;
    private cues: Record<string, Cue> = {};
    private paused = false;
    private unlocked = false;
    private section: Section = 'title';
    private level = 1;
    loadVoices(bank: {
        cues: Record<string, Cue>;
    }) { this.cues = bank.cues; }
    get needsGesture() { return !this.unlocked; }
    get duration() { return this.cues[this.line]?.[1] ?? 0; }
    get preparingVoice() { return !!this.playback?.pending; }
    get speaking() { return !!this.playback?.playing || this.paused; }
    get voiced() { return !!this.cues[this.line]; }
    private get silent() { return this.muted || this.paused; }

    mix(section: Section, level: number) {
        this.section = section;
        this.level = level;
        const limit = this.speaking ? .36 : this.line ? .58 : section === 'title' ? .65 : 1;
        const levels = this.settings.levels;
        const master = this.silent ? 0 : levels.master;
        // Effects keep their original WAVs. Scale their low cue gains at playback.
        const effects = level > 0 ? master * levels.effects / (referenceMaster * 100) : 0;
        this.playback?.setLevels(master * levels.voice / 10000, effects);
        this.playback?.music(section, Math.min(level, limit) * (master * levels.music / 10000));
    }

    speak(line = '') {
        this.line = line.replace(/\n/g, '');
        const id = this.cues[this.line]?.[0];
        this.playback?.voice(!this.silent && typeof id === 'string' ? id : '');
    }
    toggle() { this.settings.toggle(); this.mix(this.section, this.level); this.speak(this.line); }

    focus(active: boolean) {
        if (!active) this.settings.save();
        if (this.paused === !active)
            return;
        this.paused = !active;
        if (!this.playback?.voicePaused) this.speak(this.line);
        this.mix(this.section, this.level);
    }
    unlock() { this.unlocked = true; }

    tone(frequency: number, duration: number, volume = .07, _end = frequency, delay = 0, _type = 'sine') {
        if (this.silent)
            return;
        const id = 'fx' + Math.round(frequency * 100) + '_' + Math.round(duration * 1000);
        this.playback?.effect(id, this.line ? volume * .4 : volume, delay);
    }

    bell(delay = 0) {
        [1, 2, 2.76, 4.14, 5.42].forEach((r, i) => this.tone(196 * r, 5 - i * .65, .135 / (i + 1), 195 * r, delay));
    }
    pickup() { [587, 880, 1174].forEach((f, i) => this.tone(f, .5, .05, f, i * .08)); }
}
