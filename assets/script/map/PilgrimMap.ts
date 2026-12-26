import { maps } from './MapData';
export const VW = 384, VH = 216, W = 1408, H = 416;
export const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));
export const route = (x: number) => 194 + 58 * clamp(1 - Math.abs(x - 790) / 217, 0, 1);

export class PilgrimMap {
    readonly name: 'road' | 'street';
    constructor(public street = false) { this.name = street ? 'street' : 'road'; }
    get data() { return maps[this.name]; }

    clear(x: number, y: number) {
        return !this.data.blocks.some(a => x > a[0] - 4 && x < a[2] + 4 && y > a[1] - 2 && y < a[3] + 3);
    }
}
