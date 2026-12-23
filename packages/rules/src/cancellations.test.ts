import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    athleteCancellationClosed,
    cancellationDeadlineProblem,
    cancellationLimit,
} from './cancellations.js';

const eventDate = '2026-12-23T07:00:00-05:00';
const now = Date.parse('2026-12-16T12:00:00-05:00');

describe('athlete cancellation', () => {
    it('is closed when the organizer does not allow it', () => {
        assert.equal(
            athleteCancellationClosed(
                { allowsCancellation: false, cancellationDeadline: null, eventDate },
                now,
            ),
            'not_allowed',
        );
    });

    it('runs until the deadline or, without one, until the start', () => {
        assert.equal(
            athleteCancellationClosed(
                { allowsCancellation: true, cancellationDeadline: null, eventDate },
                now,
            ),
            null,
        );

        assert.equal(
            athleteCancellationClosed(
                {
                    allowsCancellation: true,
                    cancellationDeadline: '2026-12-20T23:59:00-05:00',
                    eventDate,
                },
                now,
            ),
            null,
        );

        assert.equal(
            athleteCancellationClosed(
                {
                    allowsCancellation: true,
                    cancellationDeadline: '2026-12-15T23:59:00-05:00',
                    eventDate,
                },
                now,
            ),
            'deadline_passed',
        );

        assert.equal(
            athleteCancellationClosed(
                { allowsCancellation: true, cancellationDeadline: null, eventDate },
                Date.parse(eventDate),
            ),
            'deadline_passed',
        );
    });

    it('never lets the deadline go past the start', () => {
        assert.equal(
            cancellationLimit({
                allowsCancellation: true,
                cancellationDeadline: '2026-12-30T00:00:00Z',
                eventDate,
            }),
            Date.parse(eventDate),
        );
    });

    it('checks the deadline the organizer writes', () => {
        assert.equal(cancellationDeadlineProblem(null, eventDate), null);
        assert.equal(cancellationDeadlineProblem('2026-12-20T23:59:00-05:00', eventDate), null);

        assert.match(
            cancellationDeadlineProblem('2026-12-24T00:00:00-05:00', eventDate) ?? '',
            /antes de que empiece/,
        );

        assert.match(
            cancellationDeadlineProblem('mañana', eventDate) ?? '',
            /fecha y hora válidas/,
        );
    });
});
