'use strict';
const {ramp,dice}=require('../paper.cjs');
// Broad leaves at the foot of the lamp, rusty bracken on the warmer bank.
const blue=ramp('17192f 1b2435 223342 2a4449 39564e 516955 717b53 928951 ab9752 c49f54');
const rust=ramp('1d192f 2e2030 462431 633137 7e3933 984332 b15833 ca733b de9245 e9b65a');
const olive=ramp('1a1c2c 23293a 303a43 434e45 555f48 727143 867c46 9a8a47 b79c51 c9b261');
function sprig({P,B,T,A},x,y,dx,dy,c,k,seed,wide=false){
  let r=dice(seed);
  A(x,y,()=>{
    const t=a=>[Math.round(dx*a),Math.round(dy*(a+(1-a)*a*.65))];
    const dir=dx>0?1:-1;
    const path=[...t(0),...t(.38),...t(.74),...t(1)];
    T(c[Math.max(2,k-1)],...path);T(c[k],...t(.45),...t(.74),...t(1));
    for(let i=0;i<7;i++){
      const side=dir*(i%2===0?1:-1),[a,b]=t(.21+.107*i);
      const w=r(5,8)+(wide?2:0),u=side*w+dx*.08,v=side*dir*3-r(4,7);
      const z=i<2?k-1:i<5?k:k+1;
      const q=wide?4:3;
      P(c[Math.max(z-1,2)],a,b+1,a+u*.05,b+v*.5-q+1,a+u*.66,b+v-2,a+u,b+v,
        a+u*.70,b+v*.45+2,a+u*.32,b+2);
      P(c[z],a,b,a+u*.16,b+v*.48-q+1,a+u*.6,b+v-2,a+u,b+v,
        a+u*.54,b+v*.46+1,a+u*.35,b+1);
      if(i>1)T(c[z+1],a+u*.25,b+v*.5-q+2,a+u*.72,b+v-1,a+u,b+v);
      if(i===6||r(0,3)===1)B(c[z+1],a+u*.49-1,b+v*.5-1,3);
    }
  });
}
function near(p){
  const {P,B,T,A,O}=p;
  const stone=ramp('171527 262138 35314b 4b4057 5b5164 706171 978079 b0957c');
  const iron=ramp('16152a 262037 393247 534654 714f49 916955 b88b63');
  // Detached lantern. A left nut remains in the mounting plate and one fixing has rusted away.
  A(997,618,()=>{
    O(stone[3],1,3,17,5);O(iron[0],0,2,15,5);O(iron[2],0,1,14,5);
    O(iron[3],-1,0,12,4);T(iron[5],-13,1,-10,-2,-2,-4,4,-4);
    O(iron[1],0,1,8,3);O(iron[0],0,1,6,2);
    T(stone[5],-7,2,-3,4,3,4,8,2);B(stone[6],-5,4,4);B('#757693',-4,1,7);
    B('#a79283',-1,1,3);B(iron[0],-12,-3,4,5);B(iron[4],-11,-4,3,4);
    B(iron[6],-11,-4,2);B(iron[1],8,0,3,2);
    T(iron[4],8,3,6,5,6,8,5,9,5,11);B(stone[6],-27,8,7);B(stone[5],-23,7,8);
    T(stone[4],-27,-1,-24,-2,-20,-2,-18,-3);
  });
  // Keep the eye off the foreground. The leaf masses have a quieter local contrast than the hero.
  for(const [x,y,dx,dy,c,k,wide] of [
    [48,651,19,-22,blue,3,1],[65,652,30,-15,blue,3,1],[52,651,-18,-15,blue,3,0],
    [207,674,-9,-27,blue,3,1],[216,674,13,-18,blue,3,0],
    [235,642,-16,-27,olive,4,1],[240,644,20,-31,olive,4,1],[238,636,4,-30,blue,4,1],
    [312,694,-6,-21,rust,3,1],[302,689,18,-19,rust,3,0],[318,697,22,-13,blue,3,0],
    [1032,650,-10,-37,olive,4,1],[1037,638,8,-28,blue,4,1],[1036,643,-25,-21,blue,4,1],
    [1025,653,-19,-13,blue,3,1],[1021,646,-7,-24,blue,3,0],
    [1150,647,-28,-21,blue,3,1],[1151,648,-6,-26,blue,4,1],[1156,649,19,-15,blue,3,1],
    [1232,563,17,-34,rust,5,0],[1235,561,-9,-20,rust,4,1],[1226,562,-29,-17,rust,4,0],
    [1096,713,-17,-24,rust,3,1],[1102,712,7,-17,rust,3,1]
  ])sprig(p,x,y,dx,dy,c,k,x*317+y,wide);
  // A couple of dry leaves caught at the top of the plinth.
  P('#492a3b',974,626,971,623,977,623,981,621,984,623,982,625,985,626,981,627);
  T('#9c5135',973,623,979,623,982,622);B('#be783c',975,623,3);B('#804039',977,624,6);
}
module.exports={near};
