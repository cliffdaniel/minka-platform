import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { canDuplicateEvent, duplicateEventValues, eventFormValues } from './events.js';

const owner = { id: 'org-1', role: 'organizer' };
const otherOrganizer = { id: 'org-2', role: 'organizer' };
const admin = { id: 'admin-1', role: 'super_admin' };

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
