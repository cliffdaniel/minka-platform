import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    categoryRule,
    modalityAgeLabel,
    modalityAgeProblem,
    modalityEligibility,
} from './athlete-eligibility.js';

describe('modality eligibility', () => {
    const eventDate = '2027-01-10T12:00:00Z';
    const kid = { birthDate: '2017-05-02', sex: 'male' };
    const teen = { birthDate: '2011-03-01', sex: 'female' };
    const adult = { birthDate: '1990-01-01', sex: 'female' };

    it('reads age and sex from category names', () => {
        assert.deepEqual(categoryRule('Juvenil 16-19'), { minAge: 16, maxAge: 19 });
        assert.deepEqual(categoryRule('Máster 60+'), { minAge: 60 });
        assert.deepEqual(categoryRule('Sub-12 damas'), { sex: 'female', maxAge: 11 });
        assert.deepEqual(categoryRule('Infantil'), { maxAge: 17 });
        assert.deepEqual(categoryRule('Novel'), {});
        assert.deepEqual(categoryRule('Mayores de 40 varones'), { sex: 'male', minAge: 41 });
        assert.deepEqual(categoryRule('Hasta 10 años'), { maxAge: 10 });
        assert.deepEqual(categoryRule('5-10 km'), {});
    });

    it('reads the ages with «años» next to the number or before «a más»', () => {
        assert.deepEqual(categoryRule('Senior 30 a 39años (running )'), { minAge: 30, maxAge: 39 });
        assert.deepEqual(categoryRule('Senior de 30 a 39 años'), { minAge: 30, maxAge: 39 });
        assert.deepEqual(categoryRule('Master D de 70 años a más'), { minAge: 70 });
        assert.deepEqual(categoryRule('Máster C (60 A MÁS)'), { minAge: 60 });
    });

    it('offers only what fits the age on the day of the event', () => {
        const kids = {
            name: 'Carrera infantil 1K',
            categories: ['Niños 6-9', 'Niños 10-12'],
            includesMinors: true,
            minAge: 6,
            maxAge: 12,
        };

        const tenK = { name: '10K', categories: ['General damas', 'General varones'] };
        const fiveK = { name: '5K', includesMinors: true, minAge: 14 };

        assert.deepEqual(modalityEligibility(kids, eventDate, kid), {
            eligible: true,
            age: 9,
            minor: true,
            categories: ['Niños 6-9'],
        });

        assert.deepEqual(modalityEligibility(kids, eventDate, adult), {
            eligible: false,
            reason: 'too_old',
            age: 37,
        });

        assert.deepEqual(modalityEligibility(tenK, eventDate, teen), {
            eligible: false,
            reason: 'minors_not_allowed',
            age: 15,
        });

        assert.deepEqual(modalityEligibility(tenK, eventDate, adult), {
            eligible: true,
            age: 37,
            minor: false,
            categories: ['General damas'],
        });

        assert.deepEqual(modalityEligibility(fiveK, eventDate, teen), {
            eligible: true,
            age: 15,
            minor: true,
            categories: [],
        });

        assert.deepEqual(modalityEligibility(fiveK, eventDate, kid), {
            eligible: false,
            reason: 'too_young',
            age: 9,
        });

        assert.deepEqual(modalityEligibility(tenK, eventDate, { ...adult, sex: 'undisclosed' }), {
            eligible: false,
            reason: 'no_category',
            age: 37,
        });

        assert.deepEqual(modalityEligibility(tenK, eventDate, { birthDate: null, sex: 'female' }), {
            eligible: false,
            reason: 'missing_birth_date',
            age: null,
        });
    });

    it('uses the modality date when it has its own', () => {
        // Turns 18 on 2027-01-05: the event on the 10th finds him an adult, a modality on the 3rd
        // does not.
        const person = { birthDate: '2009-01-05', sex: 'male' };

        assert.equal(modalityEligibility({ name: '10K' }, eventDate, person).eligible, true);

        assert.equal(
            modalityEligibility({ name: '10K', date: '2027-01-03T12:00:00Z' }, eventDate, person)
                .eligible,
            false,
        );
    });

    it('checks and labels modality ages', () => {
        assert.equal(modalityAgeProblem(6, 12), null);
        assert.equal(modalityAgeProblem(null, undefined), null);
        assert.match(modalityAgeProblem(12, 6) ?? '', /mayor que la máxima/);
        assert.match(modalityAgeProblem(-1, 6) ?? '', /0 a 99/);
        assert.equal(modalityAgeLabel(6, 12), 'De 6 a 12 años');
        assert.equal(modalityAgeLabel(18, null), 'Desde 18 años');
        assert.equal(modalityAgeLabel(undefined, undefined), null);
    });
});
