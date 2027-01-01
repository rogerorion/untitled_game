// Transparent decorations only. The menu and all shortcuts are editable in Creator.
const fs = require('node:fs');
const { createCanvas } = require('@napi-rs/canvas');
const { sin, cos, PI, round } = Math;
const gold = '#dca557', light = '#ffe2a1', bronze = '#976039';

function plate(name, width, height, draw) {
    const surface = createCanvas(width, height), c = surface.getContext('2d');
    function dot(x, y, color, w=1, h=1) {
        c.fillStyle = color;
        c.fillRect(round(x), round(y), w, h);
    }
    function stroke(x,y,u,v,color,w=1) {
        const n = Math.ceil(Math.hypot(u-x,v-y)) || 1;
        for(let i=0;i<=n;i++)dot(x+(u-x)*i/n,y+(v-y)*i/n,color,w,w);
    }
    function diamond(x,y,r,color) {
        for(let i=-r;i<=r;i++)dot(x-r+Math.abs(i),y+i,color,1+2*(r-Math.abs(i)));
    }
    function bevel(inset, corner, color) {
        for(let y=inset;y<height-inset;y++) {
            const cut = Math.max(0,corner-Math.min(y-inset,height-1-inset-y));
            dot(inset+cut,y,color,width-2*(inset+cut));
        }
    }
    draw({dot,stroke,diamond,bevel});
    fs.writeFileSync('assets/Prefabs/ui/title/'+name+'.png',surface.toBuffer('image/png'));
}

function ornaments() {
    plate('SunAndWheat',275,58,({dot,stroke,diamond})=>{
        const x=137,y=28;
        for(let i=0;i<24;i++) {
            const a=i*PI/12, d=i%2?17:i%6?22:27;
            stroke(x+cos(a)*13,y+sin(a)*13,x+cos(a)*d,y+sin(a)*d,i%2?bronze:gold,2);
        }
        for(let j=-11;j<=11;j++)for(let i=-11;i<=11;i++){
            const r=Math.hypot(i,j);
            if(r<=11 && (r>9||r<7.8))dot(x+i,y+j,j<0?light:gold);
        }
        for(const sign of [-1,1]){
            const at=d=>x+sign*d;
            dot(sign===1?at(39):at(129),y+1,'#99704c',91);
            diamond(at(131),y+1,2,gold);
            stroke(at(29),y+6,at(72),y,gold);
            for(let i=0;i<6;i++){
                const u=at(35+7*i),v=y+4-round(i*.9);
                stroke(u,v,u+sign*6,v-5,gold,2);stroke(u+sign*3,v-2,u+sign*5,v-4,light,2);
                stroke(u+sign*2,v+2,u+sign*8,v+5,bronze,2);
            }
        }
    });
    plate('VigilStart',322,62,({bevel,dot,stroke,diamond})=>{
        bevel(0,12,'#321c22');bevel(1,11,gold);bevel(3,10,'#4d2327');bevel(5,9,'#893527');
        for(let y=6;y<=54;y++){
            const edge=6+Math.max(0,10-Math.min(y-5,56-y));
            dot(edge,y,y<8?'#ce6e40':y<14?'#a2462e':y<31?'#973a29':y<48?'#853025':'#70252a',322-2*edge);
        }
        for(const sign of [-1,1]){
            const at=d=>sign>0?d:321-d;
            for(const top of [true,false]){
                const yy=top?1:60;
                stroke(at(13),yy,at(74),yy,light);stroke(at(14),yy,at(2),yy+(top?12:-12),light);
                diamond(at(24),yy,1,light);
            }
            diamond(at(8),30,3,gold);diamond(at(8),30,1,light);
        }
        diamond(41,30,9,gold);diamond(41,30,7,'#7a2924');diamond(41,30,4,light);
        dot(22,30,gold,11);dot(50,30,gold,11);dot(41,15,gold,1,7);dot(41,39,gold,1,7);
    });
    plate('VigilOption',322,54,({bevel,dot,diamond})=>{
        bevel(1,9,'#815c3dbb');bevel(2,9,'#141926ef');
        for(const x of [13,308])diamond(x,26,2,bronze);
        for(const x of [32,250])for(const y of [1,52])dot(x,y,'#c58a4c',40);
    });
    plate('VigilSettings',150,46,({bevel})=>{
        bevel(0,7,'#d7ab64');bevel(1,7,'#121827f5');
    });
}
module.exports=ornaments;
if(require.main===module)ornaments();
