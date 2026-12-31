// A clock belongs to a person, not to a sheet. Only change timing or pose
// at the neutral frame. The story clock stands still in the pause panel.
export class IdleCycle {
    private start: number;
    private period: number;
    gesture = 0;
    constructor(private base: number, phase = Math.random()) {
        this.period = base * (.87 + Math.random() * .26);
        this.start = -phase * this.period;
    }
    frame(time: number, ambientGuard = false) {
        if (time >= this.start + this.period) {
            this.start += this.period;
            this.period = this.base * (.87 + Math.random() * .26);
            // A missed cycle while off camera must not cause a burst on re-entry.
            if (time >= this.start + this.period) this.start = time;
            this.gesture = ambientGuard && !this.gesture && Math.random() < .56
                ? 1 + Math.floor(Math.random() * 3) : 0;
        }
        return Math.min(11, Math.floor(12 * (time - this.start) / this.period));
    }
}

// Interleave starting phases so neighbours start on different parts of a breath.
// The lengths in seconds come from the front and rear knights' sprite index.
export function watchCycles() {
    const phase = Math.random();
    return Array.from({length:10}, (_,i) =>
        new IdleCycle(i%2 ? 2.723 : 3.444, (phase + (i*7%10 + Math.random()) / 10) % 1));
}
