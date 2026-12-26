import { Art, clamp, PilgrimMap, route, surface, VW, VH, W, H } from './PilgrimMap';
import { VigilSound } from './VigilSound';

export const relics=[
    ['待核册','封皮磨得发白，两个印叠在一处。\n最后一页还没有翻开。'],
    ['清役短令','往荒村清欠役。计件核销。\n火漆上只有圣所的印。'],
    ['一把麦种','粒粒饱满。留了一整年，\n一粒也没舍得下地。'],
    ['守夜徽记','一枚磨亮的铜徽。翻过来，\n背面刻着三个字：第七年。']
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
type Mode='title'|'play'|'talk'|'journal'|'death'|'end'|'pause';

export class Chapter {
    world=surface(VW,VH);
    map:PilgrimMap;
    sound=new VigilSound();
    keys = new Set<string>();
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
    constructor(public art:Art) {this.map=new PilgrimMap(this.world,art)}
    get goal(){return [[1160,164],[1098,188],[1220,143],[622,201],[357,161],[this.ex,this.ey],[this.badgeX,this.badgeY],[235,193],[180,193]][this.stage]}
    get near(){const [a,b]=this.goal;return dist(this.x-a,this.y-b)<30}
    get nearbyNote(){return notes.find(n=>dist(n[0]-this.x,n[1]-this.y)<24)}
    get verb(){return this.stage===5?'':this.near?verbs[this.stage]:this.nearbyNote?'阅读':''}
    private readItem(index:number){
        if(index<0||index>=itemsAt[this.stage])return;
        this.selected=index;
        this.sound.speak(relics[index].join('｜'));
    }
    say(msg:string){this.toast=msg;this.toastTime=2}
    stop(){this.keys.clear();this.path=[];this.auto=false;this.stick=null;this.moving=false}
    reset(){
        this.sound.speak();
        this.stop();this.stage=0;this.x=1160;this.y=164;this.face=0;this.area='圣所石阶';
        this.cameraX=968;this.cameraY=54;this.hp=3;this.stamina=100;
        this.dash=this.attack=this.invuln=this.hurt=this.changed=this.loot=this.toastTime=this.elapsed=0;
        this.ex=344;this.ey=185;this.enemy='wait';this.mode='title';
    }
    begin(note?:string){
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
        this.stage++;this.elapsed=0;
        if([2,3,4,7].includes(this.stage)){
            this.sound.pickup();this.loot=2.4;this.selected=itemsAt[this.stage]-1;
        }
        if(this.stage===5)this.startFight(false);
        if(this.stage===8){this.mode='end';this.sound.bell()}
    }
    startFight(retry:boolean){
        if(retry){this.x=400;this.y=186;this.hp=3;this.stamina=100;this.invuln=this.attack=this.dash=this.hurt=0}
        this.ex=337;this.ey=183;this.mode='play';this.enemy='approach';this.timer=0;this.face=1;
        this.say('草叉落地时，趁他停顿出剑');
    }
    key(key:string, down=true){
        if(!down){this.keys.delete(key);return}
        if(this.keys.has(key))return;
        this.keys.add(key);this.sound.unlock();
        if(key==='KeyM'){this.sound.toggle();return}
        if(this.mode==='talk'&&key==='KeyR'){this.sound.speak(this.lines[this.line]);return}
        const confirm=['KeyE','Enter','Space','KeyJ'].includes(key);
        if(this.mode==='title'){if(confirm)this.begin();return}
        if(this.mode==='end'){if(confirm)this.reset();return}
        if(this.mode==='death'){if(confirm)this.startFight(true);return}
        if(this.mode==='talk'){if(confirm)this.next();return}
        if(this.mode==='journal'){
            if(key==='KeyR')this.readItem(this.selected);
            else if(['KeyA','ArrowLeft','KeyD','ArrowRight'].includes(key)){
                const n=itemsAt[this.stage]; if(n)this.readItem((this.selected+n+(['KeyA','ArrowLeft'].includes(key)?-1:1))%n);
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
            if(this.stage===5){this.swing();return}
            if(this.near)this.begin();else if(this.nearbyNote)this.begin(this.nearbyNote[2]);
            else this.walkTo(...this.goal as [number,number],true);
        }
        if(key==='KeyJ')this.swing();
        if(['Space','ShiftLeft','ShiftRight','KeyK'].includes(key))this.evade();
    }
    tap(key:string){this.key(key);this.key(key,false)}
    pointer(id:number,x:number,y:number,type:string,mobile:boolean){
        if(type==='up'){if(this.stick?.id===id)this.stick=null;return}
        if(type==='move'){
            const s=this.stick;
            if(s&&s.id===id){s.dx=x-s.x;s.dy=y-s.y}
            return;
        }
        this.sound.unlock();this.touch=mobile;
        if((this.mode==='play'||this.mode==='talk'||this.mode==='journal')&&y<28&&x>354){this.tap('KeyM');return}
        if(this.mode==='talk'&&this.sound.voiced&&x>=22&&x<=63&&y>=157&&y<=203){this.tap('KeyR');return}
        if(this.mode==='journal'){
            if(y>65&&y<101&&x>102&&x<282){
                this.readItem(Math.floor((x-102)/45));
            }else this.tap('KeyB');return;
        }
        if(this.mode!=='play'){
            if(this.mode==='pause'&&y>=121&&y<=148&&x>127&&x<257)this.tap('KeyR');
            else this.tap('Enter');
            return;
        }
        if(x>325&&y<30){this.tap('Escape');return}
        if((x<96&&y<37)||(x>295&&y>190&&!mobile)){this.tap('KeyB');return}
        if((y<34&&x>163)||(this.verb&&y>141&&x>120&&x<258)){this.tap('KeyE');return}
        if(mobile){
            if(x>285&&y>104){this.tap(y<153?'KeyB':x<333?'Space':this.stage===5?'KeyJ':'KeyE');return}
            if(x<130&&y>101){this.path=[];this.stick={id,x,y,dx:0,dy:0};return}
        }else if(y>190){if(x<79)return;else if(x<169)this.tap('KeyE');else if(x<232)this.tap('KeyJ');else this.tap('Space');return}
        const u=x+this.cameraX,v=y+this.cameraY;
        if(dist(u-this.goal[0],v-this.goal[1]+9)<26){
            if(this.stage===5)this.swing();else this.tap('KeyE');return;
        }
        if(this.stage===5&&dist(u-this.x,v-this.y)<42)this.swing();
        else this.walkTo(u,v,false);
    }
    // Eight-way A*. Prefer the track across the fields without trapping anyone off-road.
    walkTo(u:number,v:number,auto:boolean) {
        if(this.stage===5&&auto)return;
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
                const offRoad=auto&&x<1050&&x>640?Math.max(0,Math.abs(by-route(bx))-14)*.25:0;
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
        if(this.attack>0||this.dash>0)return;
        if(this.stamina<25){this.say('体力不足');return}
        let [x,y]=this.moveDir();
        if(!x&&!y)[x,y]=axis[this.face];
        this.dx=x;this.dy=y;this.dash=.19;this.invuln=.33;this.stamina-=25;this.sound.tone(270,.22,.06,52,0,'triangle');
    }
    swing(){
        if(this.attack>0||this.dash>0)return;
        if(this.stamina<35){this.say('体力不足');return}
        if(this.stage===5)this.face=direction(this.ex-this.x,this.ey-this.y);
        this.stamina-=35;this.attack=.34;this.hit=false;
        this.sound.tone(820,.18,.04,72,0,'triangle');
    }
    fight(dt:number){
        let x=this.x-this.ex,y=this.y-this.ey,d=dist(x,y)||.01;
        this.timer-=dt;
        if(this.attack>.05&&this.attack<.23&&!this.hit&&d<34){
            this.hit=true;
            if(this.enemy==='windup'||this.enemy==='recover'){
                this.stage=6;this.elapsed=0;this.enemy='down';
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
        this.t+=dt;
        if(this.mode==='talk'&&this.stage===7&&!this.note){
            this.elapsed+=dt;
            this.cameraX+=(25-this.cameraX)*Math.min(1,dt*3);
        }
        if(this.mode!=='play')return;
        this.activeTime+=dt;this.elapsed+=dt;
        this.invuln-=dt;this.hurt-=dt;this.attack-=dt;this.dash-=dt;this.loot-=dt;this.toastTime-=dt;this.changed-=dt;
        if(this.attack<-.18&&this.dash<-.22)this.stamina=Math.min(100,this.stamina+dt*34);
        if(this.path.length&&dist(this.x-this.path[0][0],this.y-this.path[0][1])<1.5){
            [this.x,this.y]=this.path.shift()!;
        }
        if(this.auto&&this.near){this.begin();return}
        const [a,b]=this.moveDir();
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
            }else{
                const step=Math.floor(this.stride/2);this.stride+=dt*11;
                if(Math.floor(this.stride/2)!==step)this.sound.tone(92,.08,.036,51);
            }
        }
        if(this.stage===5)this.fight(dt);
        const area=this.x>1008?'圣所石阶':this.x>560?'荒村外田':this.x>302?'丰收祭坛':'荒村街口';
        if(this.area!==area){this.area=area;this.changed=1.7;this.sound.tone(392,.9,.05)}
        const follow=(n:number,target:number)=>n+(target-n)*Math.min(1,dt*8);
        this.cameraX=follow(this.cameraX,clamp(this.x-192,0,W-VW));
        this.cameraY=follow(this.cameraY,clamp(this.y-110,0,H-VH));
    }
}
