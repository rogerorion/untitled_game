import { Color, Label, Node, Sprite } from 'cc';
import { JourneyAssets } from '../../resource/JourneyAssets';
import { box, Effects, jewel } from '../../map/MapLayer';
import type { VigilView } from '../../map/VigilView';

export class PrologueView {
    private previous: Sprite;
    private current: Sprite;

    constructor(root: Node) {
        this.previous = root.getChildByName('Previous')!.getComponent(Sprite)!;
        this.current = root.getChildByName('Plate')!.getComponent(Sprite)!;
    }

    draw(a: VigilView, art: JourneyAssets, c: Effects, labels: Record<string, Label>) {
        const i = a.line, [name, line] = a.lines[i].split('｜');
        this.previous.node.active = i > 0 && a.introBlend < 1;
        if (this.previous.node.active)
            this.previous.spriteFrame = art.frame('scenery/intro' + (i - 1));
        this.current.spriteFrame = art.frame('scenery/intro' + i);
        this.current.color = new Color(255, 255, 255, Math.round(a.introBlend * 255));
        const gold = '#efbf76';
        for (const y of [6, 186])
            box(c, 6, y, 372, 1, '#ae764b9c');
        for (const s of [-1, 1]) {
            const x = s === 1 ? 6 : 377;
            box(c, x, 6, 1, 180, '#ae764b9c');
            for (const t of [-1, 1]) {
                const y = t === 1 ? 6 : 186;
                box(c, s === 1 ? 6 : 352, y, 26, 1, gold);
                box(c, x, t === 1 ? 6 : 174, 1, 13, gold);
                jewel(c, x + s * 4, y + t * 4, 2, gold);
            }
            box(c, s < 0 ? 24 : 267, 133, 93, 1, '#98633f');
            jewel(c, 192 + s * 73, 133, 2, gold);
            for (let j = 0; j < 7; j++)
                jewel(c, 192 + s * (34 + j * 5), 133, 2, gold);
        }
        box(c, 14, 13, 76, 17, '#141025dc');
        box(c, 14, 13, 1, 17, gold);
        for (let j = 0; j < a.lines.length; j++)
            jewel(c, 50 + j * 10, 21, j === i ? 4 : 2, j <= i ? gold : '#98633f');
        box(c, 352, 13, 18, 17, '#141025dc');
        labels.Name.string = name.split('').join('  ');
        labels.Narration.string = line;
        const alpha = Math.round(a.introOpacity * 255);
        labels.Name.color = new Color(255, 218, 141, alpha);
        labels.Narration.color = new Color(255, 242, 209, alpha);
        labels.Replay.string = a.touch ? '重听' : 'R   重听';
        labels.Skip.string = a.touch ? '跳过序幕' : 'Esc   跳过序幕';
        labels.Next.string = a.sound.preparingVoice ? '旁白加载中…' : (a.touch ? '轻触' : 'E   ') + (i === a.lines.length - 1 ? '进入第一章' : '下一幕');
    }
}
