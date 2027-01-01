'use strict';
// H01 · raised and lowered end poses. The brass pin in profile stays at
// (-3,25) in the walk rig. The front follows the fitted head, not the chest.
// Both poses leave the original face underneath. The eye glints go dark
// on the same blink as the face. "t" uses the muted brown from the beard.
const {ice,ink,gold,pixels}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const prior=require('./armor-plates-v05.cjs');
const colors={'#':ink,...ice,q:gold[0],r:gold[1],k:gold[2],u:gold[3],j:gold[4],t:'#986e59'};
const blink={...colors,t:ink};
function stamp(B,x,y,rows,palette=colors){
  rows.forEach((row,j)=>{
    for(let i=0;i<row.length;i++)if(row[i]!==' ')B(palette[row[i]],x+i,y+j);
  });
}

// The rolled chin edge rises three pixels above the skull. Both side views
// start eight pixels behind the anchor, with positive x towards the nose.
// Their lighting is drawn separately to keep the key light on screen left.
const raisedRight=[
  '            ####',
  '        ####4432#',
  '     ###443322132#',
  '  ###4543222222122#',
  '  #4432113332220021#',
  '  #34313332200220021#',
  '  #243133200200220021#',
  '  #1331222100200222211#',
  '  #23211222100200222121#',
  '  #32#312222100222332231#',
  '    #1443332223333223321#',
  '    #33111233321111#####',
  '    #430234411#####111#',
  '    #431123###12222221#',
  '   #1ju22#####11111111#',
  '   #jqu1#',
  '   #ukr0#',
  '    1012#',
];
const raisedLeft=[
  '            ####',
  '        ####3443#',
  '     ###333333243#',
  '  ###3432222322343#',
  '  #3322112222330032#',
  '  #23212232200330032#',
  '  #132122300300330032#',
  '  #1221222300300333332#',
  '  #12211222300300333332#',
  '  #21#212223300333444332#',
  '    #1233322334444334432#',
  '    #23111344432221#####',
  '    #320233331#####111#',
  '    #321123###12233331#',
  '   #1uj31#####11111111#',
  '   #uqj1#',
  '   #rku0#',
  '    1012#',
];
const raisedFront=[
  '         ###',
  '       ##451##',
  '     ##3443122##',
  '    #45424312222#',
  '   #4333243122221#',
  '  #433334431222221#',
  '  #3330304312020211#',
  '  #3030304312020201#',
  ' #340303043120202012#',
  ' #4303032431222020121#',
  ' #3433332433222223121#',
  ' #2334433454333331121#',
  '#331112233332211123121#',
  '#233443344433333332221#',
  '#2ju211111111111112uk1#',
  '#3k              12jqk#',
  ' #3              #1rk1#',
  ' #3              #121#',
];
// From the rear the nape stays in front of the plate. Only the top lip,
// side straps and pins are visible. Both positions retain the neck lames.
const raisedRear=[
  '          ###',
  '        ##431##',
  '      ##3432222##',
  '    ##34321111122##',
  '   #4421###451###12#',
  '  #331##344431122##1#',
  '  #31#3544343212221##',
  '  #3#344333431222221#',
  '  #34433234312222211#',
  '  #43332234312222211#',
  '  #33322234312222211#',
  ' #3322222333122211112#',
  ' #2322222333122111112#',
  '#210111112221111000011#',
];
const rearPins=[
  '#32u354444333332222ku1#',
  '#1ju332222222221111kq1#',
  '#1k11111110001111111k1#',
];

// The sight line clears the eyes at front y=29 and profile y=28. The
// three vents now run below it. The bottom edge overlaps the collar.
const loweredFront=[
  '         ###',
  '      ###451###',
  '    ##342431122##',
  '   #3544243112221#',
  '  #344332431222211#',
  '  #4333224312222211#',
  '  #43332243122222111#',
  ' #332222343122222211#',
  ' #2221113431221111111#',
  '#321133344333221111121#',
  '#334444343122333333221#',
  '#2ju211134311111112uk1#',
  '#3k1344345433332212jqk#',
  ' #33322234322222211rk1#',
  ' #3311111431111122211#',
  ' #3#0000#431#00000#31#',
  ' #23t##t0431t##t01221#',
  ' #2344333431223333211#',
  ' #2333442431222222111#',
  ' #2303030431202020121#',
  '  #30303043120202021#',
  '  #30303043120202021#',
  '   #343224312222231#',
  '    #3443431223321#',
  '     ##123412221##',
  '       ########',
];
const loweredRight=[
  '        #######',
  '     ###3444332##',
  '   ##333443332221##',
  '  #3222234443332221#',
  ' #322222222333322212#',
  ' #2233443332211122221#',
  '#23444321122222222211#',
  '#332211222222222221111#',
  '#332222222211111122111#',
  '#221111123333332222221#',
  '#2334444443211122333331#',
  '#32#1ju1111122222111112#',
  '#11#jqu13333334433332221#',
  '#22#ukr02111112222333221#',
  '#23310123221111111111121#',
  '#12234413210##t##t0###21#',
  '#11223313211##########12#',
  ' #1122231322333344333321#',
  '  #112231322222222222331#',
  '   #11122132302020222321#',
  '    #111213230202022231#',
  '     ####13230202022231#',
  '         #132222222331#',
  '          ##333322331#',
  '            ##112331#',
  '              ######',
];
const loweredLeft=[
  '        #######',
  '     ###2334443##',
  '   ##223334443333##',
  '  #1222333444322223#',
  ' #212223333222222223#',
  ' #2222211122333443322#',
  '#22111112223334444332#',
  '#222222233333332222222#',
  '#221111111112222222222#',
  '#221111122222233333332#',
  '#2223333322111233444432#',
  '#12#1uj2111122332111113#',
  '#11#uqj13322234444433332#',
  '#22#rku02111112223334432#',
  '#22210122211111111111132#',
  '#12223212210##t##t0###32#',
  '#11122213211##########23#',
  ' #1112211322333344444432#',
  '  #111221322222223333442#',
  '   #11121122303030333332#',
  '    #111212230303033342#',
  '     ####12230303033342#',
  '         #122222233342#',
  '          ##223333442#',
  '            ##112332#',
  '              ######',
];

const raised={front:raisedFront,profileR:raisedRight,profileL:raisedLeft};
const shut={front:loweredFront,profileR:loweredRight,profileL:loweredLeft};
function helmet(lowered,{front,profileR,profileL}=lowered?shut:raised){
  function frontHelm(B,shutEyes=false){
    stamp(B,-10,lowered?-1:-4,front,shutEyes?blink:colors);
  }
  function idle(cell,i){
    prior.idle(cell,i);
    // The approved v14 idle raises the head one tick after the shoulders.
    const {at,box}=pixels(cell);
    at(63,i>=3&&i<=8?13:14,()=>frontHelm(box,i===13));
    return cell;
  }
  function visor(B,right){
    stamp(B,-8,lowered?13:10,right?profileR:profileL);
  }
  function rearHelm(B){
    if(!lowered)stamp(B,-11,10,raisedRear);
    stamp(B,-11,24,rearPins);
  }
  return {...prior,idle,frontHelm,visor,rearHelm};
}
module.exports={
  open:helmet(false),closed:helmet(true),withVisor:plates=>helmet(true,plates),
  raised,withRaised:plates=>helmet(false,plates)
};
