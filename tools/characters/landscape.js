// A 320 × 240 miniature behind the actors, painted once per chapter.
function landscape(canvas,ch) {
  const ctx=canvas.getContext('2d'), {box:B,poly:P,oval:O,line:L,path:T}=pixels(ctx);
  let seed=7701;
  const r=n=>Math.floor(n*((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296));
  const river=ch===2;
  const pal=[
    '343037 895747 d18250 ffcc77 ffe49e c18a57 89644e 584448 35323b 21232c 14171e 867052 c49653 5c473a',
    '323242 87505a e48453 ffbb73 ffdc95 b27054 875953 61434a 3e333c 28232d 16161e 805b42 c48a54 533839',
    '182634 375266 65939c b1c2af f2dca1 7e9b98 557682 425865 293e4b 1d2b37 10181f 586c68 c6a870 3d4d53'
  ][ch];
  const c=ramp(pal);
  const grad=ctx.createLinearGradient(0,0,0,150);
  [0,.34,.63,.84,1].forEach((v,i)=>grad.addColorStop(v,c[i]));
  ctx.fillStyle=grad;ctx.fillRect(0,0,320,240);
  const sun=river?208:116;
  for(let i=0;i<6;i++){
    ctx.globalAlpha=.07+i*.018;O(c[4],sun,81,65-i*8,65-i*8);
  }
  ctx.globalAlpha=1;O('#fff3c4',sun,81,17,17);
  for(let j=0;j<34;j++){
    const x=r(340)-20,y=16+r(93),len=14+r(68);
    for(let i=0;i<len;i++){
      const h=Math.floor(Math.sin(i/len*Math.PI)*(2+Math.sin(i*.23)+Math.cos(i*.42)))+r(2);
      ctx.globalAlpha=.24;B(c[y<70?0:1],x+i,y-h,1,h+1);ctx.globalAlpha=.5;
      if(r(4))B(c[4],x+i,y+1);
    }
  }
  ctx.globalAlpha=1;
  for(let j=0;j<3;j++){
    for(let x=0;x<320;x++){
      const y=Math.round(95+j*18+13*Math.sin(x*.046+j*3)+4*Math.cos(x*.126)+r(3));
      B(c[5+j],x,y,1,180-y);
    }
  }
  function tower(x,y,w,h){
    const m=c[7];
    B(m,x,y,w,h);B(c[6],x,y,2,h);
    P(m,x-2,y,x+w*.5,y-w*1.9,x+w+2,y);
    L(c[6],x-1,y,x+w*.5,y-w*1.9);
    L(m,x+w*.5,y-w*1.9-5,x+w*.5,y);
    B(m,x-1,y+3,w+2,2);
    for(let j=0;j<3;j++)B(c[3],x+3+j*3,y+7,1,4);
  }
  if(!river){
    for(let j=0;j<55;j++) {
      const x=40+r(240),y=126+r(20),w=7+r(12);
      B(c[7],x,y,w,35);P(c[7],x-2,y,x+w*.5,y-w*.7,x+w+1,y);
      if(r(2))B(c[3],x+2,y+3,1,2);
    }
    if(!ch){
      tower(188,97,11,44);tower(225,89,14,54);
      tower(203,84,15,57);tower(240,107,9,44);
      P(c[7],177,135,181,116,210,96,238,113,253,139);
      for(let i=0;i<7;i++)B(c[3],190+i*7,116,2,7);
      tower(71,112,10,45);tower(96,122,7,33);
    } else {
      for(let x=52;x<261;x+=36){
        B(c[8],x,129,24,31);P(c[8],x-5,131,x+7,113,x+28,130);
        B(c[8],x+15,116,4,10);B(c[2],x+7,136,5,7);B(c[8],x+9,136,1,7);
      }
    }
  }
  for(let j=0;j<7;j++){
    const x=136+r(45),y=60+r(27);
    T(c[8],x-3,y-1,x,y+1,x+2,y-1,x+4,y-1);
  }
  const mist=ctx.createLinearGradient(0,105,0,171);
  mist.addColorStop(0,'transparent');mist.addColorStop(1,c[3]);
  ctx.fillStyle=mist;ctx.fillRect(0,105,320,69);
  for(let i=0;i<95;i++){
    const x=r(320),h=r(27)+(river?r(47):0);
    if(x>115&&x<201)continue;
    B(c[8],x,165-h,2,h);
    for(let j=2;j<h;j+=3){
      const d=1+r(2)+j/7;
      P(c[8],x,165-h+j-6,x-d,165-h+j+4,x+d,165-h+j+4);
    }
  }
  B(c[river?6:8],0,162,320,40);
  for(let j=0;j<370;j++)B(c[5+r(4)],r(320),163+r(23),1+r(14));
  function bough(x,y,len,angle,depth){
    const u=x+Math.cos(angle)*len,v=y+Math.sin(angle)*len;
    L(c[9],x,y,u,v,1+Math.floor(depth*depth/6));
    if(depth>0)for(let n=0;n<2;n++)bough(u,v,len*(.55+r(20)/100),angle+(n?.42:-.57)+r(20)/40-.25,depth-1);
    else if(!river)for(let n=0;n<7;n++)O(c[8+r(2)],u-5+r(11),v-4+r(9),2+r(4),1+r(3));
  }
  for(const side of [-1,1]){
    const x=160+side*112;
    bough(x,178,50,-1.57-side*.2,6);
    if(!river&&!ch){
      // Stone colonnade and weathered pennants.
      for(let i=0;i<10;i++){
        B(c[9],x-15,16*i,30,16);B(c[8],x-side*10-2,16*i,5,15);
        B(c[10],x-16,16*i,33,2);B(c[7],x-side*14,16*i+3,1,10);
      }
      for(const y of [28,147,153]){B(c[10],x-21,y,43,6);B(c[7],x-21,y,43);}
      const u=160+side*84;
      L(c[9],x,36,u-side*12,36,3);
      P('#521d27',u-10,38,u+10,38,u+10,94,u+6,90,u+4,97,u,104,u-9,93);
      B('#843332',u-8,38,4,53);B('#702830',u,38,5,56);
      B(c[12],u-8,40,16);B(c[12],u-8,43,16);
      for(let a=0;a<8;a++)L(c[12],u,65,u+7*Math.cos(a*.785),65+8*Math.sin(a*.785));
      O(c[12],u,65,5,5);O('#71212a',u,65,3,3);O(c[12],u,65,1,1);
      L(c[12],u,71,u,84);
    }
    for(let i=0;i<60;i++){
      const u=x-40+r(80),v=154+r(35);O(c[8+r(3)],u,v,7+r(7),4+r(6));
    }
  }
  B(c[10],0,181,320,60);
  for(let y=181;y<240;y+=3+Math.floor((y-180)/5)){
    const h=3+Math.floor((y-180)/5);
    for(let x=-r(30);x<320;){
      const w=18+r(24)+h;
      const k=Math.abs(x+w/2-153)+.75*(y-180);
      B(c[k<55?13:k<96?8:9],x,y,w-1,h-1);
      B(c[k<61?11:8],x+2,y,w-4);
      if(k<53)B(c[12],x+3,y,r(w-5));
      for(let j=0;j<8;j++)B(c[8+r(2)],x+r(w),y+r(h),r(4)+1);
      x+=w;
    }
  }
  for(let i=0;i<460;i++){
    const a=r(2)?1:-1,x=160+a*(62+r(105)),y=185+r(55),h=r(22);
    L(c[8+r(3)],x,y,x+r(10)-5,y-h);
    if(!river&&r(8)===0)L(c[11+r(2)],x,y-h,x+2,y-h-6,2);
  }
  for(let j=0;j<55;j++)B(c[12],r(320),r(222),1,r(3)===0?2:1);
}
