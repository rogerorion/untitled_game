import { _decorator, AudioSource, Color, Component, Graphics, Node, Sprite } from 'cc';
import { JourneyAssets } from '../../resource/JourneyAssets';
import { Place, SanctuaryStory } from '../../chapter/sanctuary/SanctuaryStory';
import { IdleCycle, watchCycles } from './IdleCycle';
const {ccclass,property}=_decorator;
const unit=(k:number)=>Math.max(0,Math.min(1,k));
const smooth=(k:number)=>unit(k)**2*(3-2*unit(k));
const mix=(a:number,b:number,k:number)=>a+(b-a)*k;
const frames=(k:number,n=12)=>Math.floor(unit(k)*(n-1));
const rgb=(s:string)=>new Color().fromHEX(s);
const px=(n:Node)=>({x:n.position.x+768,y:512-n.position.y});

// The standing pose has authored holds. Kneeling and other scripted actions
// still use the original twelve-column cycles.
export interface StandingCycle {
    milliseconds:number;
    frames:{end:number;col:number;row:number}[];
    crop:[number,number];
    walkMilliseconds:number;
}

@ccclass('SanctuaryStage')
export class SanctuaryStage extends Component {
    @property(Sprite) terrain!:Sprite;
    @property(Node) objects!:Node;
    @property(Graphics) glow!:Graphics;
    @property(Graphics) shadows!:Graphics;
    @property(Graphics) air!:Graphics;
    @property(Node) porch!:Node;
    @property(Node) gate!:Node;
    @property(AudioSource) chant!:AudioSource;
    @property(AudioSource) foley!:AudioSource;
    private pool=new Map<string,Sprite>();
    private positions=new Map<string,Place>();
    private assets!:JourneyAssets;
    private cx=793;
    private cy=425;
    private zoom=1;
    private light=new Color();
    private drawList:Node[]=[];
    private lastOrder='';
    private readonly idles = {
        hero: new IdleCycle(3.286), recruit: new IdleCycle(2.804), veteran: new IdleCycle(3.33),
        clerk: new IdleCycle(2.982), cantor: new IdleCycle(4.276),
        monk: new IdleCycle(4.117), novice: new IdleCycle(3.755),
    };
    private readonly guards = watchCycles();
    private standing!:StandingCycle;
    init(assets:JourneyAssets,standing:StandingCycle){
        this.assets=assets;
        this.standing=standing;
        for(const n of this.objects.children){
            this.pool.set(n.name,n.getComponent(Sprite)!);
            const p=px(n);p.y+=41;this.positions.set(n.name,p);
        }
    }
    private stand(x:number,y:number,time:number){
        const {milliseconds,frames}=this.standing;
        const phase=time*1000%milliseconds;
        const {col,row}=frames.find(frame=>phase<frame.end)!;
        this.figure('Nineteen',x,y,row,col);
    }
    // Start in the passing pose from the approved walk. Contacts are at 6 and 0.
    walkFrame(seconds:number){
        return (3+Math.floor(seconds*1000*12/this.standing.walkMilliseconds))%12;
    }
    get destinations(){return [px(this.porch),px(this.gate)];}
    fromScreen(x:number,y:number){return {x:this.cx+x/this.zoom,y:this.cy-y/this.zoom};}
    private camera(x:number,y:number,z:number,dt:number){
        const k=dt?1-Math.exp(-dt*5):1;
        this.zoom=mix(this.zoom,z,k);
        const w=640/this.zoom,h=360/this.zoom;
        this.cx=Math.max(w,Math.min(1536-w,mix(this.cx,x,k)));
        this.cy=Math.max(h,Math.min(1024-h,mix(this.cy,y,k)));
        this.node.setScale(this.zoom,this.zoom,1);
        this.node.setPosition((768-this.cx)*this.zoom,(this.cy-512)*this.zoom,0);
    }
    private figure(name:string,x:number,y:number,row:number,col:number,shade=true,sheet='cast'){
        const s=this.pool.get(name)!;
        const pair=row===-1,cart=row===-2;
        const w=pair?176:cart?342:128,h=cart?162:128;
        const f=pair?this.assets.frame('sanctuary/rite',col%12*w,Math.floor(col/12)*h,w,h):
            cart?this.assets.frame('sanctuary/cart',col%6*w,Math.floor(col/6)*h,w,h):
            row>=31?this.assets.frame('sanctuary/travel',col*w,(row-31)*h,w,h):
            this.assets.frame('sanctuary/'+sheet,col*w,row*h,w,h);
        if(s.spriteFrame!==f)s.spriteFrame=f;
        s.color=this.light;
        const n=s.node;
        n.active=true;
        n.setPosition(Math.round(x-768+(pair?32:0)),Math.round(512-y+(cart?76:41)),0);
        this.drawList.push(n);
        if(shade){
            const g=this.shadows;
            g.ellipse(x-768+(pair?18:0),512-y,cart?145:pair?44:24,cart?12:6);
            g.fill();
        }
    }
    private fire(t:number,night:number,spark:boolean){
        const g=this.glow;g.clear();
        const rect=(x:number,y:number,w:number,h:number,c:string)=>{
            g.fillColor=rgb(c);g.rect(x-768,512-y,w,h);g.fill();
        };
        for(const [x,y,r] of [[813,368,125],[1283,355,42],[1470,354,40],[240,576,44],[132,685,40],[775,346,25],[851,346,25]]){
            const fade=(.30+.7*night)*(.93+.07*Math.sin(t*7.7+x));
            for(let i=10;i>0;i--){
                g.fillColor=new Color(255,137,40,Math.round(fade*(12-i)*2));
                g.ellipse(x-768,512-y,r*i/10,r*i/10);g.fill();
            }
            if(r<80)rect(x-2,y+3,4,8,'#ffe1a5');
        }
        for(let j=0;j<11;j++){
            const h=Math.round((11+Math.sin(t*7+j)*5+Math.sin(t*13+j*3)*6)*(1-Math.abs(j-5)/9));
            for(let i=0;i<h;i+=2){
                const u=797+j*3+Math.round(Math.sin(t*8+i/4+j*.3)*i*.18);
                rect(u,371-i*1.75,4,4,i>h*.67?'#ed7325':i<5?'#fff1a0':'#ffb633');
            }
        }
        for(let i=0;i<(spark?35:10);i++){
            const u=(t*.5+i*.273)%1;
            rect(814+Math.sin(i+t*2)*(11+u*16),357-u*(spark?85:47),2,2,'#ffbc6d');
        }
    }
    render(a:SanctuaryStory,dt:number,walkCol=3){
        const {scene,cue,line,walk}=a.current,t=a.clock,k=a.progress,e=smooth(k),age=a.age;
        const i=line?Number(cue.split('.')[1]):-1;
        let dusk=scene<2?1:0;
        if(cue==='frost')dusk=1-.64*e;
        else if(cue==='lean'||(scene===1&&i===26))dusk=.36;
        else if(cue==='bell')dusk=.36-.19*e;
        else if(scene===2&&i===0)dusk=.17*(1-unit(age/6));
        this.terrain.color=new Color(245-143*dusk,242-125*dusk,244-79*dusk,255);
        this.light=new Color(255-46*dusk,255-71*dusk,255-40*dusk,255);
        const idle=this.idles,step=Math.floor(t*11)%12;
        const f=this.figure.bind(this);
        this.drawList.length=0;
        const sh=this.shadows;sh.clear();sh.fillColor=rgb('#1a101c70');
        const sitting=scene<=1&&cue!=='bell';
        const onRoad=walk==='porch'||scene===3;
        const up=onRoad||cue==='support'||(scene===2&&i>=7);
        const after=scene===3&&(i>=10||['horses','receipt','entry','seal','leave','gate','out'].includes(cue));
        const cart=scene===3;
        if(cart)f('Coach',1240,770,-2,Math.floor(t*3)%12);
        f('Desk',1320,409,27,0,false);
        if(scene===3)f('Edict',1156,402,28,0,false);
        if(!onRoad)f('Cantor',899,443,12,idle.cantor.frame(t));
        for(let j=0;j<10;j++){
            const name='Watch'+j,home=this.positions.get(name)!;
            const shift=(scene===2&&cue==='bell')?smooth((k-j*.044)*2):scene>=2?1:0;
            const scatter=up?1:scene===2?unit((a.clock-this.dawnTime)/21):0;
            const left=j<5, x=mix(home.x,left?443+j*57:923+(j-5)*63,scatter);
            const y=mix(home.y,scene===3?540+(j%2)*34:709+j%2*48,scatter);
            if(onRoad&&(left||j===9||after))continue;
            const cycle=this.guards[j], col=cycle.frame(t,true);
            const standing=shift>.62, variant=j%2;
            // The bell determines when everyone rises. Do not insert a gesture
            // across that transition or while the ranks are dispersing.
            if(cycle.gesture && (scene<2 || onRoad)){
                const row=(cycle.gesture-1)*4+(standing?0:2)+variant;
                f(name,x,y,row,col,true,'watch');
            }else f(name,x,y,standing?14+variant*2:24+variant,col);
        }
        if(scene<2)this.dawnTime=t;
        if(!onRoad){
            const scribeDown=scene===2&&(['visor','register','lift','book','salute','support'].includes(cue)||i>=4);
            const b=scribeDown?(i===4?smooth(age/.8):1):0;
            f('Scribe',mix(682,716,b),mix(467,542,b),cue==='register'?21:4,cue==='register'?frames(k):idle.clerk.frame(t));
            const lift=cue==='lift';
            const gone=up||cue==='book'||cue==='salute'||(scene===2&&i===6);
            const monks=scene===2&&!gone&&!lift&&(cue==='monks'||cue==='visor'||cue==='register'||i>0);
            if(monks){
                const approach=cue==='monks'?e:1;
                f('HeadMonk',mix(613,766,approach),mix(490,530,approach),approach<1?7:6,approach<1?step:idle.monk.frame(t));
                f('FootMonk',mix(560,728,approach),mix(636,566,approach),approach<1?9:8,approach<1?(step+5)%12:idle.novice.frame(t));
            }
            const special=cue==='probe'||monks;
            if(special){
                const frame=cue==='probe'?frames(k,12):cue==='visor'?12+frames(k,36):cue==='register'?47:12;
                f('Rite',774,552,-1,frame);
            }else if(cue==='salute'||up){
                f('Bow',780,552,-1,cue==='salute'?48+frames(k,24):71);
            }else{
                if(lift){
                    f('Rite',774-338*e,552+198*e,-1,72+step);
                    if(k>.12)f('Roll',760,536+29*smooth((k-.12)*4),26,0,false);
                }else if(!gone){
                    // The first nudge gets an apology. The second gets no answer.
                    const lean=cue==='lean'?smooth((k-.22)*1.6):
                        i===26&&scene===1?1-smooth(age/.65):
                        cue==='frost'?smooth((k-.63)*3):scene===2?1:0;
                    const head=scene===2?0:idle.recruit.frame(t);
                    f('Recruit',774+lean*13,552+lean*3,lean>.45?20:19,head);
                }
                if(cue==='book'&&k<.48)f('Roll',760,565-29*e,26,0,false);
                let row=18,col=idle.hero.frame(t),x=822,y=552;
                if(scene===0&&cue!=='kneel'){row=0;x=835;y=661;}
                if(cue==='kneel'){row=k<.61?33:23;col=k<.61?this.walkFrame(age):frames((k-.61)/.39);x=mix(835,822,e);y=mix(661,552,smooth(k/.61));}
                if(cue==='cloth'){row=22;col=frames(k);}
                if(cue==='book'){x=mix(822,783,Math.sin(k*Math.PI));row=29;col=frames(k);}
                if(cue==='lean')y+=smooth((k-.64)*3)*4;
                if(cue==='bell'||(scene===2&&i===0))y+=4;
                if(row===0)this.stand(x,y,t);
                else f('Nineteen',x,y,row,col);
            }
            if(!up&&cue!=='salute'){
                const approach=scene===2&&cue==='book'?e:scene===2&&i===6?1:0;
                const approaching=approach>0&&approach<1;
                f('Veteran',mix(927,777,approach),mix(613,558,approach),approaching?11:10,approaching?step:idle.veteran.frame(t));
            }
        }else{
            const path=unit(age/3.6),end=walk==='porch'?path:1;
            const leaving=cue==='horses'?e:after?1:0;
            const vx=leaving?mix(1120,1088,leaving):mix(780,1120,smooth(end));
            const vy=mix(mix(552,461,smooth(end*2.1)),731,leaving);
            const walking=end<1||cue==='horses';
            f('Veteran',vx,vy,walking?11:10,walking?step:idle.veteran.frame(t));
            f('Scribe',1294,456,cue==='entry'?21:4,cue==='entry'?frames(k):idle.clerk.frame(t));
            const holding=['order','seal','receipt'].includes(cue);
            const {x,y}=a.player;
            if(cue==='out')f('Nineteen',mix(x,125,e),mix(y,837,e),31,this.walkFrame(age));
            else if(holding)f('Nineteen',x,y,30,idle.hero.frame(t));
            else if(a.moving)f('Nineteen',x,y,a.direction?30+a.direction:1,walkCol);
            else if(a.direction)f('Nineteen',x,y,30+a.direction,12);
            else this.stand(x,y,t);
        }
        for(const s of this.pool.values())if(!this.drawList.includes(s.node))s.node.active=false;
        this.drawList.sort((p,q)=>q.position.y-p.position.y);
        const order=this.drawList.map(n=>n.name).join(',');
        if(this.lastOrder!==order){
            this.drawList.forEach((n,j)=>n.setSiblingIndex(j));this.lastOrder=order;
        }
        this.fire(t,dusk,cue==='spark');
        const air=this.air;air.clear();
        if(!sitting||cue==='frost'||cue==='lean'||i===26){
            air.fillColor=new Color(234,244,255,Math.round((cue==='frost'?e:1)*91));
            for(let j=0;j<85;j++)air.rect((j*93)%584-278,32-(j%7)*17,2+(j%6),1);
            air.fill();
        }
        if(walk&&a.guide>0){
            const p=a.target();air.strokeColor=rgb('#ffe6a1');air.lineWidth=2;
            air.ellipse(p.x-768,512-p.y,22+3*Math.sin(t*5),8);air.stroke();
        }
        let x=795,y=546,z=2.9;
        if(scene===0){x=812;y=cue==='fire'?379+80*e:547;z=cue==='fire'?1.05+e*.38:1.44;}
        if(scene===1&&cue==='tree'){x=797+215*Math.sin(k*Math.PI);y=546-302*Math.sin(k*Math.PI);z=1.75;}
        if(scene===2){
            if(cue==='bell'||cue==='monks')z=2.12;
            if(['probe','register','visor'].includes(cue))z=4.35;
            if(cue==='lift')z=2.18;
            if(cue==='support')z=2.9-1.9*e;
        }
        if(scene===3){x=1245;y=455;z=2.12;
            if(cue==='horses'){x=1174;y=617;z=1.6;}
            if(['receipt','seal','entry'].includes(cue))z=2.8;
        }
        if(walk||cue==='out'){x=a.player.x;y=a.player.y;z=1;}
        if(line)y+=75/z;
        this.camera(x,y,z,dt);
    }
    private dawnTime=0;
}
