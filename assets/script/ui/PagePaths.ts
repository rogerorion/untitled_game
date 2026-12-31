import type { VigilView } from '../map/VigilView';

// Bundle paths are case-sensitive and relative to assets/Prefabs.
export const pagePaths: Record<VigilView['pageMode'] | 'sanctuary', string> = {
    sanctuary: 'ui/sanctuary/Vigil',
    title: 'ui/title/Title',
    intro: 'ui/prologue/Prologue',
    play: 'ui/hud/Hud',
    talk: 'ui/dialogue/Dialogue',
    journal: 'ui/inventory/Inventory',
    pause: 'ui/pause/Pause',
    settings: 'ui/settings/Settings',
    death: 'ui/result/Result',
    end: 'ui/result/Result',
    bells: 'ui/puzzles/Bells',
    seal: 'ui/puzzles/Seal',
    gears: 'ui/puzzles/Gears',
};
