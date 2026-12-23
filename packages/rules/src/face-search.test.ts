import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    adultSelfieNotice,
    adultSelfiePanelMessage,
    categoryLooksMinor,
    checkPhotoRemoval,
    DEFAULT_FACE_RETENTION_DAYS,
    FACE_SEARCH_CONSENT_VERSION,
    faceDataDeleteAt,
    faceImagesPerPhoto,
    faceSearchConsentProblem,
    faceSearchPanelMessages,
    faceSearchSettingProblems,
    faceSearchSettings,
    faceSearchStatus,
    isAdultFace,
    modalitiesIncludeMinors,
} from './index.js';

describe('face search settings', () => {
    it('uses the defaults and reads valid values from the environment', () => {
        assert.deepEqual(faceSearchSettings({}), {
            retentionDays: 90,
            hourlyLimit: 5,
            threshold: 90,
            maxResults: 50,
            adultMinAge: 21,
        });

        assert.equal(faceSearchSettings({ RUNKAY_ADULT_SELFIE_MIN_AGE: '25' }).adultMinAge, 25);

        assert.equal(
            faceSearchSettings({
                RUNKAY_FACE_RETENTION_DAYS: '30',
                RUNKAY_FACE_MATCH_THRESHOLD: '95.5',
            }).retentionDays,
            30,
        );

        assert.equal(faceSearchSettings({ RUNKAY_FACE_MATCH_THRESHOLD: '95.5' }).threshold, 95.5);
    });

    it('falls back on invalid values and reports them', () => {
        const env = {
            RUNKAY_FACE_RETENTION_DAYS: '0',
            RUNKAY_FACE_MATCH_THRESHOLD: '50',
            RUNKAY_FACE_SEARCH_HOURLY_LIMIT: '2.5',
        };

        assert.equal(faceSearchSettings(env).retentionDays, DEFAULT_FACE_RETENTION_DAYS);

        assert.deepEqual(
            faceSearchSettingProblems(env).map((line) => line.split(':')[0]),
            [
                'RUNKAY_FACE_RETENTION_DAYS',
                'RUNKAY_FACE_SEARCH_HOURLY_LIMIT',
                'RUNKAY_FACE_MATCH_THRESHOLD',
            ],
        );

        assert.deepEqual(faceSearchSettingProblems({}), []);
    });

    it('accepts an adult selfie minimum age only as a whole number from 18 to 99', () => {
        for (const raw of ['17', '100', '20.5', 'veinte']) {
            assert.equal(faceSearchSettings({ RUNKAY_ADULT_SELFIE_MIN_AGE: raw }).adultMinAge, 21);

            assert.deepEqual(
                faceSearchSettingProblems({ RUNKAY_ADULT_SELFIE_MIN_AGE: raw }).map(
                    (line) => line.split(':')[0],
                ),
                ['RUNKAY_ADULT_SELFIE_MIN_AGE'],
            );
        }

        assert.equal(faceSearchSettings({ RUNKAY_ADULT_SELFIE_MIN_AGE: '18' }).adultMinAge, 18);
    });
});

describe('adult-only selfie search', () => {
    it('counts a face as an adult only when its estimated range starts at the minimum age', () => {
        assert.equal(isAdultFace(21, 21), true);
        assert.equal(isAdultFace(35, 21), true);
        assert.equal(isAdultFace(20, 21), false);
        assert.equal(isAdultFace(18, 21), false);
        assert.equal(isAdultFace(null, 21), false);
        assert.equal(isAdultFace(undefined, 21), false);
        assert.equal(isAdultFace(Number.NaN, 21), false);
    });

    it('uses two images per photo in an adult-only album and one otherwise', () => {
        assert.equal(faceImagesPerPhoto(true), 2);
        assert.equal(faceImagesPerPhoto(false), 1);
    });

    it('explains the minimum age in the panel and public notices', () => {
        assert.match(adultSelfiePanelMessage(21), /21 años o más/);
        assert.match(adultSelfiePanelMessage(21), /niños nunca se indexan/);
        assert.match(adultSelfieNotice(25), /25 años o más/);
        assert.match(adultSelfieNotice(25), /un niño a tu lado/);
    });
});

describe('face search status', () => {
    const deleteAt = faceDataDeleteAt(
        { date: '2027-03-01T12:00:00Z', endDate: '2027-03-01T18:00:00Z' },
        90,
    );

    const base = {
        enabled: true,
        minors: false,
        deleteAt,
        providerReady: true,
        now: new Date('2027-03-02T00:00:00Z'),
    };

    it('counts the retention from the end of the event', () => {
        assert.equal(deleteAt.toISOString(), '2027-05-30T18:00:00.000Z');

        assert.equal(
            faceDataDeleteAt({ date: '2027-03-01T12:00:00Z' }, 1).toISOString(),
            '2027-03-02T12:00:00.000Z',
        );

        const lastModality = {
            date: '2027-03-01T12:00:00Z',
            endDate: null,
            modalities: [{ date: '2027-03-05T07:00:00Z', endDate: null }],
        };

        assert.equal(faceDataDeleteAt(lastModality, 1).toISOString(), '2027-03-06T07:00:00.000Z');

        assert.equal(
            faceDataDeleteAt({ date: '2027-03-01T12:00:00Z', endDate: '' }, 1).toISOString(),
            '2027-03-02T12:00:00.000Z',
        );
    });

    it('is on only when enabled, without minors, in time and with a provider', () => {
        assert.equal(faceSearchStatus(base), 'on');
        assert.equal(faceSearchStatus({ ...base, enabled: false }), 'off');
        assert.equal(faceSearchStatus({ ...base, minors: true }), 'minors');
        assert.equal(faceSearchStatus({ ...base, enabled: false, minors: true }), 'minors');
        assert.equal(faceSearchStatus({ ...base, now: deleteAt }), 'expired');
        assert.equal(faceSearchStatus({ ...base, providerReady: false }), 'unavailable');
    });

    it('lets an event with minors on only for an adult-only album', () => {
        assert.equal(faceSearchStatus({ ...base, minors: true, adultsOnly: true }), 'on');
        assert.equal(faceSearchStatus({ ...base, minors: true, adultsOnly: false }), 'minors');

        assert.equal(
            faceSearchStatus({ ...base, minors: true, adultsOnly: true, enabled: false }),
            'off',
        );

        assert.equal(
            faceSearchStatus({ ...base, minors: true, adultsOnly: true, now: deleteAt }),
            'expired',
        );

        assert.equal(
            faceSearchStatus({ ...base, minors: true, adultsOnly: true, providerReady: false }),
            'unavailable',
        );

        assert.equal(faceSearchStatus({ ...base, adultsOnly: true }), 'on');
    });

    it('requires the current consent', () => {
        assert.equal(faceSearchConsentProblem(undefined), 'missing');
        assert.equal(faceSearchConsentProblem('2020-01-01'), 'outdated');
        assert.equal(faceSearchConsentProblem(FACE_SEARCH_CONSENT_VERSION), null);
    });
});

describe('minors', () => {
    it('spots categories for minors, blocking when in doubt', () => {
        for (const category of [
            'Juvenil',
            'Infantiles',
            'Sub-16',
            'U18',
            'sub 18',
            'Niños',
            'Kids run',
            'Junior',
            'Menores de 15',
            '14 a 17 años',
            '12-17',
            '15 años',
            'Escolar',
            'Cadetes',
            'Sub-20',
            'U20',
            'Sub 23',
            'Hasta 20 años',
        ]) {
            assert.equal(categoryLooksMinor(category), true, category);
        }
    });

    it('leaves adult categories and distances alone', () => {
        for (const category of [
            'General',
            'Máster',
            'Master 40-49',
            '18-29',
            '18 a 29 años',
            'Sub-25',
            'Hasta 21 km',
            '10K',
            '5-10 km',
            'Elite',
            'Damas',
            'Varones 30 años',
        ]) {
            assert.equal(categoryLooksMinor(category), false, category);
        }
    });

    it('trusts the organizer checkbox or the category text', () => {
        assert.equal(modalitiesIncludeMinors([{ categories: ['General'] }]), false);

        assert.equal(
            modalitiesIncludeMinors([{ categories: ['General'], includesMinors: true }]),
            true,
        );

        assert.equal(
            modalitiesIncludeMinors([{ categories: ['General'] }, { categories: ['Juvenil'] }]),
            true,
        );

        assert.equal(modalitiesIncludeMinors([{ name: 'Carrera kids', categories: [] }]), true);
        assert.equal(modalitiesIncludeMinors([]), false);
    });
});

describe('panel messages', () => {
    it('tells the album owner why selfie search is blocked and that bib search still works', () => {
        assert.match(faceSearchPanelMessages.minors, /menores de edad/);
        assert.match(faceSearchPanelMessages.minors, /dorsal/);
    });
});

describe('photo removal requests', () => {
    it('checks the email and a real reason', () => {
        assert.deepEqual(
            checkPhotoRemoval({
                email: ' Ana@Example.com ',
                reason: '  Soy yo y no quiero   que se publique. ',
            }),
            {
                errors: {},
                values: { email: 'ana@example.com', reason: 'Soy yo y no quiero que se publique.' },
            },
        );

        assert.deepEqual(Object.keys(checkPhotoRemoval({ email: 'x', reason: 'corto' }).errors), [
            'email',
            'reason',
        ]);
    });
});
