import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    endOfLimaDay,
    eventEndsAt,
    eventStage,
    isCancelledEvent,
    refuseEventChange,
} from './events.js';
import type { ManagedEvent } from './events.js';

const now = Date.parse('2027-03-01T12:00:00Z');
const owner = { id: 'org-1', role: 'organizer' };
const otherOrganizer = { id: 'org-2', role: 'organizer' };
const admin = { id: 'admin-1', role: 'super_admin' };

const event = (date: string, extra: Partial<ManagedEvent> = {}): ManagedEvent => ({
    date,
    status: 'published',
    organizerId: 'org-1',
    ...extra,
});

describe('event changes', () => {
    it('ends at the latest time among the event and its modalities, with ISO text or Date', () => {
        const withModality = event('2027-03-02T12:00:00Z', {
            modalities: [{ endDate: '2027-03-03T18:00:00.000Z' }],
        });

        assert.equal(eventEndsAt(withModality), Date.parse('2027-03-03T18:00:00Z'));

        assert.equal(
            eventEndsAt({ date: new Date('2027-03-02T12:00:00Z'), endDate: null }),
            Date.parse('2027-03-02T12:00:00Z'),
        );
    });

    it('without published times, ends at the end of its last day in Lima', () => {
        // Stored at 00:00 Lima (05:00 UTC): it lasts until 00:00 Lima of the next day.
        assert.equal(
            eventEndsAt({ date: '2027-05-09T05:00:00.000Z', timeUnknown: true }),
            Date.parse('2027-05-10T05:00:00Z'),
        );

        // A multi-day event: until the end of its last day, not 00:00 of that day.
        assert.equal(
            eventEndsAt({
                date: '2027-09-15T05:00:00.000Z',
                endDate: '2027-09-21T05:00:00.000Z',
                timeUnknown: true,
            }),
            Date.parse('2027-09-22T05:00:00Z'),
        );

        // A real midnight start with a published time keeps its hour.
        assert.equal(
            eventEndsAt({ date: '2027-05-09T05:00:00.000Z', timeUnknown: false }),
            Date.parse('2027-05-09T05:00:00Z'),
        );

        assert.equal(
            endOfLimaDay(Date.parse('2027-05-10T04:59:59Z')),
            Date.parse('2027-05-10T05:00:00Z'),
        );

        assert.equal(
            endOfLimaDay(Date.parse('2027-05-10T05:00:00Z')),
            Date.parse('2027-05-11T05:00:00Z'),
        );
    });

    it('keeps an event without published times in progress on race morning', () => {
        const raceDay = event('2027-05-09T05:00:00.000Z', { timeUnknown: true });

        assert.equal(eventStage(raceDay, Date.parse('2027-05-09T13:00:00Z')), 'published');
        assert.equal(eventStage(raceDay, Date.parse('2027-05-10T05:00:00Z')), 'finished');
    });

    it('lets the owner and the super admin change an event, but no other organizer', () => {
        const upcoming = event('2027-03-02T12:00:00Z');

        assert.equal(
            refuseEventChange({ event: upcoming, manager: owner, change: 'edit', now }),
            null,
        );

        assert.equal(
            refuseEventChange({ event: upcoming, manager: admin, change: 'edit', now }),
            null,
        );

        assert.equal(
            refuseEventChange({ event: upcoming, manager: otherOrganizer, change: 'cancel', now }),
            'forbidden',
        );

        assert.equal(
            refuseEventChange({ event: null, manager: admin, change: 'cancel', now }),
            'not_found',
        );
    });

    it('edits only before the start and cancels only before the end', () => {
        const running = event('2027-03-01T08:00:00Z', { endDate: '2027-03-01T18:00:00Z' });

        assert.equal(
            refuseEventChange({ event: running, manager: owner, change: 'edit', now }),
            'started',
        );

        assert.equal(
            refuseEventChange({ event: running, manager: owner, change: 'cancel', now }),
            null,
        );

        assert.equal(
            refuseEventChange({
                event: event('2027-02-27T08:00:00Z'),
                manager: owner,
                change: 'cancel',
                now,
            }),
            'finished',
        );

        assert.equal(
            refuseEventChange({
                event: event('2027-03-05T08:00:00Z', { status: 'completed' }),
                manager: owner,
                change: 'cancel',
                now,
            }),
            'finished',
        );
    });

    it('never changes a cancelled event', () => {
        const cancelled = event('2027-03-02T12:00:00Z', { status: 'cancelled' });

        assert.equal(isCancelledEvent(cancelled), true);

        assert.equal(
            refuseEventChange({ event: cancelled, manager: admin, change: 'edit', now }),
            'cancelled',
        );

        assert.equal(
            refuseEventChange({ event: cancelled, manager: owner, change: 'cancel', now }),
            'cancelled',
        );
    });
});

describe('publishing and unpublishing', () => {
    it('publishes only a draft that has not started, and only for its owner or the super admin', () => {
        const draft = event('2027-03-02T12:00:00Z', { status: 'draft' });

        assert.equal(
            refuseEventChange({ event: draft, manager: owner, change: 'publish', now }),
            null,
        );

        assert.equal(
            refuseEventChange({ event: draft, manager: admin, change: 'publish', now }),
            null,
        );

        assert.equal(
            refuseEventChange({ event: draft, manager: otherOrganizer, change: 'publish', now }),
            'forbidden',
        );

        assert.equal(
            refuseEventChange({
                event: event('2027-03-02T12:00:00Z'),
                manager: owner,
                change: 'publish',
                now,
            }),
            'published',
        );

        assert.equal(
            refuseEventChange({
                event: event('2027-02-27T08:00:00Z', { status: 'draft' }),
                manager: owner,
                change: 'publish',
                now,
            }),
            'started',
        );
    });

    it('unpublishes a published event before it starts, and never a draft', () => {
        const running = event('2027-03-01T08:00:00Z', { endDate: '2027-03-01T18:00:00Z' });

        assert.equal(
            refuseEventChange({
                event: event('2027-03-02T12:00:00Z'),
                manager: owner,
                change: 'unpublish',
                now,
            }),
            null,
        );

        // Not once started: it would go back to draft and could be edited.
        assert.equal(
            refuseEventChange({ event: running, manager: owner, change: 'unpublish', now }),
            'started',
        );

        assert.equal(
            refuseEventChange({
                event: event('2027-02-27T08:00:00Z'),
                manager: owner,
                change: 'unpublish',
                now,
            }),
            'finished',
        );

        assert.equal(
            refuseEventChange({
                event: event('2027-03-02T12:00:00Z', { status: 'draft' }),
                manager: owner,
                change: 'unpublish',
                now,
            }),
            'draft',
        );

        assert.equal(
            refuseEventChange({
                event: running,
                manager: otherOrganizer,
                change: 'unpublish',
                now,
            }),
            'forbidden',
        );

        // A draft with a past date can be cancelled.
        assert.equal(
            refuseEventChange({
                event: event('2027-02-01T08:00:00Z', { status: 'draft' }),
                manager: owner,
                change: 'cancel',
                now,
            }),
            null,
        );
    });

    it('edits a draft even if its date already passed, so it can get new dates', () => {
        assert.equal(
            refuseEventChange({
                event: event('2027-02-27T08:00:00Z', { status: 'draft' }),
                manager: owner,
                change: 'edit',
                now,
            }),
            null,
        );

        assert.equal(
            refuseEventChange({
                event: event('2027-02-27T08:00:00Z', { status: 'draft' }),
                manager: otherOrganizer,
                change: 'edit',
                now,
            }),
            'forbidden',
        );
    });

    it('names the stage of each event', () => {
        assert.equal(eventStage(event('2027-03-02T12:00:00Z', { status: 'draft' }), now), 'draft');
        assert.equal(eventStage(event('2027-03-02T12:00:00Z'), now), 'published');
        assert.equal(eventStage(event('2027-02-27T08:00:00Z'), now), 'finished');

        assert.equal(
            eventStage(event('2027-03-05T08:00:00Z', { status: 'completed' }), now),
            'finished',
        );

        assert.equal(
            eventStage(event('2027-02-27T08:00:00Z', { status: 'cancelled' }), now),
            'cancelled',
        );
    });
});
