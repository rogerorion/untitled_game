import type { VigilView } from './VigilView';
import { direction } from '../chapter/Chapter';
import { sites } from '../chapter/Forest';
import { clamp } from './PilgrimMap';
import { box, light, Prop, shadow } from './MapLayer';
const amber = '#ffd072', ivory = '#fff3d6', teal = '#76f7df', ink = '#24192c';
export function forestActors(a: VigilView, actors: Prop[]) {
    const f = a.forest!, c = a.world, t = a.t;
    if (f.battle) {
        c.save();
        c.translate(a.ex, a.ey);
        c.rotate(a.angle);
        if (a.enemy === 'windup') {
            const progress = clamp(1 - a.timer / f.delay, 0, 1);
            const color = f.chain ? '#ff6b22a1' : '#ed303684';
            if (f.sweep) {
                c.oval(0, 0, 46, 46, color);
                c.arc(0, 0, 46 * progress, ivory);
            }
            else {
                box(c, -4, -13, 65, 26, color);
                for (let y of [-13, 12])
                    box(c, -4, y, 65, 1, '#ffac73');
                box(c, 0, -1, 60 * progress, 2, ivory);
                for (let j = 0; j < 6; j++)
                    box(c, 60 - j, -j, 1, 1 + 2 * j, ivory);
            }
        }
        else if (a.enemy === 'recover') {
            light(c, 0, 0, 28, '#59ffdfb8');
            c.arc(0, 0, 15, teal);
        }
        else if (a.enemy === 'lunge') {
            if (f.sweep) {
                c.arc(0, 0, 42, ivory, 2, -1, (.18 - a.timer) * 34 - 1);
            }
            else
                box(c, 2, -2, 37, 3, '#fff4c69e');
        }
        c.restore();
    }
    // Each opponent wears a distinct mantle and trims from the local knight sheet.
    const knight = (x: number, y: number, kind: number, active = false) => {
        actors.push({ x, y, draw: () => {
                const open = active && a.enemy === 'recover';
                const angle = active ? a.angle : Math.atan2(a.y - y, a.x - x);
                const dir = direction(Math.cos(angle), Math.sin(angle));
                const strike = active && a.enemy === 'lunge';
                const frame = strike ? 13 + Math.floor((.18 - a.timer) * 11) : active && a.enemy === 'approach' ? Math.floor(t * 9) % 4 : 0;
                const u = Math.round(x), v = Math.round(y) + (open ? 3 : 0);
                const cloak = ['#be713f', '#4b8397', '#dddce0'][kind];
                shadow(c, u, v, 10);
                if (kind === 2)
                    light(c, u, v - 10, 27, f.enraged ? '#ff6f3d9c' : '#b9edff89');
                box(c, u - 8, v - 13, 16, 10, ink);
                box(c, u - 7, v - 12, 14, 8, cloak);
                a.actor('knight', u, v, dir, frame);
                box(c, u - 6, v - 15, 12, 2, cloak);
                box(c, u - 6, v - 15, 12, 1, ivory);
                if (kind === 0) {
                    box(c, u - 4, v - 10, 8, 3, '#e1ddc8');
                    box(c, u - 2, v - 8, 4, 3, '#fcf0d3');
                    box(c, u - 6, v - 11, 2, 5, '#c3b897');
                }
                else if (kind === 2) {
                    box(c, u - 5, v - 16, 10, 9, '#b5b9cc');
                    box(c, u - 4, v - 17, 7, 3, ivory);
                    box(c, u - 5, v - 13, 10, 3, ink);
                    box(c, u - 3, v - 12, 6, 1, f.enraged ? '#ff6029' : teal);
                    box(c, u - 1, v - 14, 2, 6, ivory);
                    for (const dx of [-8, 4]) {
                        box(c, u + dx, v - 10, 5, 5, cloak);
                        box(c, u + dx, v - 10, 5, 1, ivory);
                    }
                }
                if (kind !== 0 || f.step < 8) {
                    c.save();
                    c.translate(u, v - 7);
                    c.rotate(open ? 1.45 : active && a.enemy === 'windup' ? angle - .94 : strike && f.sweep ? angle - a.timer * 33 : angle);
                    box(c, 4, -1, 21, 3, ink);
                    box(c, 8, -4, 2, 9, amber);
                    box(c, 10, -1, 15, 2, kind === 0 ? '#b6b1ac' : ivory);
                    box(c, 11, 1, 13, 1, '#9ca9b1');
                    c.restore();
                }
                if (active) {
                    for (let j = 0; j < f.duel.hp; j++) {
                        const left = u - f.duel.hp * 4 + j * 8;
                        box(c, left, v - 28, 8, 4, ink);
                        if (j < f.health)
                            box(c, left + 1, v - 27, 6, 2, open ? teal : '#ff7453');
                    }
                }
            } });
    };
    if (f.battle)
        knight(a.ex, a.ey, f.wins, true);
    if (f.step < 4 && (!f.battle || f.wins !== 0))
        knight(1130, 208, 0);
    else if (f.step >= 8)
        knight(f.step === 9 ? 546 : 648, f.step === 9 ? 224 : 193, 0);
    if (f.step >= 3 && f.wins < 2 && !f.battle)
        knight(869, 110, 1);
    if (f.step === 11 && !f.battle)
        knight(274, 217, 2);
    if (f.wins === 3) {
        const [x, y] = f.remains;
        actors.push({ x, y, draw: () => {
                a.actor('defeat', x, y, 0, 3, true);
                for (let i = 0; i < 13; i++)
                    box(c, x + Math.cos(i * 2.7) * 13, y + Math.sin(i * 3) * 7, 3, 2, ivory);
            } });
    }
    for (const i of [...f.routes, 14, 15, 16]) {
        if (f.seen.has(i) || i === f.step)
            continue;
        const [x, y] = sites[i];
        a.jewel(x, y - 20 + Math.sin(t * 3), 5, ink, c);
        a.jewel(x, y - 20 + Math.sin(t * 3), 3, i >= 14 ? teal : amber, c);
    }
}
