export type Art = Record<string, CanvasImageSource>;
export type Pen = CanvasRenderingContext2D;
export const VW = 384, VH = 216, W = 1408, H = 416;
export const clamp = (n:number, lo:number, hi:number) => Math.max(lo, Math.min(hi,n));
export function surface(w:number, h:number) {
    const e = document.createElement('canvas');
    e.width=w; e.height=h;
    const c = e.getContext('2d')!;
    c.imageSmoothingEnabled=false;
    return c;
}
export function box(c:Pen,x:number,y:number,w:number,h:number,color:string) {
    c.fillStyle=color; c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
export function shadow(c:Pen,x:number,y:number,w:number,h=4){
    c.fillStyle='#371b334a'; c.beginPath(); c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill();
}
export function light(c:Pen,x:number,y:number,r:number,col:string) {
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,col);g.addColorStop(1,'#ff962000'); c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
}
export interface Prop {x:number;y:number;draw:()=>void}
const rim='#492739', wood='#90482b', gold='#ffc257', stone='#756578';
export const route = (x:number)=> 194+58*clamp(1-Math.abs(x-790)/217,0,1);
export class PilgrimMap {
    floor=surface(W,H);
    props:Prop[]=[];
    blocks:number[][]=[];
    fires:number[][]=[];
    constructor(public c:Pen, public art:Art) {
        const f=this.floor;
        let seed=4919;
        const rnd=(n:number)=>{seed=(seed*16807)%2147483647;return Math.floor(seed*n/2147483647)};
        const b=(x:number,y:number,w:number,h:number,color:string)=>box(f,x,y,w,h,color);
        const block=(x:number,y:number,w:number,h:number)=>this.blocks.push([x,y,x+w,y+h]);
        const prop=(x:number,y:number,draw:()=>void)=>this.props.push({x,y,draw});
        const stamp=(key:string,sx:number,sy:number,w:number,h:number,x:number,y:number,solid=true)=>{
            if(solid)block(x-w*.32,y-6,w*.64,7);
            prop(x,y,()=>{shadow(c,x,y,w*.46);c.drawImage(art[key],sx,sy,w,h,x-w/2,y-h,w,h)});
        };
        // A hand-set 16px tile grid with seeded variations, cached independently of the moving sprites.
        b(0,0,W,H,'#a4ad38');
        for(let y=0;y<H;y+=16) for(let x=0;x<W;x+=16) {
            f.drawImage(art.ground,20,130,12,5,x,y,16,16);
            if(rnd(7)===0) f.drawImage(art.ground,64,128,48,48,x,y,48,48);
        }
        for(let i=0;i<14600;i++){
            const x=rnd(W),y=rnd(H);
            b(x,y,1+rnd(4),1,['#606b1c57','#ffe86d59','#fcdb4d4d'][rnd(3)]);
            if(i%7===0){b(x,y-2,1,2,'#686b1a');b(x+2,y-1,1,2,'#deda55')}
        }
        // Pilgrimage road, dry fields and pale furrows.
        for(let x=0;x<1070;x++){
            const y=Math.floor(route(x)), width=(x<550?60:32)+Math.round(5*Math.sin(x/21)+3*Math.cos(x/9))+rnd(6);
            b(x,y-width,1,width*2,'#b77939');b(x,y-width+3,1,width*2-8,'#e4ab59');
            b(x,y-width+6+rnd(6),1,2*width-21,'#efbc6b');
            for(let i=0;i<6;i++)b(x,y+rnd(width*2)-width,1+rnd(4),1,i%2?'#89543456':'#fff0a578');
        }
        for(let i=0;i<150;i++){
            let x=rnd(1000),y=route(x)-22+rnd(42);
            for(let j=0;j<6;j++){b(x,y,2,1,'#ad643f');b(x,y+1,2,1,'#ffe093');x+=1;y+=rnd(3)-1}
        }
        for (let k=0;k<2;k++) {
            const y=k?296:98;
            for(let j=0;j<6;j++){
                b(685,y+j*14,222,14,'#b96837'); b(685,y+j*14,222,3,'#86462e');
                for(let i=0;i<62;i++) b(685+rnd(215),y+j*14+rnd(12),2+rnd(5),2,i%2?'#e2974d':'#8d492d');
                for(let x=690;x<906;x+=17){b(x,y+j*14+5,1,5,'#85472d');b(x+1,y+j*14+3,1,5,'#f8c56a')}
            }
        }
        const fence=(x:number,y:number,n:number)=>{
            block(x-2,y-3,n*16+5,5);
            prop(x,y,()=>{
                for(const dy of [6,11]){box(c,x,y-dy,n*16,4,rim);box(c,x,y-dy,n*16,2,'#b96436');box(c,x,y-dy,n*16,1,'#eda052')}
                for(let i=0;i<=n;i++){
                    const u=x+i*16;box(c,u-2,y-14,5,15,rim);box(c,u-1,y-13,3,13,wood);box(c,u-1,y-13,1,11,'#d07a38');box(c,u-1,y-14,3,2,'#ffb452')
                }
            });
        };
        fence(691,190,12); fence(700,296,11); fence(922,161,5); fence(530,261,9);
        const tree=(x:number,y:number)=>{
            block(x-5,y-8,11,10);
            const small=rnd(3)===0;
            prop(x,y,()=>{shadow(c,x,y,17,5);c.drawImage(art.trees,small?80:16,0,64,64,x-32,y-64,64,64)});
        };
        for(let i=0;i<550;i++){
            const x=rnd(W),y=rnd(H);
            if(y<68||y>355||x>1320||x<55||(x>909&&x<1024&&y<142)||(x>967&&y>290)||(x<665&&y>325))tree(x,y);
        }
        for(let i=0;i<420;i++){
            const x=rnd(W),y=rnd(H);
            if(Math.abs(y-route(x))>(x<550?65:40)&&!(x>680&&x<910)&&!(x>1010&&y<270))stamp('grass',rnd(4)*16,0,16,16,x,y,false);
        }
        // Sanctuary courtyard. Reuse stone samples and the same dark, single-pixel edge treatment.
        for(let y=80;y<272;y+=16)for(let x=1024;x<1312;x+=16) {
            const pale=rnd(3);
            b(x,y,16,16,'#817687'); b(x,y,15,15,'#e1d8c4'); b(x+1,y+2,14,13,['#b6afac','#c4bbb3','#cec4b9'][pale]);
            b(x+1,y+14,14,1,'#a399a2');b(x+1+rnd(8),y+2+rnd(11),2,1,'#e3d7bf');
        }
        for(let y=114;y<=140;y+=6){
            b(1056,y,208,6,'#534255');b(1057,y,206,3,'#f2dfc3');b(1058,y+1,204,3,'#bdaead');
        }
        b(1138,100,44,164,rim);b(1139,100,42,163,'#aa2938');
        for(let i of [1141,1144,1175,1178])b(i,100,1,163,gold);
        for(let y=120;y<262;y+=8)b(1145,y,30,2,'#7c233657');
        for(let y of [161,237])for(let i=-11;i<=11;i++){
            b(1160+i,y+11-Math.abs(i),1,1,gold);b(1160+i,y-11+Math.abs(i),1,1,gold);
        }
        b(1159,155,3,13,gold); b(1155,160,11,2,gold);
        block(1020,0,280,115);
        const brick=(x:number,y:number,w:number,h:number)=>{
            b(x,y,w,h,rim);
            for(let j=0;j<h-6;j+=7)for(let u=0;u<w-11;u+=12){
                b(x+u,y+j,11,6,stone);b(x+u,y+j,11,1,'#bfb1ae');b(x+u+1,y+j+1,10,4,['#9e90a0','#8c8396','#a99ba3'][rnd(3)])
            }
        };
        brick(1028,0,264,112);
        for(const x of [1032,1092,1122,1198,1228,1288]){
            brick(x-6,0,12,112);
            for(const y of [36,95,105]) {b(x-10,y,20,7,rim);b(x-9,y,18,5,'#bab1b4');b(x-10,y,20,2,'#f4dfbf')}
        }
        for(const x of [1062,1258]){
            b(x-13,0,26,77,rim);b(x-12,0,24,76,'#a32637');b(x-10,0,20,75,'#df4241'); b(x-8,0,16,75,'#b12938');
            for(let i=0;i<=12;i++){b(x-12+i,76+i,25-i*2,2,gold);b(x-12+i,75+i,25-i*2,1,'#b12938')}
            b(x-1,34,3,32,gold);b(x-7,45,15,3,gold);
            for(let i=-9;i<=9;i++){b(x+i,39+Math.abs(i),1,2,gold);b(x+i,57-Math.abs(i),1,2,gold)}
        }
        for(let i=-28;i<=28;i++){
            const y=Math.round(25+Math.abs(i)*.67+i*i*.017);
            b(1160+i,y,1,113-y,rim);b(1160+i,y+2,1,6,'#e2cfab');
            if(Math.abs(i)<23)b(1160+i,y+10,1,102-y, i%5===0?'#4e2631':'#814129');
        }
        for(let y of [68,93]){b(1138,y,45,5,rim);for(let x=1140;x<1183;x+=6)b(x,y+1,2,2,gold)}
        b(1159,37,2,75,rim);b(1154,81,3,4,gold);b(1163,81,3,4,gold);
        const torch=(x:number,y:number)=>{
            block(x-6,y-6,13,7);this.fires.push([x,y-26]);prop(x,y,()=>{
                shadow(c,x,y,10);
                for(let [dy,w,h] of [[6,8,6],[20,5,14],[24,7,5]]){
                    box(c,x-w,y-dy,w*2,h,rim);box(c,x-w+1,y-dy+1,w*2-2,h-2,stone);box(c,x-w+2,y-dy+1,2,h-2,'#e9d4b6')
                }
                box(c,x-6,y-23,12,2,gold);
            });
        };
        for(let x of [1114,1206])torch(x,131);
        for(let x of [1034,1286]){torch(x,249);torch(x,166)}
        for(const x of [1068,1252]){
            for(let y of [158,211,239]){stamp('icons',32,32,16,16,x,y);stamp('icons',0,32,16,16,x,y-10,false)}
        }
        for(let x of [1060,1234]){fence(x,268,5);tree(x,287);tree(x+44,305)}
        // Village shops and harvest festival
        const house=(x:number,y:number,blue:boolean)=>{
            block(x-42,y-65,84,66);
            prop(x,y,()=>{
                const q=(dx:number,dy:number,w:number,h:number,col:string)=>box(c,x+dx,y+dy,w,h,col);
                shadow(c,x,y,47,6);q(-44,-58,88,58,rim);q(-42,-56,84,53,'#ffc579');
                for(let i=-41;i<44;i+=20){q(i,-44,4,43,rim);q(i+1,-43,2,41,wood)}
                q(-42,-40,83,9,'#9e4839');q(-11,-28,22,28,rim);q(-9,-26,18,25,wood);
                for(let i=-8;i<=6;i+=4)q(i,-25,1,24,'#66312b');q(5,-14,2,2,gold);
                for(const i of [-32,21]){q(i,-25,12,14,rim);q(i+1,-24,10,11,'#ff8729');q(i+2,-22,8,9,'#fff0a6');q(i+5,-25,2,13,wood);q(i,-19,12,2,wood);q(i-2,-12,16,3,rim)}
                q(20,-98,13,35,rim);q(21,-97,11,31,'#be6848');q(18,-97,17,5,rim);
                for(let j=0;j<8;j++){
                    const y0=-87+j*6,w=36+j*2;
                    q(-w,y0,2*w,9,rim); q(-w+1,y0+1,2*w-2,6,blue?'#2d5263':'#a43626');
                    for(let i=-w+2;i<w-5;i+=7){q(i,y0+1,6,5,blue?'#47819a':'#dc5731');q(i,y0+2,2,3,blue?'#85bbbf':'#ff8a44')}
                }
                q(-39,-89,78,4,rim);q(-38,-88,76,2,'#fac07b');
            })
        };
        for(const x of [77,196,350,612])house(x,108,x===196||x===612);
        for(const x of [72,226,405,600])house(x,338,x===405);
        for(const x of [135,262,432,663,935,992]){tree(x,124);tree(x+14,133)}
        for(const x of [120,285,490])stamp('market',0,200,64,56,x,293);
        for(const [x,y] of [[101,123],[168,118],[256,261],[629,122],[651,262],[845,210],[977,161],[1274,144]]){
            stamp('market',272,208,16,16,x,y);stamp('market',288,208,16,16,x+15,y+3)
        }
        const wheat=(x:number,y:number)=>{
            block(x-20,y-17,40,18);
            prop(x,y,()=>{shadow(c,x,y,24);c.drawImage(art.buildings,193,146,47,45,x-23,y-43,47,45);box(c,x-23,y-15,46,2,'#935023');box(c,x-23,y-13,46,1,'#ffc768')});
        };
        wheat(342,151); wheat(545,249);wheat(665,212);
        for(const [x,y] of [[268,147],[132,237],[437,238],[599,142],[506,249],[964,246],[669,256]]){
            stamp('market',400,128,16,16,x,y);
            stamp('market',416,128,16,16,x+13,y+5);
        }
        for(let j=0;j<44;j++){
            const x=100+rnd(501),y=(j%2===0?136:240)+rnd(13);
            for(let i=0;i<6;i++)b(x+rnd(11),y+rnd(4),1+rnd(2),1,i%3===0?'#b65e35':'#f3cf82');
        }
        brick(462,108,72,35);wheat(497,132);torch(462,147);torch(534,147);
        for(let x of [214,570]){
            block(x-23,128,46,6);
            prop(x,134,()=>{
                for(let i of [-21,21]){box(c,x+i,96,4,38,rim);box(c,x+i,97,2,36,wood)}
                box(c,x-26,95,55,5,rim);box(c,x-26,95,55,2,'#c97840');
                for(let i of [-11,8]){box(c,x+i,100,1,9,wood);c.drawImage(art.icons,0,32,16,16,x+i-8,109,16,16)}
            })
        }
        for(const [x,y] of [[1100,146],[770,220],[498,150]]) stamp('market',352,180,16,28,x,y);
    }
    clear(x:number,y:number) {
        return !this.blocks.some(a=>x>a[0]-4&&x<a[2]+4&&y>a[1]-2&&y<a[3]+3);
    }
    festival(t:number) {
        const c=this.c;
        for(let x=48;x<640;x+=144){
            for(let i=0;i<144;i++){
                const y=95+Math.sin(i*Math.PI/144)*19;
                box(c,x+i,y,1,2,rim);
                const d=i%18;
                if(d>=3&&d<=15){
                    const h=13-2*Math.abs(d-9);
                    const col=['#e44030','#ffbb34','#329da0','#fcdd87'][Math.floor(i/18)%4];
                    box(c,x+i+Math.sin(t*4+x+i*.04)*2,y+2,1,h,col);
                }
            }
        }
    }
}
