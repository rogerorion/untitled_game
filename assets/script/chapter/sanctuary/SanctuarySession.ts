import { AudioClip, EventKeyboard, EventTouch, Game, game, input, Input, instantiate, JsonAsset, KeyCode, Node, sys } from 'cc';
import { SanctuaryStory, Speech } from './SanctuaryStory';
import { JourneyAssets } from '../../resource/JourneyAssets';
import { SanctuaryStage, StandingCycle } from '../../map/sanctuary/SanctuaryStage';
import { VigilPanel } from '../../ui/sanctuary/VigilPanel';
import { pagePaths } from '../../ui/PagePaths';
import { VigilSound } from '../../audio/VigilSound';
import { JourneyAudio } from '../../audio/JourneyAudio';

const arrows=[
    [KeyCode.KEY_A,KeyCode.ARROW_LEFT],[KeyCode.KEY_D,KeyCode.ARROW_RIGHT],
    [KeyCode.KEY_W,KeyCode.ARROW_UP],[KeyCode.KEY_S,KeyCode.ARROW_DOWN]
];
const effects=['steel','step','nib','page','embers'];
const dir='sanctuary/';

// A single visit owns its map, panel, inputs and asynchronous requests.
export class SanctuarySession {
    private world=new JourneyAssets();
    private ui=new JourneyAssets();
    private clips=new Map<string,AudioClip>();
    private held=new Set<KeyCode>();
    private walking=new Set<KeyCode>();
    private touches=new Set<number>();
    private stage?:SanctuaryStage;
    private view?:VigilPanel;
    private field?:Node;
    private panel?:Node;
    private story?:SanctuaryStory;
    private lastCue='';
    private walkSeconds=0;
    private hidden=false;
    private recentTap=-1;
    private elapsed=0;
    private sounded=false;
    private stopped=false;
    private ended=false;
    constructor(private sound:VigilSound,private audio:JourneyAudio,private finish:()=>void){}
    async open(parent:Node,canvas:Node){
        const [map,hud,asset,idle]=await Promise.all([
            this.world.prefab('map/sanctuary/Sanctuary'),
            this.ui.prefab(pagePaths.sanctuary),
            this.world.load(dir+'lines',JsonAsset),
            this.world.load(dir+'xix-idle',JsonAsset),
            ...['cast','watch','cart','rite','travel'].map(id=>this.world.sheet(dir+id)),
            ...effects.map(async id=>{
                const clip=await this.world.load(dir+id,AudioClip);
                if(!this.stopped)this.clips.set(id,clip);
            })
        ]);
        if(this.stopped)return;
        const field=this.field=instantiate(map), panel=this.panel=instantiate(hud);
        const stage=this.stage=field.getComponent(SanctuaryStage);
        const view=this.view=panel.getComponent(VigilPanel);
        if(!stage||!view)throw Error('Sanctuary prefab component is missing');
        const standing=idle.json as StandingCycle;
        stage.init(this.world,standing);view.init(this.world,standing.crop);
        const [porch,gate]=stage.destinations;
        const a=this.story=new SanctuaryStory(asset.json as Speech[][],sys.localStorage,porch,gate);
        field.parent=parent;panel.parent=canvas;
        stage.render(a,0);view.render(a,this.muted);
        stage.chant.loop=true;stage.chant.volume=0;stage.chant.clip=this.clips.get('embers')!;
        this.audio.music('road',0);
        this.listen(true);
    }

    private get muted(){const s=this.sound.settings;return s.muted||!s.levels.master;}
    private fx(name:string,gain:number){
        const s=this.sound.settings;
        if(s.muted||this.hidden||!this.stage)return;
        const source=this.stage.foley;
        source.playOneShot(this.clips.get(name)!,gain*s.levels.effects*s.levels.master/10000);
    }
    private changed(){
        const {cue}=this.story!.current;
        this.lastCue=cue;this.sounded=false;
        this.walking.clear();
        if(cue==='bell')this.sound.bell();
        if(['entry','register'].includes(cue))this.fx('nib',.75);
        if(['book','order','receipt','seal','1.12','cloth'].includes(cue))this.fx('page',.6);
        if(['kneel','salute','support'].includes(cue))this.fx('steel',.27);
        if(cue==='porch'||cue==='gate')this.recentTap=this.elapsed;
    }

    tick(dt:number){
        const a=this.story,stage=this.stage,view=this.view;
        if(!a||!view||!stage||this.stopped||this.hidden)return;
        const d=Math.min(.08,dt);
        this.elapsed+=d;
        const settings=this.sound.settings,levels=settings.levels;
        const master=settings.muted?0:levels.master/100;
        this.audio.setLevels(0,master*levels.effects/70);
        this.audio.music('road',0);
        if(a.current.cue!==this.lastCue)this.changed();
        const move=(n:number)=>arrows[n].some(key=>this.walking.has(key))?1:0;
        a.tick(d,move(1)-move(0),move(2)-move(3));
        if(a.current.cue!==this.lastCue)this.changed();
        const {cue,scene}=a.current;
        const chant=stage.chant;
        const quiet=['hush','1.12','lean'].includes(cue);
        const volume=(quiet||a.panel ? 0 : scene<2 ? .61 : scene===2 ? .22 : .09)*master*levels.music/100;
        chant.volume+=(volume-chant.volume)*Math.min(1,d*3);
        if(!chant.playing&&volume>0)chant.play();
        if(!a.panel&&!this.sounded){
            if(cue==='probe'&&a.age>=1.65){this.sound.bell();this.sounded=true;}
            if(cue==='visor'&&a.age>=1.82){this.fx('steel',.49);this.sounded=true;}
            if(cue==='lift'&&a.age>=.6){this.fx('page',.62);this.sounded=true;}
        }
        // Keyboard and path movement share the same gait. Turning keeps the
        // current foot, stopping returns to the passing pose for the next start.
        const previous=stage.walkFrame(this.walkSeconds);
        this.walkSeconds=a.moving?this.walkSeconds+d:0;
        const walkCol=stage.walkFrame(this.walkSeconds);
        if(a.moving&&walkCol!==previous&&walkCol%6===0)this.fx('step',.43);
        stage.render(a,d,walkCol);view.render(a,this.muted);
        if(a.exit&&!this.ended){this.ended=true;this.finish();}
    }
    private overlay(name:SanctuaryStory['panel']){
        this.walking.clear();this.story!.show(name);
    }
    private command(k:string){
        const a=this.story!;
        if(k==='mute'){
            this.sound.settings.toggle();
            if(this.muted)this.stage!.foley.stop();
            return;
        }
        if(a.panel==='end'){if(k==='ok'||k==='back')a.exit=true;return;}
        if(a.panel==='resume'){
            if(k==='ok'||k==='restart')a.begin(k==='ok');
            else if(k==='back')a.exit=true;
            return;
        }
        if(a.panel==='pause'){
            if(k==='ok'||k==='back')this.overlay('');
            else if(k==='quit')a.exit=true;
            return;
        }
        if(a.panel){
            if(k==='back'||k===a.panel){this.overlay('');return;}
            if(k==='left'||k==='right'){
                a.offset+=(k==='left'?-1:1)*(a.panel==='history'?-1:1);
                const count=a.panel==='history'?a.historyCount:a.hasOrder?4:3;
                a.offset=Math.max(0,Math.min(count-1,a.offset));
            }
            return;
        }
        if(k==='back'){this.overlay('pause');return;}
        if(k==='history'&&a.historyCount){this.overlay('history');return;}
        if(a.current.walk){
            if(k==='bag')this.overlay('bag');
            if(k==='guide'||k==='ok')a.guide=3;
        }else if(a.current.line){
            if(k==='auto')a.auto=!a.auto;
            if(k==='ok')a.advance();
        }
    }
    private keyDown=(e:EventKeyboard)=>{
        const a=this.story!,k=e.keyCode,K=KeyCode;
        if(this.hidden||this.held.has(k))return;
        this.held.add(k);
        if(a.current.walk&&!a.panel&&arrows.some(row=>row.includes(k))){
            if(!a.block)this.walking.add(k);
            return;
        }
        if([K.ENTER,K.SPACE,K.KEY_J,K.KEY_E].includes(k))this.command('ok');
        else if(k===K.ESCAPE)this.command('back');
        else if(k===K.KEY_R&&a.panel==='resume')this.command('restart');
        else if(k===K.KEY_A)this.command('auto');
        else if(k===K.KEY_H)this.command('history');
        else if(k===K.KEY_B)this.command('bag');
        else if(k===K.KEY_T)this.command('quit');
        else if(k===K.KEY_M)this.command('mute');
        else if(k===K.ARROW_LEFT)this.command('left');
        else if(k===K.ARROW_RIGHT)this.command('right');
    };
    private keyUp=(e:EventKeyboard)=>{this.held.delete(e.keyCode);this.walking.delete(e.keyCode);};
    private down=(e:EventTouch)=>{
        const p=e.getUILocation(),x=p.x-640,y=p.y-360;
        this.touches.add(e.getID());
        if(this.hidden||this.touches.size>1||Math.abs(x)>640||Math.abs(y)>360)return;
        const a=this.story!,key=this.view!.hit(x,y);
        if(a.panel){
            if(key==='Return')this.command(a.panel==='pause'?'quit':a.panel==='resume'?'restart':'back');
            else if(key==='CardBody'&&a.panel==='pause')this.command('mute');
            else if(key==='CardFoot')this.command('ok');
            else if(key==='Left'||key==='Right')this.command(key.toLowerCase());
            else if(!key)this.command('back');
            return;
        }
        if(key==='Pause')this.command('back');
        else if(key==='Auto'||key==='Guide'||key==='Bag')this.command(key.toLowerCase());
        else if(key==='Log')this.command('history');
        else if(a.current.walk){
            if(this.elapsed-this.recentTap>.33)a.tap(this.stage!.fromScreen(x,y));
        }else this.command('ok');
        this.recentTap=this.elapsed;
    };
    private up=(e:EventTouch)=>{this.touches.delete(e.getID());};
    private hide=()=>{
        this.held.clear();this.walking.clear();this.touches.clear();this.hidden=true;
        this.stage!.chant.pause();this.stage!.foley.stop();
        if(!this.story!.panel)this.overlay('pause');
    };
    private show=()=>{this.hidden=false;};
    private listen(on:boolean){
        const e=Input.EventType;
        if(on){
            input.on(e.KEY_DOWN,this.keyDown);input.on(e.KEY_UP,this.keyUp);
            input.on(e.TOUCH_START,this.down);input.on(e.TOUCH_END,this.up);input.on(e.TOUCH_CANCEL,this.up);
            game.on(Game.EVENT_HIDE,this.hide);game.on(Game.EVENT_SHOW,this.show);
        }else{
            input.off(e.KEY_DOWN,this.keyDown);input.off(e.KEY_UP,this.keyUp);
            input.off(e.TOUCH_START,this.down);input.off(e.TOUCH_END,this.up);input.off(e.TOUCH_CANCEL,this.up);
            game.off(Game.EVENT_HIDE,this.hide);game.off(Game.EVENT_SHOW,this.show);
        }
    }
    close(){
        if(this.stopped)return;
        this.stopped=true;this.listen(false);
        if(this.stage?.isValid)for(const source of [this.stage.chant,this.stage.foley]){
            if(source){source.stop();source.clip=null;}
        }
        for(const n of [this.panel,this.field])if(n?.isValid){n.active=false;n.destroy();}
        this.ui.close();this.world.close();this.clips.clear();
    }
}
