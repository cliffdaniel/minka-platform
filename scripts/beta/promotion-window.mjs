#!/usr/bin/env node
/**
 * Exits 1 inside the demo freeze: from Friday, December 18, 2026 at 18:00 Lima time until Sunday the
 * 20th at 00:00 nothing is promoted, unless the owner asked in chat (RUNKAY_PROMOTE_OWNER_OK=1).
 */
const FREEZE_START = Date.parse('2026-12-18T18:00:00-05:00');
const FREEZE_END = Date.parse('2026-12-20T00:00:00-05:00');

export const insideFreeze = (now = Date.now()) => now >= FREEZE_START && now < FREEZE_END;

if (import.meta.url === `file://${process.argv[1]}`) {
    if (insideFreeze() && process.env.RUNKAY_PROMOTE_OWNER_OK !== '1') {
        console.error(
            'Demo freeze (Fri Dec 18 18:00 to Sun Dec 20, Lima): no promotion without the owner asking in chat.',
        );

        process.exit(1);
    }

    console.log('Promotion window open.');
}
