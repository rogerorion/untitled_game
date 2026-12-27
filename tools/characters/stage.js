// Small, deterministic SVG set for the costume viewer. No in-game map or UI is replaced.
function theater() {
  let seed=19;
  const rand=n=>((seed=Math.imul(1664525,seed)+1013904223>>>0)>>>8)%n;
  let s='<svg class="world" viewBox="0 0 240 250" preserveAspectRatio="none" aria-hidden="true"><defs>';
  function gradient(id, colors){
    s+='<linearGradient id="'+id+'" x2="0" y2="1">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
  }
  gradient('sky',['#203d46','#608585','#dea765','#ffd885','#ba754a']);
  gradient('arch',['#0d191e','#384345','#1c252a']);
  gradient('floor',['#695747','#302d32','#121e22']);
  gradient('flag',['var(--banner)','#282128']);
  s+='<radialGradient id="haze"><stop stop-color="#fff1bf"/><stop offset="1" stop-color="#ffd071" stop-opacity="0"/></radialGradient></defs>';
  const path=(d,fill,opacity=1,extra='')=>{s+='<path d="'+d+'" fill="'+fill+'" opacity="'+opacity+'" '+extra+'/>'};
  const rect=(x,y,w,h,col,o=1)=>path('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z',col,o);
  const line=(d,col,w=1,o=1)=>path(d,'none',o,'stroke="'+col+'" stroke-width="'+w+'"');
  const circle=(x,y,r,c,o=1,border='none')=>s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" opacity="'+o+'" stroke="'+border+'" stroke-width=".5"/>';
  const edge='#0e191f',gold='#e2b267',glow='#ffe3a3';
  rect(0,0,240,250,'url(#sky)');
  circle(120,107,92,'url(#haze)');
  for(let i=0;i<46;i++){
    const x=rand(210),y=28+rand(95);
    for(let j=0;j<3;j++)rect(x+rand(20),y+2*j,rand(47)+5,rand(3)+1,'#fae1ac',.09);
  }
  // Solar dial above the old city.
  for(let i=0;i<72;i++){
    const t=Math.PI*2*i/72;
    const length=i%6===0?100:i%2===0?83:73;
    line('M'+(120+52*Math.sin(t))+' '+(104-52*Math.cos(t))+' L'+(120+length*Math.sin(t))+' '+(104-length*Math.cos(t)),glow,.6,.37);
  }
  circle(120,104,57,'none',.7,glow);circle(120,104,51,'none',.86,glow);
  circle(120,104,47,'#ffedb6',.82);
  for(let i=0;i<12;i++){
    const u=i*Math.PI/6;circle(120+57*Math.sin(u),104+57*Math.cos(u),1.3,glow);
  }
  s+='<g shape-rendering="crispEdges">';
  for(let b=0;b<3;b++){
    const color=['#a67555','#795c50','#495258'][b];
    let d='M0 197';
    for(let x=0;x<=240;x+=3){
      const y=140+14*b-Math.abs(x-120)*.32+Math.sin((x+b*16)*.06)*8+rand(4);
      d+='V'+Math.round(y)+'h3';
    }
    path(d+'V196Z',color,.6);
  }
  function tower(x,y,w,r,col,top){
    rect(x,y,w,188-y,col);rect(x+w-2,y,2,188-y,'#e2ad75',.23);
    for(let q=0;q<r;q++){
      const a=Math.floor((q/r)*(w/2+2));
      rect(x+w/2-a,y-r+q,2*a+1,1,top);
    }
    rect(x+w/2,y-r-5,1,7,top);rect(x+w/2-1,y-r-3,3,1,top);
    if(w>=8){
      rect(x-1,y+2,w+2,1,top);
      for(let j=0;j<3;j++){rect(x+2+j*3,y+6,1,4,glow,.7);rect(x+2+j*3,y+14,1,7,top)}
      rect(x-1,y+11,w+2,2,top);
    }
  }
  for(let j=0;j<34;j++)tower(7*j,139+rand(20),6,4+rand(8),'#715758','#65505a');
  for(const [x,y,w,h] of [[38,106,10,27],[54,122,8,20],[62,139,6,10],[168,132,8,19],[179,103,12,33],[194,112,8,22],[205,86,10,28],[152,141,6,14],[27,120,10,29]])tower(x,y,w,h,'#544953','#403e49');
  for(let i=0;i<36;i++){
    const x=rand(240),y=146+rand(22);
    rect(x,y,17,32,'#313c43');rect(x-1,y-3,19,4,'#252f3a');
    for(let j=0;j<4;j++)if(rand(3))rect(x+2+4*j,y+3,2,3,'#e7a85a',.84);
  }
  for(let k=0;k<7;k++){
    let x=55+rand(127),y=45+rand(50);
    line('M'+x+' '+y+'l3 1 2 -2 2 -1','#433947',.9);
  }
  for(let i=0;i<98;i++){
    const x=rand(240),y=176-Math.round(Math.abs(x-120)/4)-rand(9);
    rect(x,y,12,37,'#192e33');
    for(let j=0;j<6;j++)rect(x+rand(11)-2,y-rand(6),rand(6)+2,rand(4)+1,rand(2)?'#2c4142':'#203338');
  }
  s+='</g>';
  // A pointed stone window with paired standards.
  for(let side=0;side<2;side++){
    s+='<g transform="'+(side?'translate(240,0) scale(-1,1)':'')+'">';
    path('M0 0H121V9Q36 39 26 101V204H0Z','url(#arch)');
    for(let j=0;j<4;j++) line('M120 '+(1+j*3)+' Q '+(26+j*4)+' '+(31+j*3)+' '+(14+j*4)+' 100V200',j===2?gold:edge,j===1?3:.8,.7);
    for(let j=0;j<6;j++)line('M'+(9+j*11)+' '+(62-9*j)+'l6 9','#728183',.6,.3);
    rect(0,3,121,1,gold,.5);
    rect(0,90,23,116,'url(#arch)');
    for(let i=0;i<4;i++){rect(i*5,92,2,96,'#131e22');rect(i*5+2,92,1,96,'#695d4b')}
    for(let j of [83,87,94,170,175,180]){rect(0,j,28,4,edge);rect(0,j,28,1,'#877453')}
    path('M18 12H49V66L33 82L18 66Z',edge);
    path('M19 13H48V65L33 80L19 65Z','url(#flag)');
    line('M21 13V64L33 77L46 64V13',gold,.7);
    line('M24 13V62L33 72L43 62V13',gold,.35);
    rect(12,11,43,2,gold);circle(56,12,2,glow);
    s+='<g class="standard" transform="translate(23 29)" stroke="'+glow+'" stroke-width="1.2" fill="none"></g>';
    for(let j=0;j<31;j++){
      const x=rand(52)-2,y=187+rand(30),h=10+rand(39);
      const col=['#957041','#c08b49','#dbaa5a','#71563b','#59482f'][rand(5)];
      line('M'+x+' '+y+'l-4 -'+h,col,.6);
      for(let p=0;p<4;p++)path('M'+(x-4)+' '+(y-h+p*3)+'l-3 -4v3l3 2 3 -4v-2z',col);
    }
    s+='</g>';
  }
  // Slabs underfoot and the rim of the circular dais.
  rect(0,188,240,62,'url(#floor)');
  for(const y of [192,200,212,231,248]){
    rect(0,y,240,1,edge);rect(0,y+1,240,.7,'#ab8261',.36);
  }
  for(let k=-6;k<=6;k++)line('M'+(120+23*k)+' 188L'+(120+51*k)+' 250',edge,.75);
  for(let i=0;i<130;i++)rect(rand(240),190+rand(60),2+rand(12),1,rand(2)?glow:edge,.1);
  for(const [y,w,h,col] of [[208,98,18,edge],[206,98,17,'#826147'],[204,98,17,'#3b3530'],[200,94,17,'#211f22'],[198,94,17,'#c7985b'],[197,93,17,'#6b5547'],[197,84,14,'#d4a96b'],[197,82,13,'#846647'],[197,61,11,'#62463b'],[197,49,9,'#322c30']]){
    s+='<ellipse cx="120" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+col+'"/>';
  }
  for(let i=0;i<44;i++) {
    const t=i*Math.PI/22;circle(120+88*Math.sin(t),197+15*Math.cos(t),.7,glow,.9);
  }
  for(let i=0;i<27;i++) {
    s+='<rect class="mote" x="'+(24+rand(192))+'" y="'+(62+rand(130))+'" width="1" height="1" fill="#fff1ac" style="animation-delay:-'+rand(13)+'s;animation-duration:'+(rand(6)+5)+'s"/>';
  }
  return s+'</svg>';
}
