import { AudioClip, AudioSource, Component, isValid } from 'cc';
import { JourneyAssets } from '../resource/JourneyAssets';
import type { Playback, Section } from './VigilSound';

export class JourneyAudio implements Playback {
    private lines?: JourneyAssets;
    private assets = new JourneyAssets();
    private section?: Section;
    private effectsLevel = 0;
    private active = new Map<AudioSource, number>();
    private available: AudioSource[] = [];
    private voiceHeld = false;
    private voiceActive = false;
    get voicePaused() { return this.voiceHeld; }
    pending = false;
    get playing() { return this.narration.playing; }

    constructor(private owner: Component, private score: AudioSource, private narration: AudioSource, private effects: AudioSource) {
        this.available.push(effects);
        narration.node.on(AudioSource.EventType.ENDED, this.voiceEnded, this);
        effects.node.on(AudioSource.EventType.ENDED, this.recycle, this);
        this.assets.load('sound/score', AudioClip).then(clip => {
            if (!this.assets.closed)
                this.score.clip = clip;
        }).catch(e => this.warn(e));
    }
    private warn(e: unknown) { if (!this.assets.closed)
        console.warn(e); }

    setLevels(voice: number, effects: number) {
        if (this.narration.volume !== voice)
            this.narration.volume = voice;
        if (this.effectsLevel === effects) return;
        this.effectsLevel = effects;
        this.active.forEach((base, source) => source.volume = base * effects);
    }

    music(section: Section, level: number) {
        if (!this.score.clip)
            return;
        if (this.score.volume !== level)
            this.score.volume = level;
        if (section === this.section)
            return;
        const carry = this.section === 'title' && section === 'road';
        this.section = section;
        if (carry && this.score.playing)
            return;
        this.score.stop();
        this.score.loop = section !== 'ending';
        this.score.currentTime = section === 'street' ? 33.5 : section === 'forest' ? 17 : section === 'ending' ? 56 : 0;
        this.score.play();
    }

    private voiceEnded() { this.voiceActive = false; }

    // A clip can finish loading while settings are open. Only resume a live line.
    setVoicePaused(paused: boolean) {
        if (this.voiceHeld === paused) return;
        this.voiceHeld = paused;
        if (!this.voiceActive) return;
        if (paused) this.narration.pause();
        else this.narration.play();
    }

    voice(id: string) {
        this.voiceActive = false;
        this.narration.stop();
        this.narration.clip = null;
        this.lines?.close();
        this.lines = undefined;
        this.pending = !!id;
        if (!id)
            return;
        const scope = this.lines = new JourneyAssets();
        scope.load('sound/' + id, AudioClip).then(clip => {
            if (scope.closed || !isValid(this.narration))
                return;
            this.pending = false;
            this.narration.clip = clip;
            this.voiceActive = true;
            if (!this.voiceHeld) this.narration.play();
        }).catch(e => { if (!scope.closed) {
            this.pending = false;
            this.warn(e);
        } });
    }

    private recycle(source: AudioSource) {
        if (this.active.delete(source))
            this.available.push(source);
    }

    // One-shot players cannot be adjusted while ringing. Reuse sources on the
    // existing Effects node so overlapping bell tones retain their own levels.
    private playEffect(clip: AudioClip, volume: number) {
        if (this.assets.closed || !this.effectsLevel) return;
        let source = this.available.pop();
        if (!source) {
            if (this.active.size >= 16) {
                source = this.active.keys().next().value!;
                this.active.delete(source);
                source.stop();
            } else {
                source = this.effects.node.addComponent(AudioSource);
                source.playOnAwake = false;
            }
        }
        this.active.set(source, volume);
        source.volume = this.effectsLevel * volume;
        source.clip = clip;
        source.play();
    }

    effect(id: string, volume: number, delay: number) {
        const play = () => this.assets.load('sound/' + id, AudioClip).then(clip => {
            this.playEffect(clip, volume);
        }).catch(e => this.warn(e));
        if (delay)
            this.owner.scheduleOnce(play, delay);
        else
            play();
    }

    close() {
        this.narration.node.off(AudioSource.EventType.ENDED, this.voiceEnded, this);
        this.voice('');
        this.score.stop();
        this.score.clip = null;
        this.effects.node.off(AudioSource.EventType.ENDED, this.recycle, this);
        this.active.forEach((_, source) => this.available.push(source));
        this.active.clear();
        for (const source of this.available) {
            source.stop();
            source.clip = null;
            if (source !== this.effects) source.destroy();
        }
        this.available.length = 0;
        this.assets.close();
    }
}
