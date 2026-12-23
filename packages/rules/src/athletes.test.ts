import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { checkHealth } from './athlete-health.js';
import { checkAthleteProfile } from './athlete-profile-check.js';
import {
    listRequirements,
    missingForRegistration,
    profileCompletion,
    publicParticipantName,
} from './athlete-requirements.js';
import { formatDuration, parseDuration } from './athlete-sport.js';
import { ageOn, isMinorOn } from './athletes.js';

const now = Date.parse('2026-12-15T15:00:00Z');

describe('ages', () => {
    it('counts the age in Lima on a given day', () => {
        assert.equal(ageOn('2000-12-15', now), 26);
        assert.equal(ageOn('2000-12-16', now), 25);
        // 00:30 UTC on the 16th is still the 15th in Lima.
        assert.equal(ageOn('2000-12-16', '2026-12-16T00:30:00Z'), 25);
        assert.equal(ageOn('no-es-fecha', now), null);
        assert.equal(ageOn(null, now), null);
    });

    it('tells minors apart at 18', () => {
        assert.equal(isMinorOn('2008-12-16', now), true);
        assert.equal(isMinorOn('2008-12-15', now), false);
        assert.equal(isMinorOn(undefined, now), false);
    });
});

describe('athlete profile', () => {
    it('normalizes only the fields sent', () => {
        const { errors, values } = checkAthleteProfile(
            {
                firstName: '  Lucía  ',
                lastName: 'Quispe  Mamani',
                documentType: 'dni',
                documentNumber: '12.345.678',
                phone: '987 654 321',
                region: 'Arequipa',
                shirtSize: 'm',
            },
            { now, kind: 'adult' },
        );

        assert.deepEqual(errors, {});

        assert.deepEqual(values, {
            firstName: 'Lucía',
            lastName: 'Quispe Mamani',
            documentType: 'dni',
            documentNumber: '12345678',
            phone: '+51987654321',
            region: 'Arequipa',
            shirtSize: 'M',
        });
    });

    it('rejects invalid fields with the shared messages', () => {
        const { errors } = checkAthleteProfile(
            {
                firstName: 'L',
                documentType: 'dni',
                documentNumber: '123',
                sex: 'otro',
                region: 'Narnia',
                shirtSize: 'XXXL',
                phone: '123',
            },
            { now, kind: 'adult' },
        );

        assert.deepEqual(Object.keys(errors).sort(), [
            'documentNumber',
            'firstName',
            'phone',
            'region',
            'sex',
            'shirtSize',
        ]);
    });

    it('does not save a null name or birth date as text', () => {
        const { errors, values } = checkAthleteProfile(
            { firstName: null, lastName: null, birthDate: null } as unknown as Parameters<
                typeof checkAthleteProfile
            >[0],
            { now, kind: 'adult' },
        );

        assert.deepEqual(Object.keys(errors).sort(), ['birthDate', 'firstName', 'lastName']);
        assert.deepEqual(values, {});
    });

    it('keeps account holders adult and people in care minor', () => {
        assert.match(
            checkAthleteProfile({ birthDate: '2015-03-02' }, { now, kind: 'adult' }).errors
                .birthDate ?? '',
            /18 años o más/,
        );

        assert.match(
            checkAthleteProfile({ birthDate: '1990-03-02' }, { now, kind: 'minor' }).errors
                .birthDate ?? '',
            /menor de 18/,
        );

        assert.equal(
            checkAthleteProfile({ birthDate: '2015-03-02' }, { now, kind: 'minor' }).values
                .birthDate,
            '2015-03-02',
        );

        assert.ok(
            checkAthleteProfile({ birthDate: '2030-01-01' }, { now, kind: 'minor' }).errors
                .birthDate,
        );
    });

    it('clears optional fields sent empty', () => {
        const { values } = checkAthleteProfile(
            { phone: '', club: ' ', documentType: '', documentNumber: '' },
            { now, kind: 'adult' },
        );

        assert.deepEqual(values, {
            phone: null,
            club: null,
            documentType: null,
            documentNumber: null,
        });
    });

    it('checks disciplines, levels and personal bests', () => {
        const ok = checkAthleteProfile(
            {
                disciplines: [
                    { discipline: 'running', level: 'advanced' },
                    { discipline: 'other', level: 'beginner', name: 'Remo' },
                ],
                personalBests: [
                    {
                        discipline: 'running',
                        distance: '10K',
                        time: '42:10',
                        date: '2026-10-04',
                        eventName: 'Carrera de prueba',
                        url: 'https://www.strava.com/activities/1',
                    },
                ],
            },
            { now, kind: 'adult', newId: () => 'marca-1' },
        );

        assert.deepEqual(ok.errors, {});
        assert.equal(ok.values.personalBests?.[0].seconds, 2530);
        // The assertion above already proved the list is there.
        assert.equal(ok.values.personalBests[0].id, 'marca-1');
        assert.equal(ok.values.disciplines?.[1].name, 'Remo');

        const bad = checkAthleteProfile(
            {
                disciplines: [{ discipline: 'other', level: 'beginner' }],
                personalBests: [
                    { discipline: 'running', distance: '10K', time: '42:10', date: '2027-01-01' },
                ],
            },
            { now, kind: 'adult' },
        );

        assert.deepEqual(Object.keys(bad.errors).sort(), ['disciplines', 'personalBests']);
    });

    it('parses and formats durations', () => {
        assert.equal(parseDuration('1:05:09'), 3909);
        assert.equal(parseDuration('42:10'), 2530);
        assert.equal(parseDuration('1:75:00'), null);
        assert.equal(parseDuration('0:00'), null);
        assert.equal(formatDuration(3909), '1:05:09');
        assert.equal(formatDuration(2530), '42:10');
    });

    it('checks health data apart', () => {
        assert.deepEqual(checkHealth({ bloodType: 'o+', allergies: ' Penicilina ' }), {
            errors: {},
            values: { bloodType: 'O+', allergies: 'Penicilina' },
            empty: false,
        });

        assert.equal(checkHealth({ bloodType: 'Z' }).errors.bloodType !== undefined, true);
        assert.equal(checkHealth({}).empty, true);
    });

    it('lists what is missing to register and how complete it is', () => {
        const partial = {
            firstName: 'Rosa',
            lastName: 'Huamán',
            birthDate: '1974-05-02',
            sex: 'female',
            region: 'Cusco',
        };

        assert.deepEqual(missingForRegistration(partial, { minor: false }), [
            'document',
            'phone',
            'emergency',
        ]);

        assert.deepEqual(
            missingForRegistration(
                { ...partial, documentType: 'dni', documentNumber: '1' },
                { minor: true },
            ),
            ['emergency'],
        );

        assert.equal(
            listRequirements(['document', 'phone', 'emergency']),
            'documento de identidad, celular y contacto de emergencia',
        );

        assert.equal(profileCompletion(partial, { minor: false }), 44);

        assert.equal(
            profileCompletion(
                {
                    ...partial,
                    documentType: 'dni',
                    documentNumber: '1',
                    phone: '+51',
                    disciplines: [1],
                    shirtSize: 'M',
                    emergencyName: 'A',
                    emergencyPhone: '+51',
                },
                { minor: false },
            ),
            100,
        );
    });

    it('shows minors with initials only', () => {
        assert.equal(publicParticipantName('Mateo  Mendoza Ríos', true), 'M. M.');
        assert.equal(publicParticipantName('Lucía Quispe', false), 'Lucía Quispe');
    });
});
