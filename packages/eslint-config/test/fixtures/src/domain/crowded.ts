import type { Clock } from './clock';
export const crowded = (clock: Clock, total: number): number => {
    const seats = total * 2;
    if (seats > 100) return seats;
    return clock.now().getTime();
};
