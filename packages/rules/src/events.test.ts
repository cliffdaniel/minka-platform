import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { eventEndsAt, eventFormValues, isCancelledEvent, refuseEventChange } from './events';
import type { ManagedEvent } from './events';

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
        const withModality = event('2027-03-02T12:00:00Z', { modalities: [{ endDate: '2027-03-03T18:00:00.000Z' }] });
        assert.equal(eventEndsAt(withModality), Date.parse('2027-03-03T18:00:00Z'));
        assert.equal(eventEndsAt({ date: new Date('2027-03-02T12:00:00Z'), endDate: null }), Date.parse('2027-03-02T12:00:00Z'));
    });

    it('lets the owner and the super admin change an event, but no other organizer', () => {
        const upcoming = event('2027-03-02T12:00:00Z');
        assert.equal(refuseEventChange(upcoming, owner, 'edit', now), null);
        assert.equal(refuseEventChange(upcoming, admin, 'edit', now), null);
        assert.equal(refuseEventChange(upcoming, otherOrganizer, 'cancel', now), 'forbidden');
        assert.equal(refuseEventChange(null, admin, 'cancel', now), 'not_found');
    });

    it('edits only before the start and cancels only before the end', () => {
        const running = event('2027-03-01T08:00:00Z', { endDate: '2027-03-01T18:00:00Z' });
        assert.equal(refuseEventChange(running, owner, 'edit', now), 'started');
        assert.equal(refuseEventChange(running, owner, 'cancel', now), null);
        assert.equal(refuseEventChange(event('2027-02-27T08:00:00Z'), owner, 'cancel', now), 'finished');
        assert.equal(refuseEventChange(event('2027-03-05T08:00:00Z', { status: 'completed' }), owner, 'cancel', now), 'finished');
    });

    it('never changes a cancelled event', () => {
        const cancelled = event('2027-03-02T12:00:00Z', { status: 'cancelled' });
        assert.equal(isCancelledEvent(cancelled), true);
        assert.equal(refuseEventChange(cancelled, admin, 'edit', now), 'cancelled');
        assert.equal(refuseEventChange(cancelled, owner, 'cancel', now), 'cancelled');
    });
});

describe('eventFormValues', () => {
    it('fills the edit form with the dates in Peru time, even across midnight', () => {
        const values = eventFormValues({
            title: 'Gran fondo',
            sport: 'cycling',
            date: '2027-06-15T04:30:00.000Z',
            endDate: '2027-06-15T20:00:00.000Z',
            modalities: [{ name: '120K', categories: ['Élite', 'Master'], date: '2027-06-15T11:00:00.000Z' }, { name: '60K', categories: [] }],
        });
        assert.deepEqual(values.times, { startDay: '2027-06-14', startTime: '23:30', endDay: '2027-06-15', endTime: '15:00' });
        assert.equal(values.modalities[0].categories, 'Élite, Master');
        assert.equal(values.modalities[0].startTime, '06:00');
        assert.equal(values.modalities[1].startDay, '');
        assert.equal(values.city, '');
    });
});
