// The same MP3 sprite is embedded in the offline page and loaded as a Cocos
// resource in the preview. Match the visible line so edited text can't drift.
export type VoiceBank = {mp3:string, cues:Record<string,[number,number]>, music?:string};
type Section = 'title'|'road'|'street'|'forest'|'ending';
export class VigilSound {
    audio:AudioContext|null = null;
    muted=false;
    private bank:VoiceBank|null=null;
    private voiceBuffer:AudioBuffer|null=null;
    private decoding=false;
    private failed=false;
    private player:AudioBufferSourceNode|null=null;
    private line='';
    private paused=false;
    private master:GainNode|null=null;
    private score:AudioBuffer|null=null;
    private track:{source:AudioBufferSourceNode, gain:GainNode}|null=null;
    private section:Section='title';
    private level=1;
    loadVoices(bank:VoiceBank){
        this.bank=bank;
        // Start the score as soon as the title is ready, even before a keypress.
        // A suspended context can be resumed by the title's sound button.
        if(bank.music){
            this.unlock();
            const a=this.audio;
            if(a)this.decode(a,bank.music).then(buffer=>{
                if(a!==this.audio)return;
                this.score=buffer;this.playScore();
            }).catch(()=>console.warn('Music unavailable. Dialogue remains active.'));
        }
        this.prepare();
    }
    private async decode(a:AudioContext,mp3:string){
        const bytes=Uint8Array.from(atob(mp3),ch=>ch.charCodeAt(0));
        return a.decodeAudioData(bytes.buffer);
    }
    private prepare(){
        const a=this.audio;
        // Keep the much larger narration buffer out of the title's startup path.
        if(!a||!this.bank||!this.line||this.decoding||this.voiceBuffer)return;
        this.decoding=true;
        this.decode(a,this.bank.mp3).then(buffer=>{
            if(a!==this.audio)return;
            this.voiceBuffer=buffer;
            this.playCurrent();
        }).catch(()=>{
            this.failed=true;console.warn('Voice audio unavailable. Subtitles remain active.')
        });
    }
    // The score follows scene changes, independently of advancing or replaying lines.
    mix(section:Section, level:number){
        const change=section!==this.section;
        if(!change&&this.level===level)return;
        // The title and opening use the same loop. Keep its playhead on Start.
        const carry=this.section==='title'&&section==='road';
        this.level=level;
        this.section=section;
        if(change&&!carry)this.playScore();
        else this.duck();
    }
    private playScore(){
        const a=this.audio;
        if(!a||!this.score||!this.master)return;
        const old=this.track;
        if(old){
            this.track=null;
            old.gain.gain.setTargetAtTime(0,a.currentTime,.07);
            old.source.stop(a.currentTime+.35);
        }
        const source=a.createBufferSource(),gain=a.createGain();
        source.buffer=this.score;
        // Loop in the quiet tail. At the west gate let the final chord decay once.
        source.loop=this.section!=='ending';
        source.loopEnd=Math.min(64,this.score.duration);
        gain.gain.value=0;
        source.connect(gain);gain.connect(this.master);
        source.onended=()=>{
            source.disconnect();gain.disconnect();
            if(this.track?.source===source)this.track=null;
        };
        this.track={source,gain};
        this.duck(true);
        const offset=this.section==='street'?33.5:this.section==='forest'?17:this.section==='ending'?56:0;
        source.start(0,offset);
    }
    private duck(fadeIn=false){
        if(!this.audio||!this.track)return;
        const target=Math.min(this.level,this.player ? .36 : this.line ? .58 : this.section==='title' ? .65 : 1);
        const smoothing=fadeIn&&this.section==='title' ? .55 : fadeIn ? .12 : (this.player||!target) ? .025 : .48;
        this.track.gain.gain.setTargetAtTime(target,this.audio.currentTime,smoothing);
    }
    private updateMaster(){
        if(this.audio&&this.master)this.master.gain.setTargetAtTime(this.muted||this.paused?0:1,this.audio.currentTime,.008);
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
        if(!a||!cue||!this.master||!this.voiceBuffer||this.muted||this.paused){this.duck();return}
        const source=a.createBufferSource();
        source.buffer=this.voiceBuffer;
        source.connect(this.master);
        source.onended=()=>{
            source.disconnect();
            if(this.player===source){this.player=null;this.duck()}
        };
        this.player=source;
        this.duck();
        source.start(0,cue[0],cue[1]);
    }
    speak(line=''){
        this.line=line.replace(/\n/g,'');
        this.prepare();
        this.playCurrent();
    }
    get needsGesture(){return !this.audio||this.audio.state==='suspended'}
    get duration(){return this.bank?.cues[this.line]?.[1]??0}
    get preparingVoice(){return !!this.audio&&!this.muted&&!this.failed&&!this.voiceBuffer}
    get speaking(){return !!this.player||this.paused}
    get voiced(){return !!this.bank?.cues[this.line]}
    toggle(){
        this.muted=!this.muted;
        this.updateMaster();
        this.playCurrent();
    }
    focus(active:boolean){
        if(this.paused===!active)return;
        this.paused=!active;
        this.updateMaster();
        if(!active){this.cut();return}
        this.playCurrent();
    }
    unlock() {
        if(!this.audio && typeof AudioContext!=='undefined'){
            this.audio=new AudioContext();
            this.master=this.audio.createGain();
            this.master.gain.value=this.muted||this.paused?0:1;
            this.master.connect(this.audio.destination);
        }
        if(this.audio && this.audio.state==='suspended') this.audio.resume().catch(()=>{});
        this.prepare();
    }
    tone(frequency:number, duration:number, volume=.07, end=frequency, delay=0, type:OscillatorType='sine') {
        const a=this.audio;
        if(!a||!this.master||this.muted||this.paused||a.state==='closed')return;
        if(this.line)volume*=.4;
        const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+delay;
        o.type=type;o.frequency.setValueAtTime(frequency,t);
        o.frequency.exponentialRampToValueAtTime(end,t+duration);
        g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(volume,t+.009);
        g.gain.exponentialRampToValueAtTime(.0001,t+duration);
        o.connect(g);g.connect(this.master);o.start(t);o.stop(t+duration+.01);
    }
    bell(delay=0) {
        [1,2,2.76,4.14,5.42].forEach((r,i)=>this.tone(196*r,5-i*.65,.135/(i+1),195*r,delay));
    }
    pickup(){[587,880,1174].forEach((f,i)=>this.tone(f,.5,.05,f,i*.08))}
    close(){
        this.cut();
        this.track?.source.stop();this.track=null;
        this.master?.disconnect();this.master=null;
        this.bank=null;this.score=null;this.voiceBuffer=null;
        this.audio?.close().catch(()=>{});this.audio=null;
    }
}
