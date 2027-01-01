'use strict';
const {ramp,dice,paper}=require('../paper.cjs');
const {get,put,paintMap,palette,pools,num}=require('./light.cjs');
const {lowGrowth,front,foliage,fern,grass}=require('../verge.cjs');
const {green,amber,pine,copper,tuft,spray,bough}=require('../orchard.cjs');
const {rock,cool}=require('../masonry.cjs');
const s=a=>a.map(c=>c.slice(1)).join(' ');
const myrtle=ramp('14172a 1b2033 262b3d 313c48 3c504b 526049 72764b 969048 bfa753 e2c473');
const fox=ramp('19182c 2a1c33 43213a 64263a 8a3238 a43f34 c15a32 e1833b f0ac54 fcd16c');
const olive=ramp('181b2a 202638 2f3242 404649 565b45 72713e 908640 b89d47 d7b054 f7c970');
const sage='171b2c 21253a 282e40 393e4a 494f47 5c5c44 7d7544 978345 c6a954 e6c672';
const deep='121429 16182e 1b2032 202c3c 293a42 344945 435849 697046 8f8343 c5a050';
const bricks='17172b 20203a 292943 373550 47465f 5b5972 747087 928699 c59174 d9a775';
const map=palette([s(rock),bricks],[s(cool),bricks],[s(green),sage],[s(pine),s(myrtle)],[s(copper),s(fox)],
  ['323637 474935 5b5a3e 68683d 777644 8e884b a39b54 bbb166 d6bd72','292737 353348 403d4e 524c4e 645e45 837141 a38a45 c79c47 e5be61'],
  ['554640 6b5646 856949 9b7952 a88a61 b6986d bba07a cbb189','2d2433 3c3247 4f4155 655058 775d5d 8f756e a88b74 ba976b']);
const shadeMap=palette([s(rock),bricks],[s(cool),bricks],[s(green),s(myrtle)],[s(pine),deep],[s(copper),s(fox)]);
function cover(p){
  lowGrowth(p);paintMap(p.s,map);
  const r=dice(864),{P,T,B}=p;
  for(const [x,y,w,h] of [[79,381,72,43],[284,361,105,36],[392,318,51,18],[1218,400,86,33],[360,662,75,41],[969,668,76,28],[1100,596,75,40],[202,630,103,22]]){
    for(let i=0;i<26;i++){
      const a=x+r(-w,w),b=y+r(-h,h);
      grass(p,a,b,r(3,6),r,r(6,12)*.1,olive);
      if(r(0,2))B(olive[6],a+r(-4,3),b,5);
      if(i%5===0){
        T(olive[5],a,b,a-2,b-10,a-5,b-16);
        B(olive[7],a-5,b-15,3,3);B(olive[8],a-5,b-18,2,3);
      }
    }
  }
}
function cluster(p,x,y,c,seed,w=24,h=16,k=4){
  const r=dice(seed),{P,B,T}=p;
  for(let i=0;i<w*1.5;i++){
    const a=r(-w,w),b=r(-h,h);if((a/w)**2+(b/h)**2>1)continue;
    const u=x+a,v=y+b,j=k+r(-1,1)-(b>h*.32?1:0),dx=r(-7,7),n=r(3,8);
    P(c[j-1],u-4,v-3,u+4,v-4,u+dx+3,v+n-2,u+dx,v+n+1,u+dx-4,v+n-2);
    P(c[j],u-5,v-4,u,v-2,u+4,v-5,u+dx+3,v+n-3,u+dx,v+n,u+dx-4,v+n-3);
    P(c[j+1],u-5,v-4,u,v-2,u+dx,v+n,u+dx-4,v+n-3);
    if(r(0,1))B(c[j+2],u-4,v-3,3);
  }
}
function cascade(p,x,y,w,h,c,seed){
  const r=dice(seed),{P,B,T}=p;
  for(let n=0;n<7;n++){
    let a=x+r(-w,w),b=y-8;const l=r(12,h);
    for(let i=0;i<l;i+=10){
      const u=a+r(-7,6),v=b+10;
      T(c[2],a,b,u,v);
      if(i<l-12||n%2){
        cluster(p,a,b,c,seed+i+n*13,7,5,i<10?5:r(3,4));
      }else B(c[4],a,b,3,4);
      a=u;b=v;
    }
  }
  for(let i=-w;i<w;i+=15)cluster(p,x+i,y+r(-10,0),c,seed+i,18,10,r(4,5));
}
function garden(p){
  foliage(p);paintMap(p.s,map);
  const {P,B}=p;
  // The mossy seam at the base of the wall is in the shade of the eaves.
  const r=dice(346);
  for(const [x,y,w,h,c,k] of [[96,299,72,34,myrtle,4],[283,323,57,32,myrtle,3],[1266,342,52,51,myrtle,3],[1015,295,32,31,olive,3],[963,118,34,15,olive,4],[1223,175,52,22,fox,4],[368,107,41,23,fox,3]]){
    tuft(p,x,y,w,h,c,k,r);
  }
  cascade(p,970,108,39,109,myrtle,638);
  cascade(p,1007,175,22,53,olive,317);
  cascade(p,360,107,33,90,fox,75);
  cascade(p,1235,176,62,71,fox,123);
  cascade(p,935,106,32,57,fox,871);
  cascade(p,406,119,24,36,olive,35);
  cascade(p,282,181,38,65,myrtle,58);
  for(const [x,y] of [[94,352],[152,390],[235,409],[323,355],[342,378],[346,319],[1061,382],[1217,356],[1145,405],[1168,405],[36,411],[475,373],[1003,303]]){
    fern(p,x,y,r(6,11)/10,myrtle);
    cluster(p,x-5,y+1,olive,x,14,6,5);
    for(let i=0;i<7;i++){
      const a=x+r(-12,15),b=y+r(-12,4);
      B(fox[4],a,b,3,3);B(fox[7],a,b,3);B(fox[6],a-1,b,2,2);
    }
  }
}
function foreground(p){
  front(p);paintMap(p.s,shadeMap);
  const {P,B,T,L}=p,r=dice(31);
  for(const [x,y,w,h,c,k] of [[14,605,76,45,myrtle,3],[1230,619,105,60,myrtle,3],[1258,526,76,42,fox,3],[1170,543,49,27,fox,3],[1265,633,93,77,fox,3],[1125,717,75,45,myrtle,3],[98,684,98,56,myrtle,3],[349,757,113,58,myrtle,3],[1057,726,108,54,fox,3]]){
    bough(p,x,y,w,h,c,k,451+x);
  }
  for(const [x,y,c] of [[44,576,olive],[100,636,fox],[141,657,fox],[246,639,myrtle],[315,712,myrtle],[1010,702,myrtle],[1054,678,fox],[1090,616,myrtle],[1236,546,fox],[1157,572,fox]]){
    cluster(p,x,y,c,x,33,14,4);fern(p,x+6,y-11,1.5,c);
  }
  for(const [x,y] of [[146,643],[247,655],[335,695],[31,599],[1010,710],[1101,625],[1132,588]]){
    for(let i=0;i<11;i++){
      const u=x+r(-23,28),v=y+r(-19,19);
      T(myrtle[4],u-4,v+5,u-4,v,u,v-6);
      B('#702f42',u-1,v-6,6,4);B('#a74038',u-3,v-7,6,3);B('#d97241',u-2,v-8,4,2);
    }
  }
}
module.exports={cover,garden,foreground,cluster,cascade,myrtle,fox};
