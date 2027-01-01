'use strict';
// Shared by the offline keyboard preview and the GIF. Values in eighths of
// a turn, clockwise from screen right. The diagonal poses are transient.
module.exports = function strideController(x,y,initial=0,seed=null){
  const bearings=[2,4,0,6], dx=[0,-4,4,0], dy=[2,0,0,-2];
  const clip=(v,a,b)=>Math.max(a,Math.min(b,v));
  let dir=initial, angle=bearings[dir], destination=dir, phase=3, state='rest';
  // Manual control may take over midway through a step, including on a pivot.
  if(seed){
    state=seed.kind;
    if(seed.row<8)phase=seed.col;
    else if(seed.col>=4){
      angle=1+2*(seed.col%4);
      phase=seed.col<8?3:9;
    }
  }
  const pose=(kind,row,col)=>{
    state=kind;
    return {x,y,kind,row,col};
  };
  function travel(d,scale) {
    const u=clip(x+dx[d]*scale,52,388), v=clip(y+dy[d]*scale,126,260);
    const moved=x!==u || y!==v;
    x=u; y=v;
    return moved;
  }
  const rest=()=>pose('rest',8,dir);
  function advance(request) {
    const held=Number.isInteger(request)&&request>=0&&request<4;
    if(held)destination=request;
    // Follow the shortest arc. A reversal also passes through a profile or
    // a front / rear stance, so no pose jumps through a half revolution.
    if((held||state==='turn') && bearings[destination]!==angle){
      const delta=(bearings[destination]-angle+8)%8;
      const support=phase<6;
      if(state==='walk' && (phase%6===0 || phase%6===1 || phase%6===5)){
        return pose('brake',4+dir,phase);
      }
      angle=(angle+(delta<4||delta===4&&support?1:7))%8;
      phase=support?3:9;
      if(angle%2) return pose('turn',8,4+(angle-1)/2+(support?0:4));
      dir=bearings.indexOf(angle);
      if(dir!==destination) return pose('turn',dir+4,phase);
      if(!held) return pose('brake',dir+4,phase);
      if(!travel(dir,.5)) return rest();
      return pose('start',4+dir,phase);
    }
    if(!held) {
      if(state==='walk') return pose('brake',dir+4,phase);
      return rest();
    }
    if(state==='rest'||state==='brake'){
      phase=phase<6?3:9;
      if(!travel(dir,.5))return rest();
      return pose('start',dir+4,phase);
    }
    if(!travel(dir,state==='start' ? .5 : 1)) {
      return state==='walk'?pose('brake',dir+4,phase):rest();
    }
    if(state!=='start')phase=(phase+1)%12;
    return pose('walk',dir,phase);
  }
  return {advance};
};
