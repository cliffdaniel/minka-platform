import rule from '../plugin/rules/max-params.js';

import { ruleTester } from './rule-tester.js';

ruleTester.run('max-params', rule, {
    valid: [
        'function register(event, athlete, options) {}',
        'const total = (a: number, b: number) => a + b;',
        'function handler(this: Window, a: string, b: string, c: string) {}',
        `class EventsController {
            constructor(
                private readonly events: EventsService,
                private readonly photos: PhotosService,
                private readonly payments: PaymentsService,
                @Inject(CLOCK) private readonly clock: Clock,
            ) {}
        }`,
        `class Clock {
            constructor(@Inject(A) a: A, @Inject(B) b: B, @Inject(C) c: C, @Inject(D) d: D) {}
        }`,
        { code: 'function one(a, b) {}', options: [{ max: 2 }] },
    ],
    invalid: [
        {
            code: 'function register(event, athlete, distance, size) {}',
            errors: [{ messageId: 'tooMany', data: { name: '«register»', count: 4, max: 3 } }],
        },
        { code: 'const run = (a, b, c, d) => a;', errors: [{ messageId: 'tooMany' }] },
        {
            code: 'class Money { constructor(amount: number, currency: string, rate: number, date: Date) {} }',
            errors: [{ messageId: 'tooMany' }],
        },
        {
            code: 'class Mixed { constructor(private readonly a: A, b: B, c: C, d: D) {} }',
            errors: [{ messageId: 'tooMany' }],
        },
    ],
});
