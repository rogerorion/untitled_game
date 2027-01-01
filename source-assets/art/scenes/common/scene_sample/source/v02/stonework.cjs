'use strict';
const {paper,dice,ramp}=require('../paper.cjs');
const {put,get,pools,key,palette,oak,paintMap,num}=require('./light.cjs');
const {wall,coping,facade,steps,rock,cool,tile,oak:beam}=require('../masonry.cjs');
const {door,roof,windowBay,lamp}=require('../granary.cjs');
const {bench,gable}=require('../joinery.cjs');
const from=a=>a.map(c=>c.slice(1)).join(' ');
const shade='19182e 272238 333047 3c3953 4c4862 5f5e76 79748a 918696 b3a197 d8ad80';
const dusk='1b192e 302839 473947 5e4953 705968 8b6c6b a68072 c29878 e3af78 f1c581';
const amber='2b1f31 412936 603844 7a4843 a05e45 bd7d51 d8925d e7a862 f8c77a ffe0a1';
const facing='1c1b33 2c293e 403851 51485e 66596c 786e7c 8b8290 a99799 caaba0 d8ad85';
const ashen='181525 211b2d 302132 402836 52313d 69383d 8a4f42 b67654 df9451';
const roofs=['14172c 1e223c 28304e 313c5b 415073 566788 76839e 9692a1 b8a197','221c32 30253b 403346 504350 694f54 895f58 b07655 d2955e fac474'];
const basic=palette([from(rock),shade],[from(cool),shade],[from(beam),ashen],[from(tile),roofs[0]],['312e3a','282238']);
const faded=palette([from(rock),dusk],[from(cool),dusk],oak,[from(tile),roofs[0]],['312e3a','413044']);
const glint=palette([from(rock),amber],[from(cool),amber],oak,[from(tile),roofs[1]],['312e3a','613942']);
const violet=palette([from(rock),facing],[from(cool),facing],[from(beam),ashen],[from(tile),roofs[0]],['312e3a','332a44']);
function wash(s,draw,shift=()=>0){
  const p=paper();draw(p);
  const bank=[basic,violet,faded,glint];
  for(let y=0;y<720;y++)for(let x=0;x<1280;x++){
    const i=y*s.stride+x*4+1;if(!s.data[i+3])continue;
    const id=Math.max(0,get(p.s,x+shift(x,y),y)/65793-1),n=get(s,x,y);
    put(s,x,y,bank[id][n]??n);
  }
}
function boundaries(p){
  wall(p,0,198,1280,5,19,5,863);
  coping(p,0,170,1280,22,12,6);
  wash(p.s,({P,B})=>{
    B(key[1],0,170,1280,41);
    P(key[2],1004,170,1149,170,1280,218,1280,257);
    P(key[3],1019,170,1197,170,1280,187,1280,199,1133,188);
    P(key[2],0,181,95,190,145,232,0,210);
  });
}
function house(p){
  facade(p);
  const {P,B,T}=p;
  // Narrow overhang at the threshold, shadow underneath the spring of the arch.
  P('#30273e',615,254,667,200,693,231,691,262,644,265);
  windowBay(p,420,false);windowBay(p,868,true);
  door(p);
  wash(p.s,({B,P})=>{
    B(key[1],344,148,617,123);
    P(key[0],761,144,986,141,978,298,918,296,832,236,845,217);
    P(key[2],381,133,564,131,753,262,751,316,563,309,512,243,468,238,427,212);
    P(key[3],400,137,513,136,600,195,586,198,666,253,624,247,705,301,581,301,521,224);
    B(key[0],324,101,654,41);
    P(key[1],340,138,442,131,474,162,498,188,478,186,501,198,459,190,451,217,351,178);
    P(key[0],340,138,428,138,475,161,426,164,432,171,354,184);
    P(key[0],355,213,386,218,435,242,417,242,461,265,411,259,459,286,395,274);
    P(key[3],434,202,471,221,482,235,451,224);
    P(key[3],486,250,521,268,527,293,494,277);
    B(key[2],772,181,3,50);B(key[2],942,202,2,49);
  });
  // Upper arch reveals two orders of cut stone.
  const mould=ramp('362839 574057 726172 897580 695365 463044 302337');
  const lit=ramp('4e3037 84443a b76544 f5b565 c37c50 814636 412738');
  for(let y=115;y<193;y++)for(let x=553;x<=719;x++){
    const ring=Math.round(Math.hypot(x-636,y-198))-77;
    if(ring>=0&&ring<7)B((x<571&&y>158?lit:mould)[ring],x,y);
  }
  for(const x of [501,777,951]){
    B('#b48164',x-18,180,1,46);B('#d99c6b',x-16,227,7,1);
  }
}
function shingles(p){
  roof(p);
  wash(p.s,({B,P})=>{
    P(key[2],365,0,556,0,659,42,690,77,445,82);
    P(key[3],349,0,430,0,559,45,516,44,563,66,413,39);
  });
  const {B,L,T,P}=p,r=dice(472);
  for(let j=0;j<8;j++){
    for(let x=296-(j%2)*12;x<986;x+=24){
      const y=82-j*13;
      if(x<400||x>972)continue;
      if(r(0,2)===1){
        const k=x<572&&y<44;
        T(k?'#e6a462':'#7b88a1',x+2,y+16,x+5,y+18,x+r(8,17),y+18);
        B(k?'#a7674f':'#4d597b',x+4,y+9,5,2);
      }
    }
  }
  // Rain-darkened timber fascia and tin gutter.
  B('#19162c',348,103,651,6);B('#434054',349,103,645);
  B('#b58359',453,103,72); B('#74646b',757,103,94);
  for(let x=380;x<1000;x+=76){
    B('#1c182e',x,98,6,14);B('#45465b',x+1,98,3,12);B('#918683',x+1,98,2,6);
  }
}
function flight(p){
  steps(p);
  wash(p.s,({B,P})=>{
    B(key[1],485,254,310,130);
    P(key[2],490,250,659,250,728,291,728,312,789,334,789,382,480,382);
    P(key[3],504,256,555,253,589,274,607,271,645,302,621,298,733,353,726,356,773,386,553,385,511,333,551,329,493,286);
    P(key[0],698,248,782,255,781,329,729,309,691,290,728,294);
    P(key[1],485,310,531,332,528,338,537,343,501,341,555,373,518,366,531,383,490,383);
    B(key[2],750,330,23,16);
    P(key[1],534,271,578,271,586,277,572,280,583,284,567,286,560,280,532,281);
    P(key[2],644,323,659,324,689,344,682,341,686,345,665,338,675,339);
  },(x,y)=>{
    if(x<526||x>745||y<273)return 0;
    const i=(y-273)%26,t=Math.floor((y-273)/26);
    return (i<2?0:i<19?-4:4)+(t===1?7:t===2?-5:0);
  });
  const {B,T,P}=p;
  for(const [x,y,w] of [[547,291,58],[554,317,78],[545,343,100],[584,369,70]]){
    B('#fdd48e',x,y-1,w,1);B('#ffe3ac',x+8,y-1,17,1);
    B('#bd865a',x+w-8,y-3,14);
    B('#c58256',x+w+21,y-1,13);
    B('#e3ae74',x+w+4,y-2,5);
    B('#b87350',x+12,y+2,14,2);
  }
  for(const x of [509,763]){
    const a=x===509?'#c7986d':'#95818a';
    B('#4b384d',x-14,350,28,4);B('#856267',x-13,354,26,2);B(a,x-13,356,22);
    B('#2f2437',x-15,375,32,3);B('#695260',x-15,372,30,2);
    T(a,x-10,332,x,327,x+10,332,x,337,x-10,332);
  }
}
function timber(p){bench(p);gable(p);paintMap(p.s,palette(oak,[from(tile),roofs[0]]));}
module.exports={house,boundaries,flight,shingles,timber,shade,facing,dusk,amber,wash};
