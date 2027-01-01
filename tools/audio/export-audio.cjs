// Convert the approved voice master to individually streamable Creator clips.
const fs = require('node:fs');
const {createHash} = require('node:crypto');
const {execFileSync} = require('node:child_process');
const {mp3, music, cues} = require('../../assets/VigilVoices.json');
const dir = 'assets/resources/sound/';
fs.mkdirSync(dir, {recursive:true});
const stage = fs.mkdtempSync(require('node:path').join(require('node:os').tmpdir(),'untitled-audio-'));
const master = stage+'/voice-master.mp3';
fs.writeFileSync(master, Buffer.from(mp3,'base64'));
fs.writeFileSync(stage+'/score-master.mp3', Buffer.from(music,'base64'));

// AudioSource caps volume at 1. Bake the extra gain into the playback copies.
// Compensate limiter latency so voice clips stay aligned with their cues.
const reference = 70;
const gain = 'volume=100/'+reference;
const ffmpeg = process.argv[2] || 'ffmpeg';
const files = [];
function exportClip(name, args) {
    const output = stage+'/'+name;
    execFileSync(ffmpeg, ['-loglevel','error',...args,'-c:a','libmp3lame','-y',output], {windowsHide:true});
    if(fs.statSync(output).size<300)throw Error(name);
    files.push(name);
}
exportClip('score.mp3', ['-i',stage+'/score-master.mp3','-af',gain,'-b:a','256k']);
const index = {};
let i = 0;
for (const [line,[start,duration]] of Object.entries(cues)) {
    const clip = 'line'+String(++i).padStart(3,'0');
    // Decode the source before trimming so MP3 frame boundaries never leak adjacent lines.
    // A seekable file includes the length header. Keep frames independent for native mpg123.
    exportClip(clip+'.mp3', ['-i',master,'-ss',String(start),'-t',String(duration),
        '-af',gain+',alimiter=limit=0.99:level=false:latency=true:attack=2:release=15',
        '-ac','1','-reservoir','0','-b:a','96k']);
    index[line]=[clip,duration];
}
const outputHash = createHash('sha256');
for (const name of files) {
    const data = fs.readFileSync(stage+'/'+name);
    outputHash.update(data);
    fs.writeFileSync(dir+name,data);
}
fs.writeFileSync(dir+'cues.json',JSON.stringify(index,null,2)+'\n');
fs.writeFileSync('tools/audio/audio-export.json',JSON.stringify({
    reference,
    source: createHash('sha256').update(Buffer.from(music,'base64')).update(Buffer.from(mp3,'base64')).digest('hex'),
    playback: outputHash.digest('hex')
},null,2)+'\n');
for (const name of [...files,'voice-master.mp3','score-master.mp3']) fs.unlinkSync(stage+'/'+name);
fs.rmdirSync(stage);
console.log('Exported '+i+' narration clips');
