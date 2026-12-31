import { Graphics, Label, Node, Prefab, UITransform } from 'cc';
import { axis, dist, goals, relics } from '../chapter/Chapter';
import { JourneyAssets } from '../resource/JourneyAssets';
import { box, Effects, jewel, ScenePool } from '../map/MapLayer';
import { PrologueView } from './prologue/PrologueView';
import { SettingsView } from './settings/SettingsView';
import type { VigilView } from '../map/VigilView';
const cream = '#fff0c2', gold = '#ffd072', dark = '#261722', border = '#68372a';
const scale = 1280 / 384;
function panel(c: Effects, x: number, y: number, w: number, h: number, fill = '#321e23f5', trim = '#df9951') {
    box(c, x + 2, y + 2, w - 4, h + 1, '#2c122067');
    box(c, x + 2, y, w - 4, h, dark);
    box(c, x, y + 2, w, h - 4, dark);
    box(c, x + 2, y + 1, w - 4, h - 2, trim);
    box(c, x + 1, y + 2, w - 2, h - 4, trim);
    box(c, x + 2, y + 2, w - 4, h - 4, fill);
    for (const u of [x + 2, x + w - 4])
        for (const v of [y + 2, y + h - 4])
            box(c, u, v, 2, 2, '#ffe89c');
}

export class JourneyPage {
    private panels: Graphics;
    private details: Graphics;
    private c: Effects;
    private labels: Record<string, Label> = {};
    private pool: ScenePool;
    private intro?: PrologueView;
    private settings?: SettingsView;
    private layout = '';

    constructor(public root: Node, private art: JourneyAssets, sprite: Prefab, effect: Prefab) {
        this.panels = root.getChildByName('Panels')!.getComponent(Graphics)!;
        this.details = root.getChildByName('Details')!.getComponent(Graphics)!;
        this.c = new Effects(this.details);
        const icons = root.getChildByName('Icons')!;
        icons.setScale(scale, scale, 1);
        this.pool = new ScenePool(icons, sprite, effect);
        for (const n of root.getChildByName('Text')!.children)
            this.labels[n.name] = n.getComponent(Label)!;
        if (root.name === 'Prologue')
            this.intro = new PrologueView(root);
        if (root.name === 'Settings') {
            this.settings = root.getComponent(SettingsView)!;
            if (!this.settings) throw Error('Missing SettingsView');
        }
    }

    private paintPanels(a: VigilView, notice: string) {
        const state = [a.mode, a.volumeOpen, a.forestUnlocked, a.touch, !!a.verb, !!notice, !!a.street, a.forest?.step].join('/');
        if (this.layout === state)
            return;
        this.layout = state;
        this.settings?.showPage(a);
        const c = new Effects(this.panels);
        this.panels.clear();
        if (a.pageMode === 'title') {
            box(c, 0, 0, 384, 216, '#170f219e');
            for (const y of [0, 211])
                box(c, 0, y, 384, 5, dark);
            for (const y of [5, 210])
                box(c, 0, y, 384, 1, '#dea358');
            for (const [y, w] of [[40, 86], [106, 43]]) {
                box(c, 192 - w, y, w * 2, 1, gold);
                for (const x of [192 - w, 192 + w])
                    jewel(c, x, y, 2);
            }
            jewel(c, 192, 106, 3);
        }
        else if (!['intro', 'play', 'talk'].includes(a.pageMode))
            box(c, 0, 0, 384, 216, '#190e1db8');
        for (const n of this.panels.node.children) {
            if (this.settings && !n.active) continue;
            const id = n.name;
            if ((id === 'Keyboard' && a.touch) || (['Bag', 'Attack', 'Dodge'].includes(id) && !a.touch) ||
                (id === 'Notice' && !notice) || (id === 'Action' && !a.verb) || (id === 'Forest' && a.forest?.step !== 0) ||
                (id === 'Progress' && !a.forest && !a.street) || (id === 'Replay' && !a.forestUnlocked))
                continue;
            const { width: w, height: h } = n.getComponent(UITransform)!;
            const x = n.position.x + 192 - w / 2, y = 108 - n.position.y - h / 2 - (id === 'Start' && a.forestUnlocked ? 9 : 0);
            const primary = ['Start', 'Replay', 'Resume', 'Restart', 'Next', 'Back'].includes(id) ||
                (a.pageMode === 'pause' && id === 'Settings');
            const fill = primary ? '#963525' : id === 'Paper' ? '#edc389' : id === 'Speaker' || id === 'Attack' ? '#853129' : '#321e23f5';
            panel(c, x, y, w, h, fill, primary ? gold : undefined);
            if (primary) {
                box(c, x + 3, y + 3, w - 6, 2, '#d85c34');
                box(c, x + 3, y + h - 4, w - 6, 1, '#581c27');
                jewel(c, x + 8, y + 10, 2);
                jewel(c, x + w - 9, y + 10, 2);
            }
        }
    }

    private volume(off: boolean, x: number, y: number) {
        const c = this.c;
        box(c, x, y, 3, 4, cream);
        for (let i = 0; i < 4; i++)
            box(c, x + 3 + i, y - i, 1, 4 + i * 2, cream);
        if (off)
            for (let i = 0; i < 5; i++) {
                box(c, x + 8 + i, y + i, 1, 1, gold);
                box(c, x + 12 - i, y + i, 1, 1, gold);
            }
        else {
            box(c, x + 9, y, 1, 4, gold);
            box(c, x + 11, y - 2, 1, 8, gold);
        }
    }

    private icon(key: string, sx: number, sy: number, size: number, x: number, y: number, w: number) {
        this.pool.sprite(this.art.frame('vigil/' + key, sx, sy, size, size), x, y, w, w);
    }

    private item(i: number, x: number, y: number, s = 16) {
        const c = this.c;
        if (i === 3) {
            jewel(c, x, y, 9, border);
            jewel(c, x, y, 8, '#f09c42');
            jewel(c, x, y, 6, '#ad5624');
            for (const u of [-2, 0, 2])
                box(c, x + u, y - 2, 1, 5, cream);
        }
        else if (i === 2) {
            for (let j = 0; j < 3; j++) {
                const u = x + 4 * j - 4, v = y + 2 - Math.sin(j * 2) * 2;
                box(c, u, v - 4, 1, 10, '#b97931');
                for (let h = 0; h < 3; h++) {
                    box(c, u - 2, v - h * 2, 2, 2, '#f5ae38');
                    box(c, u + 1, v - h * 2 - 1, 2, 2, '#ffdc5a');
                }
                box(c, u, v - 7, 1, 3, cream);
            }
        }
        else {
            this.icon('icons', i ? 64 : 32, 80, 16, x - s / 2, y - s / 2, s);
            if (i === 4)
                jewel(c, x + 6, y + 5, 4, '#b83424');
        }
    }

    private notice(a: VigilView) {
        if (a.loot > 0)
            return '获得  ' + relics[a.selected][0];
        if (a.forest?.battle)
            return a.enemy === 'recover' ? '破绽  ·  贴近挥剑' : a.forest.hint;
        if (a.street?.battle)
            return a.stamina < 35 ? '体力不足  ·  稍候再出剑' : a.enemy === 'recover' ? '破绽  ·  反击回复体力' : a.street.trial.tip;
        if (a.toastTime > 0 || a.stage === 5 && a.enemy === 'windup')
            return a.enemy === 'windup' ? '破绽  ·  靠近挥剑' : a.toast;
        return a.changed > 0 ? '—   ' + a.area + '   —' : '';
    }

    private hud(a: VigilView, notice: string) {
        const c = this.c, l = this.labels;
        this.icon('knight', 6, 4, 20, 9, 8, 22);
        for (let i = 0; i < 3; i++) {
            box(c, 33 + i * 21, 12, 20, 6, '#1e1119');
            if (a.hp > i) {
                box(c, 34 + i * 21, 13, 18, 4, '#c73d3a');
                box(c, 34 + i * 21, 13, 18, 1, '#ff9b62');
            }
        }
        box(c, 33, 20, 62, 5, '#150e18');
        box(c, 34, 21, .6 * a.stamina, 3, '#66c990');
        box(c, 34, 21, .6 * a.stamina, 1, '#b2eda2');
        jewel(c, 226, 16);
        for (const x of [364, 369])
            box(c, x, 13, 2, 8, gold);
        l.Area.string = a.area;
        l.Objective.string = a.forest?.objective ?? a.street?.objective ?? goals[a.stage];
        l.Progress.string = a.forest ? '桥链 ' + (+a.forest.north + +a.forest.south) + '/2' : a.street ? '待核 ' + a.street.marks + '/3' : '';
        for (const id of ['Move', 'Interact', 'Swing', 'Roll', 'Journal'])
            l[id].node.active = !a.touch;
        for (const id of ['Dodge', 'Attack', 'Bag'])
            l[id].node.active = a.touch;
        if (a.touch) {
            const stick = a.stick, x = stick?.x ?? 44, y = stick?.y ?? 169;
            c.oval(x, y, 24, 24, '#261724af');
            c.arc(x, y, 24, gold);
            for (const [u, v] of axis)
                jewel(c, x + u * 19, y + v * 19, 2);
            const r = stick ? Math.min(1, 14 / (dist(stick.dx, stick.dy) || 1)) : 0;
            jewel(c, x + (stick?.dx || 0) * r, y + (stick?.dy || 0) * r, 9);
            l.Attack.string = a.fighting ? '挥剑' : a.verb || '前往';
        }
        else
            for (const x of [79, 169, 232, 302])
                jewel(c, x, 201, 1);
        l.Action.string = a.verb ? (a.touch ? '点击  ' : 'E   ') + a.verb : '';
        l.Notice.string = notice;
        if (a.loot > 0)
            this.item(a.selected, 128, 46);
    }

    private dialogue(a: VigilView) {
        const l = this.labels, c = this.c, [name, phrase] = a.lines[a.line].split('｜');
        const portraits: Record<string, string> = { '十九': 'knight', '书记官': 'scribe', '老农': 'man', '丰收祭': 'knight' };
        const key = portraits[name], i = relics.findIndex(([title]) => name.endsWith('· ' + title));
        l.Name.string = name === '丰收祭' ? '十九 · 丰收祭' : key ? name : '旁白 · ' + name;
        l.Chapter.node.active = a.forest?.step === 0;
        l.Phrase.string = phrase;
        l.Replay.string = a.sound.voiced && !a.sound.muted ? (a.touch ? '点图标重听' : 'R  重听') : '';
        l.Next.string = (a.line + 1) + ' / ' + a.lines.length + '    ' + (a.touch ? '轻触继续' : 'E  继续');
        if (key)
            this.icon(key, 6, 4, 20, 26, 164, 32);
        else if (i >= 0)
            this.item(i, 42, 180, 25);
        else {
            jewel(c, 41, 179, 13, '#38222a');
            jewel(c, 41, 179, 10, '#a05c35');
        }
        jewel(c, 360, 197 + Math.sin(a.t * 5), 2);
    }

    private inventory(a: VigilView) {
        const l = this.labels, c = this.c, n = a.inventorySize;
        l.Progress.string = a.forest ? '枯圣林     旧迹 ' + a.forest.seen.size + ' / 3' : a.street ?
            '功绩簿   待核 ' + a.street.marks + '/3      旧迹 ' + a.street.seen.size + '/3' : '';
        const later = a.forest || a.street;
        for (let i = 0; i < (later ? 5 : 4); i++) {
            const x = later ? 112 + i * 40 : 124 + i * 45, active = i === a.selected && n;
            panel(c, x - 16, 66, 33, 33, active ? '#94442c' : '#231521', active ? gold : border);
            if (i < n)
                this.item(i, x, 82, 21);
            else
                jewel(c, x, 82, 2, border);
        }
        const [title, desc] = n ? a.inventoryItem(a.selected) : ['空空如也', '石阶上的钟刚刚敲响。'];
        l.Name.string = title;
        l.Description.string = desc;
        l.Hint.string = a.touch ? '点物件重听    轻触下方返回' : '← → 切换    R 重听    B 返回';
    }

    private puzzle(a: VigilView) {
        const s = a.street!, c = this.c, l = this.labels;
        if (a.mode === 'bells') {
            for (let i = 0; i < 3; i++) {
                const x = 134 + i * 58, lit = [1, 0, 2].slice(0, s.rope).includes(i);
                panel(c, x - 24, 76, 48, 63, lit ? '#21615a' : '#59313a', i === s.choice ? cream : border);
                box(c, x - 1, 79, 2, 12, '#edb26f');
                box(c, x - 8, 90, 16, 12, '#a8592a');
                box(c, x - 6, 88, 12, 13, gold);
                box(c, x - 10, 100, 20, 4, '#f5a943');
                jewel(c, x, 105, 2);
            }
            l.Count.string = '已响  ' + s.rope + ' / 3';
            l.Controls.string = a.touch ? '点钟绳敲响' : '← → 选择    E 敲响    Esc 暂离';
        }
        else if (a.mode === 'seal') {
            for (const [dx, dy, col] of [[0, 0, '#602732'], [s.waxX, s.waxY, '#ca4729bd']] as const) {
                const x = 192 + dx * 10, y = 108 + dy * 8;
                box(c, x - 12, y - 12, 24, 3, col);
                box(c, x - 12, y - 10, 3, 22, col);
                box(c, x - 10, y + 9, 18, 3, col);
                box(c, x + 9, y - 9, 3, 16, col);
                box(c, x - 2, y - 7, 4, 14, col);
                box(c, x - 7, y - 2, 14, 4, col);
            }
            l.Controls.string = a.touch ? '轻点箭头移动' : 'WASD 或方向键移动    Esc 暂离';
        }
        else {
            const f = a.forest!;
            for (let i = 0; i < 3; i++) {
                const x = 130 + i * 62, color = f.gears[i] === 0 ? '#76f7df' : gold;
                if (f.choice === i)
                    panel(c, x - 29, 76, 58, 66, '#694033', gold);
                jewel(c, x, 82, 3, color);
                c.save();
                c.translate(x, 112);
                for (let j = 0; j < 12; j++) {
                    c.rotate(Math.PI / 6);
                    box(c, -4, -24, 8, 10, '#c58344');
                    box(c, -4, -24, 8, 2, gold);
                }
                for (const [r, col] of [[20, '#683c33'], [18, color], [16, '#251d2a']] as const)
                    c.oval(0, 0, r, r, col);
                c.rotate(f.gears[i] * Math.PI / 2);
                box(c, -1, -11, 3, 13, color);
                for (let j = 0; j < 5; j++)
                    box(c, -j, -14 + j, 1 + 2 * j, 1, color);
                jewel(c, 0, 0, 3, color);
                c.restore();
            }
            l.Note.string = f.turns >= 8 ? '复位后，左右各一次，中间两次' : '选中轮顺时针转四分之一圈';
            l.Reset.string = a.touch ? '复位' : 'R 复位';
            l.Controls.string = a.touch ? '轻点齿轮转动' : '← → 选择    E 转动    Esc 暂离';
        }
    }

    draw(a: VigilView, region: JourneyAssets) {
        const l = this.labels, notice = a.pageMode === 'play' ? this.notice(a) : '';
        this.paintPanels(a, notice);
        this.details.clear();
        this.pool.begin();
        switch (a.pageMode) {
            case 'settings':
                this.settings!.draw(a, this.c);
                if (a.volumeOpen) this.volume(a.sound.muted, 257, 34);
                break;
            case 'title': {
                l.Settings.string = a.touch ? '设置' : 'S  设置';
                l.Start.string = a.forestUnlocked ? (a.touch ? '从序幕开始' : 'Enter  从序幕开始') : '开 始 旅 程';
                l.Start.node.setPosition(0, (108 - (a.forestUnlocked ? 148 : 157)) * scale);
                l.Replay.node.active = a.forestUnlocked;
                l.Replay.string = a.touch ? '重玩第二章' : '2  重玩第二章';
                l.Hint.string = a.forestUnlocked ? '' : a.touch ? '轻触屏幕开始' : '按 Enter 或点击开始';
                break;
            }
            case 'intro':
                this.intro!.draw(a, region, this.c, l);
                break;
            case 'play':
                this.hud(a, notice);
                break;
            case 'talk':
                this.dialogue(a);
                break;
            case 'journal':
                this.inventory(a);
                break;
            case 'seal':
            case 'bells':
            case 'gears':
                this.puzzle(a);
                break;
            case 'pause':
                l.Hint.string = a.street || a.forest ? '金菱指路  ·  青菱标出三处旧迹' : '追随金菱，靠近后交互';
                l.Controls.string = a.touch ? '轻触上方继续' : 'Esc  继续     S  设置     R  从头开始';
                break;
            default: {
                const end = a.mode === 'end';
                l.Title.string = end ? a.forest ? '第 二 章   ·   完' : '第 一 章   ·   完' : '旅 途 未 竟';
                const progress = a.forest ? '双链已解    ·    旧迹  ' + a.forest.seen.size + '/3' : '待核  三笔    ·    旧迹  ' + (a.street?.seen.size ?? 0) + '/3';
                l.Hint.string = end ? progress : a.forest?.duel.tip ?? a.street?.trial.tip ?? '等他顿叉，或闪过突刺再挥剑。';
                if (end)
                    for (let i = 0; i < a.inventorySize; i++)
                        this.item(i, 136 + i * 28, 117);
                l.Next.string = end ? a.forest ? '返回标题' : '进入第二章' : '重试战斗';
            }
        }
        this.pool.end();
    }
}
