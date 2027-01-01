// Each face is painted on the same grid as the figure. Dots let the lining show.
'use strict';
const skin = {
  '#':'#16131c', k:'#271c25', h:'#40242a', w:'#653734', r:'#96513d', j:'#c0764e',
  s:'#d98a5f', t:'#eda574', l:'#ffd09a', c:'#fcbd87', e:'#ece1c9', i:'#516067',
  z:'#342933', d:'#54373a', b:'#79504a', u:'#a46552', f:'#c37c61', g:'#a56b41',
};
// Rows start at the hairline. Eye corners, stubble and the two sides of the jaw
// are independent clusters. No scaling or high-resolution portrait layer.
const faces = {
  a: [
    '...kwwkkkkhhhhkkk...',
    '..khhwjjrrhhwrwhkk..',
    '..khrrsssjjjsrwhkkk.',
    '..kwjjttttttsjrhhkk.',
    '..wkkkhrtjwwhhhrhkk.',
    '..hrrhhjshkkkkrwhkk.',
    '..hrrrjsjrrjjrjwhhk.',
    '..h###rst####krwwhk.',
    '..h#ietlse#ietjrrwk.',
    '..wjrjtltrrjssrrrh..',
    '..wssjstsjcttjrwrh..',
    '..wjjwrhrjssjrwrdk..',
    '..dujssssjjjrbrddk..',
    '...dhhhhhhrjubddz...',
    '...dbrrjjrrubbdz....',
    '....bujjjrubddz.....',
    '.....dbbbdbdz.......',
    '......zzzzz.........'
  ],
  b: [
    '..kkhhhhhhhhhwhhkk..',
    '.khwwwrrjjjrjwwwrhk.',
    '.hhrrjrsssstjrrjrwk.',
    '.hwjjjjrsstsssrjjwh.',
    '.whhhhhwjtjjrwhhhhk.',
    '.hrwkkkhwjrrhkkkkrh.',
    '.wjjrwwkwtjrhwwjrrh.',
    '.wjk####rtsjr####kh.',
    '.wrje#ietslre#ierwh.',
    '.hrjjrrjjtljrrjsrwk.',
    '.hwrsjrrjttjsstrwdk.',
    '.kdbrrjrwhwwjjrubdk.',
    '.#zdbbwddhhdhbbddz#.',
    '..zdhhkkkkkkkhhdzz..',
    '..kdddbrrjjrrbdddk..',
    '..#zddbbrrrrbbddz#..',
    '...#zddddbbddddz#...',
    '.....#zzzzzzzz#.....'
  ],
  c: [
    '..kkhhwkkhhkkwhhhk..',
    '.khwgwrrhwhwrjwhgwk.',
    '.khwrhjtwrswrjjwrhk.',
    '.hhjhhjtsrtstsstwhk.',
    '.hhrwrrtsttttsstsrk.',
    '.hwrhkkhhsttjhkkhwk.',
    '.hwjrstjwrttjstjrrk.',
    '.hhjhkkkkrscjrkkkwh.',
    '.rwjseektlclteektjh.',
    '.wwjtcijtssltsijtwh.',
    '..wrjctsttclstcjsw..',
    '..hfjssssjrrjtsjrk..',
    '..dujjssssttssjjrk..',
    '...bujrwhhhhwwjrd...',
    '....bufsjssjjrud....',
    '.....busjssjrud.....',
    '......dbbubbd.......',
    '.......zzzz.........'
  ]
};
function head(p,id) {
  const {B,L,T,P,O,iron:m,ink,bronze:g}=p;
  const wide=id==='b',soft=id==='c';
  const x=wide?13:12;
  // H01 dome, temple guards and dark cloth under the raised visor.
  P(ink,-x,18,-x,9,-x+2,5,-6,1,-3,1,-2,0,3,0,4,1,7,2,x,7,x,19,6,24,-6,24);
  P(m[1],1-x,17,1-x,9,4-x,5,-5,2,-2,2,-1,1,2,1,7,3,x-1,8,x-1,18,5,22,-6,22);
  P(m[2],1-x,16,1-x,9,-8,5,-4,2,3,2,8,5,10,10,-2,9,-6,16);
  P(m[3],2-x,10,3-x,6,-5,3,2,2,6,4,4,6,-6,9);
  T(m[4],-9,6,-6,4,-3,3,1,3);B(m[5],-5,4,3);
  const crest=wide?1:soft?3:-3;
  L(m[1],crest,1,crest+(soft?2:-1),8,2);
  L(m[4],crest-1,1,crest+(soft?0:-3),7);B(m[5],crest-1,1,2);
  B(ink,-x+1,10,x*2-2,10);
  B(ink,-x+2,18,x*2-4,3);
  B(ink,-10,21,20);if(wide)B(ink,9,16,6,6);
  const jaw=wide?10:9;
  P(ink,-jaw,17,jaw,17,jaw,21,wide?6:4,25,-5,25,-jaw,21);
  for(let row=0;row<faces[id].length;row++){
    for(const [i,v] of [...faces[id][row]].entries())if(v!=='.') B(skin[v],i-10,row+7);
  }
  // Locks below the brim and the turn of the cheek guard.
  if(soft) {
    B(skin.h,-3,14,2);B(skin.h,4,14,2);
    for (const ix of [-5,3]){
      B(skin.e,ix,15,4);B(skin.k,ix+1,15,2);B(skin.h,ix+1,15);
      B(skin.t,ix,16);B(skin.i,ix+1,16);B(skin.k,ix+2,16);B(skin.c,ix+3,16);
    }
    B(skin.w,0,18,2);B(skin.j,2,18);B(skin.j,-4,19);
    B(skin.r,-3,19);B(skin.w,3,19);B(skin.t,3,20);B(skin.s,4,20);
    B(skin.s,-2,21,4);B(skin.t,-1,21,2);
    B(skin.j,-5,17,2);B(skin.j,5,17,2);
    T(skin.b,-6,20,-4,22,-2,22);B(skin.d,-4,22);B(skin.b,4,22);B(skin.d,2,23,2);
    P(ink,-12,17,-7,18,-6,23,-10,23,-13,23,-12,21);
    T(skin.h,-11,18,-11,21,-12,22,-9,22,-7,21);
    T(skin.w,-10,19,-10,21,-11,22);
    T(skin.h,-7,10,-6,11,-6,14,-5,15);
    T(skin.w,-6,10,-5,11,-5,12,-4,13);
    T(skin.h,-1,9,0,10,0,12,1,11,2,10);
    B(skin.r,-1,10,2);B(skin.r,-6,11);B(skin.j,-4,10,2);
    T(skin.h,5,9,5,11,6,12);B(skin.w,6,10);
    T(skin.h,-9,16,-10,20,-6,22);B(skin.w,-9,19,2);
  } else if(!wide){
    B(skin.c,-5,16);B(skin.j,-6,16);
    B(skin.b,-6,21);B(skin.d,-5,22,2);B(skin.r,0,21,2);B(skin.b,2,20);B(skin.d,4,19);
    T(skin.h,3,10,4,12,6,11,7,15);B(skin.w,5,11,2);
    B(skin.w,-7,10,2);B(skin.h,-5,10);
    T(skin.r,6,17,7,16,7,18,6,19);
  }else{
    B(skin.h,6,10,2,2);B(skin.k,-9,12,1,3);
    B(skin.r,-8,16);B(skin.r,7,16);B(skin.h,-3,13);B(skin.h,2,13);
    B(skin.w,-7,17,2);B(skin.w,6,17);
    B(skin.e,-6,15);B(skin.k,-5,15);B(skin.i,-4,15);B(skin.c,-3,15);
    B(skin.e,3,15);B(skin.k,4,15);B(skin.i,5,15);B(skin.c,6,15);
    T(skin.b,-6,18,-6,20,-4,21);B(skin.b,6,19,1,2);
    B(skin.d,-4,22,2);B(skin.d,3,22,2);B(skin.w,1,17);B(skin.k,6,20);B(skin.k,-7,20);
  }
  for(const side of [-1,1]){
    const near=side===(soft?-1:1);
    const h=near?(wide?21:soft?18:20):18;
    const w=near?(wide?4:5):3;
    const u=(x+1)*side;
    P(ink,u,10,u+side,13,u,h,u-3*side,h+1,u-w*side,h-1,u-(w-1)*side,11);
    P(m[1],u-side,11,u,14,u-side,h-1,u-3*side,h,u-(w-1)*side,h-2,u-(w-2)*side,12);
    L(m[side===-1?3:2],u-side,13,u-side,h-2,2);
    B(m[side===-1?4:3],u-(side===1?2:1),13,1,near?4:3);
    T(ink,u+side,13,u+side,h-2,u-side,h,u-3*side,h+1);
    if(!soft&&side===1) { B(m[1],u-4,16,2,4);B(m[2],u-3,16,1,4); }
    if(near){T(m[3],u-3*side,h-3,u-3*side,h-1,u-2*side,h-1);B(m[4],u-2*side,h-1)}
  }
  // The front edge is raised on C, nearly level above B's low brows.
  const peak=wide?1:soft?4:-3, y=soft?8:wide?9:8;
  const left=-x-1,right=x+1;
  P(ink,left,10,-8,y-3,peak,y-5,8,y-3,right+1,10,right,14,peak+5,y+2,
    peak,y+1,peak-5,y+2,left,14);
  P(m[2],left+1,10,-8,y-2,peak,y-4,8,y-2,right,10,right-1,13,peak+4,y+1,
    peak,y,peak-5,y+1,left+1,13);
  P(m[3],left+2,10,-7,y-2,peak,y-4,peak+3,y-1,peak,y,peak-6,y+1,left+2,12);
  T(m[4],left+2,10,-7,y-2,peak,y-3,peak+4,y-2,9,y);
  B(m[5],peak-4,y-2,3);B(m[4],peak-1,y-3,2);
  for(let i=-2;i<=2;i++) B(m[0],peak+i*2,y-2+Math.floor(Math.abs(i)/2),1,2);
  if(wide) {
    T(m[1],-9,6,-8,7,-6,7);B(m[4],-9,7);B(m[1],7,9,2);
  }
  T(m[4],left+2,12,peak-5,y,peak+1,y-1,peak+4,y);B(m[5],peak-5,y,3);
  for(const side of [-1,1]){
    const u=(x-1)*side;
    O(ink,u,12,2,2);B(m[2],u-1,11,3,3);
    B(g[2],u-1,11,2,2);B(g[4],u-1,11);B(m[4],u-1,13);B(ink,u-1,14,3);
  }
}
module.exports=head;
