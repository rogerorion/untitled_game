import { clamp, PilgrimMap, route, VW, VH, W, H } from '../map/PilgrimMap';
import { VigilSound } from '../audio/VigilSound';
import { channels, SettingsStorage } from '../audio/AudioSettings';

import { Forest, forestLines, prologue } from './Forest';
import { ForestMap } from '../map/ForestMap';
import { Street, streetLines, oldOrder } from './Street';
export const relics=[
    ['待核册','封皮磨得发白，两个印叠在一处。\n最后一页还没有翻开。'],
    ['清役短令','往荒村清欠役。计件核销。\n火漆上只有圣所的印。'],
    ['一把麦种','粒粒饱满。留了一整年，\n一粒也没舍得下地。'],
    ['守夜徽记','一枚磨亮的铜徽。翻过来，\n背面刻着三个字：第七年。'],
    oldOrder
];
export const events=[
    ['圣所石阶｜第七个荒年，天快亮了。石阶上只剩我一个人还跪着。','十九｜守满一夜，天亮就有封地和纹章。\n我已经守了六年。每一年都想，今年不一样。','报晓钟｜钟响了。台阶旁的甲胄都是空的。\n只有最后一顶盔里，还有一张年轻的脸。'],
    ['年轻骑士｜霜落在肩甲上。他的手还按着剑柄。','十九｜我替他合上面甲。指尖碰到他胸口的一本薄册。','拾得 · 待核册｜封皮磨得发白。上面两个印，都是「待核」。\n我没翻开，先把它收进怀里。'],
    ['书记官｜……十七。十八。十九。','十九｜到。','书记官｜……二十。','圣所石阶｜笔尖在那一栏顿了顿。羊皮纸翻过去一页。\n散场时，书记官塞给我一卷短令。','领受 · 清役短令｜「往荒村清欠役。计件核销。」\n底下没有落款，只有圣所的印。'],
    ['老农｜带去王城吧。','老农｜替我们问一句——今年，还算不算丰收年？','田埂｜老人的手抖得厉害。掌心的麦种粒粒饱满，\n是他留了整年的种。','收下 · 一把麦种｜我把短令往怀里推了推，接过麦种。\n村口的空甲在风里轻轻磕碰。'],
    ['麦垛后｜一个穿旧短袄的人站起来，手里攥着一柄断草叉。','欠役者｜他把草叉往地上一顿，垂下眼。\n就半拍。像在等谁点头。'],
    [],
    ['拾得 · 守夜徽记｜掉在靴边的，是一枚边缘磨亮的铜徽。\n背面刻着一行极小的字。','十九｜第七年。','十九｜我的也是。'],
    ['荒村 · 村街｜彩旗下，又有人站起来了。一个，两个，三个。','十九｜每一个举起农具之前，都先垂着眼，顿那么半拍。','丰收祭｜风把钟吹得又响了一声。掌心的铜徽已经温热。\n我握住剑，走进了村街。']
];
export const notes:[number,number,string][]=[
    [1100,146,'石阶告示｜册封暂缓一年。\n纸角底下，露出去年一模一样的一行字。'],
    [770,220,'荒田木牌｜欠役者：抗税、劫粮、亵渎祭坛。\n告示底下压着几穗空壳。'],
    [498,150,'祭坛侧石｜「日历没有骗人，是土地先不认人了。」']
];
export const goals=['','替年轻骑士合上面甲','向书记官应名','沿西路找到老农','查看村口的麦垛','闪过草叉，靠近挥剑','拾起铜徽','走进村街',''];
const verbs=['','合上面甲','应名','交谈','查看麦垛','','拾起铜徽','进入村街'];
export const itemsAt=[0,0,1,2,3,3,3,4,4];
export const dist=(x:number,y:number)=>Math.sqrt(x*x+y*y);
export const direction=(x:number,y:number)=>Math.abs(x)>Math.abs(y)?x<0?1:2:y<0?3:0;
export const axis=[[0,1],[-1,0],[1,0],[0,-1]];
type Mode='intro'|'gears'|'bells'|'seal'|'title'|'play'|'talk'|'journal'|'death'|'end'|'pause';

// Minimum reading times for the field, festival, vigil and final night.
const introSeconds=[9.5,10.5,10.5,11];
const afterNarration=2.8;
const ease=(t:number)=>{const u=clamp(t,0,1);return u*u*(3-2*u)};

export class Chapter {
    map:PilgrimMap|ForestMap;
    sound: VigilSound;
    private settingsPage:'home'|'volume'|null=null;
    get settingsOpen(){return this.settingsPage!==null}
    get volumeOpen(){return this.settingsPage==='volume'}
    settingsSelection=-1;
    get pageMode(){return this.settingsOpen ? 'settings' : this.mode}
    keys = new Set<string>();
    startSanctuary?: () => void;
    titleButtons: { key:string; x:number; y:number; w:number; h:number }[] = [];
    mode:Mode='title';
    stage=0; t=0; elapsed=0; activeTime=0;
    x=1160; y=164; face=0; moving=false; stride=0; hp=3; stamina=100;
    dash=0; dx=0;dy=0; attack=0; invuln=0; hurt=0;
    ex=344;ey=185; enemy='wait';timer=0; angle=0; hit=false;
    badgeX=0; badgeY=0; cameraX=968;cameraY=54;
    lines:string[]=[]; line=0; note=false; selected=0;toast='';toastTime=0;
    stick:{id:number,x:number,y:number,dx:number,dy:number}|null=null;
    touch=false;
    path:number[][]=[]; auto=false;
    loot=0; area='圣所石阶'; changed=0;
    forestUnlocked=false;
    private introAge=0;
    private quietTime=0;
    get introDuration(){return Math.max(introSeconds[this.line],this.sound.duration+afterNarration)}
    get introBlend(){return ease(this.introAge/1.35)}
    get introOpacity(){
        const remaining=Math.max(this.introDuration-this.elapsed,afterNarration-this.quietTime);
        return Math.min(ease(this.introAge/.95),ease(remaining/1.15))
    }
    private readSigns=new Set<string>();
    constructor(private storage?:SettingsStorage) {
        this.sound=new VigilSound(storage);
        this.map=new PilgrimMap();
        try{this.forestUnlocked=this.storage?.getItem('untitled.chapter2')==='1'}
        catch{/* Some devices can have storage disabled. */}
    }
    street:Street|null=null;
    forest:Forest|null=null;
    hitStop=0; spark=0; sparkX=0; sparkY=0;
    buffered=''; bufferTime=0;
    get striking(){return this.attack>.045&&this.attack<.255&&!this.hit}
    impact(){
        this.hitStop=.045;this.spark=.23;this.sparkX=this.ex;this.sparkY=this.ey-9;
        this.sound.tone(224,.22,.13,48,0,'triangle');this.sound.tone(1060,.16,.06,480);
    }
    get fighting(){return !!this.forest?.battle|| this.stage===5||!!this.street?.battle}
    get inventorySize(){return this.forest?5:this.street?(this.street.step>=14?5:4):itemsAt[this.stage]}
    get goal(){if(this.forest)return this.forest.battle?[this.ex,this.ey]:this.forest.goal;if(this.street)return this.street.battle?[this.ex,this.ey]:this.street.goal;return [[1160,164],[1098,188],[1220,143],[622,201],[357,161],[this.ex,this.ey],[this.badgeX,this.badgeY],[235,193],[180,193]][this.stage]}
    get near(){const [a,b]=this.goal;return dist(this.x-a,this.y-b)<30}
    get nearbyNote(){return notes.find(n=>!this.readSigns.has(n[2])&&dist(n[0]-this.x,n[1]-this.y)<24)}
    get verb(){
        const f=this.forest;
        if(f)return f.battle?'':this.near?'互动':f.near(this.x,this.y)!=null?'调查':'';
        const s=this.street;
        if(s)return s.battle?'':this.near?'互动':s.near(this.x,this.y)!=null?'调查':'';
        return this.stage===5?'':this.near?verbs[this.stage]:this.nearbyNote?'阅读':''}
    inventoryItem(index:number){
        if(index===0&&this.forest&&this.forest.step>=10)return ['待核册',forestLines[9][1].split('｜')[1]];
        return relics[index]
    }
    private readItem(index:number){
        if(index<0||index>=this.inventorySize)return;
        this.selected=index;
        this.sound.speak(this.inventoryItem(index).join('｜'));
    }
    say(msg:string){this.toast=msg;this.toastTime=2}
    stop(){this.buffered='';this.keys.clear();this.path=[];this.auto=false;this.stick=null;this.moving=false}
    intro(i:number){
        // Replay restarts the reading clock without blanking the same picture.
        if(this.mode!=='intro'||this.line!==i)this.introAge=0;
        this.stop();this.elapsed=this.quietTime=0;this.note=false;
        if(i>=prologue.length){this.cameraX=968;this.cameraY=54;this.begin();return}
        this.mode='intro';this.line=i;this.lines=prologue;
        this.sound.speak(prologue[i]);
        if(i===1)this.sound.bell();
    }
    enterForest(){
        this.stop();this.street=null;
        const f=this.forest=new Forest();
        this.map=new ForestMap(f);
        this.stage=8;this.x=1300;this.y=203;this.face=1;this.area=f.area;
        this.cameraX=W-VW;this.cameraY=93;
        this.hp=3;this.stamina=100;this.selected=4;
        this.dash=this.attack=this.hurt=this.invuln=this.toastTime=this.loot=this.changed=this.spark=this.hitStop=0;
        this.enemy='wait';this.readForest(0);
    }
    readForest(i:number){
        const f=this.forest!;
        this.stop();this.note=i>=14;
        if(this.note)f.seen.add(i);
        else f.step=i;
        if(i===7&&f.turns){this.mode='gears';return}
        this.lines=forestLines[i];this.line=0;this.mode='talk';
        this.sound.speak(this.lines[0]);
        if(i===0||i===1)for(let j=0;j<3;j++)this.sound.tone(680,.43,.06,132,j*.65,'triangle');
    }
    gearKey(key:string,confirm:boolean){
        const f=this.forest!;
        if(key==='Escape'){this.mode='play';return}
        if(key==='KeyR'){f.gears=[1,0,1];f.turns=0;f.choice=1;return}
        if(key==='ArrowLeft'||key==='KeyA')f.choice=(f.choice+2)%3;
        if(key==='ArrowRight'||key==='KeyD')f.choice=(f.choice+1)%3;
        if(!confirm)return;
        f.turn();this.sound.tone(395,.21,.08,98);
        if(f.lowered){
            this.mode='play';this.say('吊桥落下了');this.sound.bell(.2);
            this.sound.tone(116,.9,.18,29,0,'triangle');
        }
    }
    private enterStreet(){
        this.street=new Street();
        this.map=new PilgrimMap(true);
        this.x=1292;this.y=204;this.face=1;this.area=this.street.area;
        this.cameraX=W-VW;this.cameraY=94;
        this.dash=this.attack=this.hurt=this.invuln=this.toastTime=this.loot=this.changed=0;
        this.enemy='wait';
        this.readStreet(0);
    }
    readStreet(i:number){
        const s=this.street!;
        this.stop();this.note=i>=16;
        if(this.note)s.seen.add(i);
        else s.step=i;
        if(i===14&&(s.waxX||s.waxY)){this.mode='seal';return}
        this.lines=streetLines[i];this.line=0;this.mode='talk';
        this.sound.speak(this.lines[0]);
        if(i===6||i===15)this.sound.bell();
    }
    finishStreetPage(){
        const s=this.street!;
        if(s.trial?.step===s.step){this.startFight(false);return}
        if(s.step===3||s.step===4){
            s.search.add(s.step);
            s.step=s.search.size===2?5:s.step===3?4:3;
        }else if(s.step===5){this.mode='bells';return}
        else if(s.step===15){
            this.mode='end';this.sound.bell();this.forestUnlocked=true;
            try{this.storage?.setItem('untitled.chapter2','1')}catch{/* Keep the in-memory unlock. */}
            return
        }
        else s.step++;
        if(s.step===14){this.selected=4;this.loot=2.4;this.sound.pickup()}
        this.area=s.area;this.toastTime=0;
    }
    puzzle(key:string,confirm:boolean){
        const s=this.street!;
        if(key==='Escape'){this.mode='play';return}
        const dx=['ArrowRight','KeyD'].includes(key)?1:['ArrowLeft','KeyA'].includes(key)?-1:0;
        const dy=['ArrowDown','KeyS'].includes(key)?1:['ArrowUp','KeyW'].includes(key)?-1:0;
        if(this.mode==='bells'){
            s.choice=(s.choice+dx+3)%3;
            if(!confirm)return;
            this.sound.tone([523,392,659][s.choice],1.2,.17);
            if(s.choice===[1,0,2][s.rope]){
                if(++s.rope===3){s.step=6;this.mode='play';this.sound.bell(.15);this.say('北仓的门闩松开了')}
            }else{s.rope=0;this.sound.tone(105,.5,.12,59,.2)}
        }else{
            s.waxX=clamp(s.waxX+dx,-3,3);s.waxY=clamp(s.waxY+dy,-2,2);
            if(!s.waxX&&!s.waxY){this.sound.pickup();this.readStreet(14)}
            else if(dx||dy)this.sound.tone(280,.11,.05,136);
        }
    }
    reset(){
        this.readSigns.clear();
        this.spark=this.hitStop=0;
        if(this.street||this.forest){this.street=null;this.forest=null;this.map=new PilgrimMap()}
        this.selected=0;this.enemy='wait';this.moving=false;this.cameraX=968;this.cameraY=54;
        this.sound.speak();
        this.stop();this.stage=0;this.x=1160;this.y=164;this.face=0;this.area='圣所石阶';
        this.cameraX=968;this.cameraY=54;this.hp=3;this.stamina=100;
        this.dash=this.attack=this.invuln=this.hurt=this.changed=this.loot=this.toastTime=this.elapsed=0;
        this.ex=344;this.ey=185;this.enemy='wait';this.mode='title';
    }
    begin(note?:string){
        if(this.forest){this.readForest(this.forest.step);return}
        if(this.street){this.readStreet(this.street.step);return}
        if(note)this.readSigns.add(note);
        this.stop();this.note=!!note;this.lines=note?[note]:events[this.stage];this.mode='talk';this.line=0;
        this.sound.speak(this.lines[0]);
        if(!note&&[0,3,7].includes(this.stage))this.sound.bell();
        if(!note&&this.stage>0)this.face=direction(this.goal[0]-this.x,this.goal[1]-this.y);
        if(!note&&this.stage===7)this.elapsed=0;
    }
    next(){
        this.sound.tone(470,.09,.04,625);
        if(++this.line<this.lines.length){this.sound.speak(this.lines[this.line]);return}
        this.sound.speak();
        this.mode='play';if(this.note)return;
        if(this.forest){this.forest.next(this);this.area=this.forest.area;return}
        if(this.street){this.finishStreetPage();return}
        this.stage++;this.elapsed=0;
        if([2,3,4,7].includes(this.stage)){
            this.sound.pickup();this.loot=2.4;this.selected=itemsAt[this.stage]-1;
        }
        if(this.stage===5)this.startFight(false);
        if(this.stage===8)this.enterStreet();
    }
    startFight(retry:boolean){
        this.spark=this.hitStop=this.loot=this.toastTime=0;
        if(this.forest){this.forest.start(this);return}
        if(this.street){
            const s=this.street,t=s.trial;
            this.stop();this.x=t.x+50;this.y=t.y;this.ex=t.x;this.ey=t.y;this.face=1;
            this.hp=3;this.stamina=100;this.invuln=this.hurt=this.attack=this.dash=this.timer=0;
            this.mode='play';this.enemy='approach';this.angle=0;s.health=t.hp;s.battle=true;s.chain=0;
            this.say(t.tip);return;
        }
        if(retry){this.x=400;this.y=186;this.hp=3;this.stamina=100;this.invuln=this.attack=this.dash=this.hurt=0}
        this.ex=337;this.ey=183;this.mode='play';this.enemy='approach';this.timer=0;this.face=1;
        this.say('草叉落地时，趁他停顿出剑');
    }
    openVolume(){
        if(this.settingsPage!=='home')return;
        this.settingsSelection=-1;
        this.settingsPage='volume';
    }
    closeSettings(){
        this.sound.settings.save();
        this.settingsPage=this.volumeOpen?'home':null;
    }
    private settingsKey(key:string){
        if(key==='Enter'&&!this.volumeOpen){this.openVolume();return}
        if(key==='Escape'||key==='Enter'){this.closeSettings();return}
        if(!this.volumeOpen)return;
        const count=channels.length;
        if(key==='ArrowDown'||key==='ArrowUp'){
            const i=this.settingsSelection;
            this.settingsSelection=key==='ArrowDown'?(i+1)%count:(i<1?count:i)-1;
        }else if(key==='ArrowLeft'||key==='ArrowRight'){
            if(this.settingsSelection<0)this.settingsSelection=0;
            const channel=channels[this.settingsSelection], settings=this.sound.settings;
            settings.set(channel,settings.levels[channel]+(key==='ArrowLeft'?-1:1));
            settings.save();
        }
    }
    key(key:string, down=true){
        if(!down){this.keys.delete(key);return}
        if(this.keys.has(key))return;
        this.keys.add(key);
        const enableTitleMusic=this.mode==='title'&&this.sound.needsGesture&&!this.sound.muted;
        this.sound.unlock();
        if(key==='KeyM'){if(!enableTitleMusic)this.sound.toggle();return}
        if(this.settingsOpen){this.settingsKey(key);return}
        if(key==='KeyS'&&['title','pause','intro','talk','journal'].includes(this.mode)){
            this.settingsPage='home';
            return;
        }
        if(this.mode==='talk'&&key==='KeyR'){this.sound.speak(this.lines[this.line]);return}
        const confirm=['KeyE','Enter','Space','KeyJ'].includes(key);
        if(this.mode==='title'){
            if(confirm&&this.startSanctuary)this.startSanctuary();
            else if(confirm||key==='Digit1'||key==='Numpad1')this.intro(0);
            else if(this.forestUnlocked&&(key==='Digit2'||key==='Numpad2'))this.enterForest();
            return
        }
        if(this.mode==='intro'){
            if(key==='Escape')this.intro(prologue.length);
            else if(key==='KeyR')this.intro(this.line);
            else if(confirm)this.intro(this.line+1);
            return
        }
        if(this.mode==='gears'){this.gearKey(key,confirm);return}
        if(this.mode==='bells'||this.mode==='seal'){this.puzzle(key,confirm);return}
        if(this.mode==='end'){
            if(confirm&&this.street)this.enterForest();
            else if(key==='Escape'||confirm)this.reset();
            return
        }
        if(this.mode==='death'){if(confirm)this.startFight(true);return}
        if(this.mode==='talk'){if(confirm)this.next();return}
        if(this.mode==='journal'){
            if(key==='KeyR')this.readItem(this.selected);
            else if(['KeyA','ArrowLeft','KeyD','ArrowRight'].includes(key)){
                const n=this.inventorySize; if(n)this.readItem((this.selected+n+(['KeyA','ArrowLeft'].includes(key)?-1:1))%n);
            }else if(confirm||key==='KeyB'||key==='Escape'){
                this.sound.speak();
                this.mode='play';
            }
            return;
        }
        if(this.mode==='pause'){if(confirm||key==='Escape')this.mode='play';else if(key==='KeyR')this.reset();return}
        if(key==='Escape'||key==='KeyB'){
            this.stop();this.mode=key==='KeyB'?'journal':'pause';
            if(this.mode==='journal')this.readItem(this.selected);
            return;
        }
        if(key==='KeyE'||key==='Enter'){
            if(this.fighting){this.swing();return}
            const visit=(this.forest??this.street)?.near(this.x,this.y);
            if(this.forest&&!this.near&&visit!=null){this.readForest(visit);return}
            if(this.street&&!this.near&&visit!=null){this.readStreet(visit);return}
            if(this.near)this.begin();else if(!this.street&&!this.forest&&this.nearbyNote)this.begin(this.nearbyNote[2]);
            else this.walkTo(...this.goal as [number,number],true);
        }
        if(key==='KeyJ')this.swing();
        if(['Space','ShiftLeft','ShiftRight','KeyK'].includes(key))this.evade();
    }
    tap(key:string){this.key(key);this.key(key,false)}
    pointer(id:number,x:number,y:number,type:string,mobile:boolean){
        if(this.settingsOpen)return;
        if(type==='up'){if(this.stick?.id===id)this.stick=null;return}
        if(type==='move'){
            const s=this.stick;
            if(s&&s.id===id){s.dx=x-s.x;s.dy=y-s.y}
            return;
        }
        this.touch=mobile;
        if(this.mode==='title'&&this.titleButtons.length){
            const hit=this.titleButtons.find(b=>Math.abs(x-b.x)<=b.w/2&&Math.abs(y-b.y)<=b.h/2);
            if(hit)this.tap(hit.key);
            else this.sound.unlock();
            return;
        }
        if((this.mode==='title'&&x>=290&&x<=372&&y>=8&&y<=32)||
           (this.mode==='pause'&&x>=129&&x<=255&&y>=107&&y<133)||
           (this.mode==='intro'&&x>=348&&y<35)||
           ((this.mode==='talk'||this.mode==='journal')&&x>354&&y<30)){
            this.tap('KeyS');return
        }
        this.sound.unlock();
        if(this.mode==='intro'){
            this.tap(x<108&&y>178?'KeyR':x>290&&y>178?'Escape':'Enter');return
        }
        if(this.mode==='gears'){
            if(y<63&&x>272)this.tap('Escape');
            else if(y>143&&y<185&&x>251)this.tap('KeyR');
            else if(y>=76&&y<=141&&x>=99&&x<285){
                this.forest!.choice=Math.floor((x-99)/62);this.tap('Enter');
            }
            return
        }
        if(this.mode==='talk'&&this.sound.voiced&&x>=22&&x<=63&&y>=157&&y<=203){this.tap('KeyR');return}
        if(this.mode==='bells'||this.mode==='seal'){
            if(y<62&&x>273){this.tap('Escape');return}
            if(this.mode==='bells'){
                if(y>=74&&y<=141&&x>=105&&x<279){
                    this.street!.choice=Math.floor((x-105)/58);this.tap('Enter')
                }
            }else if(y>=74&&y<=142){
                if(x<151)this.tap('ArrowLeft');else if(x>233)this.tap('ArrowRight');
                else this.tap(y<108?'ArrowUp':'ArrowDown');
            }
            return;
        }
        if(this.mode==='journal'){
            if((this.forest||this.street)&&y>65&&y<101&&x>92&&x<292){
                this.readItem(Math.floor((x-92)/40));
            }else if(y>65&&y<101&&x>102&&x<282){
                this.readItem(Math.floor((x-102)/45));
            }else this.tap('KeyB');return;
        }
        if(this.mode!=='play'){
            if(this.mode==='pause'&&y>=133&&y<=159&&x>127&&x<257)this.tap('KeyR');
            else this.tap('Enter');
            return;
        }
        if(x>354&&y<30){this.tap('Escape');return}
        if((x<96&&y<37)||(x>295&&y>190&&!mobile)){this.tap('KeyB');return}
        if((y<34&&x>163&&x<=325)||(this.verb&&y>141&&x>120&&x<258)){this.tap('KeyE');return}
        if(mobile){
            if(x>285&&y>104){this.tap(y<153?'KeyB':x<333?'Space':this.fighting?'KeyJ':'KeyE');return}
            if(x<130&&y>101){this.path=[];this.stick={id,x,y,dx:0,dy:0};return}
        }else if(y>190){if(x<79)return;else if(x<169)this.tap('KeyE');else if(x<232)this.tap('KeyJ');else this.tap('Space');return}
        const u=x+this.cameraX,v=y+this.cameraY;
        if(dist(u-this.goal[0],v-this.goal[1]+9)<26){
            if(this.fighting)this.swing();else this.tap('KeyE');return;
        }
        if(this.fighting&&dist(u-this.x,v-this.y)<42)this.swing();
        else this.walkTo(u,v,false);
    }
    // Eight-way A*. Prefer the track across the fields without trapping anyone off-road.
    walkTo(u:number,v:number,auto:boolean) {
        if(this.fighting&&auto)return;
        const step=8,row=W/step,start=Math.round(this.x/step)+row*Math.round(this.y/step);
        const parent=new Int32Array(row*H/step).fill(-1);
        const queue=[start];parent[start]=start;
        const cost=new Float32Array(parent.length).fill(Infinity),score=cost.slice();
        cost[start]=score[start]=0;
        const neighbors=axis.concat([[-1,-1],[-1,1],[1,-1],[1,1]]);
        let end=start,best=Infinity;
        while(queue.length){
            let min=0;
            for(let i=1;i<queue.length;i++)if(score[queue[i]]<score[queue[min]])min=i;
            const a=queue.splice(min,1)[0],x=(a%row)*step,y=Math.floor(a/row)*step;
            const d=dist(u-x,v-y);
            if(d<best){end=a;best=d;if(d<(auto?19:6))break}
            for(const [j,k] of neighbors){
                const b=a+j+k*row;
                const bx=x+j*step,by=y+k*step;
                const offRoad=!this.street&&!this.forest&&auto&&x<1050&&x>640?Math.max(0,Math.abs(by-route(bx))-14)*.25:0;
                const g=cost[a]+(j&&k?11.314:8)+offRoad;
                if(g+.001>=cost[b]||!this.can(bx,by)||!this.can(x+j*step/2,y+k*step/2))continue;
                if(j&&k&&(!this.can(x+j*step,y)||!this.can(x,y+k*step)))continue;
                parent[b]=a;cost[b]=g;score[b]=g+dist(u-bx,v-by);
                if(!queue.includes(b))queue.push(b);
            }
        }
        this.auto=auto;this.path=[];
        for(let i=end;i!==start;i=parent[i])this.path.unshift([i%row*step,Math.floor(i/row)*step]);
    }
    can(x:number,y:number){
        if(this.forest){
            const [u,v]=this.forest.goal;
            if(this.forest.battle&&dist(x-u,y-v)>78)return false;
            return this.map.clear(x,y)
        }
        if(this.street){
            const s=this.street;
            if(s.battle&&dist(x-s.trial.x,y-s.trial.y)>s.trial.radius)return false;
            return x>60&&x<1344&&y>80&&y<346&&this.map.clear(x,y);
        }
        const min=[1015,1015,1015,562,365,265,248,169,100][this.stage];
        const max=this.stage===5?476:1301;
        return x>=min&&x<max&&y>Math.max(106,route(x)-92)&&y<Math.min(301,route(x)+92)&&this.map.clear(x,y);
    }
    moveDir(){
        const held=(a:string,b:string)=>Number(this.keys.has(a)||this.keys.has(b));
        let x=held('KeyD','ArrowRight')-held('KeyA','ArrowLeft'),y=held('KeyS','ArrowDown')-held('KeyW','ArrowUp');
        if(this.stick&&dist(this.stick.dx,this.stick.dy)>3){x=this.stick.dx;y=this.stick.dy}
        if(x||y){this.path=[];this.auto=false}
        else if(this.path.length){x=this.path[0][0]-this.x;y=this.path[0][1]-this.y}
        const n=dist(x,y)||1;return [x/n,y/n];
    }
    evade(){
        if(this.attack>.13||this.dash>0){
            if(this.attack<.24&&this.dash<.1){this.buffered='dash';this.bufferTime=.12}
            return
        }
        if(this.stamina<25){this.say('体力不足');return}
        let [x,y]=this.moveDir();
        if(!x&&!y){
            if(this.fighting&&dist(this.ex-this.x,this.ey-this.y)>1){
                const angle=Math.atan2(this.ey-this.y,this.ex-this.x);
                x=Math.cos(angle);y=Math.sin(angle);
            }else [x,y]=axis[this.face];
        }
        this.attack=0;this.buffered='';this.path=[];this.auto=false;
        this.dx=x;this.dy=y;this.dash=.19;this.invuln=Math.max(this.invuln,.33);this.stamina-=25;this.sound.tone(270,.22,.06,52,0,'triangle');
    }
    swing(){
        if(this.attack>0||this.dash>0){
            if(this.attack<.12&&this.dash<.12){this.buffered='swing';this.bufferTime=.14}
            return
        }
        if(this.stamina<35){this.say('体力不足');return}
        if(this.fighting)this.face=direction(this.ex-this.x,this.ey-this.y);
        this.buffered='';this.stamina-=35;this.attack=.34;this.hit=false;
        this.sound.tone(820,.18,.04,72,0,'triangle');
    }
    streetFight(dt:number){
        const s=this.street!,t=s.trial;
        const x=this.x-this.ex,y=this.y-this.ey,d=dist(x,y)||.01;
        this.timer-=dt;
        if(this.striking&&d<38){
            this.hit=true;
            const open=this.enemy==='recover'||(s.marks!==2&&this.enemy==='windup');
            if(open){
                // A counter during recovery refunds part of the swing cost.
                if(this.enemy==='recover')this.stamina=Math.min(100,this.stamina+15);
                this.impact();
                if(--s.health===0){
                    s.remains.push([this.ex,this.ey]);s.marks++;s.battle=false;s.step++;
                    this.enemy='down';this.stop();this.elapsed=0;this.sound.tone(75,.24,.16,36,.15);
                    this.say('功绩簿添了一笔  ·  待核  '+s.marks+'/3');return;
                }
                this.enemy='stagger';this.timer=.5;s.chain=0;
            }else{this.sound.tone(940,.2,.1,660);this.say(t.tip)}
        }
        const move=(a:number,b:number)=>{
            const nx=this.ex+a,ny=this.ey+b;
            if(dist(nx-t.x,ny-t.y)<t.radius&&this.map.clear(nx,ny)){this.ex=nx;this.ey=ny}
        };
        if(this.enemy==='approach'){
            this.angle=Math.atan2(y,x);
            if(d<=(s.marks===1?44:30)){
                this.enemy='windup';this.timer=t.delay;this.sound.tone(125,.25,.09,61)
            }else move(x/d*dt*51,y/d*dt*51);
        }else if(this.enemy==='windup'&&this.timer<=0){
            this.enemy='lunge';this.timer=.22;this.sound.tone(490,.23,.08,75);
        }else if(this.enemy==='lunge'){
            const a=Math.cos(this.angle),b=Math.sin(this.angle);
            if(s.marks!==0)move(a*dt*99,b*dt*99);
            const danger=s.marks===0?d<43:d<(s.marks===1?49:39)&&x*a+y*b>=-6&&Math.abs(x*b-y*a)<14;
            if(danger&&this.invuln<=0){
                this.hp--;this.hurt=.22;this.invuln=.72;this.sound.tone(128,.35,.1,40,0,'sawtooth');
                if(!this.hp){this.mode='death';this.stop();return}
            }
            if(this.timer<=0){
                if(s.marks===1&&!s.chain){s.chain=1;this.angle=Math.atan2(y,x);this.timer=.38;this.enemy='windup'}
                else{s.chain=0;this.enemy='recover';this.timer=s.marks===2?1.16:.94}
            }
        }else if(this.timer<=0)this.enemy='approach';
    }
    fight(dt:number){
        let x=this.x-this.ex,y=this.y-this.ey,d=dist(x,y)||.01;
        this.timer-=dt;
        if(this.striking&&d<36){
            this.hit=true;
            if(this.enemy==='windup'||this.enemy==='recover'){
                this.impact();this.stage=6;this.elapsed=0;this.enemy='down';
                this.badgeX=this.ex+5;this.badgeY=this.ey+5;this.toastTime=0;this.stop();
                this.sound.tone(175,.5,.13,38,0,'triangle');return;
            }
            this.sound.tone(1150,.4,.07,830);this.say('被挡住了，等他顿住或扑空');
        }
        if(this.enemy==='approach'){
            this.angle=Math.atan2(y,x);
            if(d<=31){this.enemy='windup';this.timer=.84;this.sound.tone(143,.28,.1,50)}
            else {
                const nx=this.ex+x/d*dt*41,ny=this.ey+y/d*dt*41;
                if(this.map.clear(nx,this.ey))this.ex=nx;
                if(this.map.clear(this.ex,ny))this.ey=ny;
            }
        }else if(this.enemy==='windup'&&this.timer<=0){
            this.enemy='lunge';this.timer=.2;this.sound.tone(330,.23,.05,68);
        }else if(this.enemy==='lunge'){
            const a=Math.cos(this.angle),b=Math.sin(this.angle);
            if(this.map.clear(this.ex+a*dt*90,this.ey+b*dt*90)){
                this.ex+=a*dt*90;this.ey+=b*dt*90;
            }
            if(this.invuln<=0&&d<40&&x*a+y*b>=-7&&Math.abs(x*b-y*a)<13){
                this.hp--;this.invuln=1;this.hurt=.28;this.sound.tone(118,.32,.12,35,0,'sawtooth');
                if(this.hp<=0){this.mode='death';this.stop();return}
            }
            if(this.timer<=0){this.enemy='recover';this.timer=.86}
        }else if(this.enemy==='recover'&&this.timer<=0)this.enemy='approach';
    }
    tick(dt:number){
        if(this.settingsOpen)return;
        this.t+=dt;
        if(this.mode==='intro'){
            // On cold loads, give the first spoken line time to decode. If
            // loading fails, the cinematic can still play through on subtitles.
            this.introAge+=dt;
            if(this.sound.preparingVoice&&this.introAge<6)return;
            this.elapsed+=dt;
            this.quietTime=this.sound.speaking?0:this.quietTime+dt;
            if(this.elapsed>=this.introDuration&&this.quietTime>=afterNarration)this.intro(this.line+1);
            return
        }
        if(this.mode==='talk'&&this.stage===7&&!this.note){
            this.elapsed+=dt;
            this.cameraX+=(25-this.cameraX)*Math.min(1,dt*3);
        }
        if(this.mode!=='play')return;
        this.activeTime+=dt;this.elapsed+=dt;
        if(this.hitStop>0){this.hitStop-=dt;return}
        this.spark-=dt;this.bufferTime-=dt;
        this.invuln-=dt;this.hurt-=dt;this.attack-=dt;this.dash-=dt;this.loot-=dt;this.toastTime-=dt;this.changed-=dt;
        if(this.attack<-.13&&this.dash<-.16)this.stamina=Math.min(100,this.stamina+dt*38);
        if(this.bufferTime<=0)this.buffered='';
        if(this.buffered&&this.dash<=0){
            if(this.buffered==='dash'&&this.attack<=.13)this.evade();
            if(this.buffered==='swing'&&this.attack<=0)this.swing();
        }
        if(this.path.length&&dist(this.x-this.path[0][0],this.y-this.path[0][1])<1.5){
            [this.x,this.y]=this.path.shift()!;
        }
        if(this.auto&&this.near){this.begin();return}
        const [a,b]=this.moveDir();
        const continuing=this.moving;
        this.moving=!!(a||b)&&this.attack<=0;
        if(this.moving)this.face=direction(a,b);
        if(this.moving||this.dash>0){
            const x=this.x+(this.dash>0?this.dx*205:a*87)*dt,y=this.y+(this.dash>0?this.dy*205:b*87)*dt;
            const oldX=this.x,oldY=this.y;
            if(this.can(x,this.y))this.x=x;
            if(this.can(this.x,y))this.y=y;
            if(this.x===oldX&&this.y===oldY){
                if(this.path.length){this.path=[];this.auto=false;this.say('前面被挡住了，换个位置再试')}
                else if(a<0&&this.x<[0,1017,1017,564,367,267,250,171][this.stage])this.say(goals[this.stage]);
                this.moving=false;
            }else if(this.moving){
                // Same Journey pace (11 / 4 cycles per second). Start between
                // contacts and sound each heel strike at columns 6 and 0.
                if(!continuing)this.stride=3;
                const step=Math.floor(this.stride/6);
                this.stride=(this.stride+dt*33)%12;
                if(Math.floor(this.stride/6)!==step)this.sound.tone(92,.08,.036,51);
            }
        }
        if(this.forest?.battle)this.forest.fight(this,dt);
        else if(this.street?.battle)this.streetFight(dt);
        else if(this.stage===5)this.fight(dt);
        const area=this.forest?this.forest.area:this.street?this.street.area:this.x>1008?'圣所石阶':this.x>560?'荒村外田':this.x>302?'丰收祭坛':'荒村街口';
        if(this.area!==area){this.area=area;this.changed=1.7;this.sound.tone(392,.9,.05)}
        const follow=(n:number,target:number)=>n+(target-n)*Math.min(1,dt*8);
        this.cameraX=follow(this.cameraX,clamp(this.x-192,0,W-VW));
        this.cameraY=follow(this.cameraY,clamp(this.y-110,0,H-VH));
    }
}
