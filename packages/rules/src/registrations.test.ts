import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { checkParticipant, normalizeDocument, normalizePhone } from './participants.js';
import {
    externalRegistrationMessage,
    formatSoles,
    modalitySalesProblem,
    readModalitySales,
    registersExternally,
    registrationClosedMessages,
    registrationClosedReason,
    spotsLeft,
    summarizeRegistrations,
} from './registrations.js';

const now = Date.parse('2027-03-01T12:00:00Z');
const event = { status: 'published', date: '2027-04-01T12:00:00Z' };

describe('modality sales', () => {
    it('formats the price', () => {
        assert.equal(formatSoles(undefined), 'Consultar con el organizador');
        assert.equal(formatSoles(0), 'Gratis');
        assert.equal(formatSoles(80.5), 'S/ 80.50');
    });

    it('checks price, capacity and deadline', () => {
        assert.equal(
            modalitySalesProblem(
                {
                    name: '10K',
                    price: 80,
                    capacity: 200,
                    registrationDeadline: '2027-03-30T12:00:00Z',
                },
                event.date,
            ),
            null,
        );

        assert.match(
            modalitySalesProblem({ name: '10K', price: -1 }, event.date) ?? '',
            /entre S\/ 0/,
        );

        assert.match(
            modalitySalesProblem({ name: '10K', price: 10.123 }, event.date) ?? '',
            /dos decimales/,
        );

        // Common prices that floating point does not multiply by 100 exactly.
        for (const price of [19.99, 4.35, 0.29, 0.07, 80.15, 1.13]) {
            assert.equal(modalitySalesProblem({ name: '10K', price }, event.date), null);
        }

        assert.match(
            modalitySalesProblem(
                { name: '10K', registrationDeadline: '2027-03-30T12:00:00Z', date: 'no es fecha' },
                'tampoco',
            ) ?? '',
            /no es válida/,
        );

        assert.match(modalitySalesProblem({ name: '10K', capacity: 0 }, event.date) ?? '', /cupo/);

        assert.match(
            modalitySalesProblem(
                { name: '10K', registrationDeadline: '2027-04-02T12:00:00Z' },
                event.date,
            ) ?? '',
            /antes de su inicio/,
        );
    });

    it('opens registration only with a price, before the deadline and with spots left', () => {
        const modality = { price: 50, capacity: 2 };

        assert.equal(registrationClosedReason({ event, modality, taken: 1, now }), null);
        assert.equal(registrationClosedReason({ event, modality, taken: 2, now }), 'full');

        assert.equal(
            registrationClosedReason({ event, modality: { capacity: 2 }, taken: 0, now }),
            'no_price',
        );

        assert.equal(
            registrationClosedReason({
                event,
                modality: { price: 0, registrationDeadline: '2027-02-28T12:00:00Z' },
                taken: 0,
                now,
            }),
            'closed',
        );

        assert.equal(
            registrationClosedReason({
                event: { ...event, date: '2027-02-28T12:00:00Z' },
                modality: { price: 0 },
                taken: 0,
                now,
            }),
            'closed',
        );

        assert.equal(
            registrationClosedReason({
                event: { ...event, status: 'draft' },
                modality,
                taken: 0,
                now,
            }),
            'not_open',
        );

        // An event that registers on its official site is closed in Runkay whatever its
        // modalities say.
        assert.equal(
            registrationClosedReason({
                event: { ...event, externalRegistration: true },
                modality,
                taken: 0,
                now,
            }),
            'external',
        );

        assert.equal(
            registrationClosedReason({
                event: { ...event, externalRegistration: true, status: 'draft' },
                modality: {},
                taken: 0,
                now,
            }),
            'external',
        );

        assert.equal(
            registrationClosedReason({
                event: { ...event, externalRegistration: false },
                modality,
                taken: 1,
                now,
            }),
            null,
        );

        assert.equal(spotsLeft(null, 5), null);
        assert.equal(spotsLeft(3, 5), 0);
    });
});

describe('participant', () => {
    const valid = {
        fullName: '  Ana   Quispe ',
        documentType: 'dni',
        documentNumber: '12.345.678',
        phone: '987 654 321',
        birthDate: '1990-05-14',
        emergencyContactName: 'Luis Quispe',
        emergencyContactPhone: '+56 9 1234 5678',
    };

    it('normalizes documents and phones', () => {
        assert.equal(normalizeDocument('dni', '1234567'), null);
        assert.equal(normalizeDocument('passport', 'ab-123456'), 'AB123456');
        assert.equal(normalizePhone('+51 987 654 321'), '+51987654321');
        assert.equal(normalizePhone('+56912345678'), '+56912345678');
        assert.equal(normalizePhone('12345'), null);
    });

    it('returns clean values and an error per wrong field', () => {
        const ok = checkParticipant(valid, now);

        assert.deepEqual(ok.errors, {});
        assert.equal(ok.values.fullName, 'Ana Quispe');
        assert.equal(ok.values.documentNumber, '12345678');
        assert.equal(ok.values.emergencyContactPhone, '+56912345678');

        assert.ok(
            checkParticipant({ ...valid, documentType: 'constructor' }, now).errors.documentType,
        );

        const wrong = checkParticipant(
            {
                ...valid,
                documentType: 'otro',
                phone: '1',
                birthDate: '2030-01-01',
                emergencyContactName: '',
            },
            now,
        );

        assert.deepEqual(Object.keys(wrong.errors).sort(), [
            'birthDate',
            'documentType',
            'emergencyContactName',
            'phone',
        ]);

        assert.ok(checkParticipant({ ...valid, birthDate: '1990-02-30' }, now).errors.birthDate);
    });
});

describe('summarizeRegistrations', () => {
    it('counts active registrations and sums confirmed income in cents', () => {
        assert.deepEqual(
            summarizeRegistrations([
                { status: 'confirmed', amount: 0.1 },
                { status: 'confirmed', amount: 0.2 },
                { status: 'pending', amount: 80 },
                { status: 'cancelled', amount: 80 },
            ]),
            { registered: 3, confirmed: 2, pending: 1, confirmedIncome: 0.3 },
        );
    });
});

describe('readModalitySales', () => {
    it('reads price, capacity and deadline from the form', () => {
        assert.deepEqual(
            readModalitySales(
                {
                    price: '80,50',
                    capacity: '200',
                    deadlineDay: '2027-03-30',
                    deadlineTime: '23:59',
                },
                '21K',
            ),
            {
                price: 80.5,
                capacity: 200,
                registrationDeadline: '2027-03-30T23:59:00-05:00',
            },
        );

        assert.deepEqual(
            readModalitySales(
                { price: '', capacity: '', deadlineDay: '', deadlineTime: '' },
                '21K',
            ),
            {},
        );

        assert.deepEqual(
            readModalitySales(
                { price: '0', capacity: '', deadlineDay: '', deadlineTime: '' },
                '21K',
            ),
            { price: 0 },
        );

        assert.match(
            (
                readModalitySales(
                    { price: 'gratis', capacity: '', deadlineDay: '', deadlineTime: '' },
                    '21K',
                ) as { error: string }
            ).error,
            /precio de «21K»/,
        );

        assert.match(
            (
                readModalitySales(
                    { price: '', capacity: '', deadlineDay: '2027-03-30', deadlineTime: '' },
                    '21K',
                ) as { error: string }
            ).error,
            /fecha y la hora/,
        );
    });
});

describe('external registration', () => {
    it('flags only events that say so', () => {
        assert.equal(registersExternally({ externalRegistration: true }), true);
        assert.equal(registersExternally({ externalRegistration: false }), false);
        assert.equal(registersExternally({ externalRegistration: null }), false);
        assert.equal(registersExternally({}), false);
    });

    it('explains in Spanish where to register', () => {
        assert.equal(registrationClosedMessages.external, externalRegistrationMessage);
        assert.match(externalRegistrationMessage, /web oficial del organizador/);
    });
});
