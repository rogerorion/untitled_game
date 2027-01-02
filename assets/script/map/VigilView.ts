import { Graphics, Node } from 'cc';
import { forestActors } from './ForestView';
import { ForestMap } from './ForestMap';
import { landmarks, trials } from '../chapter/Street';
import { Chapter, axis, direction } from '../chapter/Chapter';
import { clamp, VW, VH, W, H } from './PilgrimMap';
import { box, jewel, light, shadow, Effects, Prop, ScenePool } from './MapLayer';
import type { StandingCycle } from './sanctuary/SanctuaryStage';
const cream = '#fff0c2', gold = '#ffd072', dark = '#261722', border = '#68372a', pale = '#fff6dd', rim = '#492739', ink = '#241f35', bronze = '#be7144';

export class VigilView extends Chapter {
    world: Effects | null = null;
    private pool: ScenePool | null = null;
    private terrain: Node | null = null;
    private overlay: Graphics | null = null;
    private weather: Effects | null = null;
    private scenery: (Prop & {
        left: number;
        right: number;
        top: number;
        bottom: number;
    })[] = [];

    private standing!: StandingCycle;
    get portraitCrop() { return this.standing.crop; }

    attachMap(terrain: Node, pool: ScenePool, world: Effects, overlay: Graphics, idle: StandingCycle) {
        this.standing = idle;
        this.terrain = terrain;
        this.pool = pool;
        this.world = world;
        this.overlay = overlay;
        this.weather = new Effects(overlay);
        const key = 'scenery/' + this.map.name + 'Props';
        this.scenery = this.map.data.props.map(([x, y, sx, sy, w, h, ox, oy]) => {
            const left = x + ox, top = y + oy;
            return { x, y, left, top, right: left + w, bottom: top + h,
                draw: () => world.image(key, sx, sy, w, h, left, top) };
        });
    }

    detachMap() {
        this.scenery = [];
        this.world = null;
        this.pool = null;
        this.terrain = null;
        this.overlay = null;
        this.weather = null;
    }
    jewel(x: number, y: number, r: number, color: string, c: Effects) { jewel(c, x, y, r, color); }

    actor(key: string, x: number, y: number, dir: number, frame = 0, strip = false) {
        const c = this.world;
        x = Math.round(x);
        y = Math.round(y);
        shadow(c, x, y, 8, 3);
        c.image(key, frame * 32, strip ? 0 : dir * 32, 32, 32, x - 16, y - 23, 32, 32);
    }

    player(cameraX: number, cameraY: number) {
        const c = this.world;
        c.save();
        if (this.invuln > 0 && Math.floor(this.t * 14) % 2 === 0)
            c.alpha = .58;
        // 128px master shown in a 96px square on this camera only. Snap the
        // origin after projection so the nearest-neighbour sample stays stable.
        const pixel = VW / 1280, size = 96 * pixel;
        const left = cameraX + Math.round((this.x - cameraX) / pixel - 64 * .75) * pixel;
        const top = cameraY + Math.round((this.y - cameraY) / pixel - 105 * .75) * pixel;
        const draw = (key: string, col: number, row: number) =>
            c.image(key, col * 128, row * 128, 128, 128, left, top, size, size);
        shadow(c, this.x, this.y, this.mode === 'death' ? 11 : 6, 2);
        if (this.mode === 'death')
            draw('fallen', 0, 0);
        else if (this.attack > 0) {
            const n = clamp(Math.floor((.34 - this.attack) * 12), 0, 3);
            draw('strike', n, this.face);
            const [a, b] = axis[this.face];
            const r = Math.atan2(b, a);
            c.arc(this.x, this.y - 7, 13 + n * 3, '#eaffffc9', 1.4, r - 1.45 + n * .45, r - .45 + n * .55);
        }
        else if (this.moving)
            draw('walk', Math.floor(this.stride), 4 + this.face);
        else if (this.face)
            draw('walk', 2 + this.face, 3);
        else {
            // Journey packs the same 38 holds consecutively in twelve columns.
            const phase = this.t * 1000 % this.standing.milliseconds;
            const frame = this.standing.frames.findIndex(f => phase < f.end);
            draw('walk', frame % 12, Math.floor(frame / 12));
        }
        c.restore();
        if (this.dash > 0)
            for (let j = 0; j < 6; j++)
                box(c, this.x - this.dx * j * 4 - 2, this.y - this.dy * j * 4 - j % 3, 3, 1, cream);
    }

    fork(x: number, y: number, a: number) {
        const c = this.world;
        c.save();
        c.translate(Math.round(x), Math.round(y - 6));
        c.rotate(a);
        box(c, 3, -1, 15, 2, '#673229');
        box(c, 3, -1, 14, 1, '#e59651');
        box(c, 16, -3, 2, 7, '#823531');
        for (let i = -3; i <= 3; i += 3)
            box(c, 17, i, i === 3 ? 3 : 6, 1, '#aa4933');
        c.restore();
    }

    villagers(actors: Prop[]) {
        const s = this.street!, c = this.world, t = this.t;
        // Objects change as the player uncovers the story.
        if (s.battle) {
            const { x, y, radius } = s.trial;
            for (let i = 0; i < 64; i++) {
                const u = i * Math.PI / 32;
                box(c, x + radius * Math.cos(u), y + radius * Math.sin(u), 2, 2, '#7a382ba1');
            }
        }
        for (const [x, y] of [[539, 154], [550, 166], [537, 173], [568, 149]]) {
            shadow(c, x, y, 9);
            const h = s.marks < 2 ? 14 : 6;
            box(c, x - 7, y - h, 14, h, dark);
            box(c, x - 6, y - h + 1, 12, h - 2, '#c38646');
            box(c, x - 4, y - h - 3, 8, 5, border);
            box(c, x - 5, y - h - 4, 10, 3, '#ffe3a3');
            box(c, x - 4, y - h + 2, 3, h - 4, '#efb858');
            for (let j = 1; j <= 5; j++)
                box(c, x + j * 3, y - j % 2 * 3 + 1, 2, 1, cream);
        }
        if (s.step > 10 || s.step === 10 && this.mode === 'talk') {
            for (let i = 0; i < 7; i++)
                for (const d of [0, 6]) {
                    const x = 394 + i * 16 + d, y = 280 + (i % 3) * 4;
                    box(c, x, y, 5, i === 6 ? 7 : 10, dark);
                    box(c, x + 1, y + 1, 3, i === 6 ? 5 : 8, '#c7833b');
                    box(c, x, y + 2, 5, 2, gold);
                }
        }
        if (s.step >= 14) {
            for (const x of [162, 172])
                c.image('icons', 64, 80, 16, 16, x - 8, 144, 16, 16);
            light(c, 173, 144, 26, '#ffe197b0');
        }
        if (s.step === 11 && this.mode === 'talk' && this.line === 0) {
            this.actor('clerk', 277, 228, 0, 0, true);
            light(c, 275, 209, 22, '#ffbd42ce');
        }
        for (let i = 0; i < 3; i++) {
            if (i === 2 && s.step === 11 && this.mode === 'talk' && this.line === 0)
                continue;
            const trial = trials[i], active = s.battle && s.marks === i;
            const [x, y] = s.remains[i] ?? (active ? [this.ex, this.ey] : [trial.x, trial.y]);
            actors.push({ x, y, draw: () => {
                    if (i < s.marks) {
                        this.actor('defeat', x, y, 0, 3, true);
                        if (i === 2 && s.step < 14)
                            c.image('icons', 64, 80, 16, 16, x + 6, y - 9, 16, 16);
                        return;
                    }
                    const a = active ? this.angle : 0;
                    const weak = active && (this.enemy === 'recover' || this.enemy === 'stagger');
                    const lift = active && this.enemy === 'windup';
                    const pose = lift ? (i === 0 ? -1.2 : 1.05) : weak ? 1.3 : a;
                    this.actor(['man', 'villager', 'clerk'][i], x, y + (weak ? 3 : 0), direction(Math.cos(a), Math.sin(a)), i === 0 && active && this.enemy === 'approach' ? Math.floor(t * 10) % 4 : 0, i !== 0);
                    if (i === 1)
                        this.fork(x, y, pose);
                    else {
                        c.save();
                        c.translate(x, y - 6);
                        c.rotate(i === 0 && active && this.enemy === 'lunge' ? a + this.timer * 28 : pose);
                        box(c, 2, -1, 17, 3, '#64362a');
                        box(c, 3, -1, 16, 1, gold);
                        if (i === 0) {
                            box(c, 16, -3, 4, 11, dark);
                            box(c, 17, -2, 2, 9, '#b2abb0');
                        }
                        else {
                            box(c, 8, -4, 2, 9, gold);
                            box(c, 10, -1, 10, 2, pale);
                            if (!weak) {
                                box(c, 6, -7, 5, 13, dark);
                                box(c, 7, -6, 3, 11, '#8a8290');
                            }
                        }
                        c.restore();
                    }
                    if (active)
                        for (let j = 0; j < trial.hp; j++) {
                            box(c, x - trial.hp * 4 + j * 8, y - 27, 8, 4, dark);
                            if (j < s.health)
                                box(c, x - trial.hp * 4 + j * 8 + 1, y - 26, 6, 2, '#ff7251');
                        }
                } });
        }
        for (const i of [16, 17, 18, 3, 4]) {
            if (i >= 16 ? s.seen.has(i) : !([3, 4].includes(s.step) && !s.search.has(i) && i !== s.step))
                continue;
            const [x, y] = landmarks[i];
            this.jewel(x, y - 14 + Math.sin(t * 3), 4, dark, c);
            this.jewel(x, y - 14 + Math.sin(t * 3), 3, i >= 16 ? '#85e7df' : gold, c);
        }
        if (s.step < 6) {
            box(c, 677, 56, 28, 5, dark);
            box(c, 678, 57, 26, 3, gold);
        }
        else {
            box(c, 681, 49, 20, 27, '#281525');
            box(c, 684, 73, 14, 3, gold);
        }
    }

    scene() {
        this.pool.begin();
        const shake = this.hitStop > 0 ? 1.6 : this.hurt > 0 ? this.hurt * 8 : 0;
        const c = this.world, t = this.t, X = Math.round(this.cameraX + shake * Math.sin(t * 95)), Y = Math.round(this.cameraY + shake * Math.cos(t * 82));
        c.save();
        c.translate(-X, -Y);
        this.terrain.setPosition((W - VW) / 2 - X, Y - (H - VH) / 2);
        if (this.map instanceof ForestMap)
            this.river(t);
        if (this.path.length)
            for (let j = 0; j < this.path.length; j += 2)
                box(c, this.path[j][0] - 1, this.path[j][1] - 1, 2, 2, '#ffffffc7');
        if (this.street?.battle && this.enemy === 'windup' && this.street.marks === 0) {
            c.save();
            c.translate(this.ex, this.ey);
            c.oval(0, 0, 43, 43, '#f3402d65');
            c.arc(0, 0, 43 * (1 - this.timer / .88), '#fff3b3');
            c.restore();
        }
        else if (this.enemy === 'windup' && !this.forest) {
            c.save();
            c.translate(this.ex, this.ey);
            c.rotate(this.angle);
            const reach = this.street ? (this.street.marks === 1 ? 70 : 60) : 43;
            const delay = this.street ? (this.street.chain ? .38 : this.street.trial.delay) : .84;
            box(c, 0, -11, reach, 23, '#ef352676');
            box(c, 0, -11, reach, 1, '#c51c29');
            box(c, 0, 11, reach, 1, '#c51c29');
            box(c, 0, -1, reach * (1 - this.timer / delay), 2, '#fff6bf');
            c.restore();
        }
        const actors: Prop[] = this.scenery.filter(p => p.right >= X && p.left < X + VW && p.bottom >= Y && p.top < Y + VH);
        const actor = (x: number, y: number, draw: () => void) => actors.push({ x, y, draw });
        if (this.mode !== 'title')
            actor(this.x, this.y, () => this.player(X, Y));
        if (this.forest)
            forestActors(this, actors);
        else if (this.street)
            this.villagers(actors);
        else {
            actor(1098, 188, () => { this.actor('youth', 1098, 188, 0, this.stage >= 2 ? 3 : 1, true); if (this.stage >= 2)
                c.image('icons', 0, 32, 16, 16, 1090, 173, 16, 16); });
            if (this.stage >= 2)
                actor(1220, 143, () => this.actor('scribe', 1220, 143, 0, 0));
            actor(622, 201, () => { this.actor('peasant', 622, 201, 0, 0, true); box(c, 616, 188, 11, 2, '#dfd3b5'); if (this.stage <= 3)
                box(c, 629, 193, 4, 3, gold); });
            if (this.stage === 5 || this.stage === 4 && this.mode === 'talk' && !this.note)
                actor(this.ex, this.ey, () => {
                    this.actor('man', this.ex, this.ey, direction(Math.cos(this.angle), Math.sin(this.angle)), this.enemy === 'approach' ? Math.floor(t * 10) % 4 : 0);
                    this.fork(this.ex, this.ey, this.enemy === 'windup' ? 1.2 : this.angle);
                    if (this.enemy === 'windup') {
                        box(c, this.ex - 1, this.ey - 29, 3, 6, '#ca2029');
                        box(c, this.ex - 1, this.ey - 22, 3, 2, '#ca2029');
                    }
                });
            if (this.stage >= 6)
                actor(this.ex, this.ey, () => {
                    this.actor('defeat', this.ex, this.ey, 0, 3, true);
                    if (this.stage === 6) {
                        this.jewel(this.badgeX, this.badgeY - 5 + Math.sin(t * 4), 4, '#e57b30', c);
                        light(c, this.badgeX, this.badgeY - 4, 15, '#ffda63af');
                    }
                });
            if (this.stage === 7)
                for (let j = 0; j < 3; j++) {
                    const rise = this.mode === 'play' ? 0 : clamp((this.elapsed - j * .5) * 4, 0, 1);
                    const x = 147 + j * 24, y = 174 + (j % 2) * 27 + j * 7;
                    actor(x, y, () => {
                        if (!rise) {
                            this.actor('defeat', x, y, 0, 0, true);
                            return;
                        }
                        c.save();
                        c.translate(0, Math.round(11 * (1 - rise)));
                        if (j === 1)
                            this.actor('villager', x, y, 0, 0, true);
                        else if (j === 2)
                            this.actor('clerk', x, y, 0, 0, true);
                        else
                            this.actor('man', x, y, 2, 0);
                        c.restore();
                        if (this.elapsed > j * .5 + .72)
                            this.fork(x, y, -.7);
                    });
                }
        }
        actors.sort((a, b) => a.y - b.y).forEach(a => a.draw());
        if (this.map instanceof ForestMap)
            this.atmosphere(t);
        else
            this.festival(t, X);
        for (const [x, y] of this.map.data.fires) {
            const h = Math.round(8 + 2 * Math.sin(t * 13 + x));
            box(c, x - 4, y - h + 4, 8, h, '#e74916');
            box(c, x - 2, y - h, 4, h + 3, '#ffad16');
            box(c, x - 1, y - 3, 3, 6, '#fff9a0');
            light(c, x, y, 24 + Math.sin(t * 9) * 2, '#ffb42f95');
        }
        if (this.mode === 'play' && !this.fighting) {
            const [a, b] = this.goal;
            const x = Math.round(clamp(a, X + 11, X + 372)), y = Math.round(clamp(b - 31, Y + 44, Y + 174) + Math.sin(t * 4) * 2);
            light(c, x, y, 12, '#ffe444b8');
            this.jewel(x, y, 6, dark, c);
            this.jewel(x, y, 5, '#ffb51e', c);
            this.jewel(x, y, 2, '#fffce1', c);
        }
        if (this.spark > 0) {
            for (let j = 0; j < 12; j++) {
                const r = 4 + (.23 - this.spark) * (j % 3 ? 82 : 108);
                box(c, this.sparkX + r * Math.cos(j * 2.4), this.sparkY + .8 * r * Math.sin(j * 2.4), this.spark > .12 ? 3 : 2, 1, j % 2 ? cream : gold);
            }
        }
        if (this.stage === 6 && this.elapsed < .4) {
            for (let j = 0; j < 10; j++) {
                const a = j * 2.4, r = 5 + this.elapsed * 54;
                box(c, this.ex + r * Math.cos(a), this.ey - 9 + r * Math.sin(a), 2, 2, j % 2 ? '#fff8d0' : '#e8932d');
            }
        }
        c.restore();
        this.pool.end();
        this.overlay.clear();
        for (let j = 0; j < 26; j++) {
            const x = (j * 79 + t * (6 + j % 7)) % VW, y = (j * 61 + t * (6 + j % 3) + Math.sin(j + t) * 3) % VH;
            box(this.weather, x, y, 2, 1, j % 2 ? '#ffe896b0' : '#cd5c2799');
        }
        if (this.hurt > 0)
            box(this.weather, 0, 0, VW, VH, '#e4312845');
    }

    river(t: number) {
        const c = this.world;
        for (let i = 0; i < 140; i++) {
            const x = 619 + i * 29 % 99, y = (i * 57 + t * (13 + i % 9)) % H;
            box(c, x, y, 3 + i % 9, 1, '#baf2ef91');
        }
        if (!this.forest!.north) {
            for (let i = 0; i < 3; i++) {
                box(c, 917, 190 + i * 6, 36, 4, ink);
                box(c, 918, 191 + i * 6, 34, 1, '#dbd4be');
            }
        }
        else
            for (const x of [791, 767])
                box(c, x, (x === 791 ? 98 : 205) - 12, 13, 2, '#81ffcb');
        const n = this.forest!.lowered ? 19 : 3;
        for (let i = 0; i < n; i++) {
            const x = 600 + 8 * i;
            box(c, x, 181, 8, 48, ink);
            box(c, x + 1, 183, 7, 43, i % 3 ? '#a46747' : '#834636');
            box(c, x + 1, 184, 1, 41, '#dc985d');
            box(c, x + 4, 190 + i % 5, 1, 23, '#6c3f3b');
            for (let y of [185, 223])
                box(c, x + 3, y, 2, 2, ink);
        }
        if (!this.forest!.lowered) {
            for (let j = 0; j < 9; j++) {
                box(c, 719, 160 + j * 8, 28, 8, ink);
                box(c, 720, 161 + j * 8, 25, 7, bronze);
            }
            for (let x of [721, 741])
                box(c, x, 161, 3, 69, ink);
        }
        else
            for (let y of [181, 225])
                for (let x = 600; x < 753; x += 24) {
                    if (x < 744)
                        for (let j = 0; j < 24; j++) {
                            const dy = Math.floor(3 * Math.sin(j / 24 * Math.PI));
                            box(c, x + j, y - 7 + dy, 1, 2, ink);
                            box(c, x + j, y - 8 + dy, 1, 1, '#ce9665');
                        }
                    box(c, x, y - 11, 5, 13, ink);
                    box(c, x + 1, y - 10, 3, 11, bronze);
                    box(c, x, y - 10, 5, 2, rim);
                }
    }

    atmosphere(t: number) {
        // Cool dusk over the trees. Small pools of lamplight are added after this pass.
        box(this.world, 0, 0, W, H, '#21244529');
        for (let i = 0; i < 110; i++) {
            const x = i * 97 % W + Math.sin(t + i) * 11, y = i * 73 % H + Math.cos(t * .73 + i) * 9;
            if (Math.sin(t * 1.6 + i) > .15) {
                box(this.world, x, y, 2, 2, '#fff3a6');
                light(this.world, x, y, 8, '#fbee665f');
            }
        }
    }

    festival(t: number, X: number) {
        const c = this.world;
        for (let x = 48; x < (this.street ? 1344 : 640); x += 144) {
            if (x + 148 < X || x > X + VW + 4)
                continue;
            for (let i = 0; i < 144; i++) {
                const y = (this.street ? 69 : 95) + Math.sin(i * Math.PI / 144) * 19;
                box(c, x + i, y, 1, 2, rim);
                const d = i % 18;
                if (d >= 3 && d <= 15) {
                    const h = 13 - 2 * Math.abs(d - 9);
                    const col = ['#e44030', '#ffbb34', '#329da0', '#fcdd87'][Math.floor(i / 18) % 4];
                    box(c, x + i + Math.sin(t * 4 + x + i * .04) * 2, y + 2, 1, h, col);
                }
            }
        }
    }
}
