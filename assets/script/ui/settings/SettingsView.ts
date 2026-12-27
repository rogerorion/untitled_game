import { _decorator, Button, Component, Label, Node, Slider, UITransform } from 'cc';
import { channels } from '../../audio/AudioSettings';
import type { Chapter } from '../../chapter/Chapter';
import { box, Effects, jewel } from '../../map/MapLayer';

const { ccclass, property } = _decorator;

@ccclass('SettingsView')
export class SettingsView extends Component {
    @property([Slider]) sliders: Slider[] = [];
    @property([Label]) values: Label[] = [];
    @property(Button) back!: Button;
    @property(Button) volume!: Button;
    @property(Label) volumeLabel!: Label;
    @property(Label) heading!: Label;
    @property([Node]) volumeOnly: Node[] = [];
    @property(Button) mute!: Button;
    @property(Label) muteLabel!: Label;
    private chapter?: Chapter;

    onEnable() {
        this.volume.node.on(Button.EventType.CLICK, this.openVolume, this);
        this.back.node.on(Button.EventType.CLICK, this.close, this);
        this.mute.node.on(Button.EventType.CLICK, this.toggle, this);
        for (const slider of this.sliders) {
            slider.node.on('slide', this.slide, this);
            slider.node.on(Node.EventType.TOUCH_END, this.save, this, true);
            slider.node.on(Node.EventType.TOUCH_CANCEL, this.save, this, true);
        }
    }

    onDisable() {
        this.save();
        this.volume.node.off(Button.EventType.CLICK, this.openVolume, this);
        this.back.node.off(Button.EventType.CLICK, this.close, this);
        this.mute.node.off(Button.EventType.CLICK, this.toggle, this);
        for (const slider of this.sliders) {
            slider.node.off('slide', this.slide, this);
            slider.node.off(Node.EventType.TOUCH_END, this.save, this, true);
            slider.node.off(Node.EventType.TOUCH_CANCEL, this.save, this, true);
        }
    }

    private save() { this.chapter?.sound.settings.save(); }
    private openVolume() { this.chapter?.openVolume(); }
    private close() { this.chapter?.closeSettings(); }
    private toggle() {
        if (this.chapter?.volumeOpen) this.chapter.sound.toggle();
    }
    private slide(slider: Slider) {
        if (!this.chapter?.volumeOpen) return;
        const index = this.sliders.indexOf(slider);
        this.chapter.settingsSelection = index;
        this.chapter.sound.settings.set(channels[index], slider.progress * 100);
    }

    showPage(a: Chapter) {
        this.chapter = a;
        this.heading.string = a.volumeOpen ? '音量设置' : '设 置';
        this.volume.node.active = this.volumeLabel.node.active = !a.volumeOpen;
        for (const node of this.volumeOnly) node.active = a.volumeOpen;
    }

    draw(a: Chapter, c: Effects) {
        const width = a.volumeOpen ? 17 : 26;
        for (const x of [140, 244 - width]) {
            box(c, x, 36, width, 1, '#bd7846');
            jewel(c, x === 140 ? x : 244, 36, 2);
        }
        if (!a.volumeOpen) return;
        this.muteLabel.string = a.sound.muted ? '取消静音' : '静音';
        box(c, 80, 78, 224, 1, '#68372a');
        for (let i = 0; i < channels.length; i++) {
            const slider = this.sliders[i], level = a.sound.settings.levels[channels[i]];
            slider.progress = level / 100;
            this.values[i].string = level + '%';
            const w = slider.node.getComponent(UITransform)!.width;
            const x = 192 + slider.node.position.x - w / 2, y = 108 - slider.node.position.y;
            const filled = Math.round(w * slider.progress);
            const selected = a.settingsSelection === i;
            if (selected) jewel(c, 74, y, 2);
            box(c, x - 2, y - 4, w + 4, 9, selected ? '#e8a359' : '#865037');
            box(c, x - 1, y - 3, w + 2, 7, '#1d121c');
            box(c, x, y - 2, filled, 5, '#c7582d');
            box(c, x, y - 2, filled, 2, '#ffcb68');
            jewel(c, x + filled, y, 7, '#22141e');
            jewel(c, x + filled, y, 5, selected ? '#fff0c2' : '#ffd072');
            jewel(c, x + filled, y, 3, '#bd492b');
        }
    }
}
