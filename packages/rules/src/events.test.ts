import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
    canDuplicateEvent,
    duplicateEventValues,
    endOfLimaDay,
    eventEndsAt,
    eventFormValues,
    eventStage,
    isCancelledEvent,
    refuseEventChange,
} from './events';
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
        assert.equal(refuseEventChange(upcoming, owner, 'edit', now), null);
        assert.equal(refuseEventChange(upcoming, admin, 'edit', now), null);
        assert.equal(refuseEventChange(upcoming, otherOrganizer, 'cancel', now), 'forbidden');
        assert.equal(refuseEventChange(null, admin, 'cancel', now), 'not_found');
    });

    it('edits only before the start and cancels only before the end', () => {
        const running = event('2027-03-01T08:00:00Z', { endDate: '2027-03-01T18:00:00Z' });
        assert.equal(refuseEventChange(running, owner, 'edit', now), 'started');
        assert.equal(refuseEventChange(running, owner, 'cancel', now), null);
        assert.equal(
            refuseEventChange(event('2027-02-27T08:00:00Z'), owner, 'cancel', now),
            'finished',
        );
        assert.equal(
            refuseEventChange(
                event('2027-03-05T08:00:00Z', { status: 'completed' }),
                owner,
                'cancel',
                now,
            ),
            'finished',
        );
    });

    it('never changes a cancelled event', () => {
        const cancelled = event('2027-03-02T12:00:00Z', { status: 'cancelled' });
        assert.equal(isCancelledEvent(cancelled), true);
        assert.equal(refuseEventChange(cancelled, admin, 'edit', now), 'cancelled');
        assert.equal(refuseEventChange(cancelled, owner, 'cancel', now), 'cancelled');
    });
});

describe('publishing and unpublishing', () => {
    it('publishes only a draft that has not started, and only for its owner or the super admin', () => {
        const draft = event('2027-03-02T12:00:00Z', { status: 'draft' });
        assert.equal(refuseEventChange(draft, owner, 'publish', now), null);
        assert.equal(refuseEventChange(draft, admin, 'publish', now), null);
        assert.equal(refuseEventChange(draft, otherOrganizer, 'publish', now), 'forbidden');
        assert.equal(
            refuseEventChange(event('2027-03-02T12:00:00Z'), owner, 'publish', now),
            'published',
        );
        assert.equal(
            refuseEventChange(
                event('2027-02-27T08:00:00Z', { status: 'draft' }),
                owner,
                'publish',
                now,
            ),
            'started',
        );
    });

    it('unpublishes a published event before it starts, and never a draft', () => {
        const running = event('2027-03-01T08:00:00Z', { endDate: '2027-03-01T18:00:00Z' });
        assert.equal(
            refuseEventChange(event('2027-03-02T12:00:00Z'), owner, 'unpublish', now),
            null,
        );
        // Ya empezado no: volvería a borrador y se podría editar.
        assert.equal(refuseEventChange(running, owner, 'unpublish', now), 'started');
        assert.equal(
            refuseEventChange(event('2027-02-27T08:00:00Z'), owner, 'unpublish', now),
            'finished',
        );
        assert.equal(
            refuseEventChange(
                event('2027-03-02T12:00:00Z', { status: 'draft' }),
                owner,
                'unpublish',
                now,
            ),
            'draft',
        );
        assert.equal(refuseEventChange(running, otherOrganizer, 'unpublish', now), 'forbidden');
        // Un borrador con fecha pasada se puede cancelar.
        assert.equal(
            refuseEventChange(
                event('2027-02-01T08:00:00Z', { status: 'draft' }),
                owner,
                'cancel',
                now,
            ),
            null,
        );
    });

    it('edits a draft even if its date already passed, so it can get new dates', () => {
        assert.equal(
            refuseEventChange(
                event('2027-02-27T08:00:00Z', { status: 'draft' }),
                owner,
                'edit',
                now,
            ),
            null,
        );
        assert.equal(
            refuseEventChange(
                event('2027-02-27T08:00:00Z', { status: 'draft' }),
                otherOrganizer,
                'edit',
                now,
            ),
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

describe('duplicateEventValues', () => {
    it('lets only the owner or the super admin duplicate, in any stage', () => {
        assert.equal(canDuplicateEvent({ organizerId: 'org-1' }, owner), true);
        assert.equal(canDuplicateEvent({ organizerId: 'org-1' }, admin), true);
        assert.equal(canDuplicateEvent({ organizerId: 'org-1' }, otherOrganizer), false);
        assert.equal(
            canDuplicateEvent({ organizerId: 'org-1' }, { id: 'org-1', role: 'athlete' }),
            false,
        );
    });

    it('copies the event and its modalities without any date', () => {
        const values = duplicateEventValues({
            title: 'Gran fondo',
            sport: 'cycling',
            date: '2027-06-15T04:30:00.000Z',
            endDate: '2027-06-15T20:00:00.000Z',
            city: 'Cusco',
            location: 'Plaza de Armas',
            modalities: [
                {
                    name: '120K',
                    categories: ['Élite'],
                    date: '2027-06-15T11:00:00.000Z',
                    garminUrl: 'https://connect.garmin.com/modern/course/1',
                },
            ],
        });
        assert.equal(values.title, 'Gran fondo');
        assert.equal(values.city, 'Cusco');
        assert.deepEqual(values.times, { startDay: '', startTime: '', endDay: '', endTime: '' });
        assert.equal(values.modalities[0].name, '120K');
        assert.equal(values.modalities[0].categories, 'Élite');
        assert.equal(values.modalities[0].garminUrl, 'https://connect.garmin.com/modern/course/1');
        assert.equal(values.modalities[0].includesMinors, false);
        assert.equal(values.modalities[0].startDay, '');
        assert.equal(values.modalities[0].startTime, '');
        assert.equal(values.modalities[0].id, '');
    });

    it('keeps the modality id, price, capacity and deadline when editing', () => {
        const values = eventFormValues({
            title: 'Trail',
            sport: 'trail',
            date: '2027-06-15T12:00:00.000Z',
            modalities: [
                {
                    id: 'm-1',
                    name: '21K',
                    categories: [],
                    price: 80.5,
                    capacity: 200,
                    registrationDeadline: '2027-06-10T04:59:00.000Z',
                },
            ],
        });
        assert.deepEqual(
            {
                id: values.modalities[0].id,
                price: values.modalities[0].price,
                capacity: values.modalities[0].capacity,
                day: values.modalities[0].deadlineDay,
                time: values.modalities[0].deadlineTime,
            },
            { id: 'm-1', price: '80.5', capacity: '200', day: '2027-06-09', time: '23:59' },
        );
    });
});

describe('eventFormValues', () => {
    it('fills the edit form with the dates in Peru time, even across midnight', () => {
        const values = eventFormValues({
            title: 'Gran fondo',
            sport: 'cycling',
            date: '2027-06-15T04:30:00.000Z',
            endDate: '2027-06-15T20:00:00.000Z',
            modalities: [
                { name: '120K', categories: ['Élite', 'Master'], date: '2027-06-15T11:00:00.000Z' },
                { name: '60K', categories: [] },
            ],
        });
        assert.deepEqual(values.times, {
            startDay: '2027-06-14',
            startTime: '23:30',
            endDay: '2027-06-15',
            endTime: '15:00',
        });
        assert.equal(values.modalities[0].categories, 'Élite, Master');
        assert.equal(values.modalities[0].startTime, '06:00');
        assert.equal(values.modalities[1].startDay, '');
        assert.equal(values.city, '');
    });
});
