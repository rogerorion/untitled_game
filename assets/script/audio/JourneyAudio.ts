import { AudioClip, AudioSource, Component, isValid } from 'cc';
import { JourneyAssets } from '../resource/JourneyAssets';
import type { Playback, Section } from './VigilSound';

export class JourneyAudio implements Playback {
    private lines?: JourneyAssets;
    private assets = new JourneyAssets();
    private section?: Section;
    private level = 0;
    pending = false;
    get playing() { return this.narration.playing; }

    constructor(private owner: Component, private score: AudioSource, private narration: AudioSource, private effects: AudioSource) {
        this.assets.load('sound/score', AudioClip).then(clip => {
            if (!this.assets.closed)
                this.score.clip = clip;
        }).catch(e => this.warn(e));
    }
    private warn(e: unknown) { if (!this.assets.closed)
        console.warn(e); }

    music(section: Section, level: number) {
        this.level = level;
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

    voice(id: string) {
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
            this.narration.play();
        }).catch(e => { if (!scope.closed) {
            this.pending = false;
            this.warn(e);
        } });
    }

    effect(id: string, volume: number, delay: number) {
        const play = () => this.assets.load('sound/' + id, AudioClip).then(clip => {
            if (!this.assets.closed && this.level > 0)
                this.effects.playOneShot(clip, volume);
        }).catch(e => this.warn(e));
        if (delay)
            this.owner.scheduleOnce(play, delay);
        else
            play();
    }

    close() {
        this.voice('');
        this.score.stop();
        this.score.clip = null;
        this.effects.stop();
        this.assets.close();
    }
}
