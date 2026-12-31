// Offline art contact sheet. No engine, save data or gameplay simulation.
const {createCanvas,loadImage}=require('@napi-rs/canvas');
const fs=require('node:fs'),path=require('node:path');
const root='assets/resources/sanctuary/';
const dest='local/圣所样板';
async function exportPoses(){
  const [bg,cast,rite]=await Promise.all(['court','cast','rite'].map(name=>loadImage(root+name+'.png')));
  const page=createCanvas(1536,1000), c=page.getContext('2d');
  c.imageSmoothingEnabled=false;
  const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
  const label=(text,x,y,px,color,weight=400)=>{
    c.fillStyle=color;c.font=weight+' '+px+'px "Microsoft YaHei", "SimHei", sans-serif';c.fillText(text,x,y);
  };
  const gold='#dfb373',cream='#fff0ce',ash='#c0b9b6';
  rect(0,0,1536,1000,'#171a24');
  label('来年无我    /    南方圣所',50,64,29,cream,600);
  label('报晓    ·    人物动作审看',1160,63,22,gold);
  rect(50,90,1436,2,'#846345');
  const draw=(img,x,y,w,h,X,Y,W,H)=>c.drawImage(img,x,y,w,h,X,Y,W,H);
  const pose=(col,x,y,s)=>draw(rite,col%12*176,Math.floor(col/12)*128,176,128,x-56*s,y-105*s,176*s,128*s);
  const actor=(row,x,y,s=1)=>draw(cast,0,row*128,128,128,x-64*s,y-105*s,128*s,128*s);
  c.save();c.beginPath();c.rect(50,114,1436,394);c.clip();
  draw(bg,77,278,1436,394,50,114,1436,394);
  rect(50,114,1436,394,'#1a21353c');
  for(const [x,y] of [[747,388],[710,396],[662,380],[804,393],[872,363]]){
      c.fillStyle='#16112287';c.beginPath();c.ellipse(x,y,25,6,0,0,Math.PI*2);c.fill();
  }
  actor(12,872,363);actor(6,739,367);actor(8,711,401);actor(21,662,380);
  actor(27,1293,245);actor(10,890,442);pose(30,747,388,1);
  c.restore();
  const panels=[[2,'01','探颈','钟声落下，十九再换手确认。'],[37,'02','合盔','托住下巴，沿铰点合下面甲。'],[65,'03','守夜礼','老兵蹬实后脚，扣臂拉起十九。']];
  panels.forEach(([col,no,title,caption],index)=>{
    const x=50+index*486;
    rect(x,545,464,276,'#30313c');rect(x,545,464,2,'#95754e');
    c.fillStyle='#161924';c.beginPath();c.ellipse(x+227,773,162,15,0,0,Math.PI*2);c.fill();
    pose(col,x+174,771,2.6);
    label(no,x+2,873,21,gold,600);label(title,x+60,874,28,cream,600);
    label(caption,x+2,919,21,ash);
  });
  rect(50,949,1436,1,'#5c4c43');label('第一章    /    十九',50,981,17,gold);
  label('离线素材审看图',1356,981,17,ash);
  fs.mkdirSync(dest,{recursive:true});
  fs.writeFileSync(path.join(dest,'圣所动作审看.png'),page.toBuffer('image/png'));
}
exportPoses().catch(e=>{console.error(e);process.exitCode=1;});
