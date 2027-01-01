import { _decorator, Color, Component, Graphics, Label, Node, Sprite, UITransform } from 'cc';
import { JourneyAssets } from '../../resource/JourneyAssets';
import { SanctuaryStory } from '../../chapter/sanctuary/SanctuaryStory';
const {ccclass,property}=_decorator;
const ink='#141822f5',gold='#ecc686',paper='#faecd0';
const faces:Record<string,number>={'十九':0,'年轻骑士':2,'书记官':4,'修士':6,'阶下老兵':10};
const titles=['序  ·  丰收祭     /     南方圣所','第一章  ·  十九     /     守夜','第一章  ·  十九     /     报晓','第一章  ·  十九     /     侧廊'];
const color=(hex:string)=>new Color().fromHEX(hex);
const cards:Record<string,[string,string]>={
    register:['护粮点名册','守满一夜'],book:['灰布封皮','待核册'],
    order:['圣所文书','欠役追捕令'],receipt:['旧回执',''],entry:['功绩簿','荒村    ·    欠役追捕'],
    seal:['欠役追捕令','持械拒捕者，准予格杀']
};

@ccclass('VigilPanel')
export class VigilPanel extends Component {
    @property(Graphics) panels!:Graphics;
    @property(Graphics) details!:Graphics;
    @property(Node) textRoot!:Node;
    @property(Sprite) portrait!:Sprite;
    private labels:Record<string,Label>={};
    private shown=new Set<string>();
    private previous='';
    private assets!:JourneyAssets;
    private heroCrop!:[number,number];
    init(assets:JourneyAssets,heroCrop:[number,number]){
        this.assets=assets;
        this.heroCrop=heroCrop;
        for(const n of this.textRoot.children)this.labels[n.name]=n.getComponent(Label)!;
    }
    hit(x:number,y:number){
        for(const key of this.shown){
            const n=this.labels[key].node,t=n.getComponent(UITransform)!;
            if(Math.abs(x-n.position.x)<t.width/2+6&&Math.abs(y-n.position.y)<t.height/2+7)return key;
        }
        return '';
    }
    private label(id:string,s:string,c=paper){
        const l=this.labels[id];l.string=s;l.color=color(c);
        this.shown.add(id);
    }
    private box(x:number,y:number,w:number,h:number,c:string){
        const g=this.panels;g.fillColor=color(c);g.rect(x-w/2,y-h/2,w,h);g.fill();
    }
    private plaque(x:number,y:number,w:number,h:number,c=ink){
        this.box(x,y-4,w+6,h+5,'#0b0b16a9');
        this.box(x,y,w,h,'#936b43');
        this.box(x,y,w-3,h-3,c);
        for(const a of [-1,1])for(const b of [-1,1]){
            this.box(x+a*(w/2-7),y+b*(h/2-3),14,2,gold);
            this.box(x+a*(w/2-3),y+b*(h/2-7),2,14,gold);
        }
    }
    private button(key:string,title:string,selected=false){
        const n=this.labels[key].node,t=n.getComponent(UITransform)!;
        this.plaque(n.position.x,n.position.y,t.width+5,t.height+5,selected?'#82392b':'#252332');
        this.label(key,title,selected?paper:gold);
    }
    private sun(x:number,y:number,r:number,c:string,broken=false){
        const g=this.details;g.strokeColor=color(c);g.fillColor=color(c);
        g.lineWidth=2;g.circle(x,y,r*.64);g.stroke();g.circle(x,y,r*.48);g.fill();
        for(let i=0;i<24;i++){
            if(broken&&i===21)continue;
            const a=i*Math.PI/12,u=Math.cos(a),v=Math.sin(a);
            const radius=i%2?r:r*1.2;
            g.moveTo(x+u*r*.72,y+v*r*.72);g.lineTo(x+u*radius,y+v*radius);g.stroke();
        }
    }
    private document(id:string,k:number){
        const [name,value]=cards[id],c='#553629';
        this.plaque(0,-173,434,126,'#ecd4a4');
        this.box(0,-158,376,1,'#926743');
        const doc=this.labels.Document;
        doc.node.setPosition(0,-187,0);
        this.label('Document',id==='register'?value.slice(0,Math.floor(k*6)):value,c);
        const a=this.labels.Speaker;
        a.node.setPosition(153,-137,0);this.label('Speaker',name,'#794934');
        if(id==='seal')this.sun(167,-142,21,'#932c22',true);
        if(id==='receipt'){
            const g=this.details;g.lineWidth=3;g.strokeColor=color(c);
            for(const s of [-1,1]){
                g.moveTo(-88+s*21,-167);g.lineTo(-88-s*(s<0?32:21),s<0?-222:-211);g.stroke();
                g.moveTo(68+s*20,-219);g.lineTo(50+s*20,-165);g.stroke();
            }
            for(let j=0;j<4;j++){g.moveTo(34+j*4,-174-j*11);g.lineTo(72+j*4,-172-j*11);g.stroke();}
            this.sun(-88,-192,13,'#873825');
        }
    }
    private overlay(a:SanctuaryStory,muted:boolean){
        this.box(0,0,1280,720,'#090c18bd');this.plaque(0,0,918,592);
        this.sun(0,254,17,gold);
        const log=a.panel==='history',bag=a.panel==='bag';
        if(log||bag){
            const records=a.history;
            this.label('CardTitle',log?'对话回顾':'随身物件',gold);
            const things=[['功绩簿','十九的册子。'+(a.hasOrder?'今秋这一页已登记前往荒村的差事。':'封皮已经磨旧。')],
                ['旧回执',a.hasOrder?'正面有一长一短两支桨，背面画了一架歪梯子。':'夹在功绩簿里。'],
                ['待核册','从石阶上捡到的灰布册子。'+(a.hasOrder?'要替年轻骑士送去西山山堡。':'')]];
            if(a.hasOrder)things.push(['欠役追捕令','押送未销账的修堤人前往西山山堡。日冠印记的右下角有一处缺口。']);
            const n=log?records.length:things.length;
            a.offset=Math.min(n-1,Math.max(0,a.offset));
            const i=log?n-1-a.offset:a.offset;
            const r=records[i];
            this.label('CardBody',log?r.speaker+'\n\n'+r.text:things[i][0]+'\n\n'+things[i][1]);
            this.label('CardFoot',(i+1)+'  /  '+n,gold);
            this.button('Left','‹');this.button('Right','›');this.button('Return','返回    Esc');
        }else{
            const resume=a.panel==='resume',end=a.panel==='end';
            this.label('CardTitle',end?'南堤在望':resume?'南方圣所':'暂停',gold);
            this.label('CardBody',end?'十九带着待核册与追捕令，独自走出了院门。\n\n圣所样板至此结束。':
                resume?'上次离开时的进度已保留。':'移动   WASD / 方向键 / 点击地面\n\n继续   空格 / Enter     行囊   B     回看   H\n\n当前声音已'+(muted?'关闭':'开启')+'    ·    按 M 或轻触此处切换');
            this.button('CardFoot',end?'返回标题    Enter':resume?'从上次进度继续    Enter':'继续    Esc',true);
            if(!end)this.button('Return',resume?'从头开始    R':'返回标题    T');
        }
    }
    render(a:SanctuaryStory,muted:boolean){
        const {cue,line,walk,scene}=a.current;
        const changing=cue==='register'||cue==='out';
        const signature=[cue,a.panel,a.offset,a.auto,Math.floor(a.visible),muted,a.guide>0,walk&&a.age<4,changing?Math.floor(a.progress*32):0].join('|');
        if(signature===this.previous)return;
        this.previous=signature;this.shown.clear();
        this.panels.clear();this.details.clear();this.portrait.node.active=false;
        if(a.panel)this.overlay(a,muted);
        else {
            this.box(-394,315,492,48,'#101425b3');
            this.box(-605,315,3,25,gold);
            this.label('Heading',titles[scene]);this.button('Pause','暂停  Esc');
            if(line){
                const role=faces[line.speaker];
                this.plaque(0,-239,1172,178);
                this.box(-508,-154,116,4,'#b5603b');
                this.box(50,-220,857,1,'#654e42');
                this.labels.Speaker.node.setPosition(-65,-194,0);
                this.label('Speaker',line.speaker,gold);
                this.label('Words',line.text.slice(0,Math.floor(a.visible)),role===undefined?'#f0dcb2':paper);
                if(role!==undefined){
                    this.plaque(-465,-237,129,129,'#393343');
                    this.portrait.node.active=true;
                    const [x,y]=role===0?this.heroCrop:[43,role*128+19];
                    this.portrait.spriteFrame=this.assets.frame('sanctuary/cast',x,y,42,42);
                }else this.sun(-465,-237,31,gold);
                this.button('Auto',a.auto?'手动 A':'自动 A',a.auto);this.button('Log','回看 H');
                this.label('Advance',a.visible>=line.text.length?'继续 ›':'···',gold);
            }else if(walk){
                this.button('Bag','行囊   B');this.button('Guide','指路   E');
                if(a.guide>0||a.age<4){
                    this.plaque(0,-296,603,55);
                    this.label('Task',a.hasOrder?'穿过前庭，从左侧院门出发':'跟上老兵，前往右侧廊下');
                }
            }else if(cards[cue])this.document(cue,a.progress);
            else if(cue==='out')this.box(0,0,1280,720,'#111221'+Math.floor(a.progress*255).toString(16).padStart(2,'0'));
        }
        for(const id of Object.keys(this.labels))this.labels[id].node.active=this.shown.has(id);
    }
}
