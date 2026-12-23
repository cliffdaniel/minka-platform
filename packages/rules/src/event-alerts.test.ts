import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    checkEventAlertSettings,
    EVENT_ALERT_CONSENT_REQUIRED,
    EVENT_ALERT_CONSENT_TEXT,
    EVENT_ALERT_CONSENT_VERSION,
    EVENT_ALERT_DISCIPLINE_REQUIRED,
    EVENT_ALERT_DISCIPLINE_UNKNOWN,
    EVENT_ALERT_DISCIPLINES,
    EVENT_ALERT_MAX_REGIONS,
    EVENT_ALERT_REGION_UNKNOWN,
    EVENT_ALERT_TOO_MANY_REGIONS,
    eventAlertBlock,
    eventAlertDailyLimit,
    eventAlertDisciplineLabels,
    eventAlertMatches,
    eventAlertNoticeTitle,
    eventAlertPlace,
    eventAlertsByWhatsApp,
    eventAlertSummary,
    isEventAlertDiscipline,
} from './event-alerts.js';
import { WHATSAPP_NOTICE_CONSENT_VERSION } from './whatsapp-notices.js';

describe('event alert settings', () => {
    it('keeps the approved consent text and version', () => {
        assert.equal(EVENT_ALERT_CONSENT_VERSION, '2026-12-22');

        assert.equal(
            EVENT_ALERT_CONSENT_TEXT,
            'Acepto recibir por WhatsApp avisos de nuevos eventos de las disciplinas y lugares que elegí. Puedo desactivarlos cuando quiera.',
        );

        assert.equal(EVENT_ALERT_MAX_REGIONS, 5);
    });

    it('follows every event sport, each with a Spanish label', () => {
        assert.deepEqual(Object.keys(eventAlertDisciplineLabels), [...EVENT_ALERT_DISCIPLINES]);
        assert.equal(isEventAlertDiscipline('trail'), true);
        assert.equal(isEventAlertDiscipline('multisport'), false);
        assert.equal(isEventAlertDiscipline(3), false);
    });

    it('enables them with known disciplines, regions and the current consent', () => {
        assert.deepEqual(
            checkEventAlertSettings({
                enabled: true,
                disciplines: ['trail', ' running ', 'trail'],
                regions: ['Cusco', 'Arequipa'],
                consentVersion: EVENT_ALERT_CONSENT_VERSION,
            }),
            {
                errors: {},
                values: {
                    enabled: true,
                    disciplines: ['trail', 'running'],
                    regions: ['Cusco', 'Arequipa'],
                    consentVersion: EVENT_ALERT_CONSENT_VERSION,
                },
            },
        );
    });

    it('treats no regions as all of Peru', () => {
        const { errors, values } = checkEventAlertSettings({
            enabled: true,
            disciplines: ['cycling'],
            consentVersion: EVENT_ALERT_CONSENT_VERSION,
        });

        assert.deepEqual(errors, {});
        assert.deepEqual(values.regions, []);
    });

    it('asks for a discipline, known values and the consent to enable them', () => {
        assert.deepEqual(checkEventAlertSettings({ enabled: true, disciplines: [] }).errors, {
            disciplines: EVENT_ALERT_DISCIPLINE_REQUIRED,
            consentVersion: EVENT_ALERT_CONSENT_REQUIRED,
        });

        assert.deepEqual(
            checkEventAlertSettings({
                enabled: true,
                disciplines: ['parapente'],
                regions: ['Atlántida'],
                consentVersion: '2026-01-01',
            }).errors,
            {
                disciplines: EVENT_ALERT_DISCIPLINE_UNKNOWN,
                regions: EVENT_ALERT_REGION_UNKNOWN,
                consentVersion: EVENT_ALERT_CONSENT_REQUIRED,
            },
        );

        assert.deepEqual(
            checkEventAlertSettings({
                enabled: true,
                disciplines: 'trail',
                regions: [1],
                consentVersion: EVENT_ALERT_CONSENT_VERSION,
            }).errors,
            { disciplines: EVENT_ALERT_DISCIPLINE_UNKNOWN, regions: EVENT_ALERT_REGION_UNKNOWN },
        );
    });

    it('allows at most five regions', () => {
        const { errors } = checkEventAlertSettings({
            enabled: true,
            disciplines: ['trail'],
            regions: ['Cusco', 'Arequipa', 'Lima', 'Puno', 'Tacna', 'Ica'],
            consentVersion: EVENT_ALERT_CONSENT_VERSION,
        });

        assert.deepEqual(errors, { regions: EVENT_ALERT_TOO_MANY_REGIONS });
    });

    it('turns them off keeping the choices and withdrawing the consent', () => {
        assert.deepEqual(
            checkEventAlertSettings({
                enabled: false,
                disciplines: ['trail'],
                regions: ['Cusco'],
                consentVersion: EVENT_ALERT_CONSENT_VERSION,
            }),
            {
                errors: {},
                values: {
                    enabled: false,
                    disciplines: ['trail'],
                    regions: ['Cusco'],
                    consentVersion: null,
                },
            },
        );

        assert.deepEqual(checkEventAlertSettings({ enabled: 'yes' }).values, {
            enabled: false,
            disciplines: [],
            regions: [],
            consentVersion: null,
        });
    });
});

describe('event alert matching', () => {
    const subscription = { enabled: true, disciplines: ['trail'], regions: ['Cusco'] };

    it('matches the sport and the region of the city', () => {
        assert.equal(eventAlertMatches(subscription, { sport: 'trail', city: 'Cusco' }), true);
        assert.equal(eventAlertMatches(subscription, { sport: 'trail', city: 'Urubamba' }), true);
        assert.equal(eventAlertMatches(subscription, { sport: 'trail', city: 'Arequipa' }), false);
        assert.equal(eventAlertMatches(subscription, { sport: 'running', city: 'Cusco' }), false);
    });

    it('needs the subscription on', () => {
        assert.equal(
            eventAlertMatches(
                { ...subscription, enabled: false },
                { sport: 'trail', city: 'Cusco' },
            ),
            false,
        );
    });

    it('matches anywhere without regions, and an unknown city only then', () => {
        const everywhere = { ...subscription, regions: [] };

        assert.equal(eventAlertMatches(everywhere, { sport: 'trail', city: 'Narnia' }), true);
        assert.equal(eventAlertMatches(everywhere, { sport: 'trail', city: null }), true);
        assert.equal(eventAlertMatches(subscription, { sport: 'trail', city: 'Narnia' }), false);
        assert.equal(eventAlertMatches(subscription, { sport: 'trail', city: null }), false);
    });
});

describe('event alert texts', () => {
    it('sums up the settings in one sentence', () => {
        assert.equal(
            eventAlertSummary({
                disciplines: ['trail', 'running'],
                regions: ['Cusco', 'Arequipa'],
            }),
            'Te avisamos cuando se publique un evento de Trail o Running en Cusco o Arequipa.',
        );

        assert.equal(
            eventAlertSummary({ disciplines: ['trail', 'running', 'cycling'], regions: [] }),
            'Te avisamos cuando se publique un evento de Trail, Running o Ciclismo en todo el Perú.',
        );

        assert.equal(eventAlertSummary({ disciplines: [], regions: ['Cusco'] }), '');
    });

    it('titles the bell notification with the discipline and the city', () => {
        assert.equal(
            eventAlertNoticeTitle({ sport: 'trail', city: 'Cusco' }),
            'Nuevo evento de Trail en Cusco',
        );

        assert.equal(eventAlertNoticeTitle({ sport: 'other', city: ' ' }), 'Nuevo evento');

        assert.equal(
            eventAlertNoticeTitle({ sport: 'swimming', city: null }),
            'Nuevo evento de Natación',
        );
    });

    it('writes the place without repeating the city', () => {
        assert.equal(
            eventAlertPlace({ location: 'Plaza de Armas', city: 'Cusco' }),
            'Plaza de Armas, Cusco',
        );

        assert.equal(
            eventAlertPlace({ location: 'Plaza de Armas del Cusco', city: 'Cusco' }),
            'Plaza de Armas del Cusco',
        );

        assert.equal(eventAlertPlace({ location: null, city: 'Arequipa' }), 'Arequipa');
        assert.equal(eventAlertPlace({ location: ' ', city: null }), 'por confirmar');
    });
});

describe('event alert sending', () => {
    it('sends by WhatsApp only when the owner turns it on', () => {
        assert.equal(eventAlertsByWhatsApp({}), false);
        assert.equal(eventAlertsByWhatsApp({ RUNKAY_EVENT_ALERTS_WHATSAPP: 'off' }), false);
        assert.equal(eventAlertsByWhatsApp({ RUNKAY_EVENT_ALERTS_WHATSAPP: ' ON ' }), true);
    });

    it('leaves half of the daily notice cap for the other notices', () => {
        assert.equal(eventAlertDailyLimit(200), 100);
        assert.equal(eventAlertDailyLimit(5), 2);
        assert.equal(eventAlertDailyLimit(-1), 0);
    });

    it('needs the alerts consent, a phone and an adult', () => {
        const now = new Date('2026-12-22T15:00:00Z');

        const adult = {
            alertConsentVersion: EVENT_ALERT_CONSENT_VERSION,
            phone: '+51987654321',
            birthDate: '1990-05-01',
        };

        assert.equal(eventAlertBlock(adult, now), null);
        assert.equal(eventAlertBlock({ ...adult, alertConsentVersion: null }, now), 'no_consent');

        assert.equal(
            eventAlertBlock(
                { ...adult, alertConsentVersion: WHATSAPP_NOTICE_CONSENT_VERSION },
                now,
            ),
            'no_consent',
        );

        assert.equal(eventAlertBlock({ ...adult, phone: ' ' }, now), 'no_phone');
        assert.equal(eventAlertBlock({ ...adult, birthDate: '2010-01-01' }, now), 'minor');
        assert.equal(eventAlertBlock({ ...adult, deactivated: true }, now), 'deactivated');
    });
});
