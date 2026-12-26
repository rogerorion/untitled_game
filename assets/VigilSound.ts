// The same MP3 sprite is embedded in the offline page and loaded as a Cocos
// resource in the preview. Match the visible line so edited text can't drift.
export type VoiceBank = {mp3:string, cues:Record<string,[number,number]>};
export class VigilSound {
    audio:AudioContext|null = null;
    muted=false;
    private bank:VoiceBank|null=null;
    private voiceBuffer:AudioBuffer|null=null;
    private decoding=false;
    private player:AudioBufferSourceNode|null=null;
    private line='';
    private paused=false;
    loadVoices(bank:VoiceBank){
        this.bank=bank;
        this.prepare();
    }
    private prepare(){
        const a=this.audio;
        if(!a||!this.bank||this.decoding||this.voiceBuffer)return;
        this.decoding=true;
        const bytes=Uint8Array.from(atob(this.bank.mp3),ch=>ch.charCodeAt(0));
        a.decodeAudioData(bytes.buffer).then(buffer=>{
            if(a!==this.audio)return;
            this.voiceBuffer=buffer;
            this.playCurrent();
        }).catch(()=>console.warn('Voice audio unavailable. Subtitles remain active.'));
    }
    private cut(){
        const old=this.player;
        if(!old)return;
        this.player=null;
        old.onended=null;
        old.stop();old.disconnect();
    }
    private playCurrent(){
        this.cut();
        const a=this.audio, cue=this.bank?.cues[this.line];
        if(!a||!cue||!this.voiceBuffer||this.muted||this.paused)return;
        const source=a.createBufferSource();
        source.buffer=this.voiceBuffer;
        source.connect(a.destination);
        source.onended=()=>{source.disconnect();if(this.player===source)this.player=null};
        this.player=source;
        source.start(0,cue[0],cue[1]);
    }
    speak(line=''){
        this.line=line.replace(/\n/g,'');
        this.playCurrent();
    }
    get voiced(){return !!this.bank?.cues[this.line]}
    toggle(){
        this.muted=!this.muted;
        this.playCurrent();
    }
    focus(active:boolean){
        if(this.paused===!active)return;
        this.paused=!active;
        if(!active){this.cut();return}
        this.playCurrent();
    }
    unlock() {
        if(!this.audio && typeof AudioContext!=='undefined') this.audio=new AudioContext();
        if(this.audio && this.audio.state==='suspended') this.audio.resume().catch(()=>{});
        this.prepare();
    }
    tone(frequency:number, duration:number, volume=.07, end=frequency, delay=0, type:OscillatorType='sine') {
        const a=this.audio;
        if(!a||this.muted||this.paused||a.state==='closed')return;
        if(this.line)volume*=.4;
        const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+delay;
        o.type=type;o.frequency.setValueAtTime(frequency,t);
        o.frequency.exponentialRampToValueAtTime(end,t+duration);
        g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(volume,t+.009);
        g.gain.exponentialRampToValueAtTime(.0001,t+duration);
        o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+duration+.01);
    }
    bell(delay=0) {
        [1,2,2.76,4.14,5.42].forEach((r,i)=>this.tone(196*r,5-i*.65,.135/(i+1),195*r,delay));
    }
    pickup(){[587,880,1174].forEach((f,i)=>this.tone(f,.5,.05,f,i*.08))}
    close(){this.cut();this.bank=null;this.voiceBuffer=null;this.audio?.close().catch(()=>{});this.audio=null}
}
