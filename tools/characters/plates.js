// Optional, non-animated studies. They are never cycled as walking actors.
function study(ctx,id){
  const {box:B,poly:P,line:L,path:T,oval:O,at}=pixels(ctx);
  if(id==='boy'){
    ctx.translate(64,39);paintActor(ctx,'boy','pose',.36);return;
  }
  const m=bone;
  if(id==='back'){
    // Two pages in the grey register. The ring finger ends below the little finger.
    B(ink,6,33,116,70);B(ash[2],8,34,112,67);
    for(const x of [10,65]){
      B(flax[2],x,34,54,65);B(flax[4],x+1,31,51,65);
      B(flax[3],x+2,31,2,65);B(flax[5],x+5,33,45);
    }
    at(35,75,()=>{
      P(boots[1],-13,14,-11,-4,-12,-14,11,-14,12,5,15,14);
      for(const [x,y,u,v] of [[-9,-7,-19,-14],[-8,-11,-12,-29],[-2,-11,-3,-33],[4,-11,5,-19],[9,-10,14,-23]]){
        L(boots[1],x,y,u,v,5);L(flax[3],x,y,u,v,3);L(boots[2],x-2,(y+v)/2,x+2,(y+v)/2);
      }
      B(flax[3],-10,-10,20,14);T(boots[2],-9,2,-6,-4,6,-9);B(flax[2],-10,7,21,3);
    });
    at(90,46,()=>{
      O(boots[1],0,7,10,13);O(flax[3],0,6,9,11);B(boots[1],-10,5,20,4);
      P(boots[2],-21,33,-17,18,0,14,17,18,21,33,6,38,-5,38);
      P(flax[3],-20,32,-16,19,0,16,16,20,20,32,6,36,-5,36);
      T(ink,-17,25,-12,23,-8,21,-5,21);L(ink,-8,21,-6,18);
      for(let i=0;i<4;i++)B(boots[2],i*3-5,11,1,4);
    });return;
  }
  // Damp plaster under the folded sailcloth, on the remaining freight rack.
  for(const x of [40,79]){B(ink,x,13,10,103);B(boots[2],x+1,14,8,101);B(boots[4],x+2,15,2,99)}
  for(let y=22;y<116;y+=17){B(ink,34,y,60,11);B(boots[3],35,y+1,58,9);B(boots[4],36,y+2,55)}
  at(64,17,()=>{
    for(const q of [-1,1]){
      L(m[0],q*7,44,q*8,91,14);L(m[2],q*7,45,q*8,90,12);
      L(m[4],q*7-2,46,q*8-2,90,7);
      O(m[1],q*8,71,7,6);O(m[4],q*8-1,70,6,5);B(m[5],q*8-4,67,6);
      L(m[0],q*17,29,q*15,57,11);L(m[3],q*17,29,q*15,56,9);
      L(m[5],q*17-2,30,q*15-2,56,3);
    }
    P(m[1],-16,24,0,17,16,24,12,51,-11,51);
    P(m[4],-15,25,0,18,14,25,11,48,-10,48);
    for(let i=0;i<4;i++){const y=34+i*4;T(m[2],-12,y,0,y+3,12,y);L(m[5],-10,y+1,-2,y+3)}
    for(const q of [-1,1]){O(m[1],q*15,29,9,8);O(m[3],q*15,28,8,7);O(m[4],q*15-1,27,7,5)}
    T(m[1],-21,30,-16,28,-12,26,-10,27);L(m[2],-13,27,-12,25);
    O(m[1],0,12,11,14);O(m[3],0,11,10,13);O(m[4],-1,9,9,11);
    for(const q of [-1,1]){L(m[3],q*3,11,q*7,10,2);T(m[2],q*3,16,q*5,18,q*5,21)}
    B(m[5],-2,10,2,5);B(m[2],-1,15,3);B(m[1],-3,18,7);
    P(ash[1],-31,54,-18,59,20,42,31,41,29,94,-31,87);
    P(ash[2],-30,55,-16,60,21,44,30,43,27,92,-29,85);
    T(ash[4],-28,56,-14,61,23,45,28,44);
    for(let i=0;i<3;i++)T(ash[1],-25,62+i*7,-9,67+i*7,22,54+i*7);
  });
}
