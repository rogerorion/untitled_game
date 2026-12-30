// Front-facing walk. Coordinates are in sprite pixels relative to the soles.
// Wardrobe shares four of the project's six silhouettes, irrespective of faction.
const rust=ramp('322028 5a3231 834032 af6240 cf8953 f1b86a');
const umber=ramp('261d24 473036 664439 8c6550 ae8061 d7ab78');
const ash=ramp('28252d 403945 625965 897f78 b7aa92 dcd2b2');
const dyes={rust,umber,ash,red:watchCloak,blue,flax,boots,soot,moss,plum,bone,gold,ice,wine,steel};
function ensemble(ctx,p,walk,t) {
  const {box:B,poly:P,line:L,path:T,oval:O,at}=pixels(ctx);
  const {id,item,model,height:h,span:w,lean}=p;
  const is=(...ids)=>ids.includes(id),hold=(...things)=>things.includes(item);
  const C=dyes[p.coat],D=dyes[p.trim],A=ice,F=flesh,I=ink;
  const priest=model==='长袍祭司', soldier=model==='重甲骑士', plate=soldier&&id!=='spar';
  const apron=model==='商人市民'&&!is('boat','manager','ferry')||is('brother','mother','loaf','wash');
  const skirt=priest||is('mother','grain','pray','loaf','market','wash','wave','nurse','infant','glean','sister','bowls','older','younger');
  const kid=h<65,back=item==='back', r=Math.round, phase=t*2*Math.PI, wave=Math.sin(phase);
  const sway=walk?r(wave*(1+Math.abs(lean)*.33)):0, rise=walk?r(Math.abs(wave)*p.step*.52):r(wave*(id==='lookout'?1.65:.84));
  const x=sway+lean, top=-h-rise, s=kid?21:25, waist=r(h*.6), hip=waist+2;
  const swing=walk?r(Math.cos(phase)*p.step):0, air=walk?0:r(Math.cos(phase)*.7);
  const fold=skirt?h-(priest?6:10):hip+(kid?4:7);
  const flip=lean<0?-1:1;
  const rod=(a,b,c,d,n,m=boots)=>{L(I,a,b,c,d,n+2);L(m[2],a,b,c,d,n);L(m[4],a-1,b,c-1,d)};
  function bead(a,b,m=gold){O(I,a,b,3,3);O(m[2],a,b,2,2);B(m[5],a-1,b-1,2);B(m[4],a,b)}
  function fabric(a,b,c,d,n,m){
    const count=Math.ceil(Math.hypot(c-a,d-b))+1;
    for(let layer=-1;layer<3;layer++)for(let i=0;i<=count;i++){
      const t=i/count,u=r(a+(c-a)*t),v=r(b+(d-b)*t);
      const span=Math.max(1,r((n-1)*.5-t*1.3+Math.sin(t*3)*.6))-layer;
      if(span>0)O(layer<0?I:m[1+layer],u-(layer>0?1:0),v-(layer>1?1:0),span,span);
    }
    const k=r(a*.42+c*.58),l=r(b*.42+d*.58);
    T(m[1],k-2,l+1,k,l,k+2,l);
    B(m[3],k-2,l+2,2);B(m[4],a-r(n*.3),b,2,2);
  }
  // Legs pass under the hem. In the swing phase the back foot lifts and turns.
  function leg(q){
    const bare=id==='ferry', M=plate?A:soot;
    const f=walk?Math.max(0,-q*wave):0;
    const stride=q*swing, foot=q*(r(w*.58)+(id==='front'?-3:0)+(is('lid','fork','axe','coach','ferry','pull')?3:0))+r(f*flip*2);
    const load=is('shoe','borrow')&&q>0?2:0;
    const y=r(stride*.67-f*(p.step+1.5))-load-(q===flip?2:0);
    const knee=foot+sway+r(f*q*3)+q*(is('ferry','pull','fork','lookout','lid')?2:1), ky=r((top+hip+y-6)/2)-r(f*3), n=kid?6:plate?10:8;
    fabric(x+q*r(w*.43),top+waist,knee,ky,n+1,soot);
    fabric(knee,ky,foot,y-4,n-1,bare?F:M);
    if(plate){O(I,knee,ky,6,4);O(A[2],knee,ky,5,3);T(A[4],knee-5,ky,knee-2,ky-2,knee+3,ky-2);B(A[5],knee-3,ky-1,3)}
    if(is('wheel','rear','borrow')||id==='lookout'&&q<0){B(umber[3],knee-3,ky-3,6,6);B(flax[4],knee-2,ky-2,2);B(flax[2],knee+1,ky+1,2)}
    at(foot,y,()=>{
      const M=bare?F:plate?steel:boots;
      if(bare){B(moss[0],-6,-16,12,6);B(moss[2],-6,-15,11,4);B(moss[4],-5,-12,7)}
      if(!bare){B(I,-r(n/2),-8,n+1,6);B(M[2],-r(n/2)+1,-8,n-1,5);B(M[4],-r(n/2)+1,-8,n-2);B(M[1],-3,-6,6)}
      O(I,q,-2,r(n/2)+1,3);O(M[2],q,-2,r(n/2),2);
      if(!bare){B(ink,q-5,0,11,2);B(M[1],q-5,-2,10,2);B(M[4],q-4,-1,7);B(M[3],-3,-7,5)}
      B(M[3],q-3,-3,5,2);B(M[4],q-2,-3,3);
      if(bare)for(let i=-3;i<4;i+=2)B(F[4],q+i,-2,1,2);
      else B(I,q-r(n/2),0,n+1);
    });
  }
  if(plate||skirt) at(x,top,()=>{
    const tail=plate?h-11:fold;
    const M=plate?D:C;
    P(I,-w,s,w,s,w+6+sway,tail,2,tail-3,-w-5+sway,tail+1);
    P(M[1],1-w,s,w-1,s,w+4+sway,tail-2,2,tail-5,-w-4+sway,tail-1);
    for(const q of [-1,1])L(M[2],q*w,s+4,q*(w+3)+sway,tail-4,2);
  });
  leg(swing>0?-1:1);leg(swing>0?1:-1);
  at(x,top,()=>{
    const half=r(w*.74), bottom=skirt?w+5:w+1, color=plate?A:C;
    if(item==='bundle') {O(I,-15,23,12,18);O(flax[2],-15,23,11,17);O(flax[3],-17,22,7,16);
      for(let i=0;i<8;i++)L(gold[4],-18,15,-30+i*3,2+i%3,2);L(boots[1],-26,19,-6,14,3)}
    if(item==='roll'){O(I,4,22,22,12);B(D[2],-14,11,35,20);O(I,22,21,10,11);O(ash[3],22,21,9,10);O(D[1],22,21,7,7);O(ash[2],22,21,6,6);O(D[1],22,21,3,4);B(flax[3],13,12,3,18)}
    if(item==='water') {
      rod(-35,s-3,35,s+1,3);
      for(let q of [-1,1]){
        let a=q*32+swing,b=waist+9+q*sway;
        L(boots[3],q*32,s+q,a-8,b);L(boots[3],q*32,s+q,a+8,b);bucket(a,b);
      }
    }
    if(plate&&item!=='back')rod(w-3,waist,w+12+sway,h-7,4,boots);
    P(I,-w-2,s+2,-6,s-5,6,s-5,w+2,s+2,half+2,waist,bottom+sway,fold,-bottom+sway,fold,-half-2,waist);
    P(color[1],-w,s+2,-5,s-3,5,s-3,w,s+2,half,waist,bottom+sway-2,fold-2,-bottom+2+sway,fold-2,-half,waist);
    P(color[2],-w+1,s+1,-5,s-3,6,s-3,w-3,s+3,half-3,waist,bottom+sway-5,fold-3,-bottom+3+sway,fold-2,-half+1,waist);
    P(color[3],-w+2,s+1,-3,s-1,3,s+2,-2,waist-1,-half+2,waist,-w+4,s+7);
    T(color[4],-w+1,s+3,-4,s,-1,s+3,3,s+2);
    for(let i=-2;i<=2;i++){
      let u=r(half*i/3),v=r(bottom*i/3)+sway;
      P(color[1],u,waist,v-2,fold-2,v+1,fold-2);L(color[3],u-1,waist+2,v-3,fold-3);
    }
    if(priest||skirt) L(D[3],-bottom+3+sway,fold-4,bottom-3+sway,fold-4);
    if(priest){for(const q of [-1,1]){B(D[1],5*q-2,s,5,fold-s-6);B(D[3],5*q-1,s,3,fold-s-7);B(gold[4],5*q-2,fold-10,5)}}
    if(apron){P(D[0],-7,s+5,7,s+5,half+2,fold+2,-half-2,fold+2);
      P(D[2],-6,s+6,6,s+6,half,fold,-half,fold);L(D[3],-5,s+7,-half+2,fold-2,3);
      T(D[4],-5,s+7,-3,s+8,4,s+8);B(D[4],-half+3,fold-4,4);B(D[1],4,fold-6,2,3)}
    if(!priest){B(I,-half-2,waist-3,half*2+5,5);B(boots[2],-half-1,waist-2,half*2+3,3);B(boots[4],-half,waist-2,half*2);B(gold[3],-3,waist-3,6,5);B(boots[1],-2,waist-2,4,3);B(gold[5],-3,waist-3,3)}
    if(!plate&&!priest&&!apron){
      B(D[2],-half+1,fold-7,6,5);for(let i=0;i<3;i++)B(flax[3],-half+1+i*2,fold-6,1,1);
      L(C[1],-1,s+2,0,s+10);B(C[4],-3,s+6,5);B(C[4],-2,s+8,4);
    }
    if(!apron&&!priest&&!kid&&!back){
      const k=(item==='hip'?-1:1)*(half-3);
      B(I,k-4,waist,8,8);B(boots[2],k-3,waist+1,6,6);B(boots[3],k-3,waist+1,6,3);B(gold[4],k,waist+3,1,2);
    }
    if(plate){
      for(let i=0;i<3;i++){T(A[0],-half,waist-11+i*3,-1,waist-7+i*3,half,waist-10+i*3);L(A[4],-half,waist-12+i*3,-2,waist-9+i*3)}
      L(D[2],-w,s-2,0,s+3,7);L(D[3],0,s+3,w,s-2,6);bead(0,s+4,copper);
    }
    if(is('pray','listener','helper','mother','grain','recruit','farewell','roll','ferry')){
      L(D[1],-w,s-1,5,s+6,5);L(D[3],-w,s-3,4,s+4,3);L(D[2],-3,s+4,w,s-2,5);bead(4,s+3,boots);
    }
    if(is('lookout','fork','axe','bell','widower','borrow','farewell','roll')){
      // Faded seams, lacing and repairs.
      T(C[0],-6,s,-1,s+4,5,s);T(C[4],-6,s+1,-1,s+5,4,s+1);
      B(C[0],-1,s+4,2,6);B(flax[3],-2,s+5,4);B(flax[2],-2,s+8,4);
      B(C[1],half-3,waist-9,2,5);
    }
    if(id==='lookout'){L(C[0],-6,s,6,s,5);L(C[3],-5,s-1,4,s-1,2)}
    if(id==='lid'){T(ash[2],-6,s,0,s+5,6,s);L(bone[4],-6,s+1,-2,s+4);B(bone[1],0,s+5,1,5)}
    if(id==='rear'||id==='front'){L(boots[1],-w,s+1,w-2,waist,3);L(boots[3],-w,s,w-2,waist-1)}
    if(back){
      P(D[0],-w-3,s-2,w+3,s-3,w+4+sway,h-9,-w-5+sway,h-17);
      P(D[2],-w-1,s,w,s,w+2+sway,h-12,-w-3+sway,h-18);
      for(let i=-2;i<=2;i++){P(D[1],i*4,s+1,i*6+sway,h-18,i*6+sway+4,h-18);L(D[3],i*4,s+1,i*6+sway-1,h-19)}
    } else equipment();
    if(plate)for(const q of [-1,1]){
      const a=q*w,b=s+(q>0?1:0)+q*sway;
      O(I,a,b,8,7);O(A[1],a,b,7,6);O(A[2],a,b-1,6,5);O(A[3],a-1,b-2,5,3);
      T(A[5],a-6,b-1,a-3,b-5,a+2,b-5);L(A[4],a-6,b+2,a+6,b+2);B(gold[3],a+3*q,b+1,2,2);
    }
    at(r(lean*.52),kid?-3:0,()=>portraitFace(ctx,p,walk,t,sway));
    if(hold('infant','baby'))baby();
    function bucket(a,b){
      at(a,b,()=>{P(I,-10,-2,10,-2,7,13,-7,13);P(boots[2],-9,0,9,0,6,12,-6,12);
        for(let i=-6;i<8;i+=3)L(boots[3],i,0,i*.8,11,2);
        B(A[2],-8,2,17,2);B(A[1],-7,9,15,2);B(A[4],-7,2,5);O(ink,0,0,9,2);O(blue[3],0,-1,7,1)});
    }
    function baby(){
      if(id==='nurse'){
        // The sleeping child leans on the shoulder. The child's own entry
        // shows the same pair with the supporting arm lowered, face visible.
        at(-12,24+air,()=>{
          O(I,2,11,9,13);O(bone[2],2,11,8,12);O(bone[4],1,10,7,10);
          L(ash[2],-5,10,7,17,2);L(bone[3],-3,16,9,8,3);
          O(I,-1,0,7,7);O(F[3],-1,0,6,6);O(boots[1],-3,-1,5,5);
          O(boots[2],-4,-2,4,4);B(boots[4],-5,-4,4);
          B(I,2,1,3);B(F[4],4,3,2);
          O(F[3],9,4,2,2);O(F[3],6,23+sway,2,3);
          O(boots[1],0,17,4,3);B(F[3],-3,15,7,4);B(F[4],-2,15,5);
        });
        return;
      }
      at(-9,31+air,()=>{
        O(I,5,6,12,9);O(bone[3],5,6,11,8);L(bone[1],-2,2,6,12,2);L(bone[4],-1,1,8,12,3);
        O(I,-3,-1,7,7);O(boots[2],-3,-1,6,6);O(F[3],-3,1,6,5);O(F[4],-4,1,4,4);
        B(boots[1],-7,-4,6,2);T(boots[3],-8,-4,-5,-6,-1,-5);
        B(boots[2],-6,-3,2);B(boots[2],-3,-3);
        B('#c06146',-8,1,3);B('#c06146',-1,1,3);
        B(F[5],-4,1,2);B(F[2],-4,2,2);B(F[0],-4,3,2);
        O(F[3],16+sway,10+air,3,2);O(F[4],3,4+air,2,2);
        for(const x of [-7,-2]){
          B(F[1],x,-1,3);B(I,x,0,3);
          if(walk||t!==.75){B(I,x+1,-1,2,2);B(F[5],x+1,-1)}
        }
      });
    }
    function equipment(){
      const mid=r((s+waist)/2)+1+air, free=waist+2;
      let a=-w-3,b=free+swing,c=w+3,d=free-swing;
      const pair=(u,v,z,y)=>{a=u;b=v;c=z;d=y};
      switch(item){
        case 'loaf':pair(-15,mid+1,14,mid);break;
        case 'crumb':pair(-10,mid+2,7,mid-2);break;
        case 'end':case 'offering':case 'bowls':case 'purse':case 'shoe':case 'cuff':pair(-5,mid+2,5,mid+1);break;
        case 'crust':a=-w-3;b=mid+4;break;
        case 'bundle':a=-18;b=mid-6;break;
        case 'wheat':case 'sprig':case 'sheaf':pair(-11,mid+4,2,mid-2);break;
        case 'prayer':pair(-2,mid-7,2,mid-7);break;
        case 'rope':pair(-17,mid-6,-10,mid+5);break;
        case 'staff':a=-20+swing;b=mid-3;break;
        case 'sack':pair(-14,mid-6,-5,mid+12);break;
        case 'lamp':pair(-13,mid-6,-7,mid+10);break;
        case 'hip':pair(4,mid+4,w+3,free-swing);break;
        case 'roll':pair(-w-2,free+swing,5,mid-3);break;
        case 'scale':pair(-5,waist,w+2,free-swing);break;
        case 'belt':case 'apron':c=w-4;d=waist;break;
        case 'lift':case 'stop':case 'wedge':a=-w-3;b=mid-1;break;
        case 'brace':pair(-w+3,mid-1,w,mid+3);break;
        case 'reach':case 'open':pair(-w-2,mid-3,w+2,mid+1);break;
        case 'cross':pair(7,mid+2,-7,mid-1);break;
        case 'baby':pair(-16,mid-5,-8,mid+4);break;
        case 'infant':pair(-16,mid+3,0,mid+7);break;
        case 'laundry':case 'bucket':case 'boot':case 'badge':pair(-10,mid+1,9,mid);break;
        case 'empty':case 'slate':c=9;d=waist-2;break;
        case 'collar':a=-7;b=mid-5;break;
        case 'fork':pair(-13,mid-1,11,mid+6);break;
        case 'axe':pair(-17,mid-5,-5,mid+8);break;
        case 'lid':pair(-21,free+swing,15,mid-sway);break;
        case 'water':pair(-23,s-2,24,s+1);break;
        case 'pole':pair(-21,mid-7,-12,mid+9);break;
        case 'flute':pair(-10,mid+5,10,mid+(id==='flute1'?-5:id==='flute2'?8:1));break;
        case 'chisel':case 'tongs':case 'hammer':case 'shear':case 'wrapblade':case 'rod':pair(-17,mid+5,14,mid+1);break;
      }
      function limb(q,u,v){
        const width=kid?7:priest?13:plate?11:id==='axe'?10:9;
        const m=plate?A:id==='axe'||id==='flute2'?F:C;
        const ex=r(q*(w+3)+u*.19),ey=r(Math.max(v,s+11)-(v>s+15?4:0));
        fabric(q*w,s+3,ex,ey,width,m);
        if(!plate){T(m[4],q*w-3,s+2,q*w-1,s,q*w+2,s+1);B(m[1],ex-3,ey-4,4);}
        fabric(ex,ey,u,v,width-1,m);
        L(m[1],ex-2,ey-1,ex+2,ey,1);
        if(is('helper','grain','mother','lid','wash')){B(D[2],ex-3,ey-3,5,5);for(let k=0;k<3;k++)L(bone[4],ex-3+2*k,ey-3,ex-2+2*k,ey-2)}
      }
      limb(-1,a,b);limb(1,c,d);
      function hand(u,v){
        const m=plate?A:F;
        O(I,u,v,4,4);O(m[2],u,v,3,3);B(m[3],u-3,v-2,5,4);B(m[4],u-2,v-2,4,2);
        B(m[5],u-2,v-2,2);B(m[1],u,v+1,3);
      }
      if(item==='water')rod(-35,s-3,35,s+1,3);
      if(hold('fork','axe','pole','flute','rope')){
        const slope=(d-b)/(c-a),sz=Math.hypot(1,slope),u=1/sz,v=slope/sz;
        const start={fork:25,axe:24,pole:36,flute:5,rope:32}[item],end={fork:18,axe:9,pole:30,flute:5,rope:21}[item];
        const X=a-u*start,Y=b-v*start;
        rod(X,Y,c+u*end,d+v*end,item==='pole'?3:2,item==='rope'?flax:boots);
        if(item==='fork')for(let i=-1;i<=1;i++){
          const k=X+i*1.5,l=Y-i*5;
          rod(X,Y,k,l,2,A);rod(k,l,k-12,l-3,1,A);
        }
        if(item==='axe'){
          P(I,X-9,Y+5,X,Y-3,X+6,Y-2,X+16,Y-8,X+17,Y+1,X+10,Y+10,X+5,Y+4,X+1,Y+2);
          P(A[2],X-7,Y+4,X,Y-2,X+6,Y-1,X+15,Y-6,X+15,Y+1,X+10,Y+8,X+4,Y+2);
          T(A[5],X+15,Y-5,X+15,Y,X+10,Y+7);L(A[4],X+4,Y,X+11,Y-3,2);
        }
        if(item==='flute')for(let i=1;i<6;i++)B(I,a+3*i,b+3*i*slope-1,1,2);
      }
      if(item==='lid'){
        const X=a-13,Y=b-15;
        P(I,a-3,b+3,X-4,Y+1,X+1,Y+1,X+4,Y-4,a+4,b-3);
        P(A[3],a-2,b+1,X-2,Y+2,X+2,Y+3,X+4,Y-2,a+2,b-2);
        L(A[5],a-3,b,X-2,Y+2);rod(a-7,b+2,a+3,b-7,2,A);rod(a,b,a+4,b+6,2);
      }
      if(hold('loaf','crumb','end','crust')){
        const n={loaf:23,crumb:16,end:8,crust:6}[item],x=item==='crust'?a:0,y=mid-1;
        O(I,x,y,n,6);O(rust[2],x,y,n-1,5);O(gold[3],x-1,y-1,n-2,4);
        for(let i=3-n;i<n-2;i+=6)L(flax[4],x+i,y+1,x+i+3,y-4,2);
      }
      if(hold('staff','rod','wrapblade'))rod(a,b-(item==='staff'?6:28),a+(item==='staff'?2:-10),item==='staff'?h+rise-1:b+6,item==='wrapblade'?5:3,item==='wrapblade'?ash:boots);
      if(hold('sprig','wheat','sheaf')){
        const count=item==='sprig'?1:item==='wheat'?4:8;
        for(let k=0;k<count;k++){
          let X=a-12+k*2,Y=mid-14-(k%3)*2;
          L(gold[4],a+3,b+5,X,Y-7);
          for(let i=0;i<5;i++)L(gold[i%2+3],X,Y-i,X+(i%2?-2:2),Y-i-2,2);
        }
        L(rust[1],a-5,b-5,a+3,b-7,3);
      }
      if(item==='offering'){O(boots[3],0,mid,8,4);for(let i=0;i<12;i++)B(gold[3+i%3],-6+i,mid-(i%3)-2,2)}
      if(hold('sack','empty','laundry','scale')){
        const X=item==='sack'?-11:item==='empty'?10:1,Y=mid+(item==='scale'?7:3);
        const m=item==='laundry'?bone:item==='scale'?ash:flax;
        O(I,X,Y,12,11);O(m[1],X,Y,11,10);O(m[2],X-2,Y-1,9,9);O(m[3],X-4,Y-2,6,7);
        T(m[4],X-9,Y-4,X-5,Y-7,X-1,Y-6);
        if(item==='empty')fabric(X,Y+5,X+5+sway,h-5,9,m);
        if(item==='laundry'){fabric(-4,Y,0,Y+15+sway,10,m);fabric(6,Y,10,Y+12,8,m)}
        if(item==='sack'){
          T(m[1],-20,Y-2,-15,Y-6,-12,Y-7,-6,Y-5,-4,Y+1);
          T(m[4],-16,Y-5,-17,Y-1,-17,Y+4);T(m[3],-9,Y-6,-6,Y-1,-6,Y+5);
          B(m[3],a-3,b-6,7,7);B(boots[1],a-4,b-3,9,2)}
        if(item==='scale')bead(0,Y-9);
      }
      if(item==='lamp'){
        T(I,a-4,b+5,a,b,a+5,b+5);B(I,a-6,b+4,13,13);B(gold[2],a-5,b+5,11,10);B(wine[3],a-3,b+6,7,9);
        O(gold[4],a,b+11,2,4);B('#fff5a8',a-1,b+10,2,4);B(boots[3],a-7,b+4,15,2);B(gold[4],a-6,b+4,10);
      }
      if(item==='bowls')for(let i=0;i<2;i++){O(I,0,mid+2-i*4,8,5);O(umber[3],0,mid+2-i*4,7,4);O(umber[1],0,mid-i*4,8,2);B(bone[3],-7,mid+1-i*4,13)}
      if(item==='bucket'){T(ink,-9,mid,-2,mid-9,2,mid-9,9,mid);bucket(0,mid+1)}
      if(item==='badge'){T(boots[4],a,b,0,b+9,c,d);bead(0,b+9)}
      if(item==='slate'){B(I,4,d-14,14,19);B(umber[3],5,d-13,12,17);B(bone[3],6,d-12,9,14);for(let i=0;i<4;i++)B(umber[1],7,d-10+i*3,6)}
      if(item==='purse'){O(boots[1],0,mid,7,6);B(rust[3],-5,mid-4,10,7);B(boots[4],-2,mid,7,4);bead(0,mid-4)}
      if(item==='wedge'){P(I,a-7,b-8,a+5,b-1,a+4,b+4,a-7,b+4);B(boots[3],a-6,b-4,6,6)}
      if(hold('boot','shoe')){O(I,1,mid+1,10,5);O(boots[3],1,mid,9,4);B(boots[1],-7,mid-9,9,10);B(boots[4],-6,mid-8,6,2);B(flax[3],-2,mid-3,5)}
      if(hold('hammer','tongs','chisel','shear')){
        if(item==='chisel'){
          rod(a,b+3,a-2,b-11,2);rod(a-6,b-10,a+4,b-12,4,steel);
          rod(c-6,d+8,c+4,d-9,1,ice);
        }else if(item==='shear'){for(let q of [-1,1]){O(I,a+q*3,b,3,6);rod(a+q*2,b-1,a-q*5,b-22,2,A)}bead(a,b-4)}
        else {rod(a,b+6,a-3,b-15,3);rod(a-10,b-13,a+5,b-16,5,A);
          for(let q of [-1,1])rod(c+q*3,d+5,c-q*5,d-16,1,A);
          if(item==='tongs'){O(A[0],c,d+5,11,8);O(A[2],c,d+5,10,7);T(A[4],c-8,d+3,c-3,d,c+5,d+1)}}
      }
      hand(a,b);hand(c,d);
      if(item==='lid'){
        O(I,c,d,14,15);O(A[2],c,d,13,14);O(soot[0],c,d,12,13);O(steel[1],c,d-1,10,11);
        T(A[4],c-12,d-4,c-8,d-11,c-3,d-13,c+4,d-13);O(soot[0],c,d,4,5);B(boots[3],c-1,d-4,3,8);
        T(steel[2],c-8,d,c-6,d-6,c-2,d-8);
      }
    }
  });
}
