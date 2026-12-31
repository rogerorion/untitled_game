// Art-only proof sheet using saved Creator positions. Does not launch the game.
const fs=require('node:fs');
const {createCanvas,loadImage}=require('@napi-rs/canvas');
const dir='assets/Prefabs/ui/title/';
const json=name=>JSON.parse(fs.readFileSync(dir+name,'utf8'));
const table=json('Title.prefab'),get=ref=>table[ref.__id__];
const folder='local/圣所样板/';
async function render(){
    const canvas=createCanvas(1280,720),c=canvas.getContext('2d');
    const art={};
    for(const file of fs.readdirSync(dir).filter(f=>f.endsWith('.png'))){
        art[json(file+'.meta').uuid]=await loadImage(dir+file);
    }
    function draw(n,ox,oy){
        if(!n._active)return;
        const x=ox+n._lpos.x,y=oy-n._lpos.y;
        const list=n._components.map(get);
        const {width,height}=list.find(v=>v.__type__==='cc.UITransform')._contentSize;
        const sprite=list.find(v=>v.__type__==='cc.Sprite');
        if(sprite){
            const img=art[sprite._spriteFrame.__uuid__.split('@')[0]];
            c.drawImage(img,x-width/2,y-height/2,width,height);
        }
        const l=list.find(v=>v.__type__==='cc.Label');
        if(l){
            if(n._name.endsWith('Key')){
                c.fillStyle='#100e1980';c.strokeStyle='#edbf787a';
                c.beginPath();c.roundRect(x-width/2,y-13,width,26,3);c.fill();c.stroke();
            }
            c.font=(l._isBold?'bold ':'')+l._fontSize+'px "'+l._fontFamily+'", sans-serif';
            c.letterSpacing=(l._spacingX||0)+'px';
            c.textAlign='center';c.textBaseline='middle';
            c.fillStyle='rgb('+[l._color.r,l._color.g,l._color.b]+')';
            c.fillText(l._string,x,y);
        }
        n._children.forEach(ref=>draw(get(ref),x,y));
    }
    draw(get(table[0].data),640,360);
    fs.mkdirSync(folder,{recursive:true});
    fs.writeFileSync(folder+'封面排版.png',canvas.toBuffer('image/png'));
}
render().catch(error=>{console.error(error);process.exitCode=1;});
