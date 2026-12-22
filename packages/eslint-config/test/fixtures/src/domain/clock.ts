export interface Clock {
    now: () => Date;
    millisecondsPerDay: () => number;
}
