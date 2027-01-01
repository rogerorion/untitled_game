// From the project root: node tools/characters/relations.cjs
// Read the exported atlas as data, never run its viewer or synthesize new identities.
const fs = require('node:fs');
const path = require('node:path');
const {createCanvas, loadImage, GlobalFonts} = require('@napi-rs/canvas');
const root = path.resolve(__dirname, '../../requirements');
const html = fs.readFileSync(path.join(root,'08_characters','untitled_characters.html'),'utf8');
const records = JSON.parse(/^const people=(\[.*\]);/m.exec(html)[1]);
const characters = new Map(records.map(p => [p.id,p]));
const art = new Map();
const W=1760, H=1312, scale=3;
const canvas=createCanvas(W*scale,H*scale), c=canvas.getContext('2d');
c.scale(scale,scale);
for(const [name,file] of [['Ming','NotoSerifSC-VF.ttf'],['Hei','msyh.ttc'],['Strong','msyhbd.ttc']]){
  const font=path.join(process.env.WINDIR||'C:/Windows','Fonts',file);
  if(fs.existsSync(font))GlobalFonts.registerFromPath(font,name);
}
const gold='#edc17a', kin='#e6a6a2', bond='#83d3be', foe='#ff8a66', clue='#99b9f2';
const paper='#fff1d6', light='#cdc7b9', ink='#111920', tau=2*Math.PI;
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function stroke(col,w,dots=[]){
  c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dots);c.stroke();c.setLineDash([]);
}
function line(pts,col,w=1,dots=[]){
  c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));stroke(col,w,dots);
}
function poly(pts,col){
  c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=col;c.fill();
}
function disc(x,y,r,col,edge,w=1){
  c.beginPath();c.arc(x,y,r,0,tau);
  if(col){c.fillStyle=col;c.fill()}
  if(edge)stroke(edge,w);
}
function diamond(x,y,r,col){poly([[x,y-r],[x+r,y],[x,y+r],[x-r,y]],col)}
function font(size,style){
  c.font=(style==='Ming'?'700 ':'')+size+'px "'+style+'", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';
}
function text(str,x,y,size,col=paper,style='Hei',align='center'){
  font(size,style);c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.fillText(str,x,y);
}
function glow(x,y,r,col){
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');
  rect(x-r,y-r,r*2,r*2,g);
}
function rays(x,y,ri,ro,count,col){
  c.save();c.translate(x,y);
  for(let i=0;i<count;i++){
    const depth=i%4===0?ro:i%2===0?ri+(ro-ri)*.68:ri+(ro-ri)*.36;
    poly([[-2,-ri],[0,-depth],[2,-ri]],col);c.rotate(tau/count);
  }
  c.restore();
}
function seal(x,y){
  rays(x,y,21,47,24,gold);disc(x,y,22,ink,gold,2);disc(x,y,18,null,gold);
  poly([[x-11,y-5],[x-5,y],[x,y-12],[x+5,y],[x+11,y-5],[x+7,y+6],[x-7,y+6]],gold);
  line([[x-7,y+10],[x+7,y+10]],gold,2);
}
function backdrop(title,keys,quote,source){
  rect(0,0,W,H,'#11191e');
  glow(460,310,770,'#85532829');glow(1690,600,700,'#3b534524');
  glow(1450,1070,600,'#31457030');glow(365,1210,670,'#74362720');
  glow(880,640,465,'#c6934b1e');
  let seed=1937;
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i<5700;i++){
    const side=rnd()>.94?2:1;rect(40+rnd()*(W-80),38+rnd()*(H-80),side,side,'#edc17a19');
  }
  // Low silhouette of the riverbank, seen through the mist below the cast.
  for(let layer=0;layer<2;layer++){
    const col=layer?'#0b1319':'#253036';
    for(let x=32;x<W-32;x+=2){
      const y=H-79+layer*15+Math.floor(7*Math.sin(x/40)+15*Math.cos(x/121)+rnd()*4);
      rect(x,y,2,H-30-y,col);
      if(rnd()>.925){
        const h=12+rnd()*30;
        for(let k=0;k<3;k++)poly([[x,y-h+k*7],[x-6-k*2,y-h*.5+k*9],[x+6+k*2,y-h*.5+k*9]],col);
        rect(x-1,y-24,2,30,col);
      }
    }
  }
  for(const x of [25,31]){c.strokeStyle=x===25?'#98764b':'#615039';c.lineWidth=x===25?2:1;c.strokeRect(x,x,W-2*x,H-2*x)}
  for(const x of [31,W-31])for(const y of [31,H-31]){
    c.save();c.translate(x,y);c.scale(x===31?1:-1,y===31?1:-1);
    line([[0,71],[0,23],[23,0],[71,0]],gold,2);
    line([[7,47],[7,26],[26,7],[47,7]],'#98764b',1.3);
    diamond(11,11,7,gold);diamond(11,11,4,ink);diamond(26,26,4,gold);c.restore();
  }
  seal(106,100);
  text('来年无我',173,96,59,paper,'Ming','left');
  line([[439,73],[439,126]],'#977548',1.5);
  text(title,470,99,45,gold,'Ming','left');
  text('人 物 关 系 图',W-78,76,29,paper,'Ming','right');
  keys.forEach(([col,str],i)=>{
    const x=W-68-(keys.length-i)*205;
    line([[x,129],[x+45,129]],col,2.8,col===clue?[7,5]:[]);
    if(col===kin)diamond(x+24,129,5,col);
    else if(col!==clue)arrow(x+46,129,0,col);
    text(str,x+60,127,22,light,'Hei','left');
  });
  line([[65,177],[W-65,177]],'#876d46',1.4);
  for(let i=-2;i<=2;i++)diamond(W/2+i*16,177,i?3:7,gold);
  text(quote,W/2-50,H-63,25,'#e7d2ae','Ming');
  text(source,W-88,H-63,22,gold,'Strong','right');
}
function arrow(x,y,angle,col){
  c.save();c.translate(x,y);c.rotate(angle);poly([[0,0],[-16,-7],[-12,0],[-16,7]],col);c.restore();
}
function edge(points,col,end='to',dashed=false){
  const n=points.length;
  c.beginPath();c.moveTo(...points[0]);
  for(let i=1;i<n-1;i++)c.arcTo(...points[i],...points[i+1],20);
  c.lineTo(...points[n-1]);stroke(col+'d9',2.6,dashed?[8,7]:[]);
  const head=(a,b)=>arrow(...a,Math.atan2(a[1]-b[1],a[0]-b[0]),col);
  if(end==='to'||end==='both')head(points[n-1],points[n-2]);
  if(end==='both')head(points[0],points[1]);
  if(end==='tie')for(const p of [points[0],points[n-1]])diamond(...p,5,col);
}
function label(str,x,y,col){
  font(23,'Strong');const w=c.measureText(str).width/2+11;
  c.beginPath();c.roundRect(x-w,y-17,w*2,35,9);c.fillStyle='#141c20';c.fill();
  text(str,x,y-1,23,col,'Strong');
}
function link(points,col,str,x,y,end,dash){edge(points,col,end,dash);label(str,x,y,col)}
function node(x,y,id,name,hint,col,r=59){
  // Each portrait uses the same 42-pixel crop as the offline character atlas.
  glow(x,y,r*1.65,col+'22');
  disc(x,y,r+6,ink,col+'77',1.3);disc(x,y,r+1,ink,col,2.3);
  c.save();c.beginPath();c.arc(x,y,r-3,0,tau);c.clip();
  rect(x-r,y-r,2*r,2*r,'#202931');glow(x,y+12,r*1.2,col+'48');
  if(id==='order')crossedSwords(x,y);
  else if(id==='fields')fields(x,y);
  else if(id==='page'){
    c.imageSmoothingEnabled=false;
    c.drawImage(art.get('page'),65,31,50,53,x-r,y-r,r*2,r*2);
  }else {
    const [a,b]=characters.get(id)?.crop||[0,0], study=id==='plaster';
    const size=study?86:42;
    c.imageSmoothingEnabled=false;
    c.drawImage(art.get(id),study?21:a,study?4:b,size,size,x-r,y-r,2*r,2*r);
  }
  c.restore();diamond(x,y+r+3,5,col);
  if(name)text(name,x,y+r+31,30,paper,'Ming');
  if(hint)text(hint,x,y+r+68,22,light);
}
function crossedSwords(x,y){
  c.save();c.translate(x,y);
  for(const sign of [-1,1]){
    c.save();c.rotate(sign*.76);
    poly([[0,-46],[5,-34],[5,20],[-5,20],[-5,-34]],'#f5e5c5');
    poly([[0,-45],[5,-34],[5,20],[0,20]],'#86929a');
    rect(-3,18,6,22,'#af693e');rect(-14,18,28,5,gold);diamond(0,39,5,gold);c.restore();
  }
  disc(0,0,17,ink,gold,2);diamond(0,0,10,gold);c.restore();
}
function duo(x,y,id1,id2,name,hint,col){
  node(x-44,y,id1,'','',col,43);node(x+44,y,id2,'','',col,43);
  text(name,x,y+90,29,paper,'Ming');text(hint,x,y+127,22,light);
}

function fields(x,y){
  c.save();c.translate(x,y);
  for(let k=0;k<3;k++){
    const top=k*15-25;
    poly([[-39,top],[-13,top-8],[11,top-1],[39,top-9],[39,top+3],[11,top+11],[-13,top+4],[-39,top+12]],['#cfb06c','#99ab77','#78987e'][k]);
  }
  c.restore();
}
// Diagram-only faces for the mountain fort use the atlas portrait renderer.
// They do not create character records or animation sheets.
function workshopFaces(){
  const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8');
  const {portraitFace,portraits,dyes}=new Function(
    ['pixels.js','figures.js','faces.js','ensemble.js'].map(read).join('\n')+
    '\nreturn {portraitFace,portraits,dyes};')();
  const specs=[
    ['apprentice',[8,6,3,23,2,13,4,'bright','stub','part','honey'],'boots','curls','rust','umber',-1],
    ['rider',[11,10,5,26,-1,13,5,'soft','block','crook','sun','short'],'soot','band','ash','blue',1],
    ['registrar',[8,6,3,26,-2,14,4,'down','blade','thin','pale'],'soot','crop','plum','bone',1],
    ['scribe',[9,8,5,25,0,13,5,'heavy','straight','press','worn','trim'],'ash','bald','umber','flax',0],
    ['towman',[10,8,4,25,2,13,4,'deep','straight','part','sun','patch'],'boots','crop','flax','moss',-1],
    ['towMother',[9,7,3,25,-3,13,4,'soft','straight','smile','worn'],'ash','wrap','plum','umber',1]
  ];
  for(const [id,features,hair,style,trim,coat,brow] of specs){
    portraits[id]=features;
    const img=createCanvas(42,42),ctx=img.getContext('2d');
    function fill(color,x,y,w,h){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
    for(let j=0;j<12;j++){
      const r=Math.min(19,8+j),s=Math.max(0,11-j);
      fill('#15131c',20-r,30+j,2*r+2,1);fill(dyes[coat][3],21-r,30+j,2*r,1);
      for(const side of [-1,1])fill(dyes[trim][3],19+side*s,30+j,4,1);
    }
    ctx.save();ctx.translate(21,7);
    portraitFace(ctx,{id,jaw:features[0],hair,style,trim,brow},false,0,0);ctx.restore();
    if(id==='scribe'){
      for(const x of [16,26]){
        fill('#583729',x-5,18,11,1);fill('#f4be6d',x-4,19,9,1);
        fill('#ce904e',x-4,20,1,4);fill('#ce904e',x+4,20,1,4);
        fill('#f4be6d',x-3,24,7,1);fill('#fff0b2',x-3,20,2,1);
      }
      fill('#bc7945',20,20,3,1);
    }
    if(id==='apprentice')for(const x of [9,12,14])fill('#dcc69d',x,36-x%3,2,1);
    if(id==='rider')for(const x of [6,28])fill('#9daaad',x,35,8,2);
    if(id==='registrar'){
      fill('#2c1e2a',10,9,22,6);fill('#633952',10,8,21,5);
      fill('#b4876e',12,12,18,1);fill('#c99e55',29,11,2,3);
    }
    art.set(id,img);
  }
}
function hero(id,hint){
  const x=880,y=630;
  rays(x,y,102,142,72,'#cfa66377');
  disc(x,y,115,ink,gold,2);disc(x,y,110,null,'#b38f56',1.3);
  node(x,y,id,'','',gold,97);
  for(let i=0;i<4;i++){
    const u=x+114*Math.cos(i*tau/4),v=y+114*Math.sin(i*tau/4);
    diamond(u,v,9,gold);diamond(u,v,5,ink);
  }
  text('十 九',x,784,49,paper,'Ming');
  text(hint,x,831,24,gold,'Strong');
}
function horizontal(x,x2,y,col,title,end='to',inset=69,outset=69){
  const sign=Math.sign(x2-x);
  const start=x+inset*sign, finish=x2-outset*sign;
  link([[start,y],[finish,y]],col,title,(start+finish)/2,y,end,col===clue);
}
function vertical(x,y,y2,col,title,up=false){
  const pts=[[x,y+150],[x,y2-69]];
  link(up?pts.reverse():pts,col,title,x,(y+y2+81)/2,col===clue?'none':'to',col===clue);
}

function harvest(){
  backdrop('序章　丰收祭',[[gold,'教令与征粮'],[kin,'亲属与身世'],[bond,'交接与守夜']],
    '「我去的话，几时能回来？」','村尾女人 · 征粮车前');
  horizontal(880,532,295,gold,'交付诏书');
  horizontal(532,185,295,gold,'呈交盖印');
  horizontal(1575,1228,295,bond,'送穗到西岸','to',68,96);
  horizontal(1228,880,295,bond,'献上麦束','to',96,68);
  link([[824,335],[581,581]],gold,'派往乡间',691,470);
  horizontal(185,532,630,gold,'一同征粮','none');
  vertical(185,630,1010,gold,'称量麦种');
  link([[481,674],[236,966]],gold,'告知抵债办法',335,849);
  link([[583,674],[828,965]],gold,'登记手印',684,795);
  link([[1575,562],[1575,478],[1040,478],[957,541]],gold,'新兵之后点到十九',1254,478);
  horizontal(1228,880,630,bond,'领祷','to',69,124);
  horizontal(1228,1575,630,bond,'同在圣所','none');
  link([[978,701],[1173,968]],kin,'童年回忆',1090,855,'none');
  horizontal(1228,1575,1010,kin,'母子','tie');
  horizontal(185,532,1010,kin,'母子','tie');
  node(185,295,'king','国王','在征粮诏书上盖印',gold);
  node(532,295,'envoy','递诏侍从','从西岸赶往王宫',gold);
  node(880,295,'pope','教皇','举起新麦，宣告丰收',gold);
  duo(1228,295,'sort','tie','两名祭司','挑出饱满的穗子，重新扎束',bond);
  node(1575,295,'boat','送穗船工','扶直麦穗，靠岸递给祭司',bond);
  node(185,630,'weigher','掌秤人','到门前才报征额',gold);
  node(532,630,'priest','乡间祭司','登记各户欠粮',gold);
  hero('xix','守夜人 · 第七次跪上石阶');
  node(1228,630,'chant','献麦祭司','把一小捧麦粒投入祭火',gold);
  node(1575,630,'clerk','点名书记官','按番号点名，骑士依次跪下',gold);
  node(185,1010,'grain','村尾女人','松手交出最后半袋麦种',kin);
  node(880,1010,'debtor','庄稼人','替卧病的哥哥拉纤抵债',gold);
  node(532,1010,'lamp','挂灯男孩','母亲托起他的胳膊挂灯',kin);
  node(1228,1010,'young','童年十九','抄小路去村尾再吃一口',kin);
  node(1575,1010,'mother','十九的母亲','离家那年替他放长披风',kin);
}
function vigil(){
  backdrop('第一章　十九',[[gold,'军令与登记'],[bond,'同袍与托付'],[foe,'追捕与交锋'],[clue,'见闻与线索']],
    '「我今日从南堤上走过。走到荒村，两只靴子都是干的。」','十九 · 功绩簿');
  horizontal(200,635,295,bond,'抬他下阶','to',96);
  horizontal(1125,635,295,gold,'记下「守满一夜」');
  horizontal(1560,1125,295,gold,'下令推迟受封');
  link([[695,324],[819,526]],bond,'跪守时谈买牛',783,468,'tie');
  link([[1065,324],[941,526]],gold,'交付欠役追捕令',977,468);
  horizontal(185,522,630,bond,'合力装车轮','tie');
  horizontal(522,880,630,bond,'托付麦种','to',69,125);
  horizontal(1430,880,630,bond,'行守夜礼，拉他起身','to',69,125);
  link([[765,672],[635,864],[200,864],[200,941]],clue,'解领见铜徽',421,864,'none',true);
  link([[788,706],[678,959]],foe,'叉尖抵胸甲',713,878,'both');
  link([[972,706],[1082,959]],foe,'斧劈左肩甲',1047,878,'both');
  link([[993,674],[1378,864],[1560,864],[1560,941]],foe,'临终互行守夜礼',1250,800,'both');
  horizontal(635,1125,1010,foe,'一起守住西栅','none');
  horizontal(1125,1560,1010,foe,'等那辆车走远','none');
  duo(200,295,'monk','novice','两名修士','一人托肩，一人抬脚',bond);
  node(635,295,'boy','年轻骑士','报晓后才发现已死',bond);
  node(1125,295,'clerk','点名书记官','登记追捕差事',gold);
  node(1560,295,'order','教会骑士院','实收不足，整队再等一年',gold);
  node(185,630,'wave','扶车把的妇人','老农回头时，她连连摆手',bond);
  node(522,630,'farmer','白眉老农','想知道荒村究竟算不算丰收',bond);
  hero('xix','奉命追捕，杀死三人');
  node(1430,630,'pull','阶下老兵','后仰拉起十九，两人相扶进廊',bond);
  node(200,1010,'lookout','望风人','高热病死，衣领里藏着铜徽',clue);
  node(635,1010,'fork','持叉人','请十九作证，南堤已修好',foe);
  node(1125,1010,'axe','持斧人','听见车轮停住，肩膀也跟着使劲',foe);
  node(1560,1010,'lid','守门人','临终交出旧追捕令',foe);
}

function crossing(){
  backdrop('第二章　磨剑声',[[kin,'家人与回忆'],[bond,'同袍与托付'],[foe,'渡口交锋'],[clue,'线索对照']],
    '「昨天一天，在我跟前咽气的有五个人。要我在这儿刻，一个名字也刻不出来。」','十九 · 旧渡口');
  horizontal(185,532,295,kin,'家人','tie',96);
  link([[592,327],[713,393],[806,535]],kin,'想起守夜的同伴',725,474,'none');
  horizontal(1228,1575,295,bond,'找他改过五回甲');
  link([[1168,327],[1047,393],[954,535]],bond,'旧同袍，过三招',1032,474,'tie');
  horizontal(880,532,630,bond,'托传死讯','to',124);
  horizontal(532,185,630,bond,'上南渠找他');
  horizontal(880,1228,630,foe,'交锋','both',124);
  vertical(1228,295,630,clue,'同样三招，少了半拍');
  horizontal(1228,1575,630,clue,'右肩斜凹相同','none');
  link([[1288,326],[1420,382],[1525,583]],clue,'嘴角深沟相同',1481,498,'none',true);
  link([[777,691],[655,831],[511,871],[185,871],[185,941]],bond,'和老人合力安置',415,871);
  link([[794,715],[579,961]],bond,'一起抬进空仓',652,871);
  horizontal(185,532,1010,bond,'荒村四人','none',96,96);
  link([[972,710],[1179,963]],clue,'翻待核册认人',1117,888,'none',true);
  horizontal(1228,1575,1010,clue,'翻至末页','none',96);
  link([[1288,663],[1410,760],[1528,962]],clue,'凹痕分岔相同',1440,858,'none',true);
  duo(185,295,'cobbler','sister','父亲与妹妹','父亲做鞋，哥哥给妹妹缝钱袋',kin);
  node(532,295,'boy','年轻骑士','十九还不知道他的姓名',kin);
  node(1228,295,'elder','磨剑老人','番号四十二，临别报出本名安东',bond);
  node(1575,295,'forge','西山老铁匠','老人指点十九去找他问甲',bond);
  node(185,630,'farmer','白眉老农','十九请他回荒村认人',bond);
  node(532,630,'ferry','赤脚后生','追问死者生前的习惯',bond);
  hero('wounded','右手包扎，背着右肩片上山');
  node(1228,630,'shell','雾中披甲人','出剑前不低头',foe);
  node(1575,630,'plaster','湿石膏像','眼睛未刻开，始终留在架上',clue);
  duo(185,1010,'lookout','lid','望风人、守门人','一人戴铜徽，一人还了守夜礼',bond);
  duo(532,1010,'fork','axe','持叉人、持斧人','两人都修过南堤',bond);
  duo(1228,1010,'portrait','broad','待核册中的骑士','十九没能从画像中认出死者',clue);
  node(1575,1010,'page','末页半身像','右肩斜凹的窄端分了岔',clue);
}
function fortress(){
  backdrop('第三章　无主之田',[[gold,'报功与核账'],[bond,'师徒与托付'],[kin,'亲人与故交'],[clue,'查证与线索']],
    '「能把这四个字改一改么？」「改成什么？」「写我没见着。」','十九与山堡书记官 · 方楼');
  horizontal(532,185,295,bond,'改装铁手活扣');
  horizontal(880,532,295,bond,'连夜带徒弟离堡');
  horizontal(1228,880,295,gold,'命人照模制甲');
  horizontal(1575,1228,295,gold,'核报战功');
  link([[880,509],[880,444]],bond,'请他辨甲',880,477);
  link([[778,568],[581,487],[185,487],[185,445]],bond,'牵缰绳试铁手',391,487);
  link([[981,567],[1166,482],[1575,482],[1575,445]],gold,'交出待核册',1377,482);
  link([[1635,333],[1710,372],[1710,630],[1500,630]],clue,'按战报填番号',1625,542,'none',true);
  horizontal(880,1430,630,kin,'隐瞒老友去向','none',124);
  horizontal(880,330,630,kin,'家书写了，未寄','none',124);
  link([[782,700],[583,965]],bond,'改托他捎话',648,895);
  horizontal(532,185,1010,bond,'已捎去死讯');
  link([[1179,964],[982,700]],gold,'请他核实有无后人',1136,900);
  horizontal(1228,880,1010,clue,'按田核债','none');
  horizontal(1228,1575,1010,gold,'告知已销账','to',69,96);
  node(185,295,'rider','伤兵','跌倒拨扣，再试用牙咬开',bond);
  node(532,295,'apprentice','学徒','把活扣从腕底移到拇指根',bond);
  node(880,295,'forge','西山老铁匠','认出自己打的右肩甲',bond);
  node(1228,295,'order','教会骑士院','仍以退役骑士的模子订甲',gold);
  node(1575,295,'registrar','方楼年轻人','将待核册与战报一同封筒',gold);
  node(330,630,'mother','十九的母亲','纸边写着「娘，田有了。」',kin);
  hero('towpath','暂缓按印，愿去南渡口等人');
  node(1430,630,'elder','安东 · 四十二','前年已免役，今年仍在战报上',kin);
  node(185,1010,'farmer','白眉老农','领着乡亲回荒村认人',bond);
  node(532,1010,'ferry','赤脚后生','追问「又去告诉谁？」',bond);
  node(880,1010,'fields','石井、南磨、北仓','三户未销账，三处指印仍空着',clue);
  node(1228,1010,'scribe','山堡书记官','给十九看田图，尚未拨田',gold);
  duo(1575,1010,'towman','towMother','纤夫与母亲','听见账已划掉，母子并肩换鞋',kin);
}

const chapters=[
  ['chapter00/untitled_Chapter00_Prologue',harvest],
  ['chapter01/untitled_Chapter01',vigil],
  ['chapter02/untitled_Chapter02',crossing],
  ['chapter03/untitled_Chapter03',fortress]
];
async function main(){
  const ids='king envoy pope sort tie boat weigher priest xix chant clerk grain lamp debtor young mother monk novice boy wave farmer pull lookout fork axe lid cobbler sister elder forge ferry wounded shell plaster portrait broad page towpath';
  await Promise.all(ids.split(' ').map(async id=>{
    const uri=id==='plaster'?characters.get('shell').study.image:
      id==='page'?characters.get('back').study.image:characters.get(id).image;
    art.set(id,await loadImage(Buffer.from(uri.split(',')[1],'base64')));
  }));
  workshopFaces();
  for(const [name,draw] of chapters){
    draw();
    const file=path.join(root,'01_story',name+'_Relations.png');
    fs.writeFileSync(file,canvas.toBuffer('image/png'));
    console.log(file,canvas.width,canvas.height);
  }
}
main().catch(error=>{console.error(error);process.exitCode=1});
