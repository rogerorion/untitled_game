import { EventKeyboard, EventTouch, Game, game, input, Input, KeyCode, sys } from 'cc';
import type { Chapter } from '../chapter/Chapter';
import { VW, VH } from '../map/PilgrimMap';
const codes = new Map<KeyCode, string>([
    [KeyCode.DIGIT_1, 'Digit1'], [KeyCode.NUM_1, 'Numpad1'],
    [KeyCode.KEY_W, 'KeyW'], [KeyCode.KEY_A, 'KeyA'], [KeyCode.KEY_S, 'KeyS'], [KeyCode.KEY_D, 'KeyD'],
    [KeyCode.ARROW_LEFT, 'ArrowLeft'], [KeyCode.ARROW_RIGHT, 'ArrowRight'],
    [KeyCode.ARROW_UP, 'ArrowUp'], [KeyCode.ARROW_DOWN, 'ArrowDown'],
    [KeyCode.KEY_E, 'KeyE'], [KeyCode.KEY_J, 'KeyJ'], [KeyCode.KEY_K, 'KeyK'], [KeyCode.KEY_R, 'KeyR'],
    [KeyCode.KEY_M, 'KeyM'], [KeyCode.KEY_B, 'KeyB'], [KeyCode.DIGIT_2, 'Digit2'], [KeyCode.NUM_2, 'Numpad2'],
    [KeyCode.ENTER, 'Enter'], [KeyCode.SPACE, 'Space'], [KeyCode.ESCAPE, 'Escape'],
    [KeyCode.SHIFT_LEFT, 'ShiftLeft'], [KeyCode.SHIFT_RIGHT, 'ShiftRight']
]);
// Creator dispatches mouse presses as touches on desktop too. Bind only once.
export function bindInput(a: Chapter, ready: () => boolean) {
    // The web keyboard source listens on the game element, even before the first click.
    if (sys.isBrowser && game.canvas) {
        if (!game.canvas.hasAttribute('tabindex'))
            game.canvas.tabIndex = 0;
        game.canvas.focus({ preventScroll: true });
    }
    const down = (event: EventKeyboard) => {
        const key = codes.get(event.keyCode);
        if (!key || !ready())
            return;
        a.touch = false;
        if (a.mode === 'play' && (/^(Key[WASD]|Arrow)/).test(key)) {
            a.path = [];
            a.auto = false;
            a.stick = null;
        }
        a.key(key);
    };
    const up = (event: EventKeyboard) => { const key = codes.get(event.keyCode); if (key)
        a.key(key, false); };
    const hide = () => { a.sound.focus(false); a.stop(); a.stick = null; if (a.mode === 'play')
        a.mode = 'pause'; };
    const show = () => a.sound.focus(true);
    const pointer = (type: string) => (event: EventTouch) => {
        if (type === 'down' && !ready())
            return;
        const point = event.getUILocation();
        const x = point.x * VW / 1280, y = VH - point.y * VH / 720;
        if (type === 'down' && (x < 0 || x > VW || y < 0 || y > VH))
            return;
        a.pointer(event.getID() ?? 0, x, y, type, sys.isMobile);
    };
    const start = pointer('down'), move = pointer('move'), end = pointer('up');
    const events = Input.EventType;
    a.touch = sys.isMobile;
    input.on(events.KEY_DOWN, down);
    input.on(events.KEY_UP, up);
    input.on(events.TOUCH_START, start);
    input.on(events.TOUCH_MOVE, move);
    input.on(events.TOUCH_END, end);
    input.on(events.TOUCH_CANCEL, end);
    game.on(Game.EVENT_HIDE, hide);
    game.on(Game.EVENT_SHOW, show);
    return () => {
        input.off(events.KEY_DOWN, down);
        input.off(events.KEY_UP, up);
        input.off(events.TOUCH_START, start);
        input.off(events.TOUCH_MOVE, move);
        input.off(events.TOUCH_END, end);
        input.off(events.TOUCH_CANCEL, end);
        game.off(Game.EVENT_HIDE, hide);
        game.off(Game.EVENT_SHOW, show);
        a.stop();
        a.stick = null;
    };
}
