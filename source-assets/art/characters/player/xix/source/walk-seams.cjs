'use strict';
// Close only short, enclosed seams at the strap, elbows and torn hem.
// Leave the open air between a moving boot and the cloth intact.
module.exports=function finish(cell,row,col,region){
  if(row===8&&col===0)return;
  const {data,stride}=cell;
  for(let y=54;y<89;y++)for(let x=33;x<96;x++){
    const a=y*stride+4*x+4;
    if(data[a] || (region&&!region(x,y)))continue;
    for(const step of [4,stride]){
      const cross=step===4?stride:4;
      if(!data[a-step])continue;
      let n=0;
      while(n<3&&!data[a+n*step]&&data[a+n*step-cross]&&data[a+n*step+cross])n++;
      if(!data[a+n*step])continue;
      for(let j=0;j<n;j++)data.writeUInt32BE(0x16131cff,a-3+j*step);
      break;
    }
  }
};
