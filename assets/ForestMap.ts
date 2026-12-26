import { Art, box, H, light, Pen, Prop, shadow, surface, W } from './PilgrimMap';
import { Forest, sites } from './Forest';

const ink='#241f35', bronze='#be7144', rim='#ffd68a';
export class ForestMap {
    floor=surface(W,H);
    props:Prop[]=[];
    fires=[[84,124],[126,124],[766,176],[607,176],[995,304],[1139,171]];
    trunks:number[][]=[];
    constructor(public c:Pen, art:Art, public state:Forest){
        let seed=1349;
        const rnd=(max:number)=>Math.floor((seed=seed*16807%2147483647)*max/2147483647);
        const f=this.floor,b=(x:number,y:number,w:number,h:number,col:string)=>box(f,x,y,w,h,col);
        const prop=(x:number,y:number,draw:()=>void)=>this.props.push({x,y,draw});
        const tile=(x:number,y:number,sx:number,sy:number,w:number,h:number)=>{
            prop(x,y,()=>{shadow(c,x,y,w*.4);c.drawImage(art.market,sx,sy,w,h,x-w/2,y-h,w,h)});
        };
        // Moss, frost and leaf litter use the same sixteen-pixel grid as the road.
        b(0,0,W,H,'#3f7160');
        for(let i=0;i<1300;i++){
            const x=rnd(W),y=rnd(H);
            f.drawImage(art.ground,x<580?304:64,128,48,48,x,y,48,48);
        }
        b(0,0,W,H,'#233d54b4');
        const trail=(points:number[][],radius:number)=>{
            for(let i=1;i<points.length;i++){
                const [x,y]=points[i-1],[u,v]=points[i],n=Math.ceil(Math.hypot(x-u,y-v)/4);
                for(let j=0;j<=n;j++){
                    const a=x+(u-x)*j/n,d=y+(v-y)*j/n,r=radius+rnd(5);
                    for(let h=-r;h<=r;h+=2){
                        const k=Math.floor(Math.sqrt(r*r-h*h));
                        b(a-k,d+h,k*2,3,a>720?'#947456':'#716678');
                    }
                }
            }
        };
        trail([[1380,204],[1120,205],[1030,154],[970,140],[915,96],[790,100],[765,206],[795,310],[862,324],[981,288],[1070,248],[1120,205]],18);
        trail([[1030,154],[985,210],[760,205],[670,205],[566,234],[455,118],[379,138],[273,217],[167,211],[100,148]],15);
        trail([[1240,196],[1220,110]],9);trail([[564,238],[490,309]],10);
        for(const i of [1,4,11]){
            const [x,y]=sites[i];
            for(let j=-59;j<=59;j++){
                const k=Math.round(Math.sqrt(59*59-j*j)*1.2)+rnd(6);
                b(x-k,y+j,k*2,1,i===11?'#746579':'#947456');
            }
            for(let j=0;j<44;j++){
                const a=j*Math.PI/22,X=x+Math.cos(a)*68,Y=y+Math.sin(a)*55;
                b(X-4,Y,8,3,'#443447');b(X-4,Y-1,7,2,j%4?'#b5a19a':'#f3bf72');
            }
        }
        for(let i=0;i<20000;i++){
            const x=rnd(W),y=rnd(H);
            b(x,y,rnd(4)+1,1,['#271d3647','#ffebaa42','#c8d1dc35'][i%3]);
            if(i%12===0){b(x,y,3,2,'#4c3849');b(x+1,y,3,1,i%5?'#dc9657':'#fbd777')}
        }
        // River and rock ledges. Leave a continuous corridor on each bank.
        for(let j=0;j<H;j+=4){
            const a=619-rnd(6),d=731+rnd(7);
            b(a-6,j,d-a+12,4,'#433947');b(a-8,j,6,4,'#b59984');b(d+2,j,6,4,'#b59984');
            b(a,j,d-a,4,'#53a1a8');b(a+3,j,d-a-6,4,'#326384');b(645+rnd(10),j,50+rnd(10),4,'#274763');
            for(let k=0;k<3;k++)b(a+rnd(95),j+rnd(4),3+rnd(12),1,'#91f3e447');
        }
        for(let i=0;i<8;i++){
            b(752+i*9,293+i*2,9,44,'#564956');b(754+i*9,294+i*2,7,41,'#b6b0ab');
            b(755+i*9,295+i*2,1,40,'#e4d8c0');
            for(let j=0;j<4;j++)b(757+i*9,299+i*2+j*9,2,4,'#796476');
        }
        for(const [x,y,dy] of [[756,184,-1],[756,220,1]]){
            for(let i=0;i<24;i++){
                const u=x+Math.round(i*i*.06),v=y+i*4*dy;
                b(u,v,6,7,ink);b(u+1,v,4,5,'#aaa4a8');b(u+2,v+1,2,3,'#443647');
            }
        }
        for(let i=0;i<22;i++){
            const x=810+i*10;
            if(x>910&&x<950)continue;
            this.log(x);
        }
        const tree=(x:number,y:number,sx:number,sy:number)=>{
            this.trunks.push([x,y]);
            prop(x,y,()=>{shadow(c,x,y,19,5);c.drawImage(art.trees,sx,sy,64,64,x-32,y-64,64,64)});
        };
        for(let i=0;i<660;i++){
            const x=rnd(W),y=rnd(H);
            if(x>584&&x<764)continue;
            const inner=y>=52&&y<=390&&x>30&&x<1370;
            if(inner&&(sites.some(([u,v],n)=>Math.hypot(x-u,y-v)<([1,4,11].includes(n)?99:50))||
                (x>765&&x<1040&&y>76&&y<365)||Math.abs(y-212)<55||rnd(4)))continue;
            const sx=rnd(4)===0?80:16,sy=x<584?240:[0,80,160,240,0][rnd(5)];
            tree(x,y,sx,sy);
        }
        // Bracket the paths with the four seasons from the supplied atlas.
        for(const [x,y,s] of [
            [1320,161,0],[1278,149,80],[1194,129,240],[1143,118,0],[1098,107,160],[1054,125,0],
            [1310,311,160],[1262,298,0],[1216,308,80],[1175,337,240],[1106,330,0],[1063,346,160],
            [989,106,0],[966,96,80],[1009,232,240],[884,264,0],[847,255,160],[914,275,80],
            [1020,376,0],[916,379,160],[782,268,240],[781,146,0],
            [576,157,240],[545,136,240],[490,84,240],[568,348,240],[428,296,240],[469,380,240],
            [358,119,240],[292,115,240],[234,127,240],[172,160,240],[166,275,240],[199,337,240],
            [129,248,240],[314,336,240],[390,255,240]
        ]){
            tree(x,y,16,s);tree(x+23,y+12,80,240);
            for(let j=0;j<7;j++){
                const u=x+rnd(64)-32,v=y+rnd(22)-9;
                f.drawImage(art.trees,256+rnd(4)*16,s+32,16,16,u,v-14,16,16)
            }
        }
        for(const [x,y] of [[1000,322],[1018,319],[1036,316],[991,339],[1009,336],[1027,333]]){
            b(x,y,13,17,'#392536');b(x+1,y+1,11,15,'#8f5040');b(x+1,y+1,11,4,'#c5ae8f');
        }
        // Grindstone, winch, shoulder cast, memorial stones and western furnace.
        for(const [x,y] of [[1110,187],[791,98],[767,205]]){
            prop(x,y,()=>{
                shadow(c,x,y,14);box(c,x-10,y-12,20,12,ink);box(c,x-9,y-10,18,8,bronze);
                for(let i=-8;i<=8;i++){
                    const h=Math.round(Math.sqrt(64-i*i));box(c,x+i,y-11-h,1,h*2+1,'#383449');box(c,x+i,y-11-h,1,h,'#c4c5b8')
                }
                box(c,x-2,y-13,5,5,rim);box(c,x-1,y-12,3,3,ink);
                if(x!==1110)box(c,x,y-12,13,2,state.north?'#81ffcb':bronze)
            });
        }
        tile(1220,111,352,179,16,29);tile(1069,270,385,96,30,32);tile(1060,272,288,208,16,16);
        for(const [x,y] of [[444,119],[490,306]]){
            prop(x,y,()=>{
                shadow(c,x,y,15);box(c,x-13,y-5,26,6,ink);box(c,x-12,y-6,24,5,'#9d91a1');
                box(c,x-8,y-23,16,17,'#675c76');box(c,x-7,y-24,13,16,'#c4bcb7');
                if(x===444){box(c,x-5,y-31,10,10,'#dbd6c6');box(c,x-11,y-22,21,5,'#f3eada');box(c,x-8,y-21,2,4,'#524759')}
                else for(let j=0;j<3;j++)box(c,x-5,y-21+j*4,8-j,2,'#665779')
            })
        }
        prop(105,133,()=>{
            for(let i=0;i<5;i++)for(let j=0;j<4;j++)c.drawImage(art.market,266,412,26,20,40+i*26,53+j*20,26,20);
            box(c,89,88,32,45,ink);box(c,94,99,22,34,'#97374a');box(c,98,111,14,22,'#ff7640');
            light(c,105,119,43,'#ff9e47b5')
        });
    }
    private log(x:number){
        const b=(y:number,h:number,col:string)=>box(this.floor,x,y,11,h,col);
        b(191,15,ink);b(192,11,'#663e36');b(193,3,bronze);b(199,1,'#b75d37');
        const f=this.floor;
        box(f,x,191,2,13,'#482537');box(f,x+2,194,6,1,'#e1a461');
        if(x%30===0){
            box(f,x,186,6,20,ink);box(f,x+1,187,4,17,bronze);box(f,x,187,6,3,rim)
        }
    }
    clear(x:number,y:number){
        if(x<=47||x>=1353||y<=48||y>=370)return false;
        if(x>607&&x<744&&(!this.state.lowered||y<189||y>221))return false;
        if(y>187&&y<210&&x>805&&x<1034&&(!this.state.north||x<924||x>945))return false;
        if(x<176&&y<=134)return false;
        return !this.trunks.some(([u,v])=>Math.abs(x-u)<9&&Math.abs(y-v+3)<7);
    }
    river(t:number){
        const c=this.c;
        for(let i=0;i<140;i++){
            const x=619+i*29%99,y=(i*57+t*(13+i%9))%H;
            box(c,x,y,3+i%9,1,'#baf2ef91');
        }
        if(!this.state.north){
            for(let i=0;i<3;i++){
                box(c,917,190+i*6,36,4,ink);box(c,918,191+i*6,34,1,'#dbd4be')
            }
        }
        const n=this.state.lowered?19:3;
        for(let i=0;i<n;i++){
            const x=600+8*i;
            box(c,x,181,8,48,ink);box(c,x+1,183,7,43,i%3?'#a46747':'#834636');
            box(c,x+1,184,1,41,'#dc985d');box(c,x+4,190+i%5,1,23,'#6c3f3b');
            for(let y of [185,223])box(c,x+3,y,2,2,ink)
        }
        if(!this.state.lowered){
            for(let j=0;j<9;j++){box(c,719,160+j*8,28,8,ink);box(c,720,161+j*8,25,7,bronze)}
            for(let x of [721,741])box(c,x,161,3,69,ink)
        }else for(let y of [181,225])for(let x=600;x<753;x+=24){
            if(x<744)for(let j=0;j<24;j++){
                const dy=Math.floor(3*Math.sin(j/24*Math.PI));
                box(c,x+j,y-7+dy,1,2,ink);box(c,x+j,y-8+dy,1,1,'#ce9665')
            }
            box(c,x,y-11,5,13,ink);box(c,x+1,y-10,3,11,bronze);box(c,x,y-10,5,2,rim)
        }
    }
    atmosphere(t:number){
        // Cool dusk over the trees. Small pools of lamplight are added after this pass.
        box(this.c,0,0,W,H,'#21244529');
        for(let i=0;i<110;i++){
            const x=i*97%W+Math.sin(t+i)*11,y=i*73%H+Math.cos(t*.73+i)*9;
            if(Math.sin(t*1.6+i)>.15){box(this.c,x,y,2,2,'#fff3a6');light(this.c,x,y,8,'#fbee665f')}
        }
    }
}
