// The standee is composed on a pixel grid, with independent clothing and prop layers.
// All poses start with a frame from one of the supplied top-down sheets.
function blend(a,b,t) {
  let hex='#';
  for(let i=1;i<=5;i+=2) hex+=Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0');
  return hex;
}
function standee(look, mode='pose', frame=0, raw=false, direction=0) {
  const {source,pattern,hat,prop,width,height,colors:[cloth,second,trim]}=look;
  const sheet=sheets[source], armor=pattern==='armor', folk=pattern==='folk', hood=pattern==='hood';
  const I='#251e29', G='#e4a545', H='#ffdf80', W='#fff2cb', R='#a32e36', S='#bdc8cf', D='#576079', B='#7e4b31', T='#cc8a50';
  const sh=(c,t=.32)=>blend(c,I,t), hi=(c,t=.34)=>blend(c,W,t);
  const C=cloth, A=second, J=trim, c=sh(C), a=sh(A), j=sh(J), L=hi(C), U=hi(A), Y=hi(J);
  const swing=[0,0,1,2,3,2,1,0][frame], act=mode==='pose'?swing:0;
  const job=prop==='hoe'?'Hoe':prop==='pick'?'Pickaxe':'';
  const tool=mode==='pose'&&job, walk=mode==='walk';
  const sequence=raw?mode:tool?job:'Walk';
  const n=raw||walk?frame%4:tool?[0,1,1,2,3,3,0,0][frame]:0;
  const rows=sheet.actions[sequence][raw?direction:0][n];
  const off=walk?-(n%2):tool?[0,-1,-3,-2][n]:0;
  const lean=['stick','broom','ledger','bible','writ','healer','bowl','grain','pail','yoke','flour'].includes(prop);
  const dip=lean?Math.floor((act+1)/2):0;
  const rise=off+dip, step=act>1?1:0;
  const grid=new Map();
  // Coordinates are local to the original 32 px frame. Curved shapes use stepped outlines.
  function put(x,y,color) {
    if(!color) return;
    let row=grid.get(y);
    if(!row) grid.set(y,row=new Map());
    row.set(x,color);
  }
  function box(x,y,w,h,col) {
    for(let r=0;r<h;r++) for(let q=0;q<w;q++) put(x+q,y+r,col);
  }
  function bar(x,y,w,col){box(x,y,w,1,col)}
  function line(x,y,u,v,col) {
    const n=Math.max(1,Math.abs(u-x),Math.abs(v-y));
    for(let i=0;i<=n;i++) put(x+Math.round((u-x)*i/n),y+Math.round((v-y)*i/n),col);
  }
  function rim(x,y,w,h,col,edge=I) {
    box(x,y,w,h,edge);box(x+1,y+1,w-2,h-2,col);
  }
  function gem(x,y,col=G) {
    bar(x-1,y,3,col);box(x,y-1,1,3,col);put(x,y,W);
  }
  const pal={i:I,g:G,h:H,w:W,r:R,s:S,d:D,b:B,t:T,C,A,J,c,a,j,L,U,Y};
  function patternAt(x,y,str) {
    str.split('/').forEach((row,v)=>[...row].forEach((k,u)=>put(x+u,y+v,pal[k])));
  }
  function loop(x,y,len){
    for(let i=0;i<len;i++) {
      const v=y+Math.floor(Math.sin(Math.PI*i/(len-1))*3);
      put(x+i,v,I);put(x+i,v-1,i%2?S:D);
    }
  }
  const hands=source==='Character05'||source==='Knight_10'?'#c5885e':'#ffbe92';
  function fist(x,y){rim(x-1,y-1,4,4,hands,sh(B));bar(x,y,2,hi(hands))}
  function paper(x,y,w=7,h=8) {
    rim(x,y,w,h,'#e6c28a',sh(B));bar(x+1,y+1,w-2,W);
    for(let u=3;u<h-2;u+=2) bar(x+2,y+u,w-4,sh(T));
    box(x+w-3,y+h-3,2,2,R);
  }
  function key(x,y){
    patternAt(x,y,'.jj./jhhj/j.gh/.hg./.g../.hg./.g../.hhg/.g.g');
  }
  function wheat(x,y) {
    patternAt(x-2,y-8,'..h../.gYg./h.h.g/.ghh./g.hg./.ggg./..h../..g../..j..');
  }
  function bottle(x,y,liquid) {
    rim(x-1,y-6,3,4,T);rim(x-2,y-4,5,6,liquid);
    bar(x-1,y-3,3,'#c2d7cf');box(x-1,y-3,1,3,W);put(x+1,y,sh(liquid));
  }
  function bag(x,y,col) {
    bar(x-2,y-6,5,I);bar(x-1,y-5,3,col);bar(x-2,y-4,5,sh(B));
    rim(x-3,y-3,7,6,col);rim(x-4,y-2,9,6,col);
    bar(x-2,y-2,4,hi(col));box(x+2,y-1,2,4,sh(col));bar(x-2,y+2,4,sh(col));
  }
  function blade(x,y,len,color,notch=false) {
    box(x-1,y-len,3,len,I);put(x,y-len-1,I);
    box(x,y-len,1,len-1,color);box(x+1,y-len+2,1,len-3,sh(color));
    if(notch) {put(x+1,y-5,I);put(x,y-6,D)}
    bar(x-3,y-1,7,I);bar(x-3,y,7,G);box(x,y+1,1,4,B);put(x,y+4,H);
  }
  function shield(x,y,wood=false) {
    const f=wood?T:A, b=wood?B:J;
    for(let r=0;r<10;r++){
      const h=r<6?4:9-r;
      bar(x-h,y+r,2*h+1,I);
      bar(x-h+1,y+r,2*h-1,r===0?Y:b);
      if(r>0) bar(x-h+2,y+r,2*h-3,f);
    }
    if(wood){box(x,y+1,1,6,B);bar(x-3,y+3,7,S);put(x,y+3,I)}
    else{box(x,y+1,1,6,b);bar(x-2,y+3,5,b);put(x,y+3,W)}
  }

  // Long garments and capes sit behind the original hands and boots.
  if(!raw && !folk){
    const long=pattern==='robe'||hood||pattern==='court';
    for(let i=0;i<10;i++){
      let w=(long?6:7)+Math.floor(i/4);
      const v=i+13+rise;
      const torn=hat==='broken'&&i>6;
      if(!long&&i>7&&!torn)break;
      const outside=armor||pattern==='court'?A:C;
      bar(16-w,v,2*w,I);
      if(i!==9) {
        bar(17-w,v,2*w-2,sh(outside));
        bar(18-w,v,2*w-4,outside);
        if(long||armor) {put(17-w,v,i===8?J:hi(outside));put(14+w,v,sh(outside))}
      }
      if(torn)for(let d=8;d<=23;d++)if((d*11)%4<=i-8)grid.get(v).delete(d);
    }
  }
  // Map only costume pixels. Original eyes, faces, tools and attack effects keep their source palette.
  const fabric={
    '#00aef0':C,'#0063b2':c,'#00d6f0':L,'#0086f0':C,'#bfbfbf':a,
    '#66270a':c,'#cc4f14':C,'#f26522':L,'#ffff00':J,
    '#333333':c,'#515151':L,'#424242':C,'#444444':C,'#555555':L,
    '#666666':C,'#b20006':a,'#cc0007':A,'#ff1922':U,
    '#4c231e':a,'#fff200':J,'#282828':c,'#383838':C
  };
  const hair=folk?(hat==='elder'?'#d1c7b9':hat==='shaved'?'#d49c7a':A):J;
  const wool={'#586c7f':sh(hair,.7),'#7c97b2':sh(hair),'#bfdeff':hair,'#e5f2ff':hi(hair)};
  for(const [y,x,row] of rows) for(let i=0;i<row.length;i++){
    if(row[i]===' ') continue;
    const original=sheet.palette[row.charCodeAt(i)-65];
    let col=original;
    if(!raw) {
      col=wool[original]||fabric[original]||original;
      if(original==='#ffffff' && y>=19+off && !tool) col=folk?A:J;
      if(original==='#4c4c4c' && y>15+off) col=armor?L:a;
      if(original==='#4c4c4c' && y<15+off) col='#382e30';
    }
    put(x+i,y+(y<20+off?dip:0),col);
  }
  if(!raw) {
    const v=rise;
    if(pattern==='robe'){
      for(let i=0;i<7;i++) {
        const w=3+Math.floor(i/2), y=16+v+i;
        bar(16-w,y,w*2,C);bar(16-w,y,1,L);bar(15+w,y,1,c);
        for(const q of [13,17]){put(q,y,A);put(q+1,y,i%4===0?J:a)}
      }
      bar(10,22+v,12,J);bar(12,21+v,8,L);
      line(11,15+v,15,18+v,J);line(20,15+v,16,18+v,J);gem(15,18+v,J);
    }
    if(pattern==='court'){
      patternAt(7,12+v,'iii............iii/.iYJ..........JYi./.iULJ........JLLi./..icCJ......JLCi../...icCJ....JLCi...');
      for(let i=0;i<6;i++){bar(13-i/3|0,16+v+i,7+i,C);bar(18-i,16+v+i,2,J)}
      bar(11,22+v,10,J);gem(18,17+v,J);
    }
    if(armor){
      for(const x of [7,20]){
        rim(x,15+v,5,4,C);bar(x+1,15+v,3,hat==='marshal'?J:L);
        put(x+1,16+v,hi(C,.65));bar(x+1,18+v,3,c);
      }
      bar(13,16+v,6,A);box(14,17+v,4,3,c);
      box(15,17+v,1,4,J);bar(14,18+v,3,J);
      if(hat==='broken'){bar(9,16+v,5,A);bar(10,17+v,4,a);box(16,19+v,1,2,G)}
    }
    if(pattern==='trade'){
      bar(12,19+v,8,sh(B));bar(12,20+v,8,B);bar(15,20+v,2,J);
      box(13,16+v,1,4,A);box(18,16+v,1,4,A);
      box(16,17+v,1,2,J);bar(10,17+v,2,L);bar(20,17+v,2,L);
      if(hat==='guild') rim(12,18+v,8,5,A);
    }
    if(folk && !tool){
      // Patched work shirts. Leave the hands and outlines exposed.
      bar(13,17+v,6,c);bar(13,18+v,6,C);bar(13,19+v,6,L);
      bar(12,20+v,8,A);bar(12,21+v,3,c);bar(17,21+v,3,c);
      if(!['basket','bread'].includes(prop)){box(12,18+v,2,2,J);put(13,19+v,c)}
      if(hat==='rag') {box(17,19+v,2,2,sh(A));bar(14,20+v,2,c);put(14,21+v,I)}
      if(prop==='bowl'||prop==='broom'){put(12,20+v,I);put(17,20+v,I);bar(15,19+v,2,sh(J))}
      if(hat==='baker'){box(13,17+v,6,5,A);bar(14,17+v,4,W);box(13,21+v,2,1,J)}
      if(hat==='wrap'||hat==='child'){bar(13,17+v,6,A);box(18,17+v,2,3,A)}
    }
    if(hood){
      patternAt(8,13+v,'ii............ii/icC..........Cci/icCJ........JCci/.icCCJ....JCCci./..icCCAaaACCci../..icCCCCCCCCci../.icCCCAccACCCci./.icCCAccccACCci.');
      gem(16,18+v,J);
    }
    // Headwear is lined up with the eye row at y=13.
    if(hood||hat==='veil'||hat==='bonnet'||hat==='rag'){
      const dyed=hood||hat==='veil';
      const material=dyed?C:hat==='bonnet'?J:prop==='bowl'?J:C;
      for(let i=0;i<12;i++){
        const y=3+i+v,w=Math.min(7,1+Math.floor((i+1)*.85));
        for(let d=0;d<w;d++){
          if(i>5&&d<Math.min(w-2,i-5))continue;
          const col=d===w-1?I:d===w-2?sh(material):d===w-3?hi(material):material;
          put(15-d,y,col);put(16+d,y,d===w-1?I:sh(col,.14));
        }
      }
      if(hat==='mask'||hat==='veil'||hat==='hood')bar(12,15+v,8,A);
      if(hat==='herbs')patternAt(9,7+v,'..gg./.LL../.CgL./..b..');
      if(hat==='rag'){put(13,8+v,I);bar(9,17+v,3,A);put(21,6+v,I)}
      if(hat==='judge'){
        patternAt(10,9+v,'j..........j/.j..j..j..j./.iJJJJJJJJi./..sdddddds../..iiirriii../...ssddss.../....sdds..../.....ss.....');
        bar(13,15+v,6,a);box(15,15+v,2,2,S);put(15,15+v,W);
      }
    }
    switch(hat){
      case 'mitre':
        patternAt(9,-3+v,'......gg....../.....ghhg...../....ghwwhg..../...ghwggwhg.../..ghwwggwwhg../..gwwghhgwwg../.ghwghrrhgwhg./.gwghrrrrhgwg./.gwwghrrhgwwg./.gwwwghhgwwwg./.gwwwwggwwwwg./.gggggggggggg./.ghhrhhhhhhrg./.ibbbbbbbbbbi.');
        gem(15,4+v,G);box(10,10+v,2,5,W);box(20,10+v,2,5,W);
        patternAt(12,15+v,'wss..ssw/.wwssww./..wwww../...sw...');
        break;
      case 'marshal':
        patternAt(7,0+v,'........gg......../.......ghrg......./......grrrrg....../..g..grrrrrrg..g../..hg.grrraarg.gh../..ghgddhggddgghg../...gdddhggdddgg.../..idCCChggCCCCdi../..iLCCCJggJCCCci../..iggghhggghgggi../...idCCJggJCCdi.../....iiiiJJiiii..../....diiiJJiiid..../....dddhggdddd..../....dCdJggJCcd..../.....ddJggJdd...../......dddddd......');
        bar(11,12+v,10,I);box(15,10+v,2,6,J);put(12,12+v,R);put(19,12+v,R);
        break;
      case 'wheat':
        for(let x=10;x<=22;x+=3){line(x,9+v,x-1,4+v,G);bar(x-1,5+v,2,H);put(x,3+v,H);put(x-2,6+v,G)}
        bar(9,9+v,14,B);bar(10,8+v,12,H);
        for(const x of [9,12,16,19,22])gem(x,9+v,x===16?R:A);
        box(9,11+v,1,5,A);box(22,10+v,1,6,A);break;
      case 'crown':
        patternAt(9,0+v,'......gg....../.....ghhg...../g..g.ghhg.g..g/hgghggrrgghggh/ghghgggggghghg/.ghwwwggwwwhg./.ghggghhggghg./.ghAAghhgAAhg./.ghggghhggghg./.ibbbbbbbbbbi.');
        gem(15,7+v,G);bar(13,15+v,6,B);bar(14,16+v,4,T);break;
      case 'circlet':bar(10,10+v,12,S);gem(16,9+v,J);gem(12,8+v,J);gem(20,8+v,J);break;
      case 'tall':
        patternAt(10,1+v,'....iiii..../..iiCCCCii../.iLCCCCCCci./.iLCCJJCCci./.iLCJJJJCci./.iLCCJJCCci./.iLCCCCCCci./.iLCCCCCCci./iJJJJJJJJJJi/iiiiiiiiiiii');break;
      case 'official':
        patternAt(7,3+v,'.....iiiiiiii...../....iaAAAAAAai..../....iUUAAAAAai..../....iaAgghAAai..../.iiiiAAgggAAaiiii./.iJJJJJJJJJJJJJJi./.iiiiiiiiiiiiiiii.');
        bar(12,15+v,3,B);bar(17,15+v,3,B);break;
      case 'fur':
        patternAt(8,3+v,'....iiiiiiii..../...icLCCCCCci.../..icLCCCCCCcci../..icCCCJCCCcci../.iatAatgAatAAti./itUtAagggAAttAAi/iAaAAAaghgAaaAAi/.iaataAttaAaaai./..iiiiiiiiiiii..');
        gem(21,8+v,J);bar(13,15+v,6,B);bar(14,16+v,4,sh(B));break;
      case 'broken': case 'helm': case 'guard': case 'recruit':
        patternAt(10,4+v,'....iiii..../..iiLCCCii../.iLLCCCCCci./.iLCCCCCCci./iLCCCccCCCci/icccccccccci/iiiiiiiiiiii');
        if(hat!=='recruit'){bar(10,9+v,12,J);bar(10,11+v,2,C);bar(20,11+v,2,C)}
        if(hat==='broken'){
          put(18,9+v,I);put(19,8+v,I);line(18,13+v,20,15+v,'#8e4132');
          patternAt(20,15+v,'AAAi.../aUAAi../.aUAAi./.aAAai./..aAAai/..aA.ai/...i..i');
          bar(10,10+v,3,a);bar(12,16+v,6,A);
        }
        if(hat==='guard'){bar(11,13+v,10,c);bar(12,13+v,8,I);box(15,9+v,2,7,J)}
        break;
      case 'plume': case 'lord':
        if(armor){rim(10,6+v,12,6,C);bar(11,10+v,10,J)}
        else {bar(9,9+v,14,I);rim(10,5+v,12,5,C);bar(10,8+v,12,J)}
        patternAt(19,1+v,'....wwws/..wwwss./.wwsw.../.wss..s./.ws.ss../wwss..../gw....../g.......');
        gem(19,8+v,G);break;
      case 'straw':
        patternAt(6,4+v,'.......bbbbbb......./......bgghhggb....../.....bghghgghgb...../....bgggghgggggb..../...bbaaaaaaaaaabb.../.bbhhghghghgghghgbb./bggggggggggggggggggb/.bbbbbbbbbbbbbbbbbb.');
        break;
      case 'brim':case 'scholar':case 'mask':
        if(hood){
          line(10,11+v,15,7+v,L);line(16,7+v,21,11+v,L);
          bar(10,12+v,12,I);bar(11,15+v,10,a);
          bar(13,16+v,6,c);put(11,12+v,S);
          break;
        }
        rim(11,4+v,10,6,C);bar(11,8+v,10,J);rim(6,9+v,20,3,c);
        if(hat==='mask')box(11,14+v,10,3,a);
        if(hat==='scholar')box(11,3+v,10,3,C);
        break;
      case 'shaved':bar(13,9+v,6,'#ecc298');bar(12,10+v,8,'#c78465');break;
      case 'elder':
        bar(11,9+v,10,C);bar(12,8+v,8,A);bar(13,7+v,6,A);
        bar(12,15+v,8,L);bar(13,16+v,6,J);bar(14,17+v,4,J);break;
      default:
        if(!hood && !['veil','rag','bonnet'].includes(hat)){
          const top=hat==='cap'||hat==='guild'?C:A;
          rim(11,6+v,10,5,top);bar(13,5+v,6,hi(top));bar(10,10+v,12,sh(top));
          if(hat==='wrap'){box(20,10+v,3,6,A);bar(21,12+v,4,J)}
          if(hat==='miner'){gem(16,9+v,H);bar(11,15+v,10,A)}
          if(hat==='baker'){bar(10,7+v,12,A);bar(11,6+v,10,W)}
          if(hat==='child'||hat==='kerchief')bar(12,9+v,8,hi(top));
        }
    }
    // The prop hand is offset independently of the walk cycle.
    const y=18+v, lift=y-act;
    switch(prop){
      case 'sun':{
        const x=25;
        box(x-1,4+v,3,20,I);box(x,4+v,1,19,G);
        patternAt(x-4,v,'....g..../.g.ghg.g./..ggwgg../.ghwrwhg./ghwrrrwhg/.ghwrwhg./..ggwgg../.g.ghg.g./....g....');
        bar(x-1,10+v,3,H);bar(x-1,21+v,3,G);
        line(10,y,7,lift+1,I);rim(5,lift-1,6,5,C);bar(5,lift-1,5,G);
        patternAt(4,lift-7,'..ii.../.iwwi../.iwsi../.iwwii./.iwwwi./..ihi..');
        fist(23,y);break;
      }
      case 'command':blade(5,y+1,16,S);fist(5,y+1);
        box(24,lift-5,2,10,B);bar(23,lift-4,4,G);bar(23,lift+3,4,G);gem(25,lift-6);fist(23,lift);break;
      case 'writ':
        paper(6,14+v,9,8);fist(7,y);
        line(14,y-act,19,13+v-act,W);put(14,y-act,B);
        loop(20,y+1,10);box(26,y,1,5,D);bar(25,y+4,3,S);fist(22,y);break;
      case 'censer':{
        for (const k of [-1,0,1]) {const dx=24+k*2;
          line(22,y+1,dx,lift-5,G);wheat(dx,lift-4+Math.abs(k));}
        fist(22,y);const left=5+act;
        line(9,y-1,left-2,y+3,G);line(9,y-1,left+2,y+3,H);
        patternAt(left-3,y+2,'..ggg../.hgggh./brgrgrb/.gbbbg./..ghg..');
        fist(8,y-2);put(left-1,y,G);put(left-2,y-2,W);break;
      }
      case 'seal':
        rim(20,lift+1,8,4,R);bar(21,lift+1,6,H);box(22,lift-2,4,3,G);gem(24,lift-3,H);
        bar(21,lift,6,G);fist(20,lift+2);fist(10,y);put(11,y,H);break;
      case 'scale':{
        key(6,y-2);key(9,y);fist(8,y);
        const u=15+v-step;
        box(25,u-2,1,10,G);gem(25,u-2);
        line(20,u+step,30,u-step,G);
        for(const k of [-1,1]){
          const x=25+4*k,t=u-step*k;
          line(x,t,x-2,t+4,H);line(x,t,x+2,t+4,H);
          bar(x-2,t+4,5,I);bar(x-2,t+5,5,G);bar(x-1,t+6,3,H);
        }
        fist(24,y+1);break;
      }
      case 'order':
        paper(19+step,14+v,6+act,9);
        bar(21+step,17+v,3+act,B);fist(20,y+2);
        rim(4,y-2,10,7,A);for(let r=0;r<2;r++){bar(5,y+r*2,8,T);box(6+(r?act:3-act),y+r*2,2,1,H)}
        fist(9-act,y-2);put(10-act,y-2,G);break;
      case 'blade':{
        const d=act>1?1:0;
        blade(6+d,y,12+step,S,true);fist(6+d,y);
        loop(20,y,6);rim(19,y+1,4,5,A);put(21,y+3,H);break;
      }
      case 'bible':case 'vote':case 'ledger':case 'charter':
        paper(8-step,y-3,9,7);paper(16,y-3,8+step,7);
        bar(10,y-1,4,B);bar(18,y-1,4,B);fist(9,y+1);fist(21,y+1);
        if(prop==='vote')loop(6,y+1,6);
        if(prop==='ledger')line(15+act,y+1,20+act,y-4,W);break;
      case 'cross':
        box(23,10+v,2,14,B);box(20,13+v,8,2,T);
        paper(9,y-3,6,6);line(10,y,7-act,lift,B);fist(7-act,lift);
        break;
      case 'healer':
        rim(6,y-2,8,7,A);bar(7,y-1,6,W);bar(8,y+1,4,R);box(10,y,1,3,R);
        box(23,9+v,2,15,B);gem(23,9+v,S);fist(22,y);break;
      case 'chest':
        rim(10,lift-2,12,7,A);bar(11,lift,10,J);
        for (const k of [11,14,17,20]) box(k,lift-1,1,5,J);gem(16,lift,J);
        fist(10,lift+1);fist(20,lift+1);key(23,16+v);break;
      case 'candle':
        key(23,16+v);box(8,lift-4,2,5,W);bar(6,lift+1,6,G);
        gem(8,lift-6,'#ee7130');put(9,lift-7,H);fist(9,lift+1);break;
      case 'shield':case 'wood':case 'arms':
        blade(7,y+1,prop==='wood'?8:12,prop==='wood'?T:S);
        shield(22,lift-2,prop==='wood');fist(7,y);break;
      case 'spear':
        line(6+act,23,6-act,6,B);line(7+act,23,7-act,6,T);fist(6,y);
        patternAt(4-act,1,'..s../.dsd./.dsd./ddssd/.ddd./..d..');loop(18,y+1,8);break;
      case 'cup':
        patternAt(20,lift-5,'ghhhg/ghghg/.ggg./..h../.ggg.');fist(21,lift);break;
      case 'key':key(21,lift-3);key(24,lift-1);fist(21,lift);break;
      case 'grain':bag(22,y,J);fist(19,y);wheat(8,lift+2);fist(8,lift+1);break;
      case 'crate':
        rim(11,y-2-step,14,8,B);for(let i=0;i<3;i++)bar(12,y-1-step+i*2,12,T);
        for(const x of [14,21])box(x,y-1-step,1,6,H);
        line(13,y-1-step,22,y+3-step,J);fist(11,y+1);fist(23,y);break;
      case 'hammer':case 'baton':
        line(22,y+2,24+act,lift-5,B);line(21,y+2,23+act,lift-5,T);
        if(prop==='hammer')rim(20+act,lift-7,8,4,S);
        else {bar(22+act,lift-5,4,J);loop(7,y,6)}
        fist(22,y);break;
      case 'vial':case 'herbs':
        bottle(23,lift+1,prop==='herbs'?'#78b752':'#b360b9');fist(21,lift);
        if(prop==='herbs'){
          for(const x of [4,7,10]){
            const t=y-(x===7?8:x===4?6:4);
            line(8,y+3,x,t,B);line(8,y+2,x,t,'#5b7834');
            box(x-1,t,2,3,'#92ad47');put(x,t,H);put(x+1,t+1,'#698a41');
          }
          bar(6,y,4,T);fist(8,y+1);
        }
        else paper(7,y-1,6,6);break;
      case 'hoe':case 'pick':
        if(!tool||n===0) {
          box(23,10+v,2,14,B);bar(20,9+v,prop==='hoe'?5:9,D);
          bar(21,8+v,prop==='hoe'?4:7,S);
          if(prop==='hoe')box(20,9+v,2,4,S);
          else{put(19,10+v,D);put(29,10+v,S)}
          fist(22,y);
        }
        if(prop==='hoe') {box(9,y+1,4,4,B);bar(9,y+1,4,J)}
        break;
      case 'yoke':
        bag(24,y-1,A);rim(6,15+v,20,4,B);bar(7,16+v,18,T);
        for(const x of [8,20]){bar(x,y-2,3,I);put(x+1,y-2,S);fist(x,y+1)}
        loop(10,y+2,11);break;
      case 'bowl':case 'bread':{
        if(prop==='bowl'){box(7,11+v,1,15,B);bar(6,10+v,4,T)}
        const x=prop==='bread'?15:19;
        rim(x-4,lift,9,3,T);bar(x-3,lift+3,7,B);bar(x-2,lift+4,5,I);
        if(prop==='bread'){bar(x-2,lift-1,6,T);bar(x-1,lift-2,4,H);put(x+1,lift-1,B)}
        else{bar(x-3,lift+1,5,sh(T));put(x+2,lift,I)}
        fist(x+3,lift+1);break;
      }
      case 'basket':case 'pail':
        rim(5-step,y+1-step,9,5,B);
        for(let i=0;i<4;i++)box(6+i*2-step,y+2-step,1,3,T);
        line(5-step,y+1-step,9-step,y-2-step,T);line(13-step,y+1-step,9-step,y-2-step,T);fist(8-step,y-step);
        if(prop==='basket'){line(21,y,21+act,lift,C);fist(21+act,lift)}
        if(prop==='pail'){rim(20,lift+1,7,7,B);bar(21,lift+2,5,'#75bcce');bar(20,lift+4,7,S);fist(21,lift)}
        break;
      case 'stick':box(22,12+v,2,14,B);bar(20,12+v,4,T);fist(21,lift);loop(6,y,6);break;
      case 'flour':bag(9,lift+1,A);bar(7,lift+1,4,B);fist(12,lift);box(23,11+v,1,13,B);rim(21,9+v,5,6,T);break;
      case 'broom':
        line(23,10+v,10+act*3,22,B);fist(19,14+v);fist(16+act,17+v);
        patternAt(6+act*3,21,'..bbb../.btttb./.ghhhg./ghhghhg/g.g.g.g');loop(17,22,7);rim(12,16+v,4,5,J);put(14,18+v,I);break;
      case 'rune':rim(18,lift,5,6,A);gem(20,lift+2,W);fist(21,lift+3);break;
      case 'letter':
        line(11,16+v,19,21+v,B);rim(18,y+1,7,5,B);paper(8,lift,7,5);fist(8,lift+1);break;
    }
  }

  // Merge adjacent cells of each color into crisp, resolution-independent paths.
  const paths=new Map();
  for (const [r,row] of grid) {
    for (let x=-3;x<=34;x++) {
      const col=row.get(x);
      if(!col)continue;
      let end=x+1;
      while(row.get(end)===col)end++;
      paths.set(col,(paths.get(col)||'')+'M'+x+' '+r+'h'+(end-x)+'v1H'+x+'z');
      x=end-1;
    }
  }
  const w=raw?1:width,h=raw?1:height;
  const shift=mode==='pose'&&!tool&&['candle','letter','broom','stick','wood','bread','crate','shield','writ'].includes(prop)?step:0;
  const sway=mode==='pose'&&['broom','bowl','stick','grain','healer','yoke'].includes(prop)?(-.025*act):0;
  const group='translate('+(16+shift)+' 24) scale('+w+' '+h+') matrix(1 0 '+sway+' 1 0 0) translate(-16 -24)';
  const viewport=raw?'-2 -2 36 34':tool?'-2 -6 36 37':'-2 -6 36 34';
  return '<svg aria-hidden="true" viewBox="'+viewport+'" shape-rendering="crispEdges"><g transform="'+group+'">'+[...paths].map(([color,d])=>'<path fill="'+color+'" d="'+d+'"/>').join('')+'</g></svg>';
}
