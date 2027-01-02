import { _decorator, AudioSource, Component, game, Graphics, instantiate, JsonAsset, Label, Node, Prefab, ResolutionPolicy, Sprite, sys, view } from 'cc';
import { VigilView } from '../map/VigilView';
import { JourneyAssets } from '../resource/JourneyAssets';
import { JourneyAudio } from '../audio/JourneyAudio';
import { bindInput } from '../input/JourneyInput';
import { JourneyPage } from '../ui/JourneyPage';
import { pagePaths } from '../ui/PagePaths';
import { Effects, ScenePool } from '../map/MapLayer';
import { SanctuarySession } from '../chapter/sanctuary/SanctuarySession';
import type { StandingCycle } from '../map/sanctuary/SanctuaryStage';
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
    private chapter!: VigilView;
    private assets!: JourneyAssets;
    private region?: JourneyAssets;
    private loaded = '';
    private incoming?: JourneyAssets;
    private get loading() { return !!this.incoming || !!this.openingPage; }
    private failed?: 'region' | 'page';
    private audio!: JourneyAudio;
    private unbind?: () => void;
    private field?: Node;
    private page?: JourneyPage;
    private pageAssets?: JourneyAssets;
    private currentPath = '';
    private openingPage?: { path: string; assets: JourneyAssets };
    private get wantedPath() { return pagePaths[this.chapter.pageMode]; }
    private sanctuary?: SanctuarySession;
    private pendingSanctuary = false;

    onLoad() {
        if (sys.isBrowser && game.canvas?.ownerDocument)
            game.canvas.ownerDocument.title = '来年无我 · NEXT YEAR, WITHOUT ME';
        view.setDesignResolutionSize(1280, 720, ResolutionPolicy.SHOW_ALL);
        this.chapter = new VigilView(sys.localStorage);
        this.chapter.startSanctuary = () => { this.pendingSanctuary = true; };
        if (!sys.isBrowser) this.chapter.sound.unlock();
        this.assets = new JourneyAssets();
        this.audio = new JourneyAudio(this, this.music, this.voice, this.effects);
        this.chapter.sound.playback = this.audio;
        this.worldRoot.setScale(scale, scale, 1);
    }

    onEnable() {
        this.resumeJourney();
    }

    private resumeJourney() {
        this.chapter.sound.focus(true);
        this.unbind = bindInput(this.chapter, () => {
            if (this.failed) {
                if (this.failed === 'region' || this.loaded !== this.destination)
                    this.loadRegion();
                else
                    this.loadPage(this.wantedPath);
                return false;
            }
            // The player can dismiss an overlay even while its prefab is loading.
            return !this.incoming && this.loaded === this.destination &&
                (this.currentPath === this.wantedPath || this.chapter.settingsOpen ||
                    (this.currentPath !== pagePaths.settings && ['journal', 'pause'].includes(this.chapter.mode)));
        });
        if (this.loaded !== this.destination && !this.loading)
            this.loadRegion();
    }

    onDisable() {
        this.pendingSanctuary = false;
        this.closeSanctuary();
        this.unbind?.();
        this.unbind = undefined;
        this.incoming?.close();
        this.incoming = undefined;
        this.cancelPageLoad();
        this.unscheduleAllCallbacks();
        this.chapter?.sound.focus(false);
    }

    private closeSanctuary() {
        if (!this.sanctuary) return;
        this.sanctuary.close();
        this.sanctuary = undefined;
        this.worldRoot.setScale(scale, scale, 1);
        this.chapter.reset();
    }

    private async enterSanctuary() {
        this.pendingSanctuary = false;
        this.unbind?.();
        this.unbind = undefined;
        this.clearRegion();
        this.worldRoot.setScale(1, 1, 1);
        this.status.string = '正在载入圣所…';
        this.status.node.active = true;
        const visit = this.sanctuary = new SanctuarySession(this.chapter.sound, this.audio, () => {
            if (this.sanctuary !== visit) return;
            this.closeSanctuary();
            this.resumeJourney();
        });
        try {
            await visit.open(this.worldRoot, this.interfaceRoot);
            if (this.sanctuary === visit) this.status.node.active = false;
        } catch (error) {
            if (this.sanctuary !== visit) return;
            console.error('map/sanctuary/Sanctuary or ui/sanctuary/Vigil', error);
            this.closeSanctuary();
            this.resumeJourney();
        }
    }
    private get destination() {
        const mode = this.chapter.mode;
        return mode === 'title' || mode === 'intro' ? mode : this.chapter.map.name;
    }

    private async loadRegion() {
        const name = this.destination;
        this.cancelPageLoad();
        this.failed = undefined;
        this.status.string = '正在载入…';
        this.status.node.active = true;
        const next = this.incoming = new JourneyAssets();
        try {
            // The title prefab owns its illustration. Do not show the old road while it loads.
            const paths = name === 'title' ? [] : name === 'intro' ?
                [0, 1, 2, 3].map(i => 'scenery/intro' + i) : ['scenery/' + name, 'scenery/' + name + 'Props'];
            const [index, idle] = await Promise.all([
                this.assets.load('sound/cues', JsonAsset),
                name === 'title' || name === 'intro' ? undefined : this.assets.load('sanctuary/xix-idle', JsonAsset),
                ...(name === 'title' ? [] : sharedSheets).map(id => this.assets.sheet('vigil/' + id)),
                ...paths.map(path => next.sheet(path))
            ]);
            if (next.closed || !this.isValid || name !== this.destination) {
                next.close();
                return;
            }
            this.chapter.sound.loadVoices({ cues: index.json! });
            this.clearRegion();
            this.region = next;
            if (name !== 'intro' && name !== 'title') {
                const field = this.field = instantiate(this.mapPrefab);
                field.parent = this.worldRoot;
                const terrain = field.getChildByName('Terrain')!;
                terrain.getComponent(Sprite)!.spriteFrame = next.frame('scenery/' + name);
                const pool = new ScenePool(field.getChildByName('Objects')!, this.spritePrefab, this.effectPrefab);
                const atmosphere = field.getChildByName('Atmosphere')!.getComponent(Graphics)!;
                this.chapter.attachMap(terrain, pool, new Effects(pool, this.assets, next), atmosphere, idle!.json as StandingCycle);
            }
            this.loaded = name;
            this.status.node.active = false;
        }
        catch (error) {
            if (next.closed || this.assets.closed)
                return;
            next.close();
            this.failed = 'region';
            this.status.string = '载入失败，点击或按键重试';
            console.error('Journey ' + name, error);
        }
        finally {
            if (this.incoming === next)
                this.incoming = undefined;
        }
    }

    private cancelPageLoad() {
        if (!this.openingPage)
            return;
        this.openingPage.assets.close();
        this.openingPage = undefined;
        this.status.node.active = false;
    }

    private clearPage() {
        if (this.page?.root.isValid) {
            this.page.root.active = false;
            this.page.root.destroy();
        }
        this.page = undefined;
        this.currentPath = '';
        this.pageAssets?.close();
        this.pageAssets = undefined;
    }

    private async loadPage(path: string) {
        const assets = new JourneyAssets();
        this.openingPage = { path, assets };
        this.failed = undefined;
        this.status.string = '正在载入…';
        this.status.node.active = true;
        const stale = () => assets.closed || !this.isValid || this.loaded !== this.destination || path !== this.wantedPath;
        let root: Node | undefined;
        try {
            const template = await assets.prefab(path);
            if (stale())
                return;
            root = instantiate(template);
            const page = new JourneyPage(root, this.assets, this.spritePrefab, this.effectPrefab);
            this.clearPage();
            root.parent = this.interfaceRoot;
            this.page = page;
            this.currentPath = path;
            this.pageAssets = assets;
        }
        catch (error) {
            root?.destroy();
            if (!stale()) {
                this.failed = 'page';
                this.status.string = '界面载入失败，点击或按键重试';
                console.error('prefabs/' + path, error);
            }
        }
        finally {
            if (this.pageAssets !== assets)
                assets.close();
            if (this.openingPage?.assets === assets) {
                this.openingPage = undefined;
                this.status.node.active = this.failed === 'page';
            }
        }
    }

    private clearRegion() {
        this.chapter?.detachMap();
        this.cancelPageLoad();
        this.clearPage();
        if (this.field?.isValid) {
            this.field.active = false;
            this.field.destroy();
        }
        this.field = undefined;
        this.region?.close();
        this.region = undefined;
        this.loaded = '';
    }

    update(dt: number) {
        if (this.pendingSanctuary) {
            this.enterSanctuary();
            return;
        }
        if (this.sanctuary) {
            this.sanctuary.tick(dt);
            return;
        }
        if (this.openingPage && (this.openingPage.path !== this.wantedPath || this.loaded !== this.destination))
            this.cancelPageLoad();
        if (this.failed || this.loading)
            return;
        const a = this.chapter;
        if (this.loaded !== this.destination) {
            this.loadRegion();
            return;
        }
        // Restore the original page before advancing its timers or narration.
        if (!a.settingsOpen && this.currentPath === pagePaths.settings) {
            this.loadPage(this.wantedPath);
            return;
        }
        this.audio.setVoicePaused(a.settingsOpen);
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
        const level = a.mode === 'pause' && !a.settingsOpen ? 0 : ['bells', 'gears', 'death'].includes(a.mode) ? .24 :
            a.fighting ? .52 : a.forest ? .72 : 1;
        a.sound.mix(section, level);
        if (a.mode !== 'intro' && a.mode !== 'title')
            a.scene();
        if (!this.page || this.currentPath !== this.wantedPath) {
            this.loadPage(this.wantedPath);
            return;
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
