import { forestActors, gearView } from './ForestView';
import { PrologueView } from './PrologueView';
import { ForestMap } from './ForestMap';
import { landmarks, trials } from './Street';
import { Chapter, goals, axis, dist, direction, relics } from './Chapter';
import { Art, box, clamp, light, shadow, surface, VW, VH, Prop } from './PilgrimMap';
const cream='#fff0c2', gold='#ffd072', dark='#261722', border='#68372a', pale='#fff6dd';
const S=3;
export class VigilView extends Chapter {
    screen=surface(VW*S,VH*S);
    private opening=new PrologueView();
    constructor(art:Art){super(art);this.screen.scale(S,S)}
    text(str:string,x:number,y:number,size=8,color=cream,align:CanvasTextAlign='center',bold=false) {
        const c=this.screen;
        c.font=(bold?'bold ':'')+size+'px "Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif';
        c.textAlign=align;c.textBaseline='middle';c.fillStyle=dark;c.fillText(str,x,y+.6);
        c.fillStyle=color;c.fillText(str,x,y);
    }
    panel(x:number,y:number,w:number,h:number,tint='#321e23f5',trim='#df9951'){
        const c=this.screen;
        box(c,x+2,y+2,w-4,h+1,'#2c122067');box(c,x+2,y,w-4,h,dark);box(c,x,y+2,w,h-4,dark);
        box(c,x+2,y+1,w-4,h-2,trim);box(c,x+1,y+2,w-2,h-4,trim);
        box(c,x+2,y+2,w-4,h-4,tint);
        for(const a of [x+2,x+w-4])for(const b of [y+2,y+h-4])box(c,a,b,2,2,'#ffe89c');
    }
    jewel(x:number,y:number,r=3,col=gold,c=this.screen){
        for(let i=-r;i<=r;i++)box(c,x+i,y-r+Math.abs(i),1,1+2*(r-Math.abs(i)),col);
        box(c,x-1,y-1,2,1,cream);
    }
    button(x:number,y:number,w:number,label:string){
        this.panel(x-w/2,y-10,w,21,'#963525',gold);
        box(this.screen,x-w/2+3,y-7,w-6,2,'#d85c34');box(this.screen,x-w/2+3,y+7,w-6,1,'#581c27');
        this.text(label,x,y+.5,9,pale,'center',true);
        this.jewel(x-w/2+8,y,2);this.jewel(x+w/2-9,y,2);
    }
    item(i:number,x:number,y:number,s=16){
        const c=this.screen;
        if(i===4){
            c.drawImage(this.art.icons,64,80,16,16,x-s/2,y-s/2,s,s);
            this.jewel(x+5,y+4,4,'#b83424');
        }else if(i===3){
            this.jewel(x,y,9,border);this.jewel(x,y,8,'#f09c42');this.jewel(x,y,6,'#ad5624');
            this.text('Ⅶ',x,y,7,cream);
        }else if(i===2){
            for(let j=0;j<3;j++){
                const a=x+4*j-4,b=y+2-Math.sin(j*2)*2;box(c,a,b-4,1,10,'#b97931');
                for(let h=0;h<3;h++){box(c,a-2,b-h*2,2,2,'#f5ae38');box(c,a+1,b-h*2-1,2,2,'#ffdc5a')}
                box(c,a,b-7,1,3,cream);
            }
        }else c.drawImage(this.art.icons,i?64:32,80,16,16,x-s/2,y-s/2,s,s);
    }
    actor(key:string,x:number,y:number,dir:number,frame=0,strip=false){
        const c=this.world;
        x=Math.round(x);y=Math.round(y);shadow(c,x,y,8,3);
        c.drawImage(this.art[key],frame*32,strip?0:dir*32,32,32,x-16,y-23,32,32);
    }
    player(){
        const c=this.world;
        c.save();
        if(this.invuln>0&&Math.floor(this.t*14)%2===0)c.globalAlpha=.58;
        const frame=this.moving?Math.floor(this.stride)%4:Math.floor(this.t*2)%2*2;
        if(this.mode==='death')this.actor('fallen',this.x,this.y,0,3,true);
        else if(this.attack>0){
            const n=clamp(Math.floor((.34-this.attack)*12),0,3);
            if(this.face===1)this.actor('strike',this.x,this.y,0,n,true);
            else this.actor('knight',this.x,this.y,this.face,12+n);
            const [a,b]=axis[this.face];const r=Math.atan2(b,a);
            c.strokeStyle='#eaffffc9';c.lineWidth=1.4;
            c.beginPath();c.arc(this.x,this.y-7,13+n*3,r-1.45+n*.45,r-.45+n*.55);c.stroke();
        }else if(this.face===1)this.actor('walk',this.x,this.y,0,frame,true);
        else this.actor('knight',this.x,this.y,this.face,frame);
        c.restore();
        if(this.dash>0)for(let j=0;j<6;j++)box(c,this.x-this.dx*j*4-2,this.y-this.dy*j*4-j%3,3,1,cream);
    }
    fork(x:number,y:number,a:number) {
        const c=this.world;
        c.save();c.translate(Math.round(x),Math.round(y-6));c.rotate(a);
        box(c,3,-1,15,2,'#673229');box(c,3,-1,14,1,'#e59651');
        box(c,16,-3,2,7,'#823531');
        for(let i=-3;i<=3;i+=3)box(c,17,i,i===3?3:6,1,'#aa4933');
        c.restore();
    }
    villagers(actors:Prop[]){
        const s=this.street!,c=this.world,t=this.t;
        // Objects change as the player uncovers the story.
        if(s.battle){
            const {x,y,radius}=s.trial;
            for(let i=0;i<64;i++){
                const u=i*Math.PI/32;
                box(c,x+radius*Math.cos(u),y+radius*Math.sin(u),2,2,'#7a382ba1')
            }
        }
        for(const [x,y] of [[539,154],[550,166],[537,173],[568,149]]){
            shadow(c,x,y,9);
            const h=s.marks<2?14:6;
            box(c,x-7,y-h,14,h,dark);box(c,x-6,y-h+1,12,h-2,'#c38646');
            box(c,x-4,y-h-3,8,5,border);box(c,x-5,y-h-4,10,3,'#ffe3a3');box(c,x-4,y-h+2,3,h-4,'#efb858');
            for(let j=1;j<=5;j++)box(c,x+j*3,y-j%2*3+1,2,1,cream)
        }
        if(s.step>10||s.step===10&&this.mode==='talk'){
            for(let i=0;i<7;i++)for(const d of [0,6]){
                const x=394+i*16+d,y=280+(i%3)*4;
                box(c,x,y,5,i===6?7:10,dark);box(c,x+1,y+1,3,i===6?5:8,'#c7833b');box(c,x,y+2,5,2,gold)
            }
        }
        if(s.step>=14){
            for(const x of [162,172])c.drawImage(this.art.icons,64,80,16,16,x-8,144,16,16);
            light(c,173,144,26,'#ffe197b0');
        }
        if(s.step===11&&this.mode==='talk'&&this.line===0){
            this.actor('clerk',277,228,0,0,true);
            light(c,275,209,22,'#ffbd42ce')
        }
        for(let i=0;i<3;i++){
            if(i===2&&s.step===11&&this.mode==='talk'&&this.line===0)continue;
            const trial=trials[i],active=s.battle&&s.marks===i;
            const [x,y]=s.remains[i]??(active?[this.ex,this.ey]:[trial.x,trial.y]);
            actors.push({x,y,draw:()=>{
                if(i<s.marks){
                    this.actor('defeat',x,y,0,3,true);
                    if(i===2&&s.step<14)c.drawImage(this.art.icons,64,80,16,16,x+6,y-9,16,16);
                    return;
                }
                const a=active?this.angle:0;
                const weak=active&&(this.enemy==='recover'||this.enemy==='stagger');
                const lift=active&&this.enemy==='windup';
                const pose=lift?(i===0?-1.2:1.05):weak?1.3:a;
                this.actor(['man','villager','clerk'][i],x,y+(weak?3:0),direction(Math.cos(a),Math.sin(a)),i===0&&active&&this.enemy==='approach'?Math.floor(t*10)%4:0,i!==0);
                if(i===1)this.fork(x,y,pose);
                else{
                    c.save();c.translate(x,y-6);c.rotate(i===0&&active&&this.enemy==='lunge'?a+this.timer*28:pose);
                    box(c,2,-1,17,3,'#64362a');box(c,3,-1,16,1,gold);
                    if(i===0){box(c,16,-3,4,11,dark);box(c,17,-2,2,9,'#b2abb0')}
                    else{box(c,8,-4,2,9,gold);box(c,10,-1,10,2,pale);if(!weak){box(c,6,-7,5,13,dark);box(c,7,-6,3,11,'#8a8290')}}
                    c.restore()
                }
                if(active)for(let j=0;j<trial.hp;j++){
                    box(c,x-trial.hp*4+j*8,y-27,8,4,dark);if(j<s.health)box(c,x-trial.hp*4+j*8+1,y-26,6,2,'#ff7251')
                }
            }})
        }
        for(const i of [16,17,18,3,4]){
            if(i>=16?s.seen.has(i):!([3,4].includes(s.step)&&!s.search.has(i)&&i!==s.step))continue;
            const [x,y]=landmarks[i];this.jewel(x,y-14+Math.sin(t*3),4,dark,c);this.jewel(x,y-14+Math.sin(t*3),3,i>=16?'#85e7df':gold,c)
        }
        if(s.step<6){box(c,677,56,28,5,dark);box(c,678,57,26,3,gold)}
        else{box(c,681,49,20,27,'#281525');box(c,684,73,14,3,gold)}
    }
    scene(){
        const shake=this.hitStop>0?1.6:this.hurt>0?this.hurt*8:0;
        const c=this.world,t=this.t,X=Math.round(this.cameraX+shake*Math.sin(t*95)),Y=Math.round(this.cameraY+shake*Math.cos(t*82));
        c.save();c.translate(-X,-Y);c.drawImage(this.map.floor.canvas,0,0);
        if(this.map instanceof ForestMap)this.map.river(t);
        if(this.path.length)for(let j=0;j<this.path.length;j+=2)box(c,this.path[j][0]-1,this.path[j][1]-1,2,2,'#ffffffc7');
        if(this.street?.battle&&this.enemy==='windup'&&this.street.marks===0){
            c.save();c.translate(this.ex,this.ey);c.fillStyle='#f3402d65';c.strokeStyle='#fff3b3';
            c.beginPath();c.arc(0,0,43,0,Math.PI*2);c.fill();c.beginPath();c.arc(0,0,43*(1-this.timer/.88),0,Math.PI*2);c.stroke();c.restore()
        }else if(this.enemy==='windup'&&!this.forest){
            c.save();c.translate(this.ex,this.ey);c.rotate(this.angle);
            const reach=this.street?(this.street.marks===1?70:60):43;
            const delay=this.street?(this.street.chain ? .38:this.street.trial.delay):.84;
            box(c,0,-11,reach,23,'#ef352676');box(c,0,-11,reach,1,'#c51c29');box(c,0,11,reach,1,'#c51c29');
            box(c,0,-1,reach*(1-this.timer/delay),2,'#fff6bf');c.restore();
        }
        const actors:Prop[]=this.map.props.filter(p=>p.x>X-64&&p.x<X+VW+64&&p.y>=Y&&p.y<Y+VH+100);
        const actor=(x:number,y:number,draw:()=>void)=>actors.push({x,y,draw});
        if(this.mode!=='title')actor(this.x,this.y,()=>this.player());
        if(this.forest)forestActors(this,actors);
        else if(this.street)this.villagers(actors);
        else{
        actor(1098,188,()=>{this.actor('youth',1098,188,0,this.stage>=2?3:1,true);if(this.stage>=2)c.drawImage(this.art.icons,0,32,16,16,1090,173,16,16)});
        if(this.stage>=2)actor(1220,143,()=>this.actor('scribe',1220,143,0,0));
        actor(622,201,()=>{this.actor('peasant',622,201,0,0,true);box(c,616,188,11,2,'#dfd3b5');if(this.stage<=3)box(c,629,193,4,3,gold)});
        if(this.stage===5||this.stage===4&&this.mode==='talk'&&!this.note)actor(this.ex,this.ey,()=>{
            this.actor('man',this.ex,this.ey,direction(Math.cos(this.angle),Math.sin(this.angle)),this.enemy==='approach'?Math.floor(t*10)%4:0);
            this.fork(this.ex,this.ey,this.enemy==='windup'?1.2:this.angle);
            if(this.enemy==='windup'){box(c,this.ex-1,this.ey-29,3,6,'#ca2029');box(c,this.ex-1,this.ey-22,3,2,'#ca2029')}
        });
        if(this.stage>=6)actor(this.ex,this.ey,()=>{
            this.actor('defeat',this.ex,this.ey,0,3,true);
            if(this.stage===6){this.jewel(this.badgeX,this.badgeY-5+Math.sin(t*4),4,'#e57b30',c);light(c,this.badgeX,this.badgeY-4,15,'#ffda63af')}
        });
        if(this.stage===7)for(let j=0;j<3;j++){
            const rise=this.mode==='play'?0:clamp((this.elapsed-j*.5)*4,0,1);
            const x=147+j*24,y=174+(j%2)*27+j*7;
            actor(x,y,()=>{
                if(!rise){this.actor('defeat',x,y,0,0,true);return}
                c.save();c.beginPath();c.rect(x-14,y-23,28,26);c.clip();c.translate(0,Math.round(11*(1-rise)));
                if(j===1)this.actor('villager',x,y,0,0,true);
                else if(j===2)this.actor('clerk',x,y,0,0,true);
                else this.actor('man',x,y,2,0);
                c.restore();
                if(this.elapsed>j*.5+.72)this.fork(x,y,-.7)
            })
        }
        }
        actors.sort((a,b)=>a.y-b.y).forEach(a=>a.draw());
        if(this.map instanceof ForestMap)this.map.atmosphere(t);
        else this.map.festival(t);
        for(const [x,y] of this.map.fires){
            const h=Math.round(8+2*Math.sin(t*13+x));box(c,x-4,y-h+4,8,h,'#e74916');box(c,x-2,y-h,4,h+3,'#ffad16');
            box(c,x-1,y-3,3,6,'#fff9a0');light(c,x,y,24+Math.sin(t*9)*2,'#ffb42f95')
        }
        if(this.mode==='play'&&!this.fighting){
            const [a,b]=this.goal;
            const x=Math.round(clamp(a,X+11,X+372)),y=Math.round(clamp(b-31,Y+44,Y+174)+Math.sin(t*4)*2);
            light(c,x,y,12,'#ffe444b8');this.jewel(x,y,6,dark,c);this.jewel(x,y,5,'#ffb51e',c);this.jewel(x,y,2,'#fffce1',c);
        }
        if(this.spark>0){
            for(let j=0;j<12;j++){
                const r=4+(.23-this.spark)*(j%3?82:108);
                box(c,this.sparkX+r*Math.cos(j*2.4),this.sparkY+.8*r*Math.sin(j*2.4),this.spark>.12?3:2,1,j%2?cream:gold)
            }
        }
        if(this.stage===6&&this.elapsed<.4){
            for(let j=0;j<10;j++){
                const a=j*2.4,r=5+this.elapsed*54;
                box(c,this.ex+r*Math.cos(a),this.ey-9+r*Math.sin(a),2,2,j%2?'#fff8d0':'#e8932d');
            }
        }
        c.restore();
        for(let j=0;j<26;j++){
            const x=(j*79+t*(6+j%7))%VW,y=(j*61+t*(6+j%3)+Math.sin(j+t)*3)%VH;
            box(c,x,y,2,1,j%2?'#ffe896b0':'#cd5c2799')
        }
        if(this.hurt>0)box(c,0,0,VW,VH,'#e4312845');
        this.screen.drawImage(c.canvas,0,0);
    }
    top(){
        const c=this.screen;
        this.panel(6,6,94,26);
        c.drawImage(this.art.knight,6,4,20,20,9,8,22,22);
        for(let i=0;i<3;i++){box(c,33+i*21,12,20,6,'#1e1119');if(this.hp>i){box(c,34+i*21,13,18,4,'#c73d3a');box(c,34+i*21,13,18,1,'#ff9b62')}}
        box(c,33,20,62,5,'#150e18');box(c,34,21,.6*this.stamina,3,'#66c990');box(c,34,21,.6*this.stamina,1,'#b2eda2');
        this.panel(316-100,6,110,22);
        this.jewel(226,16);this.text(this.forest?.objective??this.street?.objective??goals[this.stage],234,17,8,cream,'left');
        for(let x of [330,356])this.panel(x,6,22,22);
        for(let x of [338,343])box(c,x,13,2,8,gold);
        this.volumeIcon();
        this.text(this.area,108,19,9,pale,'left',true);
        if(this.forest){
            this.panel(163,7,49,20,'#243042');this.text('桥链 '+(+this.forest.north + +this.forest.south)+'/2',187,17,8,gold)
        }else if(this.street){
            this.panel(163,7,49,20,'#462431');this.text('待核 '+this.street.marks+'/3',187,17,8,gold)
        }
    }
    volumeIcon(off=this.sound.muted){
        const c=this.screen;
        box(c,361,15,3,4,cream);for(let i=0;i<4;i++)box(c,364+i,15-i,1,4+i*2,cream);
        if(off)this.text('×',371,17,9,gold);else {box(c,370,15,1,4,gold);box(c,372,13,1,8,gold)}
    }
    hud(){
        this.top();const c=this.screen;
        if(this.touch){
            const s=this.stick, x=s?s.x:44,y=s?s.y:169;
            c.save();c.globalAlpha=.73;
            c.fillStyle='#261724af';c.strokeStyle=gold;c.lineWidth=1;
            c.beginPath();c.arc(x,y,24,0,Math.PI*2);c.fill();c.stroke();
            for(const [a,b] of axis)this.jewel(x+a*19,y+b*19,2);
            const scale=s?Math.min(1,14/(dist(s.dx,s.dy)||1)):0;
            this.jewel(Math.round(x+(s?.dx||0)*scale),Math.round(y+(s?.dy||0)*scale),9);c.restore();
            this.panel(295,162,34,34);this.text('闪避',312,179,9);
            this.panel(333,159,42,42,'#a34029');this.text(this.fighting?'挥剑':this.verb||'前往',354,180,8);
            this.panel(316,124,55,24);this.text('行 囊',343,136);
        }else{
            this.panel(6,192,372,19);
            const labels=['WASD  移动','E  前往 / 交互','J  挥剑','空格  闪避','B  行囊'];
            [43,125,200,267,340].forEach((x,i)=>{this.text(labels[i],x,202,7.4,i===1?gold:cream);if(i<4)this.jewel([79,169,232,302][i],201,1)});
        }
        if(this.verb){this.panel(145,158,94,18);this.text((this.touch?'点击  ':'E   ')+this.verb,192,167,8.5,gold)}
        if(this.loot>0){
            this.panel(136,37,112,22);this.item(this.selected,149,48);this.text('获得  '+relics[this.selected][0],199,48,8,gold)
        }else if(this.forest?.battle){
            const open=this.enemy==='recover';
            this.panel(105,35,174,18,open?'#11433e':'#301c29');
            this.text(open?'破绽  ·  贴近挥剑':this.forest.hint,192,44,8,open?'#85ffdf':gold)
        }else if(this.street?.battle){
            const s=this.street;this.panel(112,35,160,18);
            const hint=this.stamina<35?'体力不足  ·  稍候再出剑':this.enemy==='recover'?'破绽  ·  反击回复体力':s.trial.tip;
            this.text(hint,192,44,8,gold);
        }else if(this.toastTime>0||this.stage===5&&this.enemy==='windup'){
            const msg=this.enemy==='windup'?'破绽  ·  靠近挥剑':this.toast;
            this.panel(113,36,158,18);this.text(msg,192,45,8,gold)
        }else if(this.changed>0)this.text('—   '+this.area+'   —',192,46,11,pale,'center',true);
    }
    title(){
        const c=this.screen;
        const g=c.createRadialGradient(192,97,38,192,95,219);
        g.addColorStop(0,'#25112065');g.addColorStop(1,'#170f21c7');c.fillStyle=g;c.fillRect(0,0,VW,VH);
        for(let i=0;i<2;i++){box(c,0,i?211:0,384,5,dark);box(c,0,i?210:5,384,1,'#dea358')}
        const off=this.sound.muted||this.sound.needsGesture;
        this.panel(302,10,76,20,'#261722e8');
        this.text((this.touch?'':'M  ')+(off?'开启音乐':'静音'),331,20,8,cream);
        c.save();c.translate(-2,3);this.volumeIcon(off);c.restore();
        const center=(pos:number,w:number)=>{
            box(c,192-w,pos,w*2,1,'#ffce76');for(const x of [192-w,192+w])this.jewel(x,pos,2)
        };
        center(40,66);this.panel(155,32,74,17);this.text('untitled',192,40.5,9,gold,'center',true);
        c.save();
        c.font='bold 39px "STKaiti","KaiTi","SimSun",serif';c.textBaseline='middle';c.textAlign='center';
        const title='无   题';
        c.lineWidth=2.5;c.strokeStyle='#3c141d';c.strokeText(title,192,78);c.fillStyle='#b05a28';c.fillText(title,192,80);c.fillStyle='#fff1c2';c.fillText(title,192,77);
        c.restore();
        this.jewel(192,74,4);center(106,43);
        this.text('第一章  十九     /     第二章  磨剑声',192,119,9,pale,'center',true);
        if(this.forestUnlocked){
            this.button(192,148,128,this.touch?'从序幕开始':'Enter  从序幕开始');
            this.button(192,176,128,this.touch?'重玩第二章':'2  重玩第二章');
        }else{
            this.button(192,157,116,'开 始 旅 程');
            this.text(this.touch?'轻触屏幕开始':'按 Enter 或点击开始',192,184,7.5,cream);
        }
    }
    dialogue(){
        const c=this.screen,[name,phrase]=this.lines[this.line].split('｜');
        this.panel(356,6,22,22);this.volumeIcon();
        if(this.forest?.step===0){
            this.panel(122,17,140,24,'#252135e8');this.text('第二章   ·   磨剑声',192,29,11,gold,'center',true);
        }
        // A scene label describes the subject. Only actual spoken lines use a character portrait.
        const portraits:Record<string,string>={'十九':'knight','书记官':'scribe','老农':'man'};
        const key=name==='丰收祭'?'knight':portraits[name];
        const item=relics.findIndex(([title])=>name.endsWith('· '+title));
        const label=name==='丰收祭'?'十九 · 丰收祭':key?name:'旁白 · '+name;
        this.panel(14,148,356,60,'#2c1a22');this.panel(24,137,105,19,'#853129',gold);
        this.text(label,76,147,8.4,pale,'center',true);
        this.panel(23,161,37,37,'#5c3740');
        if(key)c.drawImage(this.art[key],6,4,20,20,26,164,32,32);
        else if(item>=0)this.item(item,42,180,25);
        else {
            this.jewel(41,179,13,'#38222a');
            this.jewel(41,179,10,'#a05c35');
            this.text('“',41,184,23,gold,'center',true);
        }
        phrase.split('\n').forEach((line,i)=>this.text(line,69,172+i*15,9.4,pale,'left'));
        if(this.sound.voiced&&!this.sound.muted)this.text(this.touch?'点图标重听':'R  重听',69,198,7,gold,'left');
        this.text((this.line+1)+' / '+this.lines.length+'    '+(this.touch?'轻触继续':'E  继续'),327,198,7,gold);
        this.jewel(360,197+Math.sin(this.t*5),2);
    }
    puzzleView(){
        const c=this.screen,s=this.street!,bells=this.mode==='bells';
        box(c,0,0,VW,VH,'#190e1db8');this.panel(64,24,256,168);
        this.text(bells?'北 仓   ·   三 声 钟':'灯 下   ·   两 张 短 令',192,43,12,gold,'center',true);
        this.text('×',301,42,15,gold);
        if(bells){
            this.text('按刻痕从少到多拉动钟绳',192,63,8);
            ['谷','水','灯'].forEach((name,i)=>{
                const x=134+i*58,lit=[1,0,2].slice(0,s.rope).includes(i);
                this.panel(x-24,76,48,63,lit?'#21615a':'#59313a',i===s.choice?cream:border);
                box(c,x-1,79,2,12,'#edb26f');box(c,x-8,90,16,12,'#a8592a');box(c,x-6,88,12,13,gold);
                box(c,x-10,100,20,4,'#f5a943');this.jewel(x,105,2);this.text(name,x,117,10,pale);this.text(['Ⅱ','Ⅰ','Ⅲ'][i],x,130,8,gold)
            });
            this.text('已响  '+s.rope+' / 3',192,151,9,gold);
            this.text(this.touch?'点钟绳敲响':'← → 选择    E 敲响    Esc 暂离',192,174,8)
        }else{
            this.text('移动旧短令，让两枚残印重合',192,62,8);
            this.panel(142,77,100,62,'#edc389',border);
            for(const [dx,dy,col] of [[0,0,'#602732'],[s.waxX,s.waxY,'#ca4729bd']] as const){
                const x=192+dx*10,y=108+dy*8;
                box(c,x-12,y-12,24,3,col);box(c,x-12,y-10,3,22,col);box(c,x-10,y+9,18,3,col);box(c,x+9,y-9,3,16,col);
                box(c,x-2,y-7,4,14,col);box(c,x-7,y-2,14,4,col)
            }
            for(const [x,y,symbol] of [[119,108,'←'],[265,108,'→'],[192,80,'↑'],[192,137,'↓']] as const){
                this.panel(x-13,y-9,26,18,'#823629');this.text(symbol,x,y,11,pale)
            }
            this.text('深色为手中短令，朱红为旧印',192,157,8,gold);
            this.text(this.touch?'轻点箭头移动':'WASD 或方向键移动    Esc 暂离',192,175,8)
        }
    }
    modal(){
        const c=this.screen;
        box(c,0,0,VW,VH,'#1c101eb0');this.panel(81,32,222,152);
        if(this.mode==='journal'){
            this.panel(356,6,22,22);this.volumeIcon();
            this.text('随 身 行 囊',192,50,12,gold,'center',true);
            if(this.forest){
                this.panel(98,9,188,21,'#252135');
                this.text('枯圣林     旧迹 '+this.forest.seen.size+' / 3',192,19,8,gold);
            }else if(this.street){
                this.panel(98,9,188,21,'#53252c');
                this.text('功绩簿   待核 '+this.street.marks+' / 3      旧迹 '+this.street.seen.size+' / 3',192,19,8,gold);
            }
            const n=this.inventorySize;
            for(let i=0;i<(this.forest||this.street?5:4);i++){
                const x=this.forest||this.street?112+i*40:124+i*45;
                this.panel(x-16,66,33,33,i===this.selected&&n?'#94442c':'#231521',i===this.selected&&n?gold:border);
                if(i<n)this.item(i,x,82,21);else this.text('·',x,82,14,border)
            }
            const [name,desc]=n?this.inventoryItem(this.selected):['空空如也','石阶上的钟刚刚敲响。'];
            this.text(name,192,111,9.5,gold);
            desc.split('\n').forEach((s,i)=>this.text(s,192,129+13*i,8.6));
            this.text(this.touch?'点物件重听    轻触下方返回':'← → 切换    R 重听    B 返回',192,168,7.4,gold);
        }else if(this.mode==='pause'){
            this.text('暂 歇',192,58,15,gold);this.text(this.street||this.forest?'金菱指路  ·  青菱标出三处旧迹':'追随金菱，靠近后交互',192,78,8);
            this.button(192,104,119,'继续旅程');this.button(192,135,119,'从头开始');
            this.text(this.touch?'轻触上方继续':'Esc  继续     R  从头开始',192,163,8);
        }else{
            const end=this.mode==='end';
            this.text(end?this.forest?'第 二 章   ·   完':'第 一 章   ·   完':'旅 途 未 竟',192,63,16,gold,'center',true);
            const progress=this.forest?'双链已解    ·    旧迹  '+this.forest.seen.size+'/3':'待核  三笔    ·    旧迹  '+(this.street?.seen.size??0)+'/3';
            this.text(end?progress:this.forest?.duel.tip??this.street?.trial.tip??'等他顿叉，或闪过突刺再挥剑。',192,91,9);
            if(end)for(let i=0;i<this.inventorySize;i++)this.item(i,136+i*28,117);
            this.button(192,148,120,end?this.forest?'返回标题':'进入第二章':'重试战斗')
        }
    }
    frame(dt:number){
        dt=Math.min(dt,.1);
        while(dt>0){const h=Math.min(dt,1/60);this.tick(h);dt-=h}
        const section=this.mode==='title'?'title':this.mode==='end'?'ending':this.forest?'forest':this.street?'street':'road';
        const level=this.mode==='pause'?0:this.mode==='bells'||this.mode==='gears'||this.mode==='death' ? .24 : this.fighting ? .52 : this.forest ? .72 : 1;
        this.sound.mix(section,level);
        if(this.mode==='intro'){this.opening.draw(this);return}
        this.scene();
        if(this.mode==='title')this.title();
        else if(this.mode==='gears')gearView(this);
        else if(this.mode==='play')this.hud();
        else if(this.mode==='talk')this.dialogue();
        else if(this.mode==='bells'||this.mode==='seal')this.puzzleView();
        else this.modal();
    }
}
