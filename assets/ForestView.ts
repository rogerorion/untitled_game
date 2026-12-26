import type { VigilView } from './VigilView';
import { axis, direction } from './Chapter';
import { sites } from './Forest';
import { box, clamp, light, Prop, shadow, VW, VH } from './PilgrimMap';

const amber='#ffd072', ivory='#fff3d6', teal='#76f7df', ink='#24192c';

export function forestActors(a:VigilView,actors:Prop[]){
    const f=a.forest!,c=a.world,t=a.t;
    if(f.battle){
        c.save();c.translate(a.ex,a.ey);c.rotate(a.angle);
        if(a.enemy==='windup'){
            const progress=clamp(1-a.timer/f.delay,0,1);
            const color=f.chain?'#ff6b22a1':'#ed303684';
            if(f.sweep){
                c.fillStyle=color;c.strokeStyle=ivory;
                c.beginPath();c.arc(0,0,46,0,Math.PI*2);c.fill();
                c.beginPath();c.arc(0,0,46*progress,0,Math.PI*2);c.stroke();
            }else{
                box(c,-4,-13,65,26,color);
                for(let y of [-13,12])box(c,-4,y,65,1,'#ffac73');
                box(c,0,-1,60*progress,2,ivory);
                for(let j=0;j<6;j++)box(c,60-j,-j,1,1+2*j,ivory);
            }
        }else if(a.enemy==='recover'){
            light(c,0,0,28,'#59ffdfb8');c.strokeStyle=teal;
            c.beginPath();c.arc(0,0,15,0,Math.PI*2);c.stroke();
        }else if(a.enemy==='lunge'){
            if(f.sweep){
                c.strokeStyle=ivory;c.lineWidth=2;
                c.beginPath();c.arc(0,0,42,-1,(.18-a.timer)*34-1);c.stroke()
            }else box(c,2,-2,37,3,'#fff4c69e')
        }
        c.restore()
    }
    // Each opponent wears a distinct mantle and trims from the local knight sheet.
    const knight=(x:number,y:number,kind:number,active=false)=>{
        actors.push({x,y,draw:()=>{
            const open=active&&a.enemy==='recover';
            const angle=active?a.angle:Math.atan2(a.y-y,a.x-x);
            const dir=direction(Math.cos(angle),Math.sin(angle));
            const strike=active&&a.enemy==='lunge';
            const frame=strike?13+Math.floor((.18-a.timer)*11):active&&a.enemy==='approach'?Math.floor(t*9)%4:0;
            const u=Math.round(x),v=Math.round(y)+(open?3:0);
            const cloak=['#be713f','#4b8397','#dddce0'][kind];
            shadow(c,u,v,10);
            if(kind===2)light(c,u,v-10,27,f.enraged?'#ff6f3d9c':'#b9edff89');
            box(c,u-8,v-13,16,10,ink);box(c,u-7,v-12,14,8,cloak);
            a.actor('knight',u,v,dir,frame);
            box(c,u-6,v-15,12,2,cloak);box(c,u-6,v-15,12,1,ivory);
            if(kind===0){
                box(c,u-4,v-10,8,3,'#e1ddc8');box(c,u-2,v-8,4,3,'#fcf0d3');
                box(c,u-6,v-11,2,5,'#c3b897')
            }else if(kind===2){
                box(c,u-5,v-16,10,9,'#b5b9cc');box(c,u-4,v-17,7,3,ivory);
                box(c,u-5,v-13,10,3,ink);box(c,u-3,v-12,6,1,f.enraged?'#ff6029':teal);
                box(c,u-1,v-14,2,6,ivory);
                for(const dx of [-8,4]){box(c,u+dx,v-10,5,5,cloak);box(c,u+dx,v-10,5,1,ivory)}
            }
            if(kind!==0||f.step<8){
                c.save();c.translate(u,v-7);
                c.rotate(open?1.45:active&&a.enemy==='windup'?angle-.94:strike&&f.sweep?angle-a.timer*33:angle);
                box(c,4,-1,21,3,ink);box(c,8,-4,2,9,amber);box(c,10,-1,15,2,kind===0?'#b6b1ac':ivory);
                box(c,11,1,13,1,'#9ca9b1');c.restore()
            }
            if(active){
                for(let j=0;j<f.duel.hp;j++){
                    const left=u-f.duel.hp*4+j*8;
                    box(c,left,v-28,8,4,ink);if(j<f.health)box(c,left+1,v-27,6,2,open?teal:'#ff7453')
                }
            }
        }})
    };
    if(f.battle)knight(a.ex,a.ey,f.wins,true);
    if(f.step<4&&(!f.battle||f.wins!==0))knight(1130,208,0);
    else if(f.step>=8)knight(f.step===9?546:648,f.step===9?224:193,0);
    if(f.step>=3&&f.wins<2&&!f.battle)knight(869,110,1);
    if(f.step===11&&!f.battle)knight(274,217,2);
    if(f.wins===3){
        const [x,y]=f.remains;
        actors.push({x,y,draw:()=>{
            a.actor('defeat',x,y,0,3,true);
            for(let i=0;i<13;i++)box(c,x+Math.cos(i*2.7)*13,y+Math.sin(i*3)*7,3,2,ivory)
        }})
    }
    for(const i of [...f.routes,14,15,16]){
        if(f.seen.has(i)||i===f.step)continue;
        const [x,y]=sites[i];
        a.jewel(x,y-20+Math.sin(t*3),5,ink,c);a.jewel(x,y-20+Math.sin(t*3),3,i>=14?teal:amber,c)
    }
}

export function opening(a:VigilView){
    const c=a.screen,[name,phrase]=a.lines[a.line].split('｜');
    const shade=c.createLinearGradient(0,0,0,VH);
    shade.addColorStop(0,'#181023dd');shade.addColorStop(.45,'#2415260d');
    shade.addColorStop(.61,'#27132255');shade.addColorStop(.78,'#1a1122f4');shade.addColorStop(1,'#140e1c');
    c.fillStyle=shade;c.fillRect(0,0,VW,VH);
    box(c,0,0,VW,7,ink);box(c,0,211,VW,5,ink);
    a.panel(356,8,22,22);a.volumeIcon();
    a.text('序    幕     /     '+name,192,25,10,ivory,'center',true);
    for(const x of [98,254])box(c,x,25,32,1,amber);
    a.jewel(136,25,2);a.jewel(248,25,2);
    phrase.split('\n').forEach((line,i)=>a.text(line,192,155+i*16,11,ivory,'center',true));
    for(let j=0;j<4;j++){
        const w=j<a.line?15:j===a.line?15*clamp(a.elapsed/(a.sound.duration||5),0,1):0;
        box(c,156+19*j,187,15,1,'#906851');box(c,156+19*j,187,w,1,amber)
    }
    a.text(a.touch?'重听':'R  重听',43,199,8,amber);
    a.text(a.sound.preparingVoice&&!a.elapsed?'旁白加载中…':a.touch?'轻触下一幕':'E  下一幕',192,199,7.6);
    a.text(a.touch?'跳过序幕':'Esc  跳过序幕',334,199,8,amber)
}

export function gearView(a:VigilView){
    const f=a.forest!,c=a.screen;
    box(c,0,0,VW,VH,'#100f22ba');a.panel(54,22,276,172,'#252135f7');
    a.text('桥 闸   ·   三 轮 锁',192,42,12,amber,'center',true);a.text('×',310,42,16);
    a.text('让三个指针都朝上。相邻齿轮会反向转动。',192,62,8);
    for(let i=0;i<3;i++){
        const x=130+i*62,y=112,color=f.gears[i]===0?teal:amber;
        if(f.choice===i){a.panel(x-29,76,58,66,'#694033',amber)}
        a.jewel(x,82,3,color);
        c.save();c.translate(x,y);
        for(let j=0;j<12;j++){
            c.rotate(Math.PI/6);box(c,-4,-24,8,10,'#c58344');box(c,-4,-24,8,2,amber)
        }
        for(const [r,col] of [[20,'#683c33'],[18,color],[16,'#251d2a']] as const){
            c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fillStyle=col;c.fill()
        }
        c.rotate(f.gears[i]*Math.PI/2);box(c,-1,-11,3,13,color);
        for(let j=0;j<5;j++)box(c,-j,-14+j,1+2*j,1,color);
        a.jewel(0,0,3,color);c.restore()
    }
    a.text(f.turns>=8?'复位后，左右各一次，中间两次':'选中轮顺时针转四分之一圈',165,157,8,amber);
    a.panel(252,147,59,20);a.text(a.touch?'复位':'R 复位',281,157,8);
    a.text(a.touch?'轻点齿轮转动':'← → 选择    E 转动    Esc 暂离',192,179,8)
}
