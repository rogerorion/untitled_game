import { Chapter, goals, axis, dist, direction, relics, itemsAt } from './Chapter';
import { Art, box, clamp, light, shadow, surface, VW, VH, Prop } from './PilgrimMap';
const cream='#fff0c2', gold='#ffd072', dark='#261722', border='#68372a', pale='#fff6dd';
const S=3;
export class VigilView extends Chapter {
    screen=surface(VW*S,VH*S);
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
        if(i===3){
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
    scene(){
        const c=this.world,t=this.t,X=Math.round(this.cameraX),Y=Math.round(this.cameraY);
        c.save();c.translate(-X,-Y);c.drawImage(this.map.floor.canvas,0,0);
        if(this.path.length)for(let j=0;j<this.path.length;j+=2)box(c,this.path[j][0]-1,this.path[j][1]-1,2,2,'#ffffffc7');
        if(this.enemy==='windup'){
            c.save();c.translate(this.ex,this.ey);c.rotate(this.angle);
            box(c,0,-11,43,23,'#ef352676');box(c,0,-11,43,1,'#c51c29');box(c,0,11,43,1,'#c51c29');
            box(c,0,-1,43*(1-this.timer/.84),2,'#fff6bf');c.restore();
        }
        const actors:Prop[]=this.map.props.filter(p=>p.x>X-64&&p.x<X+VW+64&&p.y>=Y&&p.y<Y+VH+100);
        const actor=(x:number,y:number,draw:()=>void)=>actors.push({x,y,draw});
        if(this.mode!=='title')actor(this.x,this.y,()=>this.player());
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
        if(this.stage>=7)for(let j=0;j<3;j++){
            const rise=this.mode==='play'?0:this.stage===8?1:clamp((this.elapsed-j*.5)*4,0,1);
            const x=147+j*24,y=174+(j%2)*27+j*7;
            actor(x,y,()=>{
                if(!rise){this.actor('defeat',x,y,0,0,true);return}
                c.save();c.beginPath();c.rect(x-14,y-23,28,26);c.clip();c.translate(0,Math.round(11*(1-rise)));
                if(j===1)this.actor('villager',x,y,0,0,true);
                else if(j===2)this.actor('clerk',x,y,0,0,true);
                else this.actor('man',x,y,2,0);
                c.restore();
                if(this.elapsed>j*.5+.72||this.stage===8)this.fork(x,y,-.7)
            })
        }
        actors.sort((a,b)=>a.y-b.y).forEach(a=>a.draw());
        this.map.festival(t);
        for(const [x,y] of this.map.fires){
            const h=Math.round(8+2*Math.sin(t*13+x));box(c,x-4,y-h+4,8,h,'#e74916');box(c,x-2,y-h,4,h+3,'#ffad16');
            box(c,x-1,y-3,3,6,'#fff9a0');light(c,x,y,24+Math.sin(t*9)*2,'#ffb42f95')
        }
        if(this.mode==='play'&&this.stage!==5){
            const [a,b]=this.goal;
            const x=Math.round(clamp(a,X+11,X+372)),y=Math.round(clamp(b-31,Y+44,Y+174)+Math.sin(t*4)*2);
            light(c,x,y,12,'#ffe444b8');this.jewel(x,y,6,dark,c);this.jewel(x,y,5,'#ffb51e',c);this.jewel(x,y,2,'#fffce1',c);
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
        this.jewel(226,16);this.text(goals[this.stage],234,17,8,cream,'left');
        for(let x of [330,356])this.panel(x,6,22,22);
        for(let x of [338,343])box(c,x,13,2,8,gold);
        this.volumeIcon();
        this.text(this.area,108,19,9,pale,'left',true);
    }
    volumeIcon(){
        const c=this.screen;
        box(c,361,15,3,4,cream);for(let i=0;i<4;i++)box(c,364+i,15-i,1,4+i*2,cream);
        if(this.sound.muted)this.text('×',371,17,9,gold);else {box(c,370,15,1,4,gold);box(c,372,13,1,8,gold)}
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
            this.panel(333,159,42,42,'#a34029');this.text(this.stage===5?'挥剑':this.verb||'前往',354,180,8);
            this.panel(316,124,55,24);this.text('行 囊',343,136);
        }else{
            this.panel(6,192,372,19);
            const labels=['WASD  移动','E  前往 / 交互','J  挥剑','空格  闪避','B  行囊'];
            [43,125,200,267,340].forEach((x,i)=>{this.text(labels[i],x,202,7.4,i===1?gold:cream);if(i<4)this.jewel([79,169,232,302][i],201,1)});
        }
        if(this.verb){this.panel(145,158,94,18);this.text((this.touch?'点击  ':'E   ')+this.verb,192,167,8.5,gold)}
        if(this.loot>0){
            this.panel(136,37,112,22);this.item(this.selected,149,48);this.text('获得  '+relics[this.selected][0],199,48,8,gold)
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
        this.text('第 一 章   ·   十 九',192,119,10,pale,'center',true);
        this.button(192,159,116,'开 始 游 戏');
        this.text(this.touch?'轻触屏幕开始':'按 Enter 或点击开始',192,184,7.5,cream);
    }
    dialogue(){
        const c=this.screen,[name,phrase]=this.lines[this.line].split('｜');
        this.panel(356,6,22,22);this.volumeIcon();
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
    modal(){
        const c=this.screen;
        box(c,0,0,VW,VH,'#1c101eb0');this.panel(81,32,222,152);
        if(this.mode==='journal'){
            this.panel(356,6,22,22);this.volumeIcon();
            this.text('随 身 行 囊',192,50,12,gold,'center',true);
            const n=itemsAt[this.stage];
            for(let i=0;i<4;i++){
                this.panel(108+i*45,66,33,33,i===this.selected&&n?'#94442c':'#231521',i===this.selected&&n?gold:border);
                if(i<n)this.item(i,124+i*45,82,21);else this.text('·',124+i*45,82,14,border)
            }
            const [name,desc]=n?relics[this.selected]:['空空如也','石阶上的钟刚刚敲响。'];
            this.text(name,192,111,9.5,gold);
            desc.split('\n').forEach((s,i)=>this.text(s,192,129+13*i,8.6));
            this.text(this.touch?'点物件重听    轻触下方返回':'← → 切换    R 重听    B 返回',192,168,7.4,gold);
        }else if(this.mode==='pause'){
            this.text('暂 歇',192,58,15,gold);this.text('追随金菱，靠近后交互',192,78,8);
            this.button(192,104,119,'继续旅程');this.button(192,135,119,'从头开始');
            this.text(this.touch?'轻触上方继续':'Esc  继续     R  从头开始',192,163,8);
        }else{
            const end=this.mode==='end';
            this.text(end?'第 一 章   ·   完':'旅 途 未 竟',192,63,16,gold,'center',true);
            this.text(end?'掌心的铜徽，和我的一样。':'等他顿叉，或闪过突刺再挥剑。',192,91,9);
            if(end)for(let i=0;i<4;i++)this.item(i,150+i*28,117);
            this.button(192,148,120,end?'返回标题':'重试战斗')
        }
    }
    frame(dt:number){
        dt=Math.min(dt,.1);
        while(dt>0){const h=Math.min(dt,1/60);this.tick(h);dt-=h}
        this.scene();
        if(this.mode==='title')this.title();
        else if(this.mode==='play')this.hud();
        else if(this.mode==='talk')this.dialogue();
        else this.modal();
    }
}
