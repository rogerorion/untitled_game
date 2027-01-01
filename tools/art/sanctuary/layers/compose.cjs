// Source coordinates in these sheets refer to the v02 isolated assets only.
// No painting is read from the map-design preview or from the old runtime courtyard.
const {createCanvas,loadImage}=require('@napi-rs/canvas');
const {join}=require('node:path');

module.exports=async function(s,dir) {
 const {B,O,L,P,context,build,effect,prop,range:R,gold:G,wood:D,ink,ice,red,flax}=s;
 const inputs={};
 for(const id of ['paving','orchard','nave','cloister','furnishings']){
   inputs[id]=await loadImage(join(dir,'source',id+'.png'));
 }
 const {paving,orchard,nave,cloister,furnishings}=inputs;
 // Direct colour ramps from the hero plus intermediate stone and vegetation shades.
 const palette=[...new Set([ink,...ice,...D,...G,...red,...flax,...s.rust,...s.sage,...s.slate,...s.stone,
  ...s.ramp('211c2b 2c222e 342632 3c2c38 453341 553b42 66494a 795554 89605b 986d5f af7c62 ca926a e8ad75 ffd48a ffe09f fff2ca 27283a 36334b 454158 534e65 59566c 656079 756d80 83788a 948595 9e9099 b4a2a2 c4afab d7c2b7 e9d3be f8e7d0 fff6dc 40384a 594e5c 695966 766570 847074 917c79 9d8881 a69385 b7a18c c6aa92 d2b39a e4c5a7 edd6bd f9e2be 514441 68534d 6b4a36 825439 986035 b87431 d48434 f19a33 ffc04c ffd973 a32e2d 74222c 5c222e 3e1927 1c2738 233247 2c4357 395671 45677e 558298 76a9b7 9fc5c4 b8d9d2 4b463e 635740 72613d 846f3c 998248 baa158 d8bd6d 634b3a 795737 8d6442 9a7653 ab8d69 c5a881')
 ])].map(hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)));
 const cache=new Map();
 function snap(d,i){
   const r=d[i],g=d[i+1],b=d[i+2],key=(r>>2)*4096+(g>>2)*64+(b>>2);
   let col=cache.get(key);
   if(!col){
     let dist=1e9;
     for(const c of palette){
       const dd=(r-c[0])**2+1.25*(g-c[1])**2+(b-c[2])**2;
       if(dd<dist){col=c;dist=dd;}
     }
     cache.set(key,col);
   }
   d[i]=col[0];d[i+1]=col[1];d[i+2]=col[2];
 }
 // Resample onto the target pixel grid, then ink opaque silhouettes. Do not
 // carry the faint alpha haze from the source sheet into the runtime frame.
 function tile(img,rect,w,h){
   const c=createCanvas(w,h),g=c.getContext('2d');
   g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
   g.drawImage(img,...rect,0,0,w,h);
   const im=g.getImageData(0,0,w,h),d=im.data;
   for(let i=0;i<d.length;i+=4){
     if(d[i+3]<124){d.fill(0,i,i+4);continue;}
     if(d[i+3]<211){d[i]=26;d[i+1]=23;d[i+2]=34;}
     d[i+3]=255;snap(d,i);
   }
   g.putImageData(im,0,0);
   return c;
 }
 const put=(image,x,y)=>context().drawImage(image,x,y);
 const shadow=(x,y,w,h)=>{O('#241e3440',x+4,y+2,w+4,h+3);O('#2118288c',x,y,w,h);};
 // This master has already been painted to the footprint of the seven walking bands.
 const floor=tile(paving,[0,0,paving.width,paving.height],1536,1024);
 build('garden','远田与院后果林',[800,297],()=>{
    // Join the orchard sections at the belfry. The only visible nest is
    // in the arcade opening. Preserve the full width of both perimeter walls.
    const far=tile(orchard,[0,0,1536,313],1536,313);
    const ctx=context();
    for(const [x,w,u,v] of [[203,946,203,830],[1149,326,1033,442]]){
      ctx.drawImage(far,x,0,w,313,u,0,v,313);
    }
    for(const [x,w] of [[384,111],[963,137]])ctx.drawImage(far,581,273,w,40,x,273,w,40);
 });
 build('arcadeView','廊外的树杈与空巢',[1186,412],()=>{
    put(tile(orchard,[1047,0,427,232],422,172),1049,244);
    B('#30243824',1049,244,422,172);
 });
 build('veil','夜色中的树影',[1147,407],()=>{
    // In silhouette, only the fork in the tree is legible.
    B('#161625b0',1065,270,402,145);
    O('#201c25',1149,330,24,9);
    P('#201c25',1101,355,1124,332,1159,331,1167,338);
 },{alpha:[1,0,0],compat:false,parent:'arcadeView'});
 build('arcade','东廊连拱',[1301,430],()=>{
    P('#2a203655',1045,395,1470,395,1525,433,1090,437);
    B('#1f1c3232',1049,282,422,135);
    const col=tile(cloister,[53,20,1430,525],493,224);
    put(col,1040,210);
 },{feet:[[1069,414,1103,431],[1191,414,1226,431],[1289,414,1324,431],[1380,414,1413,431],[1471,414,1524,431]]});
 build('chapel','日轮圣所与钟楼',[813,436],()=>{
    P('#27203355',407,392,1010,392,1086,437,1039,449,458,449);
    B('#20192548',421,425,638,14);
    const shell=tile(nave,[0,0,1640,959],820,432);
    // The east wing connects directly into the open arcade.
    context().drawImage(shell,0,0,820,226,403,8,820,226);
    context().drawImage(shell,0,226,650,206,403,234,650,206);
 },{feet:[[407,397,1053,438]]});
 const fittings={
    banner:[27,580,258,404],bell:[297,609,246,308],left:[582,577,184,418],right:[791,577,186,418],
    lantern:[1035,618,152,321],brazier:[1250,660,241,275]
 };
 const fit=(id,x,y,w,h)=>put(tile(cloister,fittings[id],w,h),x,y);
 const goods=(col,row,x,y,w,h)=>put(tile(furnishings,[col*512,row*512,512,512],w,h),x,y);
 prop('bell','报晓铜钟',[1032,109],()=>{
   B(D[0],1030,96,4,28);B(G[2],1031,98,1,19);fit('bell',1011,109,42,52);
 },{hinge:[1032,112]});
 for(const [id,x,title] of [['west',621,'左'],['east',1005,'右']]){
   prop('banner_'+id,title+'侧日冠旗',[x,204],()=>{
     P('#2213268a',x-16,203,x+27,203,x+27,335,x+6,315,x-16,335);
     fit('banner',x-39,194,78,141);
   });
 }
 for(const [id,x,title] of [['left',717,'左'],['right',855,'右']]){
   prop('door_'+id,title+'扇包铁殿门',[id==='left'?762:864,432],()=>{
     shadow(x+28,435,24,4);fit(id,x,307,54,137);
   },{feet:[[x+5,429,x+49,440]]});
 }
 prop('brazier','祭火铜盆',[813,411],()=>{shadow(813,407,21,4);fit('brazier',788,359,50,55);});
 for(const x of [775,851])prop('stand_'+x,x===775?'左烛台':'右烛台',[x,397],()=>{
   O(ink,x,396,9,3);B(G[1],x-2,359,5,37);B(G[4],x-1,359,1,36);
   for(const [y,w] of [[393,7],[388,4],[371,3],[359,6],[357,8]]){
     B(ink,x-w-1,y-1,w*2+3,5);B(G[2],x-w,y,w*2+1,3);B(G[4],x-w,y,w+2);
   }
   B(flax[2],x-2,348,5,9);B(flax[4],x-2,348,3,9);
 });
 for(const x of [1283,1470]){
   prop('lamp_'+x,x===1283?'廊下内灯':'廊下外灯',[x,311],()=>{
     L(ink,x,292,x,336,2);for(let i=308;i<331;i+=6)B(G[2],x,i,2,2);
     fit('lantern',x-11,324,22,49);
   });
 }
 prop('desk','廊下登记桌',[1320,450],()=>{
   shadow(1324,447,70,9);goods(0,0,1238,368,162,96);
 },{feet:[[1263,413,1380,450]]});
 prop('seal','木柄印章与红蜡',[1285,413],()=>{
   shadow(1284,411,9,1);O(ink,1284,410,6,3);O(red[3],1284,410,5,2);
   B(ink,1280,403,9,6);B(G[2],1281,404,7,4);B(G[4],1282,404,3,2);
   B(ink,1282,397,5,6);B(D[3],1283,398,2,5);O(ink,1284,395,4,4);
   O(red[2],1284,395,3,3);B(red[5],1282,393,3,2);
   B(ink,1270,410,10,4);B('#bb4232',1271,411,8,2);
 },{parent:'desk'});
 prop('oil','桌上铜油灯',[1372,407],()=>{
   shadow(1372,406,6,1);O(ink,1372,405,8,2);B(G[3],1366,404,12,2);
   B(ink,1369,391,6,13);B(G[3],1370,392,3,12);B(G[5],1370,394,1,9);
   O(ink,1372,392,7,4);O(G[2],1372,391,6,3);B(G[4],1366,390,11,1);
   B(ink,1370,386,4,4);
 },{parent:'desk'});
 prop('supplies','西墙木箱与桶',[318,896],()=>{
   shadow(319,889,62,11);goods(2,0,240,777,154,136);
 },{feet:[[250,852,385,900]]});
 prop('tithe','贡粮袋',[1418,620],()=>{
   shadow(1418,617,47,8);goods(1,0,1358,541,119,91);
 },{feet:[[1383,593,1464,621]]});
 prop('handcart','墙边木车',[1342,731],()=>{
   shadow(1342,722,78,11);goods(0,1,1211,609,224,145);
 },{feet:[[1246,675,1428,731]],hideOn:'Coach',compat:false});
 prop('gateNorth','院门北扇',[146,710],()=>{goods(1,1,52,622,123,120);},{feet:[[77,709,151,723]]});
 prop('gateSouth','院门南扇',[147,852],()=>{goods(1,1,54,758,124,131);},{feet:[[79,852,155,869]]});
 // Lamp brackets project from the stone piers into the gap, leaving the path free.
 for(const [id,x,y,tx,ty,label] of [
    ['north',240,576,181,609,'院门北灯'],['south',132,685,174,829,'院门南灯']
 ]){
   prop('sconce_'+id,label,[tx,ty],()=>{
     B(ink,tx-7,y-39,14,ty-y+42);B(D[2],tx-5,y-39,10,ty-y+39);B(D[4],tx-5,y-39,2,ty-y+39);
     for(const yy of [ty-9,y-30,y+9]){B(ink,tx-7,yy,14,5);B(s.ice[2],tx-7,yy,13,2);B(G[4],tx-4,yy+1,2,2);}
     L(ink,tx,y-11,(tx+x)/2,y-39,7);L(D[3],tx,y-11,(tx+x)/2,y-39,4);
     L(ink,tx,y-39,x,y-39,10);L(D[3],tx,y-40,x,y-40,6);L(D[4],tx,y-43,x,y-43);
     B(ink,x-1,y-39,3,17);fit('lantern',x-13,y-33,26,54);
     for(let i=y-18;i<ty-13;i+=7)B(D[1],tx+R(-3,2),i,1,R(4,11));
     B(ink,tx-10,ty-5,20,6);B(ice[2],tx-8,ty-4,16,2);
     B(G[3],tx-4,ty-3,2,2);B(G[3],tx+4,ty-3,2,2);
   });
 }
 // Two individual kneelers remain visible beneath the actor and the falling roll.
 for(const [x,label] of [[774,'左侧方垫'],[822,'右侧方垫']]){
   prop('mat_'+x,label,[x,559],()=>{
     O('#17142065',x,561,24,4);
     P(ink,x-17,539,x+18,539,x+21,562,x-21,562);
     P('#674438',x-16,540,x+17,540,x+20,560,x-20,560);
     for(const [y,w] of [[541,16],[556,18]]){B(flax[3],x-w,y,w*2,2);B(flax[2],x-w,y+2,w*2);}
     for(let j=-15;j<19;j+=4){B(flax[4],x+j,560,2,R(2,4));B(red[3],x+j,542,2,1);}
     for(let j=0;j<15;j++)B(flax[1],R(x-14,x+13),R(544,555),R(1,4),1);
   },{compat:false});
 }
 // Optional light cards are for the layered variant. The live Firelight node
 // already owns the equivalent lights in the legacy single-terrain variant.
 const glow=(x,y,r,h,power)=>{
   const ctx=context();ctx.save();
   for(let j=20;j>=1;j--){
     ctx.globalAlpha=power*(21-j)/420;
     O(j>13?'#ff8137':j>6?'#ffae45':'#ffdf85',x,y,Math.round(r*j/20),Math.round(h*j/20));
   }
   ctx.restore();
 };
 effect('reflection','石阶暖光',[812,471],[.9,.48,.18],()=>{
   glow(812,461,81,127,.94);
   for(let i=0;i<67;i++){
     const x=R(785,842),y=R(412,560);
     B('#ffbc5a4a',x,y,R(3,13),1);
   }
 });
 effect('oilGlow','案上灯光',[1372,385],[1,.55,.14],()=>{
   glow(1372,388,38,37,1.7);B('#fff2ad',1371,381,2,6);B('#ffcf6d',1370,384,4,4);
 });
 for(const [x,y,r] of [[775,346,25],[851,346,25],[240,576,54],[132,685,45],[1283,355,47],[1470,354,45]]){
   effect('glow_'+x,r===25?(x===775?'左侧烛焰':'右侧烛焰'):(x<500?'院门灯光':'侧廊灯光')+(x===132||x===1283?'一':'二'),
   [x,y],[1,.65,.24],()=>{
     glow(x,y,r,r,1.47);
     if(r===25){P('#ff8e28',x-2,y+2,x,y-8,x+2,y+2);B('#fff3a3',x-1,y-3,2,5);}
     else {B('#ffbf40',x-4,y-6,9,12);B('#fff6b1',x-2,y-6,5,11);}
   });
 }
 effect('embers','祭火与火星',[813,370],[1,.79,.45],()=>{
   glow(813,362,113,106,1.53);glow(813,366,39,28,1.7);
   for(let j=0;j<4;j++){
     const c=['#b83520','#f36b22','#ffb42f','#fff6aa'][j];
     const w=16-j*3,h=34-7*j;
     for(let i=0;i<6;i++){
       const x=813+R(-w+3,w-3),a=R(5,h);
       P(c,x-4,371,x-3,371-a*.6,x+R(-4,5),370-a,x+4,368-a*.4,x+5,371);
     }
     O(c,813,370,w,4);
   }
   for(let i=0;i<23;i++)B(i%3?'#ffbd50':'#eb702a',813+R(-20,20),R(305,355),i%2+1,R(1,3));
 });
 const parents={bell:'chapel',banner_west:'chapel',banner_east:'chapel',
   door_left:'chapel',door_right:'chapel',lamp_1283:'arcade',lamp_1470:'arcade',
   veil:'arcadeView',reflection:'brazier',embers:'brazier',oilGlow:'oil',
   glow_775:'stand_775',glow_851:'stand_851',glow_240:'sconce_north',
   glow_132:'sconce_south',glow_1283:'lamp_1283',glow_1470:'lamp_1470'};
 for(const {info} of s.sprites)if(parents[info.id])info.parent=parents[info.id];
 return floor;
};
