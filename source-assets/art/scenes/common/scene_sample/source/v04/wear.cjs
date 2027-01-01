'use strict';
// Each stone starts at an exposed edge. A sunk root opens onto a narrow
// hairline, a small returning lip catches the light and the tip dies away.
// No stroke crosses the mortar onto its neighbour.
function fissure({B,P,T},r,k,x,y,dx,dy,shape){
  const point=(s,t)=>[x+dx*s,y+dy*t];
  const run=pts=>pts.map((n,i)=>i%2?y+dy*n:x+dx*n);
  const core=r[Math.max(1,k-3)],under=r[Math.max(2,k-2)],dim=r[k-1],glint=r[Math.min(k+1,r.length-1)];
  const edge=(col,...pts)=>T(col,...run(pts));
  const wedge=(col,...pts)=>P(col,...run(pts));
  const mark=(col,u,v,w=1)=>{const [a,b]=point(u,v);B(col,a+(dx<0?1-w:0),b,w);};
  switch(shape%6){
    case 0:
      wedge(under,-5,0,-3,2,1,3,3,1,7,0);
      edge(glint,-4,2,0,3,3,2);edge(core,-2,0,0,1,2,1);
      mark(dim,6,1,3);mark(glint,5,2,2);
      break;
    case 1:
      wedge(under,-2,0,0,3,3,4,6,2,8,0);
      edge(glint,-2,1,0,4,3,4,6,3);
      edge(core,0,0,2,2,5,2);edge(under,4,2,7,5,11,5);
      edge(dim,11,5,13,6,14,9,17,10);mark(dim,9,7,2);mark(glint,8,4,3);
      break;
    case 2:
      edge(glint,2,1,3,4,8,6);edge(under,0,0,1,4,5,5,7,7);
      edge(dim,7,7,8,10,10,11);edge(dim,4,5,0,7,-2,7);
      mark(core,0,1,2);mark(core,1,2,2);mark(under,-1,0,4);
      break;
    case 3:
      wedge(dim,-5,0,1,2,5,5,10,4,8,2,15,0);
      edge(glint,0,3,5,6,9,5);edge(under,-2,1,1,1,5,4,7,4);
      edge(core,1,0,4,2,6,2);mark(under,5,1,5);
      break;
    case 4:
      edge(dim,-2,0,1,1,3,3,10,4,13,6);
      edge(under,0,0,2,3,6,4);edge(glint,3,4,6,5,8,5);
      edge(dim,9,4,11,3,14,3);mark(core,0,1,2);
      break;
    case 5:
      edge(under,1,0,0,3,3,6,3,8);
      edge(glint,2,1,1,3,3,5);
      edge(dim,3,8,2,11,4,13);edge(dim,2,5,5,5,8,6);
      mark(core,0,0,3);mark(under,0,2,2);break;
  }
}
module.exports={fissure};
