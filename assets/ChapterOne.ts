import { _decorator, Component, game, ImageAsset, JsonAsset, ResolutionPolicy, resources, Sprite, SpriteFrame, Texture2D, view } from 'cc';
import { Art } from './PilgrimMap';
import { VigilView } from './VigilView';
import { bindWebInput } from './WebInput';
const {ccclass,requireComponent}=_decorator;

// Web Desktop and Web Mobile share the same pixel grid and input mapping.
@ccclass('ChapterOne')
@requireComponent(Sprite)
export class ChapterOne extends Component {
    private chapter:VigilView|null=null;
    private dispose:(()=>void)|null=null;
    private texture:Texture2D|null=null;
    private frame:SpriteFrame|null=null;
    start(){
        view.setDesignResolutionSize(1280,720,ResolutionPolicy.SHOW_ALL);
        resources.loadDir('vigil',ImageAsset,(err,assets)=>{
            if(!this.isValid)return;
            if(err){console.error('Vigil resources',err);return}
            const art:Art={};
            for(const entry of resources.getDirWithPath('vigil',ImageAsset)){
                const image=resources.get(entry.path,ImageAsset);
                if(!image)throw new Error('Missing image '+entry.path);
                art[entry.path.split('/').pop()!]=image.data as CanvasImageSource;
            }
            const chapter=new VigilView(art);
            resources.load('VigilVoices',JsonAsset,(voiceError,file)=>{
                if(!this.isValid)return;
                if(voiceError){console.warn('Voice bank not loaded',voiceError);return}
                if(file.json?.mp3 && file.json.cues){
                    const {mp3,cues,music}=file.json;
                    chapter.sound.loadVoices({mp3,cues,music});
                }
            });
            this.dispose=bindWebInput(chapter,game.canvas!);
            const canvas=chapter.screen.canvas;
            this.texture=new Texture2D();
            this.texture.reset({width:canvas.width,height:canvas.height});
            this.texture.setFilters(Texture2D.Filter.NEAREST,Texture2D.Filter.NEAREST);
            chapter.frame(0);this.texture.uploadData(canvas);
            this.frame=new SpriteFrame();this.frame.texture=this.texture;
            this.getComponent(Sprite)!.spriteFrame=this.frame;
            this.chapter=chapter;
        });
    }
    update(dt:number){
        if(!this.chapter||!this.texture)return;
        this.chapter.frame(dt);
        this.texture.uploadData(this.chapter.screen.canvas);
    }
    onDestroy(){this.dispose?.();this.frame?.destroy();this.texture?.destroy()}
}
