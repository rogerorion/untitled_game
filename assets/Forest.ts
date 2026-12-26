import type { Chapter } from './Chapter';

export const prologue=[
    "阿尔登｜阿尔登的麦田，\n已经整整七年没有好收成了。",
    "丰收祭｜可每到秋天，圣所的钟照样响。\n祭坛上的麦子，还是七年前的。",
    "守夜礼｜照旧规矩，骑士披甲跪上一夜，\n天亮就能得到土地和纹章。",
    "第七夜｜「册封暂缓一年。」今夜，\n又有人在石阶上跪了下来。"
];
export const forestLines=[
    ["枯圣林｜西栅外，磨剑声忽远忽近。\n树上挂着四季的叶子，全都干了。","十九｜每磨三下，他就停一停。\n像在听我的脚步。"],
    ["磨石｜老人把剑递了过来。\n剑锋圆得像一把木尺。","十九｜我在石阶上见过你。\n那年，你跪在我前面。","磨石｜老人笑了。他捡起另一把钝剑，\n用剑背敲了敲我的靴子。"],
    ["试剑｜第三下，他没有停。\n他用剑尖挑开了我身后的树枝。","十九｜树后面，怎么还有一座桥？"],
    ["断桥｜吊桥悬在半空。两根铁链，\n一根通往上游，一根沉进下游的雾里。"],
    ["北岸｜绞盘旁，一个披着旧斗篷的人握紧了剑。","十九｜等一下！我也守过夜！"],
    ["北链｜他退到树后，把铁链留给了我。\n链子上拴着一张纸。","北链｜纸上只写了四个字。免于征召。"],
    ["南岸｜水底的石阶一级一级露了出来。\n最末一级上，刻着许多名字。","十九｜名字旁边都有个小坑，\n正好能放下一枚铜徽。"],
    ["桥闸｜三只齿轮咬在一起。\n转动一只，旁边的也跟着动。"],
    ["桥心｜桥板落下。老人走到河心，\n把磨钝的剑扔进了水里。","十九｜水底一闪。这样的剑，\n少说也有几十把。"],
    ["渡口｜老人指了指我的胸口，\n又指了指对岸。","渡口｜我翻开那本待核册。最后一页，\n有一幅没画完的人像。"],
    ["空模｜石膏还没干透。右边肩甲上，\n有一道很深的凹痕。","十九｜老人肩上也有一道。连位置都一样。"],
    ["林尽头｜铁靴踩过落叶。一副甲从雾里走来，\n举剑的姿势和老人一模一样。","十九｜它没低头。"],
    ["无血｜剑口崩掉一块。\n里面露出白色的石膏。","十九｜我把耳朵贴上去，\n等了很久。什么都没听见。"],
    ["炉火｜山那边，炉火亮了。\n桥上，老人朝我挥了挥手。","十九｜我也抬起手。这回，没等谁点头。"],
    ["界石｜从此往西，\n入堡者先量肩宽，再报姓名。"],
    ["旧营地｜六床铺盖，七个枕头。\n多的那个，拿来垫膝盖了。"],
    ["石碑背面｜有人在石碑背面刻了一把剑。\n剑尖朝下，长出两片小叶子。"]
];
export const sites=[
    [1300,203],[1130,208],[1104,222],[767,205],[869,110],[791,98],[833,319],
    [767,205],[674,205],[565,237],[444,119],[274,217],[268,210],[86,151],
    [1220,110],[992,318],[490,306]
];
const tasks=['入林','循声找磨石','掀开枝条','查看吊桥','去北岸绞盘','解开北链','下南岸石阶',
    '转动桥闸','走到桥心','跟上老人','查看石膏像','走入林间空地','查看破甲','登上西坡'];
const duels=[
    {name:'钝剑',step:1,hp:3,tip:'侧闪躲开钝剑，等青光再出剑'},
    {name:'守链人',step:4,hp:4,tip:'突刺后留意横扫，青光时反击'},
    {name:'空甲',step:11,hp:6,tip:'半血后连击，等青光再出剑'}
];

export class Forest {
    step=0;
    seen=new Set<number>();
    north=false; south=false; lowered=false;
    gears=[1,0,1]; choice=1; turns=0;
    battle=false; wins=0; health=0; chain=false; sweep=false;
    delay=0; round=0;
    remains=[268,210];
    get duel(){return duels[this.wins]}
    get goal(){return this.step===12?this.remains:sites[this.step]}
    get area(){return this.step<3?'枯圣林':this.step<=7?'双链河':this.step<11?'旧渡口':'林尽头'}
    get objective(){
        if(this.battle)return this.duel.name+'   '+this.health+' / '+this.duel.hp;
        return tasks[this.step]
    }
    get routes(){
        return this.step===4||this.step===6?[4,6].filter(i=>i===4?!this.north:!this.south):[];
    }
    near(x:number,y:number){
        return [...this.routes,14,15,16].find(i=>!this.seen.has(i)&&Math.hypot(x-sites[i][0],y-sites[i][1])<27)
    }
    turn(){
        this.turns++;
        // Each neighbor rotates one quarter turn opposite the selected cog.
        this.gears=this.gears.map((v,i)=>(v+(i===this.choice?1:Math.abs(i-this.choice)===1?3:0))%4);
        this.lowered=this.gears.every(v=>v===0);
        if(this.lowered)this.step=8;
    }
    next(a:Chapter){
        if(this.duel?.step===this.step){a.startFight(false);return}
        if(this.step===5||this.step===6){
            if(this.step===5)this.north=true;
            else this.south=true;
            this.step=!this.north?4:!this.south?6:7;
            a.sound.pickup();a.say(this.step===7?'两条铁链松开了':'一条铁链松开了');
        }else if(this.step===7){a.mode='gears'}
        else if(this.step===13){a.mode='end';a.sound.bell()}
        else this.step++;
    }
    start(a:Chapter){
        const [x,y]=this.goal;
        a.stop();a.x=x+53;a.y=y;a.ex=x;a.ey=y;a.face=1;
        a.hp=3;a.stamina=100;a.invuln=a.hurt=a.attack=a.dash=a.timer=0;
        a.mode='play';a.enemy='approach';a.angle=0;this.health=this.duel.hp;
        this.battle=true;this.chain=false;this.round=0;
    }
    get enraged(){return this.wins===2&&this.health<=3}
    get combo(){return this.enraged||this.wins===1&&this.round%2===0}
    get hint(){
        if(this.chain)return this.sweep?'第二击  ·  横扫':'第二击  ·  再闪一次';
        if(this.combo)return '连击  ·  先闪两次再还手';
        return this.duel.tip
    }
    private telegraph(a:Chapter,chain:boolean){
        this.chain=chain;
        this.sweep=chain?this.wins===1||this.round%2===0:this.wins===2&&!this.enraged&&this.round%2===0;
        this.delay=chain?.48:this.wins===0?.78:this.wins===1?.66:.58;
        a.angle=Math.atan2(a.y-a.ey,a.x-a.ex);
        a.enemy='windup';a.timer=this.delay;
        a.sound.tone(chain?354:171,.29,.095,88);
    }
    fight(a:Chapter,dt:number){
        const x=a.x-a.ex,y=a.y-a.ey,d=Math.hypot(x,y)||.01;
        const move=(u:number,v:number)=>{
            if(a.can(a.ex+u,a.ey+v)){a.ex+=u;a.ey+=v}
        };
        a.timer-=dt;
        if(a.striking&&d<39){
            a.hit=true;
            if(a.enemy==='recover'){
                a.impact();
                a.stamina=Math.min(100,a.stamina+19);
                if(--this.health===0){
                    this.remains=[a.ex,a.ey];this.wins++;this.battle=false;this.step++;
                    a.enemy='down';a.stop();a.sound.tone(87,.5,.15,36,.07);
                    a.say(['老人收剑了','北链无人看守了','甲片碎了一地'][this.wins-1]);return
                }
                a.enemy='stagger';a.timer=.52;
                if(this.wins===2&&this.health===3)a.sound.bell();
            }else a.sound.tone(1140,.17,.075,660);
        }
        if(a.enemy==='approach'){
            a.angle=Math.atan2(y,x);
            if(d<=32){this.round++;this.telegraph(a,false)}
            else move(x/d*dt*62,y/d*dt*62);
        }else if(a.enemy==='windup'&&a.timer<=0){
            a.enemy='lunge';a.timer=.18;a.sound.tone(580,.23,.07,73);
        }else if(a.enemy==='lunge'){
            const u=Math.cos(a.angle),v=Math.sin(a.angle);
            if(!this.sweep)move(u*dt*118,v*dt*118);
            const danger=this.sweep?d<46:x*u+y*v>=-4&&x*u+y*v<=39&&Math.abs(x*v-y*u)<13;
            if(danger&&a.invuln<=0){
                a.hp--;a.hurt=.23;a.invuln=.62;a.sound.tone(138,.32,.12,40,0,'sawtooth');
                if(!a.hp){a.mode='death';a.stop();return}
            }
            if(a.timer<=0){
                if(this.combo&&!this.chain)this.telegraph(a,true);
                else {a.enemy='recover';a.timer=this.enraged?.82:1.05;this.chain=false}
            }
        }else if(a.timer<=0)a.enemy='approach';
    }
}
