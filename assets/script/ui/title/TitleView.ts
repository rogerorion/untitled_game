import { _decorator, Component, Graphics, Node, UITransform } from 'cc';
import type { VigilView } from '../../map/VigilView';
import { VW, VH } from '../../map/PilgrimMap';
import { tint } from '../../map/MapLayer';

const { ccclass, property } = _decorator;

@ccclass('TitleView')
export class TitleView extends Component {
    @property(Node) startButton!: Node;
    @property(Node) replay!: Node;
    @property(Node) legacy!: Node;
    @property(Node) settings!: Node;
    @property(Node) textRoot!: Node;
    @property(Graphics) details!: Graphics;

    private lastLayout = '';
    private legacyY = 0;

    onLoad() {
        this.legacyY = this.legacy.position.y;
    }

    draw(a: VigilView) {
        const layout = [a.forestUnlocked, a.touch, !!a.startSanctuary].join('/');
        if (layout === this.lastLayout) return;
        this.lastLayout = layout;
        const bounds = this.node.getComponent(UITransform)!;
        const sx = VW / bounds.width, sy = VH / bounds.height;
        const g = this.details;
        g.clear();
        // Only copy the hit rectangles. The chapter must not keep prefab nodes alive.
        a.titleButtons = [];
        const place = (button: Node, key: string, active: boolean, y = button.position.y) => {
            const label = this.textRoot.getChildByName(button.name)!;
            const shortcut = this.textRoot.getChildByName(button.name + 'Key')!;
            button.active = label.active = active;
            shortcut.active = active && !a.touch;
            if (!active) return;
            for (const n of [button, label, shortcut]) n.setPosition(n.position.x, y, 0);
            const { width, height } = button.getComponent(UITransform)!;
            a.titleButtons.push({
                key, x: VW / 2 + button.position.x * sx, y: VH / 2 - y * sy,
                w: width * sx, h: height * sy,
            });
            if (a.touch) return;
            const size = shortcut.getComponent(UITransform)!;
            const x = shortcut.position.x - size.width / 2;
            g.fillColor = tint('#100e1980');
            g.strokeColor = tint('#edbf787a');
            g.lineWidth = 1;
            g.roundRect(x, y - 13, size.width, 26, 3);
            g.fill();
            g.roundRect(x, y - 13, size.width, 26, 3);
            g.stroke();
        };
        place(this.startButton, 'Enter', true);
        place(this.replay, 'Digit2', a.forestUnlocked);
        place(this.legacy, 'Digit1', !!a.startSanctuary, a.forestUnlocked ? this.legacyY : this.replay.position.y);
        place(this.settings, 'KeyS', true);
    }
}
