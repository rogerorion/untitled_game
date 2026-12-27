import type { VigilView } from '../map/VigilView';

// Bundle paths are case-sensitive and relative to assets/Prefabs.
export const pagePaths: Record<VigilView['mode'], string> = {
    title: 'ui/title/Title',
    intro: 'ui/prologue/Prologue',
    play: 'ui/hud/Hud',
    talk: 'ui/dialogue/Dialogue',
    journal: 'ui/inventory/Inventory',
    pause: 'ui/pause/Pause',
    death: 'ui/result/Result',
    end: 'ui/result/Result',
    bells: 'ui/puzzles/Bells',
    seal: 'ui/puzzles/Seal',
    gears: 'ui/puzzles/Gears',
};
