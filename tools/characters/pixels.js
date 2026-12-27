// Integer spans keep silhouettes and equipment crisp at every animation frame.
function pixels(ctx) {
  const round = Math.round;
  function box(c,x,y,w=1,h=1) {
    ctx.fillStyle=c;
    ctx.fillRect(round(x),round(y),round(w),round(h));
  }
  function line(c,x,y,X,Y,w=1) {
    const n=Math.max(1,Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y))));
    const r=Math.floor(w/2);
    for(let i=0;i<=n;i++) box(c,x-r+(X-x)*i/n,y-r+(Y-y)*i/n,w,w);
  }
  function path(c,...pts) {
    for(let j=2;j<pts.length;j+=2) line(c,pts[j-2],pts[j-1],pts[j],pts[j+1]);
  }
  function poly(c,...pts) {
    let lo=Infinity,hi=-Infinity;
    for(let i=1;i<pts.length;i+=2) {lo=Math.min(lo,pts[i]);hi=Math.max(hi,pts[i]);}
    for(let y=Math.floor(lo)+.5;y<hi;y++) {
      const cuts=[];
      for(let i=0,j=pts.length-2;i<pts.length;j=i,i+=2) {
        const a=pts[i+1],b=pts[j+1];
        if((a>y)!==(b>y)) cuts.push(pts[i]+(pts[j]-pts[i])*(y-a)/(b-a));
      }
      cuts.sort((a,b)=>a-b);
      for(let i=1;i<cuts.length;i+=2) {
        const x=Math.round(cuts[i-1]);
        if(Math.round(cuts[i])>x) box(c,x,Math.floor(y),Math.round(cuts[i])-x);
      }
    }
  }
  function oval(c,x,y,rx,ry) {
    for(let i=-ry;i<=ry;i++) {
      const d=round(rx*Math.sqrt(1-i*i/((ry+.25)*(ry+.25))));
      box(c,x-d,y+i,d*2+1);
    }
  }
  function at(x,y,fn) {
    ctx.save();ctx.translate(round(x),round(y));fn();ctx.restore();
  }
  return {box,line,path,poly,oval,at};
}
const ramp = s=>s.split(' ').map(x=>'#'+x);
const ink='#16131c';
const steel=ramp('22202d 353541 505568 798291 acb8bc eae3cd');
const gold=ramp('3d2523 744129 a06635 c78d44 ecc371 fff0ac');
const wine=ramp('311823 521c29 78232f a63732 d25637 f48d50');
const boots=ramp('231921 412927 603a2c 895637 b7824f e6b974');
const flax=ramp('40302d 695047 98775a c9a678 e3ca99 fff1c1');
const bone=ramp('39333e 575058 807679 afa69a d6cebb fff1d5');
const flesh=ramp('482628 78382a ab583b cd7950 e89f69 f8c48a');
const blue=ramp('15202c 223442 305164 4f7480 84a09b cad3b2');
const moss=ramp('222423 363d32 565b3e 808358 a9a365 d5c482');
const soot=ramp('201b23 342a34 50404a 705455 986e59 b78966');
const ice=ramp('20232f 2e3948 485a6a 698798 9fb9bf e8f2e0');
const plum=ramp('251c2a 3b2a3b 5c354b 815061 a37372 d1a48a');
