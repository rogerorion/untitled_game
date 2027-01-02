'use strict';
// Alternate chapter looks. Keep the open master's contact frames and facial
// proportions. Only the front is shown for these entries in the offline atlas.
const {cut,pixels,ice,ink,boots,bone,gold}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const colors={'#':ink,...ice,p:boots[1],q:boots[2],r:boots[3],s:boots[4],t:boots[5],
  u:gold[3],j:gold[4],w:gold[5],m:bone[3],n:bone[4],o:bone[5],
  a:'#482628',b:'#78382a',c:'#ab583b',d:'#cd7950',e:'#e89f69',f:'#f8c48a',
  v:'#201b23',z:'#342a34',h:'#50404a',g:'#705455',A:'#49202b',B:'#682733',C:'#8b3740'};
function stamp(B,x,y,pattern){
  pattern.forEach((row,j)=>{
    for(let i=0;i<row.length;i++)if(row[i]!==' ')B(colors[row[i]],x+i,y+j);
  });
}

const steel=new Set([ink,...ice].map(c=>parseInt(c.slice(1),16)));
// The axe drove the two lames into each other on the wearer's left.
// Leave the closed notch after the leather lining has been mended.
function shoulder(cell,B,x,y,lined){
  // Drop the peak two pixels. Keep the scarf seam and sleeve beneath it.
  const off=(u,v)=>1+(y+v)*cell.stride+4*(x+u);
  for(let v=0;v<8;v++)for(let u=3;u<=14;u++){
    const i=off(u,v),color=cell.data.readUInt32BE(i)>>>8;
    if(!steel.has(color))continue;
    if(u<6&&v>1)B(colors.A,x+u,y+v);
    else cell.data.writeUInt32BE(0,i);
  }
  stamp(B,x,y,[
    '   ##',
    '   #B##',
    '  #AABB#',
    '  #ABB43###',
    '  #A3424233#',
    '  #34115#211#',
    ' #34124##133#',
    ' #31225#00321#',
    ' #1234##23221#',
    ' #2340#332211#',
    ' #101#01112332#',
    ' #23#233321001#',
    '  #4010112332#',
    '  #0111233211#',
    '   ###001112#',
    '      ##0011#',
    '        ####'
  ]);
  if(lined)stamp(B,x+2,y+6,['    411','    01','    12','  341233211',' 10111223332',' 2332210012','  12233322','  m#n#110']);
}
const pack=[
  '      #######',
  '    ##4434322##',
  '   #45321211231#',
  '  #4321000111231#',
  ' #43211100121121#',
  ' #32110011222321#',
  '#432111222333221#',
  '#321223334432110#',
  '#324443321011223#',
  '#432201112333221#',
  ' #1s11233432100#',
  ' #234332111111#',
  '  #3210112221#',
  '   #1111100##',
  '    #######'
];
function luggage(cell,x,y){
  const back=cut(cell,[0,0,128,128]),{box:B,line:L}=pixels(cell);
  stamp(B,x,y,pack);
  L(ink,x+1,y+7,x+10,y+13,4);
  L(boots[2],x+1,y+7,x+10,y+13,2);
  L(boots[3],x+1,y+6,x+9,y+11);
  cell.paste(back,0,0);
}
// A clean chin, a slimmer cheek and straight neck distinguish the first
// enlistment. The brow and nose still align with those of the adult.
function enlist(cell,B,x,y,blink){
  for(let j=0;j<24;j++){
    const start=1+(y+j)*cell.stride+4*(x-11);
    cell.data.fill(0,start,start+24*4);
  }
  stamp(B,x-11,y+3,[
    '         ######',
    '      ###hhhhhz##',
    '    ##zhhggghhhhh##',
    '   #hzhggghhzzghhhz#',
    '  #hghhghhhzvzhhhzh#',
    ' #zhhhhzvhhhzvzhzhhz#',
    ' #hhghzvvzzhhzzvzhhz#',
    ' #zhhvvzzvzzzhzzvzhz#',
    ' #zhvzvzbzzzzvvzzzzv#',
    '  #zvzbcddzzvveecbzv#',
    '  #vzbcdeefeeeeeecbv#',
    '  #vzbcdeeeeeeeeecbv#',
    '  #vzbpppppeeeppppzv#',
    '  #vzbddddeeeedddczv#',
    '  #zzb####eeee####bv#',
    '  #bcbo##ocefeo##obc#',
    '  #bccdddcdfeddddcbb#',
    '   #cceeeddfdeeeecb#',
    '   ##bcddbccbeddcb##',
    '    #bcdeeeeeeedcb#',
    '    #abcdpppppdcb#',
    '    #accdddddddcb#',
    '     #bccdeeedcb#',
    '      #bbccccbb#',
    '       ########'
  ]);
  if(blink){B(ink,x-5,y+18,4);B(ink,x+3,y+18,4)}
}
// He checks the new belt while waiting in line. Once he moves the arm is free.
function belt(B,dy){
  stamp(B,44,57+dy,[
    '  #1343221#',
    '  #t222111##',
    '  #211011232#',
    '  #4321034321###',
    '  #343214321#rsr#',
    '  #12334321#qstsr#',
    '  ##122321#rsqqrs#',
    '  #A##211#qsrqrrq#',
    '  #ABA####prrrqq#',
    '  #ABBAA###qqqp#',
    ' #ABBBAA#######',
    ' #ABBBAA#',
    ' #ACBBAA#',
    ' #ACBBAA#',
    ' #ACBBAA#',
    ' #ACBBAA#',
    ' #ACBBAA#',
    ' #ACBBAA#',
    '  #CBBAA#',
    '  #CBBAA#',
    '  #CBBAA#'
  ]);
}
// The thumb stays bare. Wrap the index root, clear of the cuff.
function bandage(cell,B,x,y){
  const glove=boots.map(c=>parseInt(c.slice(1),16));
  for(let j=0;j<9;j++)for(let k=-3;k<3;k++){
    const n=cell.data.readUInt32BE(1+(j+y)*cell.stride+4*(x+k))>>>8;
    const i=glove.indexOf(n);
    if(i>=0)B(colors['abcde'[Math.min(i,4)]],x+k,y+j);
  }
  stamp(B,x-3,y+1,['ccddcb','bcccbb','mnnocb',' nomde','   ncc','   cb']);
}
function chapterLook(id,master,i,walking){
  const cell=cut(walking?master.walking:master.standing,[i*128,0,128,128]);
  const {box:B,path:T}=pixels(cell);
  const sway=walking?[0,0,-1,-1,-1,-1,0,0,1,1,1,1][i]:0;
  const down=walking?[0,1,1,0,-1,-1][i%6]:0;
  const turn=walking?[-1,-1,-1,0,1,1,1,1,1,0,-1,-1][i]:0;
  const head=10+down-(!walking&&i>=3&&i<=8?1:0);
  const rise=walking?down-turn:(i>=2&&i<=7)||(i>=23&&i<=27)?-1:i>=14&&i<=19?1:0;
  const x=63+sway;
  if(id==='recruit'){
    enlist(cell,B,x,head,!walking&&i===13);
    // Newly issued brass and a pale undercollar.
    if(!walking)belt(B,i>=4&&i<=9?-1:0);
    B(bone[3],x-6,37+down,2);B(bone[4],x-4,38+down,2);
    B(gold[5],x-6+turn,45+down);
    return cell;
  }
  const packed=id==='towpath';
  shoulder(cell,B,x+7,34+rise,packed);
  if(packed){
    const lag=walking?[0,0,1,1,1,0][i%6]:0;
    luggage(cell,x-29,30+down+lag);
    // The leather tie passes under the badge and remains on the right.
    T(ink,x-16,38+down,x-13,41+down,x-11,43+down);
    T(boots[3],x-17,38+down,x-14,41+down,x-12,43+down);
    stamp(B,x-14,40+down,[' #rr#','#rsrq#',' #qq#','  #r#','  #q#']);
    const hand=x+(walking?[-16,-16,-16,-15,-14,-12,-11,-11,-12,-14,-15,-16][i]:-15);
    const wrist=walking?[-5,-5,-4,-2,0,1,2,2,1,-1,-3,-4][i]:i>=5&&i<=10?-1:0;
    bandage(cell,B,hand,68+down+wrist);
  }else{
    // He listens with his right ear. Shift the gaze, not the whole helmet.
    if(walking||i!==13){
      for(const u of [-6,2]){
        B(ink,x+u,head+19,2);B(bone[4],x+u+2,head+19,2);
      }
    }
    B(colors.b,x-2,head+25,2);
    B(colors.d,x-3,head+24);
    // The first wet mark is on the toe. The crossing washes it off.
    const edge=walking?[110,108,106,104,102,100,98,96,95,97,101,106][i]:105;
    for(let j=edge-3;j<edge-1;j++){
      let k=43;
      while(k<58&&!cell.data[j*cell.stride+4*k+4])k++;
      if(k>=58)continue;
      if(j===edge-3)B(boots[3],k+1,j,2);
      if(j===edge-2)B(boots[2],k+2,j,3);
    }
  }
  return cell;
}
module.exports=chapterLook;
