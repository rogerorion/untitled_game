import { VigilView } from './VigilView';
import { VW, VH } from './PilgrimMap';

export function bindWebInput(game:VigilView,canvas:HTMLCanvasElement){
    const previousTitle=document.title;
    document.title='无题 · untitled — 第一章《十九》 · 第二章《磨剑声》';
    // The Cocos canvas stops propagation. Listen in capture, but leave preview
    // toolbar fields and other page controls alone.
    const movement=['KeyW','KeyA','KeyS','KeyD','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'];
    const shortcuts=movement.concat(['Digit2','Numpad2','Enter','Space','Escape','KeyE','KeyJ','KeyK','KeyR','KeyM','KeyB','ShiftLeft','ShiftRight']);
    const down=(e:KeyboardEvent)=>{
        if(e.ctrlKey||e.metaKey||e.altKey||!shortcuts.includes(e.code))return;
        if(e.target!==canvas&&e.target!==document.body&&e.target!==window&&e.target!==document.documentElement)return;
        e.preventDefault();
        if(e.repeat)return;
        game.touch=false;
        if(game.mode==='play'&&movement.includes(e.code)){
            game.path=[];game.auto=false;game.stick=null;
        }
        game.key(e.code);
    };
    const up=(e:KeyboardEvent)=>game.key(e.code,false);
    const blur=()=>{game.sound.focus(false);game.stop();if(game.mode==='play')game.mode='pause'};
    const focus=()=>game.sound.focus(true);
    const handle=(e:PointerEvent)=>{
        const rect=canvas.getBoundingClientRect();
        const k=Math.min(rect.width/VW,rect.height/VH);
        if(k<=0)return;
        const x=(e.clientX-rect.left-rect.width/2)/k+VW/2;
        const y=(e.clientY-rect.top-rect.height/2)/k+VH/2;
        const type=e.type==='pointerdown'?'down':e.type==='pointermove'?'move':'up';
        // Some touch browsers only grant audio playback on release.
        if(e.type==='pointerup'&&game.sound.needsGesture)game.sound.unlock();
        if(type==='down'){
            if(x<0||y<0||x>VW||y>VH||e.button!==0)return;
            canvas.focus({preventScroll:true});
            canvas.setPointerCapture(e.pointerId);
        }
        game.pointer(e.pointerId,x,y,type,e.pointerType!=='mouse');
    };
    const old=canvas.style.touchAction;
    const oldTabIndex=canvas.getAttribute('tabindex');
    if(oldTabIndex===null)canvas.tabIndex=0;
    canvas.style.touchAction='none';
    game.touch=matchMedia('(pointer:coarse)').matches;
    const events=['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture'];
    events.forEach(event=>canvas.addEventListener(event,handle));
    window.addEventListener('keydown',down,true);window.addEventListener('keyup',up,true);window.addEventListener('blur',blur);
    window.addEventListener('focus',focus);
    return ()=>{
        document.title=previousTitle;
        canvas.style.touchAction=old;
        if(oldTabIndex===null)canvas.removeAttribute('tabindex');
        events.forEach(event=>canvas.removeEventListener(event,handle));
        window.removeEventListener('keydown',down,true);window.removeEventListener('keyup',up,true);window.removeEventListener('blur',blur);
        window.removeEventListener('focus',focus);
        game.sound.close();
    };
}
