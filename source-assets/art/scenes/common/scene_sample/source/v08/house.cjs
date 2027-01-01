'use strict';
// v08 • Keep the v07 framing, light direction and shadow passes.
// Touch and rain leave marks on exposed edges, not all over the surfaces.
const {ramp,dice,paper}=require('../paper.cjs');
const {shingles}=require('../v02/stonework.cjs');

function portal({A,B,T,P,O}){
  // The two rings hang away from the boards. The bit under the fingers
  // and the pivot on the left leaf catch the last of the sun.
  for(const x of [625,647])A(x,231,()=>{
    const sunny=x===625;
    const bronze=sunny?ramp('221326 542131 87412d b36335 dd8b3e f2b259 ffdd86')
                      :ramp('21152b 492036 793434 a55332 c67636 ea9f4a ffd17c');
    const grain=sunny?ramp('55262f 72302c 91422f a64e31 b45c36 c57847')
                     :ramp('3c1d30 54212c 75332b 8b402e 9e4e33 b7633b');
    P(grain[1],-7,-1,4,-7,8,-3,8,6,3,12,-4,11,-7,7);
    T(grain[3],-8,-2,-8,5,-6,9,-3,11,0,11);
    B(grain[4],-7,6,1,3);B(grain[4],-5,10,3);B(grain[3],2,10,3);
    P(grain[0],2,-7,7,-4,8,0,8,7,5,10,1,10,-3,5);
    P(bronze[0],0,-12,6,-6,5,3,0,7,-6,3,-6,-6);
    P('#403044',0,-11,5,-6,4,2,0,5,-5,2,-5,-6);
    T('#75505a',-5,-5,-5,-6,0,-10,2,-8);B(bronze[4],0,-9);
    O(bronze[0],0,2,6,7);O(bronze[2],0,2,5,6);
    O(bronze[0],0,2,3,4);O(grain[1],0,2,2,3);B(grain[2],-1,1,3,4);
    T(bronze[4],-5,4,-5,0,-3,-3,0,-3,3,-2,4,-1);
    T(bronze[5],-4,3,-4,0,-2,-3);B(bronze[6],-5,0,2,2);
    T(bronze[3],5,2,4,5,2,7,-2,7,-4,5);
    T(bronze[5],3,5,1,7,-2,7,-3,6);B(bronze[6],-2,7,2);
    B(bronze[0],-3,-7,7,6);B(bronze[3],-2,-7,5,5);
    B(bronze[4],-2,-6,4,3);B(bronze[5],-2,-7,4);B(bronze[6],-2,-6,2);
    B(bronze[2],-2,-3,4);B(bronze[5],-1,-4,2);
  });
  // Grain turns around a single knot. Scuffed kick plates and sill.
  T('#64302c',604,181,604,184,602,187,602,191,604,195,604,201);
  T('#ab5934',605,184,603,188,603,190,605,194);
  B('#622830',604,187,1,4);B('#58212a',605,189,1,2);
  T('#54212b',663,174,663,187,661,193,661,198);
  B('#864434',662,175,1,10);
  B('#ac5530',594,229,1,8);B('#ab522e',609,233,1,4);
  B('#a74c2c',674,227,1,6);
  T('#833c31',608,264,612,263,620,263,622,262,625,262);
  B('#ae5934',614,262,4);B('#96513c',628,262,2);
  B('#75342e',647,263,12,2);B('#94503c',650,263,5);
  T('#743832',678,260,675,261,675,263);
  B('#462536',601,270,5);B('#a76845',612,269,22,2);B('#c6844f',616,270,14);
  B('#c48b54',635,270,19);B('#d39658',637,270,8);B('#502937',673,269,8);
}

function banners({A,T,B,P}){
  // Bindings pull the cloth into uneven folds; retain both wheat emblems.
  for(const x of [497,775])A(x,147,()=>{
    const left=x===497;
    const c=left?ramp('32182b 5c1d2e 7a2330 9e322b c24a2a dc6230 f19546')
                :ramp('29172b 43172d 5c2034 852933 a13834 b54d38 d26a3a');
    P(c[2],-5,0,5,1,7,5,-6,5);
    P(c[4],-12,2,-8,3,-3,6,-11,5);
    P(c[1],7,2,12,0,11,6,5,7);
    T(c[3],-12,7,-7,7,-4,8,4,8,7,7);
    T(c[4],-10,13,-4,14,0,20,-4,17);
    T(c[1],5,11,9,14,10,21);
    P(c[2],4,67,8,59,6,75,2,84,0,84);
    T(c[4],-6,67,-7,75,-10,82);
    P(c[3],-3,81,0,74,-1,83,-4,87);
    T(c[5],-14,24,-14,36,-13,44);
    if(left){
      T(c[2],-17,75,-13,72,-11,72,-7,69);
      for(const [i,j] of [[-15,73],[-12,71],[-9,70]])T('#ca7643',i,j,i+1,j+2);
      T(c[1],4,88,3,92,2,93);
    }else{
      T(c[3],8,60,10,57,10,53);B(c[2],-13,26,1,4);
      T(c[4],-4,90,-2,92,-1,92);
      T(c[2],13,71,15,78,15,81);
    }
  });
}

// Carry v07's individual tile positions, including the half-tile offset,
// but group the slates by course. Only select exposed lips catch sunlight.
function slate({s,A,B,P,T}){
  // Expose the original course under the three older repair tiles to
  // reset their edges to the stagger before putting them back.
  const base=paper();shingles(base);
  for(const [x,y] of [[788,56],[812,56],[800,43]]){
    for(let v=y+9;v<=y+19;v++){
      const from=1+s.stride*v+4*x;
      base.s.data.copy(s.data,from,from,from+24*4);
    }
  }
  const seam=new Set([0x14172c,0x1f2640]),warm=new Set([0x352435,0x221c32]);
  const cool=ramp('1e223c 27314d 2c3854 374362 414f6e 4c5d7a 61728b 7a8599');
  const honey=ramp('302338 402e40 513845 64474d 815858 986755 b4805b c78c59');
  const old=ramp('272339 302c42 403b50 484354 585260 666074 7d7280 918386');
  const mask=Buffer.from(s.data),orig=(x,y)=>mask.readUInt32BE(1+x*4+y*s.stride)>>>8;
  for(let y=0;y<101;y++)for(let x=302;x<=999;x++){
    const k=orig(x,y),q=seam.has(k)?cool:warm.has(k)?honey:null;
    if(q){
      // Down-slope joins recede. The dark horizontal lap reads from 1×.
      const horizontal=[-1,1].some(t=>seam.has(orig(x+t,y))||warm.has(orig(x+t,y)));
      B(q[horizontal?1:2],x,y);
    }
  }
  const r=dice(730),pick=dice(511);
  for(let j=0;j<8;j++)for(let x=296-(j%2)*12;x<1000;x+=24){
    const k=r.one([3,3,4,4,4,4,5]),v=82-j*13+r.one([0,0,0,1,-1]);
    r(5,14);if(!r(0,4))r(3,10);
    if(x<302||x>976||v+19<0)continue;
    const light=x<560&&v<45;
    const browns=[0x504350,0x694f54,0x895f58,0x403346,0xb07655,0x916050];
    const sun=light&&browns.includes(orig(x+8,v+15));
    const nearSun=sun?browns.includes(orig(x+3,v+14)):false;
    const patched=(j===2&&(x===776||x===800))||(j===3&&x===788);
    const pal=patched?old:sun?honey:cool;
    const accent=pick(0,8);
    A(x,v,()=>{
      // Replace the regular left-hand stripes by interrupted facets.
      const left=nearSun?honey:cool;
      B(left[k],2,11,1,5);B(left[k],3,17,3);
      if(accent%3===0)T(left[k+1],2,13,2,15,5,18);
      if(!patched){
        if(!sun&&x>560){
          const n=pick.one([0,1,1,1,1,1,2]);
          P(pal[k],3,10,19,10,18,14,14,18,5,18,3,16);
          if(n!==1){
            P(pal[k+n-1],3,11,16,10,16,13,12,14,10,16,6,16,3,15);
          }
          if(accent===1||accent===3)P(pal[k+1],4,11,11,11,9,13,6,13,4,14);
        }
        if(accent<4)B(pal[k],5,18,10);
        if(accent===2||accent===5)B(pal[k+1],pick(5,10),18,pick(4,8));
        if(accent===3)T(pal[k-1],15,17,18,15,20,12,22,12);
      }else{
        // Three replacement slates of violet stone; keep the staggered lap.
        P(old[1],0,8,22,8,24,15,21,20,5,20,0,17);
        P(old[4],1,9,22,9,22,16,20,18,4,18,1,16);
        T(old[6],2,13,2,16,5,18,11,18);
        B(old[3],2,9,20,2);B(old[5],6,12,7);
        P(old[3],14,17,17,16,22,12,22,16,20,18,15,18);
      }
    });
  }
  // A few chipped corners, rather than a repeated wear pattern.
  for(const [x,y,k] of [[471,74,4],[530,88,3],[707,21,4],[765,61,4],[830,36,3],[850,88,4],[917,48,5],[970,22,4]]){
    A(x,y,()=>{
      P(cool[1],-5,0,-2,-1,0,-3,2,-3,3,-1,6,1);
      T(cool[k+1],-5,-1,-3,-1,0,-4,2,-4);
      B(cool[2],0,-2,3);B(cool[k],3,-2,2);
    });
  }
  // Cool braces on the lip of the slate roof.
  for(const x of [456,532,760,836,912,988]){
    B('#585465',x+1,100,2,5);B('#34334a',x+1,106,2,3);
    B(x===456?'#ba8359':'#857782',x+1,100,2);
  }
}

// Flatten the sunward edges where boots polish the nosing. Group the
// rubbed stone in the centre and let the edges keep their cool patina.
function steps({A,B,P,T}){
  const sand=ramp('723a33 995135 b76d42 ce8b52 e19f5c edb16a f6c47c fdd28a ffe7a8');
  const lilac=ramp('28243d 353149 49445d 5d576f 726b81 8a8091 9d90a0 afa2ab');
  const rose=ramp('664046 88534b 9e6750 b47f60 c4936e d8a776 ecb87e f6ce98');
  // The warmer half of the threshold and the well-trodden route.
  for(const [x,y,w,c] of [[593,284,14,sand],[616,304,22,sand],[650,325,16,sand],
    [606,346,28,sand],[642,346,12,sand],[621,369,28,sand],[568,369,16,sand]]){
    A(x,y,()=>{
      P(c[7],0,-1,4,-2,9,-2,13,-3,w,-3,w-2,-1,w-4,0,1,0);
      B(c[7],1,0,w-3);B(c[8],2,0,Math.floor(w*.55));
      B(c[5],5,1,w-5);B(c[4],7,2,Math.min(7,w-8));
    });
  }
  // One filled nick with a low-contrast change in the colour of the mortar.
  const fill=ramp('705969 897788 9b8590 b39994 ceb29f');
  P(fill[1],702,301,710,300,713,301,718,300,717,304,715,306,704,305);
  P(fill[3],702,301,709,300,713,301,718,300,715,303,704,303);
  T(fill[4],703,303,714,303,716,302);
  B(fill[0],707,305,6);B(fill[2],706,306,8);
  // Battered corner on the lower right, with the other treads intact.
  T(sand[5],723,342,726,344,730,344,731,346);
  T(sand[7],725,344,728,345,729,346);
  B(sand[3],728,346,4,2);B(sand[1],730,347,2);
  // Rubbed stone on the handrail ends, beneath the light.
  T(rose[6],486,330,490,326,495,324);B(sand[7],487,330,3);
  B(rose[5],484,335,4);B(rose[4],486,336,5);
  T(lilac[6],506,337,510,336,513,334);B(lilac[5],507,338,2);
  B(lilac[5],761,343,6);B(lilac[4],772,344,7);
  T(lilac[3],754,333,756,336,759,337);B(lilac[5],756,335,3);
  B(rose[3],519,298,5);B(lilac[5],750,319,3);
  // Shaded feet collect damp moss at the very bottom of the blocks.
  patina({A,B,P,T},484,376,true);
  patina({A,B,P,T},773,377,false);
}
function patina({A,B,P,T},x,y,lit){
  const c=lit?ramp('35313a 504337 705637 886b38 a47e40')
             :ramp('282438 333342 424644 555842 6d6d46');
  A(x,y,()=>{
    P(c[1],-1,0,2,-3,5,-3,7,-6,10,-6,10,-4,16,-3,17,-2,20,-2,21,0);
    P(c[2],0,-1,4,-4,6,-3,7,-5,9,-5,9,-3,15,-3,18,-1);
    B(c[3],2,-4,3);B(c[3],8,-5,2);B(c[3],10,-4,3);B(c[2],14,-5,2);
    B(c[2],5,-7,2);T(c[3],16,-3,18,-2,20,-2);
    B(c[0],4,-1,6);B(c[1],16,-1,2);
  });
}
function footing(p){
  const {T,B,P}=p;
  for(const x of [361,443,475,793,948])patina(p,x,314,false);
  const dark='#413949',ash='#51495b';
  T(ash,400,298,407,300,408,303,413,304);B(dark,409,303,4);
  B(ash,814,289,4);B(dark,813,290,3);B('#887686',815,291,3);
  T('#625769',800,296,804,296,805,298,812,298);
  T('#7e6b72',476,293,481,293,483,295,486,295);
}
function house(p,name){
  if(name==='08_house')footing(p);
  if(name==='10_stairs')steps(p);
  if(name==='09_roof')slate(p);
  if(name==='08_house')portal(p);
  if(name==='13_carving')banners(p);
}
module.exports={house};
