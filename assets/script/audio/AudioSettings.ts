export const channels = ['master', 'music', 'voice', 'effects'] as const;
export type Channel = typeof channels[number];
export interface SettingsStorage {
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
}

const storageKey = 'untitled.audio';
// Music and narration are exported at 100 / referenceMaster gain.
export const referenceMaster = 70;

// Store integer percentages, independent of the scene mix and chapter progress.
export class AudioSettings {
    readonly levels = { master: referenceMaster, music: 100, voice: 100, effects: 100 };
    muted = false;
    private dirty = false;

    constructor(private storage?: SettingsStorage) {
        try {
            const raw = storage?.getItem(storageKey);
            if (!raw) return;
            const saved = JSON.parse(raw);
            this.muted = saved?.muted === true;
            for (const key of channels) {
                const value = saved?.[key];
                if (!Number.isInteger(value) || value < 0 || value > 100) continue;
                if (key === 'master' && saved.version === undefined) {
                    // Keep legacy saves at their previous listening level.
                    this.levels.master = Math.round(value * referenceMaster / 100);
                    this.dirty = true;
                } else {
                    this.levels[key] = value;
                }
            }
            if (this.dirty) this.save();
        } catch { /* Keep defaults if storage is disabled or malformed. */ }
    }

    set(key: Channel, value: number) {
        if (!Number.isFinite(value)) return;
        const next = Math.max(0, Math.min(100, Math.round(value)));
        if (this.levels[key] === next) return;
        this.levels[key] = next;
        this.dirty = true;
    }

    toggle() {
        this.muted = !this.muted;
        this.dirty = true;
        this.save();
    }

    save() {
        if (!this.dirty) return;
        try {
            this.storage?.setItem(storageKey, JSON.stringify({ version: 2, ...this.levels, muted: this.muted }));
            this.dirty = false;
        } catch { /* The current session still uses the new values. */ }
    }
}
