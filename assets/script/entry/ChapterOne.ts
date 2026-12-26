import { _decorator, AudioSource, Component, Graphics, instantiate, JsonAsset, Label, Node, Prefab, ResolutionPolicy, Sprite, sys, view } from 'cc';
import { VigilView } from '../map/VigilView';
import { JourneyAssets } from '../resource/JourneyAssets';
import { JourneyAudio } from '../audio/JourneyAudio';
import { bindInput } from '../input/JourneyInput';
import { JourneyPage, pageName } from '../ui/JourneyPage';
import { Effects, ScenePool } from '../map/MapLayer';
const { ccclass, property } = _decorator;
const sharedSheets = ['knight', 'walk', 'strike', 'fallen', 'icons', 'defeat', 'youth', 'scribe', 'peasant', 'man', 'villager', 'clerk'];
const scale = 1280 / 384;
@ccclass('ChapterOne')

export class ChapterOne extends Component {
    @property(Node) worldRoot!: Node;
    @property(Node) interfaceRoot!: Node;
    @property(Label) status!: Label;
    @property(AudioSource) music!: AudioSource;
    @property(AudioSource) voice!: AudioSource;
    @property(AudioSource) effects!: AudioSource;
    @property(Prefab) mapPrefab!: Prefab;
    @property(Prefab) spritePrefab!: Prefab;
    @property(Prefab) effectPrefab!: Prefab;
    @property([Prefab]) pages: Prefab[] = [];
    private chapter!: VigilView;
    private assets!: JourneyAssets;
    private region?: JourneyAssets;
    private loaded = '';
    private incoming?: JourneyAssets;
    private get loading() { return !!this.incoming; }
    private failed = false;
    private audio!: JourneyAudio;
    private unbind?: () => void;
    private field?: Node;
    private page?: JourneyPage;

    onLoad() {
        view.setDesignResolutionSize(1280, 720, ResolutionPolicy.SHOW_ALL);
        this.chapter = new VigilView(sys.localStorage);
        this.assets = new JourneyAssets();
        this.audio = new JourneyAudio(this, this.music, this.voice, this.effects);
        this.chapter.sound.playback = this.audio;
        this.worldRoot.setScale(scale, scale, 1);
    }

    onEnable() {
        this.chapter.sound.focus(true);
        this.unbind = bindInput(this.chapter, () => {
            if (this.failed) {
                this.loadRegion();
                return false;
            }
            return !this.loading && this.loaded === this.destination;
        });
        if (this.loaded !== this.destination && !this.loading)
            this.loadRegion();
    }

    onDisable() {
        this.unbind?.();
        this.unbind = undefined;
        this.incoming?.close();
        this.incoming = undefined;
        this.unscheduleAllCallbacks();
        this.chapter?.sound.focus(false);
    }
    private get destination() {
        return this.chapter.mode === 'intro' ? 'intro' : this.chapter.map.name;
    }

    private async loadRegion() {
        const name = this.destination;
        this.failed = false;
        this.status.string = '正在载入…';
        this.status.node.active = true;
        const next = this.incoming = new JourneyAssets();
        try {
            const paths = name === 'intro' ? [0, 1, 2, 3].map(i => 'scenery/intro' + i) : ['scenery/' + name, 'scenery/' + name + 'Props'];
            const [index] = await Promise.all([
                this.assets.load('sound/cues', JsonAsset),
                ...sharedSheets.map(id => this.assets.sheet('vigil/' + id)),
                ...paths.map(path => next.sheet(path))
            ]);
            if (next.closed || !this.isValid || name !== this.destination) {
                next.close();
                return;
            }
            this.chapter.sound.loadVoices({ cues: index.json! });
            this.clearRegion();
            this.region = next;
            if (name !== 'intro') {
                const field = this.field = instantiate(this.mapPrefab);
                field.parent = this.worldRoot;
                const terrain = field.getChildByName('Terrain')!;
                terrain.getComponent(Sprite)!.spriteFrame = next.frame('scenery/' + name);
                const pool = new ScenePool(field.getChildByName('Objects')!, this.spritePrefab, this.effectPrefab);
                const atmosphere = field.getChildByName('Atmosphere')!.getComponent(Graphics)!;
                this.chapter.attachMap(terrain, pool, new Effects(pool, this.assets, next), atmosphere);
            }
            this.loaded = name;
            this.status.node.active = false;
        }
        catch (error) {
            if (next.closed || this.assets.closed)
                return;
            next.close();
            this.failed = true;
            this.status.string = '载入失败，点击或按键重试';
            console.error('Journey ' + name, error);
        }
        finally {
            if (this.incoming === next)
                this.incoming = undefined;
        }
    }

    private clearRegion() {
        this.chapter?.detachMap();
        for (const node of [this.page?.root, this.field]) {
            if (node?.isValid) {
                node.active = false;
                node.destroy();
            }
        }
        this.page = undefined;
        this.field = undefined;
        this.region?.close();
        this.region = undefined;
        this.loaded = '';
    }

    update(dt: number) {
        if (this.failed || this.loading)
            return;
        const a = this.chapter;
        if (this.loaded !== this.destination) {
            this.loadRegion();
            return;
        }
        let left = Math.min(dt, .1);
        while (left > 0) {
            const step = Math.min(left, 1 / 60);
            a.tick(step);
            left -= step;
        }
        if (this.loaded !== this.destination) {
            this.loadRegion();
            return;
        }
        const section = a.mode === 'title' ? 'title' : a.mode === 'end' ? 'ending' : a.forest ? 'forest' : a.street ? 'street' : 'road';
        const level = a.mode === 'pause' ? 0 : ['bells', 'gears', 'death'].includes(a.mode) ? .24 :
            a.fighting ? .52 : a.forest ? .72 : 1;
        a.sound.mix(section, level);
        if (a.mode !== 'intro')
            a.scene();
        const name = pageName(a);
        if (this.page?.root.name !== name) {
            const template = this.pages.find(p => p.name === name);
            if (!template)
                throw Error('Missing page prefab ' + name);
            if (this.page) {
                this.page.root.active = false;
                this.page.root.destroy();
            }
            const root = instantiate(template);
            root.parent = this.interfaceRoot;
            this.page = new JourneyPage(root, this.assets, this.spritePrefab, this.effectPrefab);
        }
        this.page.draw(a, this.region!);
    }

    onDestroy() {
        this.unscheduleAllCallbacks();
        this.audio?.close();
        this.clearRegion();
        this.assets?.close();
    }
}
