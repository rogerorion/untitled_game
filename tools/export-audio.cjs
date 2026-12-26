// Convert the approved voice master to individually streamable Creator clips.
const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
const {mp3, music, cues} = require('../assets/VigilVoices.json');
const dir = 'assets/resources/sound/';
fs.mkdirSync(dir, {recursive:true});
fs.writeFileSync(dir+'score.mp3', Buffer.from(music,'base64'));
const master = 'temp/voice-master.mp3';
fs.mkdirSync('temp',{recursive:true});
fs.writeFileSync(master, Buffer.from(mp3,'base64'));
const index = {};
let i = 0;
for (const [line,[start,duration]] of Object.entries(cues)) {
    const clip = 'line'+String(++i).padStart(3,'0');
    // Decode the source before trimming so MP3 frame boundaries never leak adjacent lines.
    // A seekable file includes the length header. Keep frames independent for native mpg123.
    const output = 'temp/'+clip+'.mp3';
    execFileSync(process.argv[2] || 'ffmpeg', ['-loglevel','error','-i',master,
        '-ss',String(start),'-t',String(duration),'-ac','1','-reservoir','0','-b:a','96k','-y',output], {windowsHide:true});
    if(fs.statSync(output).size<300)throw Error(clip);
    fs.copyFileSync(output,dir+clip+'.mp3');
    index[line]=[clip,duration];
}
fs.writeFileSync(dir+'cues.json',JSON.stringify(index,null,2)+'\n');
console.log('Exported '+i+' narration clips');
