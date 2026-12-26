import type { VigilView } from './VigilView';
import { Art, box, light, shadow, surface, VW, VH } from './PilgrimMap';

const gold='#efbf76', ivory='#fff2d1', ink='#131121', brass='#98633f';
const height=148;

// Draw once on the game's pixel grid. Every detail, including the sky and
// candlelight, belongs to the picture, independent of the gameplay camera.
class Plate {
    private c=surface(VW,height);
    private seed=3075;
    private rnd(n:number){return Math.floor((this.seed=this.seed*16807%2147483647)*n/2147483647)}
    private b(x:number,y:number,w:number,h:number,color:string){box(this.c,x,y,w,h,color)}
    private wash(y:number,h:number,...colors:string[]){
        const gradient=this.c.createLinearGradient(0,y,0,y+h);
        colors.forEach((col,i)=>gradient.addColorStop(i/(colors.length-1),col));
        this.c.fillStyle=gradient;this.c.fillRect(0,y,VW,h)
    }
    private line(x:number,y:number,u:number,v:number,col:string,w=1){
        const steps=Math.max(1,Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y))));
        for(let i=0;i<=steps;i++)this.b(x+(u-x)*i/steps,y+(v-y)*i/steps,w,w,col)
    }
    private oval(x:number,y:number,r:number,h:number,col:string){
        for(let dy=-h;dy<=h;dy++){
            const dx=Math.round(r*Math.sqrt(1-dy*dy/(h*h)));
            this.b(x-dx,y+dy,2*dx+1,1,col)
        }
    }
    private sky(night:boolean,sun:number){
        if(night){
            this.wash(0,84,'#141639','#364883','#83b8d2','#f2caac');
            for(let j=0;j<108;j++){
                const x=this.rnd(VW),y=this.rnd(54);
                this.b(x,y,1,1,'#e1f5ff');
                if(j%11===0){this.b(x-1,y,3,1,'#c0eaff88');this.b(x,y-1,1,3,'#c0eaff88')}
            }
        }else this.wash(0,80,'#a44962','#f68d59','#ffdc82','#fff4b4');
        const sy=night?32:43;
        light(this.c,sun,sy,76,night?'#95dbffc0':'#ffdc76ec');
        this.oval(sun,sy,20,20,night?'#e4f6ff':'#fffbc0');
        for(let i=0;i<36;i++){
            const x=this.rnd(VW),y=10+this.rnd(49),w=7+this.rnd(37);
            this.b(x,y,w,1,night?'#bbd6ef61':'#fff3af99');
            this.b(x+5,y-1,w*.65,1,night?'#bac7ee38':'#ffca8d99')
        }
        // Two ridgelines with a thin rim catching the last light.
        for(let k=0;k<2;k++)for(let x=0;x<VW;x++){
            const y=53+k*12+Math.round(6*Math.sin(x/32-4*k)+3*Math.cos(x/11)+2*Math.sin(x/6))+this.rnd(2);
            this.b(x,y,1,89-y,(night?['#536198','#353860']:['#dc7854','#af5150'])[k])
        }
    }
    private tower(x:number,y:number,w:number,col:string,window:string){
        this.b(x-w,y,2*w,85-y,col);
        this.b(x-w-1,y,2*w+2,2,col);
        for(let j=0;j<=w*2;j++){
            const r=Math.round((w+2)*(1-j/(2*w)));
            this.b(x-r,y-j-1,2*r+1,1,col)
        }
        this.b(x,y-2*w-7,1,7,col);
        for(let j=y+4;j<76;j+=8)for(const s of [-1,1])this.b(x+s*2,j,1,3,window)
    }
    private wheat(x:number,y:number,lean:number,h:number,stem:string,tip:string){
        this.line(x,y,x+lean,y-h,stem);
        this.line(x,y-3,x+lean+5,y-h*.55,stem);
        for(let j=0;j<5;j++){
            const dx=x+lean*(1-2*j/h),dy=y-h+j*2;
            this.line(dx,dy,dx+(j%2?2:-2),dy-2,tip)
        }
    }
    private fields(art:Art){
        this.sky(false,150);
        for(const [x,y,w] of [[248,55,4],[258,47,6],[270,44,6],[277,53,4],[288,59,3]]){
            this.tower(x,y,w,'#91434b','#ffbe69')
        }
        for(let x=0;x<VW;x+=3){
            const h=this.rnd(5)+3;
            this.oval(x,70+Math.round(Math.sin(x/25)*4),5,h,'#783947')
        }
        for(const [x,y] of [[119,32],[126,37],[132,29],[175,31],[182,26]]){
            this.line(x-3,y-1,x,y+1,'#6d3442');this.line(x,y+1,x+3,y-1,'#6d3442')
        }
        // A four-sailed mill and its warm, sun-facing edge.
        const mill='#512638',mx=92,my=43;
        for(let j=0;j<32;j++){
            const w=7+(j>>3);
            this.b(mx-w,41+j,w*2,1,mill);this.b(mx+w-1,41+j,2,1,'#ffab54')
        }
        for(let j=0;j<11;j++)this.b(mx-j,31+j,1+2*j,1,mill);
        this.b(mx+2,54,3,5,'#ffb64c');
        for(let i=0;i<4;i++){
            const a=i*Math.PI/2+.43,dx=Math.cos(a),dy=Math.sin(a);
            this.line(mx,my,mx+dx*26,my+dy*26,mill,2);
            for(let j=7;j<=25;j++){
                const x=mx+dx*j,y=my+dy*j;
                this.line(x,y,x-dy*5,y+dx*5,j%4?'#753445':mill)
            }
        }
        this.oval(mx,my,3,3,mill);this.b(mx,my-1,2,2,gold);
        this.wash(73,65,'#ef983f','#b8522d','#592335');
        for(let i=-10;i<=8;i++){
            const x=190+i*24;
            for(let j=0;j<59;j++){
                const u=x+(i*4-1)*j/5,w=1+j/10;
                this.b(u,j+74,w,1,'#85313599');this.b(u+w,j+74,w*.55,1,'#ffbf52b0')
            }
        }
        for(let i=0;i<750;i++)this.b(this.rnd(VW),74+this.rnd(55),1+this.rnd(5),1,i%2?'#ffe77b78':'#74233766');
        for(let j=0;j<60;j++){
            const x=219-j*.65+9*Math.sin(j/8),w=4+j*.55+this.rnd(3);
            this.b(x-w,73+j,w*2,1,'#f49a42');this.b(x-w+2,73+j,w*1.65,1,'#ffcd68');
            this.b(x-w+this.rnd(w*2),73+j,2+this.rnd(4),1,'#bd522f88')
        }
        for(const s of [-1,1]){
            for(let j=0;j<6;j++){
                const x=192+s*(65+j*28),y=87+j*3;
                this.line(x,y-9,x+s*28,y-6,mill,3);this.line(x,y-10,x+s*28,y-7,gold);
                this.b(x-2,y-15,5,18,mill);this.b(x-2,y-15,5,1,gold);
                this.b(x-(s===1?2:-2),y-14,1,14,'#d56a39')
            }
        }
        shadow(this.c,183,109,22,3);
        this.c.drawImage(art.peasant,0,0,32,32,155,62,64,64);
        for(let j=0;j<98;j++){
            const x=this.rnd(VW),edge=Math.abs(x-192);
            if(edge>47)this.wheat(x,126+this.rnd(12),-5+this.rnd(11),13+this.rnd(edge/6),'#452035',j%4?'#612536':'#ffc252')
        }
        light(this.c,151,50,95,'#ffba422e')
    }

    private candle(x:number,y:number,h:number){
        this.b(x-3,y-h,7,h,ink);this.b(x-2,y-h,5,h-1,'#d58043');
        this.b(x-2,y-h,3,h-1,'#ffdc8a');this.b(x-2,y-h,5,2,ivory);
        const top=y-h-4;
        this.oval(x,top,2,4,'#ff631e');this.oval(x,top,1,3,'#ffffba');
        light(this.c,x,top,19,'#ff912480')
    }
    private column(x:number,y:number,w:number,night=false){
        const [shade,tone,rim]=night?['#191831','#343257','#7976a6']:['#381b36','#713449','#d3774e'];
        this.b(x-w,0,w*2,y,shade);
        this.b(x-w+3,0,w*1.2,y,tone);this.b(x-w+3,0,2,y,rim);
        this.b(x+2,0,2,y,shade);
        for(const v of [y-13,y-7,y-2]){
            this.b(x-w-4,v,2*w+8,6,shade);this.b(x-w-3,v,2*w+6,1,rim);
            this.b(x-w-3,v+1,2*w+1,2,tone)
        }
    }
    private festival(){
        this.sky(false,196);
        this.wash(79,55,'#8a3835','#3c1528');
        for(const s of [-1,1]){
            this.column(192+s*152,90,16);this.column(192+s*73,86,11);
            for(let j=0;j<160;j++){
                const x=192+s*(j+30),y=1+Math.round(35*Math.sin(j*Math.PI/160));
                this.b(x,y,1,2,ink);
                const d=j%18;
                if(d<15){
                    const h=17-2*Math.abs(d-7);
                    this.b(x,y+2,1,h,'#ffe598');this.b(x,y+2,1,h-2,['#ab233d','#267471','#e57921'][Math.floor(j/18)%3])
                }
            }
        }
        // The bronze bell is modelled in horizontal sections, with a chased lip.
        this.b(187,0,11,19,ink);this.b(190,0,2,17,gold);
        this.oval(192,63,6,6,ink);this.oval(192,63,4,4,'#c76726');
        for(let j=0;j<45;j++){
            const r=Math.round(10+11*Math.min(1,Math.sqrt(j/11))+9*(j/44)**5);
            const y=j+14;
            this.b(191-r,y,r*2+3,1,ink);this.b(193-r,y,r*2-1,1,'#76302b');
            this.b(194-r,y,r*1.56,1,'#b95422');this.b(195-r,y,r*1.02,1,'#f6a533');
            this.b(192-r*.62,y,4,1,'#ffea80');this.b(191+r*.92,y,1,1,gold);
            if([4,11,35,38,43].includes(j)){
                this.b(193-r,y,r*2-1,2,'#6f2627');this.b(193-r,y,r*2-2,1,'#ffdd66')
            }
        }
        this.b(160,57,65,5,ink);this.b(161,57,63,2,gold);this.b(163,59,59,1,'#c96926');
        for(const s of [-1,1]){
            this.line(192,29,192+s*7,36,'#902e28');this.line(192,44,192+s*7,36,'#902e28')
        }
        this.wheat(192,43,0,10,'#862d21','#862d21');
        this.b(84,99,216,32,ink);this.b(88,100,208,26,'#552338');
        this.b(79,96,226,8,ink);this.b(80,97,224,2,'#ffe098');this.b(81,99,222,2,'#bf5f3d');
        this.b(152,97,80,32,'#a32239');
        this.b(158,94,68,3,'#75302a');this.b(157,93,70,2,gold);
        for(const s of [-1,1]){
            for(const d of [33,36])this.b(192+s*d,97,1,30,gold);
            for(const [d,h] of [[53,16],[65,24],[78,12],[92,18]])this.candle(192+s*d,96,h);
            // The offering fans out from one red binding.
            for(let i=0;i<5;i++){
                const x=192+s*(6+i*7),y=74+Math.floor(i*i*.8);
                this.line(192+s*2,94,x,y,'#a64b22',2);
                this.line(192+s*2,93,x,y,gold);
                for(let k=0;k<5;k++){
                    const u=x-s*Math.round((i+1)*k*.48),v=y+Math.round((2-i*.32)*k);
                    const side=k%2?1:-1;
                    this.line(u,v,u+side*s*2,v-side*i*.55-1,side===1?'#ffcb48':'#fff2a5',2)
                }
            }
            for(let i=0;i<20;i++){
                const x=192+s*(116+this.rnd(80));
                this.wheat(x,128,s*this.rnd(16),18+this.rnd(40),'#763028',i%2?'#e8922d':'#a64c2b')
            }
        }
        this.b(183,90,19,5,'#972337');this.b(185,90,15,1,'#ff6341');
        this.oval(192,92,3,3,gold);this.b(191,91,3,3,'#be3327');
        light(this.c,191,75,97,'#ffb8344a')
    }
    private stairs(night:boolean){
        const colors=night?['#18172f','#373453','#8588a9']:['#29152a','#64314a','#c37962'];
        for(let j=0;j<10;j++){
            const y=60+j*5+Math.floor(j*j/3);
            this.b(0,y,VW,12,colors[0]);this.b(0,y,VW,2+(j>>1),colors[1]);this.b(0,y,VW,1,colors[2]);
            for(let x=(j%2)*24;x<VW;x+=48)this.b(x,y,1,3+(j>>1),colors[0]);
            if(!night){
                const w=29+j*5;
                this.b(192-w,y,2*w,12,'#681731');this.b(192-w,y,2*w,2+(j>>1),'#b62d40');
                for(const s of [-1,1])for(const d of [3,6])this.b(192+s*(w-d),y,1,6+j,gold)
            }
        }
    }
    private rose(){
        const x=192,y=26;
        for(const [i,r] of [34,32,31,29,27].entries())this.oval(x,y,r,r,[ink,brass,ink,gold,'#412546'][i]);
        for(let j=0;j<12;j++){
            const a=j*Math.PI/6,dx=Math.cos(a),dy=Math.sin(a);
            const petal=(d:number,w:number,h:number,col:string)=>{
                for(let i=-h;i<=h;i++){
                    const r=w*(1-Math.abs(i)/h),u=x+(i+d)*dx,v=y+(i+d)*dy;
                    this.line(u-r*dy,v+r*dx,u+r*dy,v-r*dx,col,2)
                }
            };
            petal(17,4,9,gold);petal(17,3,7,j%2?'#e54634':'#79bbc5');petal(17,1,4,ivory);
            this.oval(Math.round(x+24*Math.cos(a+.26)),Math.round(y+24*Math.sin(a+.26)),1,1,'#fa8356')
        }
        this.oval(x,y,8,8,gold);this.oval(x,y,6,6,'#ffe68d');this.oval(x,y,4,4,ivory);
        light(this.c,x,y,72,'#ffba493f')
    }
    private vigil(art:Art){
        this.wash(0,67,'#1f182f','#693045');
        for(const s of [-1,1]){
            for(const d of [64,84,144,164]){
                const x=192+s*d;
                for(let j=-7;j<=7;j++){
                    const y=8+Math.abs(j)*2;
                    this.b(x+j,y-3,1,55-y,ink);
                    this.b(x+j,y,1,50-y,Math.abs(j)===6?'#ffaf40':'#ffc773');
                    this.b(x+j,28+Math.abs(j),1,2,'#a94b42');
                    this.b(x+j,44-Math.abs(j),1,2,'#a94b42')
                }
                this.b(x,9,1,42,'#9e4648');this.b(x-7,26,15,2,'#9e4648');
                light(this.c,x,34,32,'#ffc77433')
            }
            for(const d of [44,105,124,185])this.column(192+s*d,57,d===44?10:7);
            const x=192+s*114;
            for(let j=-15;j<=15;j++){
                const h=58-Math.abs(j);
                this.b(x+j,0,1,h+2,ink);this.b(x+j,0,1,h,gold);this.b(x+j,0,1,h-2,'#9d1e37')
            }
            for(const t of [-1,1])this.b(x+t*13,0,1,43,brass);
            this.wheat(x,41,0,23,gold,gold);this.line(x-6,31,x,37,gold);this.line(x+6,31,x,37,gold)
        }
        this.rose();this.stairs(false);
        // A bright path from the rose window to the oath-taker.
        for(let j=0;j<66;j++){
            const w=19+Math.round(j*.65);
            this.b(192-w,44+j,2*w,1,'#ffc97c1c')
        }
        for(const s of [-1,1]){
            for(const d of [38,48,58])this.candle(192+s*d,72,d===48?15:9);
            for(let j=0;j<3;j++){
                const x=192+s*(77+j*40),y=93+j*8;
                shadow(this.c,x,y,17,4);
                this.c.drawImage(art.knight,6,101,20,15,x-20,y-30,40,30);
                for(let k=0;k<=10;k++){
                    const w=6+Math.floor(k*k/20);
                    this.b(x-w-1,y-10+k,2*w+3,1,ink);
                    this.b(x-w,y-10+k,2*w,1,k===9?'#b77445':'#82203b')
                }
                this.b(x-6,y-10,12,1,'#e08451');this.b(x-4,y-8,2,7,'#b2363c');
                this.b(x+s*16,y-24,2,25,'#ecbd88');this.b(x+s*16-4,y-19,10,2,gold)
            }
        }
        this.knight();
        light(this.c,192,44,85,'#ffbe441f')
    }
    private knight(){
        // Back view of the kneeling knight, cloak pooled on the stone.
        const x=192;
        shadow(this.c,x,112,33,5);
        for(const s of [-1,1]){
            this.oval(x+s*14,107,7,4,ink);
            this.oval(x+s*14,105,6,3,'#464362');
            this.oval(x+s*12,92,8,9,ink);
            this.oval(x+s*12,91,7,7,'#4a4564');
            this.oval(x+s*13,89,6,4,'#8183a1');
            this.line(x+s*10,85,x+s*16,87,'#c4d6ef',2);
            this.line(x+s*13,94,x+s*19,92,gold);
        }
        for(let j=0;j<25;j++){
            const w=10+Math.round((j/24)**2*10),y=87+j;
            this.b(x-w-1,y,2*w+3,1,ink);this.b(x-w+1,y,2*w-2,1,'#701937');
            this.b(x-w+1,y,w,1,'#ad2439');this.b(x-w+2,y,2,1,'#ed5644');
            this.b(x+w*.57,y,2,1,'#451831');
            if(j===22)this.b(x-w+1,y,w*2-2,1,'#d5884f')
        }
        this.wheat(x,107,0,11,gold,gold);
        this.oval(x,77,12,12,ink);this.oval(x,76,11,11,'#bdd3e2');
        this.oval(x,77,10,10,'#686c91');this.oval(x+2,78,8,9,'#37354c');
        this.b(x-2,65,4,20,'#252137');this.b(x-1,65,2,18,'#aaabbc');
        this.b(x-12,77,25,3,ink);this.b(x-11,77,22,1,'#a5adc8');
        this.b(x-9,85,19,4,ink);this.b(x-8,86,17,1,gold);
        for(const s of [-1,1])this.b(x+s*8,77,2,2,gold);
        this.b(214,74,5,39,ink);this.b(215,81,3,30,'#82a4bf');this.b(215,82,1,28,ivory);
        this.b(208,79,17,4,ink);this.b(209,79,15,2,gold);this.b(215,71,3,8,'#a05134');
        this.oval(216,70,2,2,gold);this.b(216,69,1,2,ivory)
    }
    private seventhNight(art:Art){
        this.sky(true,192);
        for(const s of [-1,1]){
            for(const [d,y,w] of [[71,50,5],[83,45,7],[106,38,9],[118,50,6]]){
                this.tower(192+s*d,y,w,'#242446','#f7b166')
            }
            this.column(192+s*147,67,15,true);this.column(192+s*182,75,21,true);
            // Curved inner edges of the arch against the open night sky.
            for(let j=0;j<72;j++){
                const y=49-Math.round(Math.sqrt(72*72-j*j));
                this.b(192+s*(58+j),0,1,y+1,'#151632')
            }
        }
        this.stairs(true);
        // Tint just the armour pixels so the steps don't show through the metal.
        const armour=surface(24,36);
        armour.drawImage(art.icons,32,32,16,16,0,14,24,24);
        armour.drawImage(art.icons,0,32,16,16,0,0,24,24);
        armour.globalCompositeOperation='source-atop';
        box(armour,0,0,24,36,'#171d4c77');
        for(let j=0;j<100;j++){
            const y=61+this.rnd(49),x=192+this.rnd(62)-31;
            this.b(x,y,1+this.rnd(6),1,'#9dc6ff40')
        }
        for(const s of [-1,1]){
            const x=192+s*93;
            this.b(x-7,59,15,32,ink);this.b(x-5,60,7,29,'#4b3751');
            for(const y of [60,65,83,88]){
                this.b(x-10,y,21,5,ink);this.b(x-9,y,19,1,'#d48649')
            }
            for(let j=-12;j<=12;j++){
                const h=16-Math.abs(j)+this.rnd(8);
                this.b(x+j,54,1,11-Math.abs(j)*.6,ink);
                this.b(x+j,52,1,2,gold);this.b(x+j,52-h,1,h,'#f56329');
                this.b(x+j,52-h*.65,1,h*.65,'#ffcd53');this.b(x+j,52-h*.4,1,h*.4,ivory)
            }
            for(let j=0;j<15;j++)this.b(x-9+this.rnd(21),15+this.rnd(25),1,2,gold);
            light(this.c,x,47,48,'#ff913b9e');
            for(const d of [62,126,163]){
                const x=192+s*d,y=d===126?97:111;
                shadow(this.c,x,y,14,4);
                this.c.drawImage(armour.canvas,x-12,y-36)
            }
        }
        light(this.c,192,68,82,'#9ccfff52');
        this.knight()
    }
    paint(art:Art,page:number){
        if(page===0)this.fields(art);
        else if(page===1)this.festival();
        else if(page===2)this.vigil(art);
        else this.seventhNight(art);
        const vignette=this.c.createRadialGradient(192,66,56,192,69,209);
        vignette.addColorStop(0,'#19112400');vignette.addColorStop(1,'#120e22bc');
        this.c.fillStyle=vignette;this.c.fillRect(0,0,VW,height);
        this.wash(0,29,'#130f215c','#130f2100');
        this.wash(98,50,'#13112100','#13112134','#131121d4',ink);
        return this.c.canvas
    }
}

export class PrologueView {
    private plates:HTMLCanvasElement[]=[];

    draw(a:VigilView){
        const c=a.screen,i=a.line,[name,line]=a.lines[i].split('｜');
        const b=(x:number,y:number,w:number,h:number,col:string)=>box(c,x,y,w,h,col);
        const last=i===a.lines.length-1;
        const loading=a.sound.preparingVoice&&!a.elapsed;
        b(0,0,VW,VH,ink);
        // Dissolve between opaque stills. The frame and controls never move.
        const art=this.plates[i]??(this.plates[i]=new Plate().paint(a.art,i));
        c.save();
        if(this.plates[i-1]&&a.introBlend<1)c.drawImage(this.plates[i-1],0,0);
        c.globalAlpha=a.introBlend;c.drawImage(art,0,0);
        c.globalAlpha=a.introOpacity;
        for(const s of [-1,1]){
            b(s<0?24:267,133,93,1,'#94614299');
            b(s<0?92:267,133,25,1,brass);
            a.jewel(192+s*73,133,2,gold);
            for(let j=0;j<7;j++){
                const x=192+s*(34+j*5);
                b(x,133,5,1,brass);
                for(let k=0;k<3;k++){
                    b(x+s*k,132-k,2,1,gold);b(x+s*k,134+k,2,1,'#d08746')
                }
            }
        }
        a.text(name.split('').join('  '),192,133,12,'#ffda8d','center',true);
        line.split('\n').forEach((v,j)=>a.text(v,192,155+j*17,11,ivory));
        c.restore();

        for(const y of [6,186])b(6,y,372,1,'#ae764b9c');
        for(const s of [1,-1]){
            const x=s===1?6:377;
            b(x,6,1,180,'#ae764b9c');
            for(const t of [1,-1]){
                const y=t===1?6:186;
                b(s===1?6:352,y,26,1,gold);b(x,t===1?6:174,1,13,gold);
                a.jewel(x+s*4,y+t*4,2,gold)
            }
        }
        b(14,13,76,17,'#141025dc');b(14,13,1,17,gold);
        a.text('序 幕',30,21.5,8,ivory);
        b(50,21,31,1,brass);
        for(let j=0;j<a.lines.length;j++){
            const x=50+j*10;
            a.jewel(x,21,j===i?4:2,j<=i?gold:'#c89268');
            if(j>i){b(x-1,21,3,1,ink);b(x,20,1,3,ink)}
        }
        b(352,13,18,17,'#141025dc');c.save();c.translate(-6,4);a.volumeIcon();c.restore();
        const hint=(key:string,label:string,x:number,primary=false)=>{
            const w=key==='Esc'?21:14,col=primary?ivory:gold;
            if(a.touch){a.text(label,x,201,8.4,col);return}
            const left=Math.round(x-(w+5+label.length*8)/2);
            b(left,194,w,13,primary?gold:'#614150');
            b(left+1,195,w-2,11,primary?'#512a32':'#281b2d');
            a.text(key,left+w/2,201,7.5,ivory);a.text(label,left+w+5,201,8,col,'left')
        };
        hint('R','重听',40);
        if(loading)a.text('旁白加载中…',192,201,8,ivory);
        else hint('E',(a.touch?'轻触':'')+(last?'进入第一章':'下一幕'),192,true);
        hint('Esc','跳过序幕',334)
    }
}
