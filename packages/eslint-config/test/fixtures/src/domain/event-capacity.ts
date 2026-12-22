import type { Clock } from './clock';

const FULL_RATIO = 1;

export interface EventCapacity {
    readonly taken: number;
    readonly total: number;
}

export const isFull = ({ taken, total }: EventCapacity): boolean => {
    if (total === 0) {
        return true;
    }

    return taken / total >= FULL_RATIO;
};

export const remainingDays = (clock: Clock, startsAt: Date): number => {
    const millisecondsPerDay = clock.millisecondsPerDay();
    const remaining = startsAt.getTime() - clock.now().getTime();

    return Math.ceil(remaining / millisecondsPerDay);
};
