import type { Forest } from '../chapter/Forest';
import { maps } from './MapData';

export class ForestMap {
    readonly name = 'forest';
    readonly data = maps.forest;
    constructor(public state: Forest) { }

    clear(x: number, y: number) {
        if (x <= 47 || x >= 1353 || y <= 48 || y >= 370)
            return false;
        if (x > 607 && x < 744 && (!this.state.lowered || y < 189 || y > 221))
            return false;
        if (y > 187 && y < 210 && x > 805 && x < 1034 && (!this.state.north || x < 924 || x > 945))
            return false;
        if (x < 176 && y <= 134)
            return false;
        return !this.data.blocks.some(([u, v]) => Math.abs(x - u) < 9 && Math.abs(y - v + 3) < 7);
    }
}
