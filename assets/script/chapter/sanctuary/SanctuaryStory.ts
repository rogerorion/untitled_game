import type { SettingsStorage } from '../../audio/AudioSettings';

export type Place = {x: number, y: number};
export type Speech = [string, string];
export type RecordLine = { speaker: string, text: string };
type Stop = 'porch' | 'gate';
export type Panel = 'pause' | 'bag' | 'history' | 'resume' | 'end' | '';
type Beat = { cue: string, scene: number, line?: RecordLine, duration: number, walk?: Stop };
const slot = 'untitled.sanctuary.v1';
const distance = (a: Place,b: Place) => Math.hypot(a.x-b.x,a.y-b.y);
const clamp = (n:number,a:number,b:number) => Math.min(b,Math.max(a,n));

// Each band is walkable at the actor's feet. The upper landing is the only
// route around the stone balustrade. Stay on the paved side of the grain cart.
const areas = [
    [475,448,1248,470], [480,462,1094,613], [362,606,1084,808],
    [297,653,475,800], [211,751,401,806], [395,776,1380,849],
    [1048,615,1380,650]
];
const corners: Place[] = [[1050,458],[1060,627],[1010,785],[411,695],[379,773],[1050,795]].map(([x,y])=>({x,y}));
function clear(p:Place) {
    return areas.some(([x,y,r,b])=>p.x>=x && p.x<=r && p.y>=y && p.y<=b);
}
function visible(a:Place,b:Place) {
    const samples=Math.ceil(distance(a,b)/4);
    for(let i=1;i<samples;i++)
        if(!clear({x:a.x+(b.x-a.x)*i/samples,y:a.y+(b.y-a.y)*i/samples}))return false;
    return true;
}
function route(from:Place,at:Place) {
    const targets=areas.map(([x,y,r,b])=>({x:clamp(at.x,x,r),y:clamp(at.y,y,b)}));
    const dest=targets.sort((a,b)=>distance(a,at)-distance(b,at))[0];
    if(distance(dest,at)>98)return [];
    const nodes=[from,...corners,dest], best=nodes.map(()=>Infinity), previous:number[]=[], done=new Set<number>();
    best[0]=0;
    for (;;) {
        let i=-1;
        for(let j=0;j<nodes.length;j++)if(!done.has(j)&&best[j]<(i<0?Infinity:best[i]))i=j;
        if(i===-1)return [];
        if(i===nodes.length-1){
            const steps:Place[]=[];
            while(i>0){steps.unshift(nodes[i]);i=previous[i];}
            return steps;
        }
        done.add(i);
        nodes.forEach((n,j)=>{
            const d=best[i]+distance(nodes[i],n);
            if(!done.has(j)&&d<best[j]&&visible(nodes[i],n)){best[j]=d;previous[j]=i;}
        });
    }
}

function arrange(lines:Speech[][]) {
    const list:Beat[]=[];
    const act=(scene:number,cue:string,duration:number)=>list.push({scene,cue,duration});
    const say=(scene:number,from:number,to=from)=>{
        for(let i=from;i<=to;i++){
            const [speaker,text]=lines[scene][i],cue=scene+'.'+i;
            list.push({scene,cue,duration:0,line:{speaker,text}});
        }
    };
    // The night and morning occupy the very same steps.
    act(0,'fire',2.4);say(0,0,4);act(0,'kneel',2.2);
    say(1,0,3);act(1,'cloth',1.8);say(1,4,11);act(1,'hush',1.55);
    say(1,12,20);act(1,'tree',1.65);say(1,21,24);act(1,'spark',1.3);say(1,25);
    act(1,'frost',4.5);say(1,26);act(1,'lean',3.1);
    act(2,'bell',1.7);say(2,0);act(2,'probe',4.6);act(2,'monks',2.15);
    say(2,1,5);act(2,'visor',3.1);act(2,'register',2.8);act(2,'lift',3.6);act(2,'book',1.85);
    say(2,6);act(2,'salute',3.35);say(2,7,8);act(2,'support',1.8);
    list.push({scene:2,cue:'porch',duration:0,walk:'porch'});
    act(3,'assembly',1.45);say(3,0,2);act(3,'order',1.7);say(3,3,9);
    act(3,'horses',2.65);say(3,10,11);act(3,'receipt',2.45);say(3,12,18);
    act(3,'entry',1.75);act(3,'seal',3.5);act(3,'leave',1.4);
    list.push({scene:3,cue:'gate',duration:0,walk:'gate'});
    act(3,'out',1.6);
    return list;
}

export class SanctuaryStory {
    private beats:Beat[];
    index=0;
    age=0;
    clock=0;
    auto=false;
    visible=0;
    private afterText=0;
    private path:Place[]=[];
    private resume?:Stop;
    panel:Panel='';
    offset=0;
    guide=0;
    block=0;
    steps=0;
    direction=0;
    moving=false;
    player:Place={x:821,y:552};
    exit=false;
    get current(){return this.beats[this.index];}
    get progress(){return this.current.duration?Math.min(1,this.age/this.current.duration):0;}
    get hasOrder(){return this.current.cue==='gate'||this.current.cue==='out';}
    get history(){
        const result:RecordLine[]=[];
        for(let i=0;i<=this.index;i++){
            const l=this.beats[i].line;
            if(l)result.push(i===this.index?{...l,text:l.text.slice(0,Math.floor(this.visible))}:l);
        }
        return result;
    }
    get historyCount(){
        let count=0;
        for(let i=0;i<=this.index;i++)if(this.beats[i].line)count++;
        return count;
    }
    constructor(lines:Speech[][],private storage:SettingsStorage,public porch:Place,public gate:Place) {
        this.beats=arrange(lines);
        try{
            const save=this.storage.getItem(slot);
            if(save==='gate'||save==='porch'||save==='road'){
                this.resume=save==='road'?'gate':save;
                this.panel='resume';
            }
        }catch{/* Play without persistent storage. */}
    }
    private save(value:Stop|'road'|'new'){
        try {this.storage.setItem(slot,value);} catch{console.warn('Sanctuary checkpoint unavailable');}
    }
    private go(index:number){
        this.index=index;
        this.age=this.afterText=this.visible=this.guide=0;
        this.path=[]; this.moving=false;this.direction=0;
        this.block=.18;
        const walk=this.current.walk;
        if(walk){
            this.player=walk==='gate'?{...this.porch}:{x:821,y:552};
            this.save(walk);
        }
    }
    begin(resume:boolean){
        if(this.panel!=='resume')return;
        this.panel='';
        if(resume&&this.resume)this.go(this.beats.findIndex(b=>b.walk===this.resume));
        else {this.save('new');this.go(0);}
    }
    advance(){
        if(this.panel||this.block>0)return;
        const line=this.current.line;
        if(!line)return;
        if(this.auto){this.auto=false;return;}
        if(this.visible<line.text.length){this.visible=line.text.length;this.afterText=0;}
        else this.go(this.index+1);
    }
    show(panel:Panel){
        this.panel=panel; this.offset=0; this.block=.18;
        this.moving=false;this.path=[];
    }
    target(){return this.current.walk==='porch'?this.porch:this.gate;}
    tap(at:Place){
        if(!this.current.walk||this.block>0||this.panel)return;
        const p=this.target();
        this.path=route(this.player,distance(at,p)<90?p:at);
    }
    private walk(dt:number,dx:number,dy:number){
        const p=this.player,prev={...p},speed=171*dt,mag=Math.hypot(dx,dy);
        if(mag){
            this.path=[];
            const x=p.x+speed*dx/mag,y=p.y+speed*dy/mag;
            if(clear({x,y:p.y}))p.x=x;
            if(clear({x:p.x,y}))p.y=y;
        }else if(this.path.length){
            const t=this.path[0],d=distance(p,t);
            if(d<=speed){p.x=t.x;p.y=t.y;this.path.shift();}
            else {p.x+=(t.x-p.x)*speed/d;p.y+=(t.y-p.y)*speed/d;}
        }
        const moved=distance(p,prev);
        this.steps+=moved;this.moving=moved>.01;
        if(this.moving){
            const vx=p.x-prev.x,vy=p.y-prev.y;
            this.direction=Math.abs(vx)>Math.abs(vy)?(vx<0?1:2):(vy<0?3:0);
        }
        if(distance(p,this.target())<(this.hasOrder?37:42)&&(this.hasOrder||this.age>=3.6))this.go(this.index+1);
    }
    tick(dt:number,dx:number,dy:number){
        this.block=Math.max(0,this.block-dt);
        if(this.panel)return;
        this.clock+=dt; this.age+=dt;this.guide=Math.max(0,this.guide-dt);
        const {line,duration,walk}=this.current;
        if(walk){if(!this.block)this.walk(dt,dx,dy);return;}
        if(line){
            this.visible=Math.min(line.text.length,this.visible+dt*13);
            if(this.visible>=line.text.length)this.afterText+=dt;
            if(this.auto&&this.afterText>Math.max(1.1,line.text.length*.06))this.go(this.index+1);
        }else if(this.age>=duration){
            if(this.current.cue==='out'){this.save('road');this.show('end');}
            else this.go(this.index+1);
        }
    }
}
