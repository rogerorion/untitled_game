import { Color, Graphics, instantiate, Node, Prefab, Sprite, SpriteFrame, UITransform } from 'cc';
import { JourneyAssets } from '../resource/JourneyAssets';
import { VW, VH } from './PilgrimMap';
export interface Prop {
    x: number;
    y: number;
    draw: () => void;
}
const colors = new Map<string, Color>();
export function tint(hex: string, opacity = 1) {
    let color = colors.get(hex);
    if (!color) {
        color = new Color().fromHEX(hex);
        colors.set(hex, color);
    }
    if (opacity === 1)
        return color;
    return new Color(color.r, color.g, color.b, Math.round(color.a * opacity));
}
// Sprites and groups of vector effects share a depth order. Reuse each
// kind independently so scrolling across trees never replaces an actor asset.

export class ScenePool {
    private images: Sprite[] = [];
    private sizes: UITransform[] = [];
    private effects: Graphics[] = [];
    private order = 0;
    private used = 0;
    private groups = 0;
    private current: Graphics | null = null;
    constructor(private parent: Node, private spritePrefab: Prefab, private effectPrefab: Prefab) { }
    begin() { this.order = this.used = this.groups = 0; this.current = null; }

    private place(n: Node) {
        if (n.parent !== this.parent)
            n.parent = this.parent;
        if (!n.active)
            n.active = true;
        if (n.getSiblingIndex() !== this.order)
            n.setSiblingIndex(this.order);
        this.order++;
    }

    sprite(frame: SpriteFrame, x: number, y: number, w: number, h: number, alpha = 1) {
        this.current = null;
        const i = this.used++;
        if (!this.images[i]) {
            const node = instantiate(this.spritePrefab);
            this.images.push(node.getComponent(Sprite)!);
            this.sizes.push(node.getComponent(UITransform)!);
        }
        const s = this.images[i];
        this.place(s.node);
        if (s.spriteFrame !== frame)
            s.spriteFrame = frame;
        const size = this.sizes[i];
        if (size.width !== w || size.height !== h)
            size.setContentSize(w, h);
        s.node.setPosition(x + w / 2 - VW / 2, VH / 2 - y - h / 2);
        const a = Math.round(255 * alpha);
        if (s.color.a !== a)
            s.color = new Color(255, 255, 255, a);
    }

    graphics() {
        if (this.current)
            return this.current;
        const i = this.groups++;
        const g = this.effects[i] ?? (this.effects[i] = instantiate(this.effectPrefab).getComponent(Graphics)!);
        this.place(g.node);
        g.clear();
        this.current = g;
        return g;
    }

    end() {
        for (let i = this.used; i < this.images.length; i++) {
            const s = this.images[i];
            if (s.node.active) {
                s.node.active = false;
                s.spriteFrame = null;
            }
        }
        for (let i = this.groups; i < this.effects.length; i++) {
            const g = this.effects[i];
            if (g.node.active) {
                g.clear();
                g.node.active = false;
            }
        }
    }
}
// Game coordinates start at the upper left. Creator UI coordinates start in the center.

export class Effects {
    private x = -VW / 2;
    private y = -VH / 2;
    private angle = 0;
    alpha = 1;
    private stack: number[][] = [];
    constructor(private target: Graphics | ScenePool, private art?: JourneyAssets, private region?: JourneyAssets) { }
    private get g() { return this.target instanceof ScenePool ? this.target.graphics() : this.target; }
    save() { this.stack.push([this.x, this.y, this.angle, this.alpha]); }
    restore() { [this.x, this.y, this.angle, this.alpha] = this.stack.pop()!; }
    translate(x: number, y: number) { this.x += x; this.y += y; }
    rotate(a: number) { this.angle += a; }

    rect(x: number, y: number, w: number, h: number, color: string) {
        if (!w || !h)
            return;
        if (!this.angle && (x + this.x > 192 || y + this.y > 108 || x + this.x + w < -192 || y + this.y + h < -108))
            return;
        const g = this.g;
        g.fillColor = tint(color, this.alpha);
        if (!this.angle) {
            x += this.x;
            y += this.y;
            g.rect(x, -y - h, w, h);
        }
        else {
            const s = Math.sin(this.angle), c = Math.cos(this.angle);
            const u = this.x + c * x - s * y, v = -this.y - s * x - c * y;
            g.moveTo(u, v);
            g.lineTo(u + c * w, v - s * w);
            g.lineTo(u + c * w - s * h, v - s * w - c * h);
            g.lineTo(u - s * h, v - c * h);
            g.close();
        }
        g.fill();
    }

    oval(x: number, y: number, rx: number, ry: number, color: string, alpha = 1) {
        if (Math.abs(x + this.x) > 192 + rx || Math.abs(y + this.y) > 108 + ry)
            return;
        const g = this.g;
        g.fillColor = tint(color, this.alpha * alpha);
        g.ellipse(x + this.x, -y - this.y, rx, ry);
        g.fill();
    }

    arc(x: number, y: number, r: number, color: string, width = 1, start = 0, end = Math.PI * 2) {
        if (r <= 0)
            return;
        const g = this.g;
        g.strokeColor = tint(color, this.alpha);
        g.lineWidth = width;
        g.arc(this.x + x, -this.y - y, r, -end - this.angle, -start - this.angle, true);
        g.stroke();
    }

    image(key: string, sx: number, sy: number, w: number, h: number, x: number, y: number, dw = w, dh = h) {
        const frame = key.startsWith('scenery/') ? this.region!.frame(key, sx, sy, w, h) :
            this.art!.frame('vigil/' + key, sx, sy, w, h);
        (this.target as ScenePool).sprite(frame, x + this.x + 192, y + this.y + 108, dw, dh, this.alpha);
    }
}
export function box(c: Effects, x: number, y: number, w: number, h: number, color: string) {
    c.rect(Math.round(x), Math.round(y), Math.round(w), Math.round(h), color);
}
export function shadow(c: Effects, x: number, y: number, w: number, h = 4) {
    c.oval(x, y, w, h, '#371b334a');
}
export function light(c: Effects, x: number, y: number, r: number, col: string) {
    for (let i = 5; i > 0; i--)
        c.oval(x, y, r * i / 5, r * i / 5, col, .15);
}
export function jewel(c: Effects, x: number, y: number, r = 3, col = '#ffd072') {
    for (let i = -r; i <= r; i++)
        box(c, x + i, y - r + Math.abs(i), 1, 1 + 2 * (r - Math.abs(i)), col);
    box(c, x - 1, y - 1, 2, 1, '#fff0c2');
}
