import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    DEFAULT_WHATSAPP_NOTICE_COST_PEN,
    DEFAULT_WHATSAPP_NOTICE_DAILY_LIMIT,
    phoneCodeDailyLimit,
    whatsappNoticeCostPen,
    whatsappNoticeDailyLimit,
    whatsappNoticeLimitAlert,
} from './usage-limits';
import {
    DEFAULT_WHATSAPP_NOTICE_TEMPLATE_PREFIX,
    isWhatsAppNoticeKind,
    kitPickupFromDescription,
    limaDayRange,
    matchedPhotosMessage,
    nextLimaDayStart,
    WHATSAPP_NOTICE_CONSENT_VERSION,
    WHATSAPP_NOTICE_KINDS,
    WHATSAPP_NOTICE_KIT_PICKUP_FALLBACK,
    WHATSAPP_NOTICE_MAX_ATTEMPTS,
    WHATSAPP_NOTICE_PHONE_REQUIRED,
    WHATSAPP_NOTICE_TEMPLATE_PREFIX_ENV,
    whatsappNoticeBlock,
    whatsappNoticeEventDay,
    whatsappNoticeFirstName,
    whatsappNoticeRetryDelayMs,
    whatsappNoticeTemplate,
    whatsappNoticeTemplatePrefix,
    whatsappNoticeTemplatePrefixProblem,
    whatsappNoticeVariable,
    whatsappNoticeVariableCount,
    whatsappNoticeVariables,
} from './whatsapp-notices';

const link = 'https://beta.example.com/dashboard/inscripciones';

describe('WhatsApp notice templates', () => {
    it('names each template <prefix>_<kind>, runkay_ by default', () => {
        assert.deepEqual(
            WHATSAPP_NOTICE_KINDS.map((kind) => whatsappNoticeTemplate(kind)),
            [
                'runkay_registration_received',
                'runkay_payment_confirmed',
                'runkay_payment_rejected',
                'runkay_documents_pending',
                'runkay_event_reminder',
                'runkay_photos_ready',
                'runkay_photos_matched',
                'runkay_new_event',
            ],
        );

        assert.equal(isWhatsAppNoticeKind('photos_ready'), true);
        assert.equal(isWhatsAppNoticeKind('marketing'), false);
        assert.equal(WHATSAPP_NOTICE_CONSENT_VERSION, '2026-12-17');

        assert.equal(
            WHATSAPP_NOTICE_PHONE_REQUIRED,
            'Para recibir avisos por WhatsApp, escribe tu celular.',
        );
    });

    it('reads the template prefix from RUNKAY_WHATSAPP_NOTICE_TEMPLATE_PREFIX', () => {
        assert.equal(WHATSAPP_NOTICE_TEMPLATE_PREFIX_ENV, 'RUNKAY_WHATSAPP_NOTICE_TEMPLATE_PREFIX');
        assert.equal(DEFAULT_WHATSAPP_NOTICE_TEMPLATE_PREFIX, 'runkay');
        assert.equal(whatsappNoticeTemplatePrefix({}), 'runkay');

        assert.equal(
            whatsappNoticeTemplatePrefix({ RUNKAY_WHATSAPP_NOTICE_TEMPLATE_PREFIX: ' aprobadas ' }),
            'aprobadas',
        );

        assert.equal(
            whatsappNoticeTemplate(
                'photos_ready',
                whatsappNoticeTemplatePrefix({
                    RUNKAY_WHATSAPP_NOTICE_TEMPLATE_PREFIX: 'aprobadas',
                }),
            ),
            'aprobadas_photos_ready',
        );

        assert.equal(whatsappNoticeTemplatePrefixProblem({}), null);

        assert.equal(
            whatsappNoticeTemplatePrefixProblem({
                RUNKAY_WHATSAPP_NOTICE_TEMPLATE_PREFIX: 'runkay',
            }),
            null,
        );

        for (const bad of ['Runkay', 'runkay_', 'run-kay', 'runkay__x', 'a'.repeat(41)]) {
            assert.match(
                whatsappNoticeTemplatePrefixProblem({
                    RUNKAY_WHATSAPP_NOTICE_TEMPLATE_PREFIX: bad,
                }) ?? '',
                /^RUNKAY_WHATSAPP_NOTICE_TEMPLATE_PREFIX: /,
            );

            assert.equal(
                whatsappNoticeTemplatePrefix({ RUNKAY_WHATSAPP_NOTICE_TEMPLATE_PREFIX: bad }),
                'runkay',
            );
        }
    });

    it('fills the variables in the documented order', () => {
        assert.deepEqual(
            whatsappNoticeVariables('Lucía Quispe', {
                kind: 'registration_received',
                eventTitle: 'Evento de demostración',
                amount: 60,
                link,
            }),
            ['Lucía', 'Evento de demostración', '60.00', link],
        );

        assert.deepEqual(
            whatsappNoticeVariables('Lucía', {
                kind: 'payment_confirmed',
                organizerName: 'Organizador de demostración',
                eventTitle: 'Evento de demostración',
                link,
            }),
            ['Lucía', 'Organizador de demostración', 'Evento de demostración', link],
        );

        assert.deepEqual(
            whatsappNoticeVariables('Lucía', {
                kind: 'payment_rejected',
                organizerName: 'Organizador',
                eventTitle: 'Evento',
                reason: 'el monto no coincide.',
                link,
            }),
            ['Lucía', 'Organizador', 'Evento', 'el monto no coincide', link],
        );

        assert.deepEqual(
            whatsappNoticeVariables('Martín', {
                kind: 'documents_pending',
                eventTitle: 'Evento',
                eventDay: 'domingo 17 de enero',
                link,
            }),
            ['Martín', 'Evento', 'domingo 17 de enero', link],
        );

        assert.deepEqual(
            whatsappNoticeVariables('Lucía', {
                kind: 'event_reminder',
                eventTitle: 'Evento',
                kitPickup: null,
                link,
            }),
            ['Lucía', 'Evento', WHATSAPP_NOTICE_KIT_PICKUP_FALLBACK, link],
        );

        assert.deepEqual(
            whatsappNoticeVariables(null, { kind: 'photos_ready', eventTitle: 'Evento', link }),
            ['deportista', 'Evento', link],
        );

        assert.deepEqual(
            whatsappNoticeVariables('Lucía', {
                kind: 'new_event',
                eventTitle: 'Ultra Trail Cusco',
                eventDay: 'domingo 17 de enero',
                place: 'Plaza de Armas, Cusco',
                link,
            }),
            ['Lucía', 'Ultra Trail Cusco', 'domingo 17 de enero', 'Plaza de Armas, Cusco', link],
        );
    });

    it('tells an athlete how many photos of them an album has', () => {
        const content = { kind: 'photos_matched', eventTitle: 'Trail Sur', link } as const;

        assert.equal(
            matchedPhotosMessage('Lucía Quispe', { ...content, photos: 3 }),
            `Hola Lucía, encontramos 3 fotos tuyas en Trail Sur. Míralas aquí: ${link}`,
        );

        assert.equal(
            matchedPhotosMessage(null, { ...content, photos: 1 }),
            `Hola deportista, encontramos 1 foto tuya en Trail Sur. Míralas aquí: ${link}`,
        );
    });

    it('matches the variable count of every template', () => {
        const samples = {
            registration_received: {
                kind: 'registration_received',
                eventTitle: 'E',
                amount: 1,
                link,
            },
            payment_confirmed: {
                kind: 'payment_confirmed',
                organizerName: 'O',
                eventTitle: 'E',
                link,
            },
            payment_rejected: {
                kind: 'payment_rejected',
                organizerName: 'O',
                eventTitle: 'E',
                reason: 'R',
                link,
            },
            documents_pending: { kind: 'documents_pending', eventTitle: 'E', eventDay: 'D', link },
            event_reminder: { kind: 'event_reminder', eventTitle: 'E', kitPickup: 'K', link },
            photos_ready: { kind: 'photos_ready', eventTitle: 'E', link },
            photos_matched: { kind: 'photos_matched', photos: 2, eventTitle: 'E', link },
            new_event: { kind: 'new_event', eventTitle: 'E', eventDay: 'D', place: 'P', link },
        } as const;

        for (const kind of WHATSAPP_NOTICE_KINDS) {
            assert.equal(
                whatsappNoticeVariables('Ana', samples[kind]).length,
                whatsappNoticeVariableCount[kind],
            );
        }
    });

    it('cleans a variable the way Meta accepts it', () => {
        assert.equal(
            whatsappNoticeVariable('  dos\n\nlíneas\t y    espacios '),
            'dos líneas y espacios',
        );

        assert.equal(whatsappNoticeVariable('   '), '-');
        assert.equal(whatsappNoticeVariable('x'.repeat(400)).length, 300);
        assert.equal(whatsappNoticeFirstName('  '), 'deportista');
    });

    it('writes the event day in Lima', () => {
        assert.equal(whatsappNoticeEventDay('2027-01-17T12:00:00Z'), 'domingo 17 de enero');
        // 23:00 in Lima is already the next day in UTC.
        assert.equal(whatsappNoticeEventDay('2027-01-17T04:00:00Z'), 'sábado 16 de enero');
    });

    it('reads the kit pickup paragraph of a description', () => {
        assert.equal(
            kitPickupFromDescription(
                'Carrera de montaña.\n\nEntrega de kits: sábado de 9:00 a 18:00, Parque Central.\n\nReglamento.',
            ),
            'sábado de 9:00 a 18:00, Parque Central',
        );

        assert.equal(kitPickupFromDescription('Sin datos de kits.'), null);
        assert.equal(kitPickupFromDescription(null), null);
        assert.equal(kitPickupFromDescription('Entrega de kits:   '), null);
    });
});

describe('WhatsApp notice recipients', () => {
    const now = new Date('2026-12-17T15:00:00Z');

    const adult = {
        consentVersion: WHATSAPP_NOTICE_CONSENT_VERSION,
        phone: '+51987654321',
        birthDate: '1990-05-01',
    };

    it('sends only with the current consent, a phone and an adult', () => {
        assert.equal(whatsappNoticeBlock(adult, now), null);
        assert.equal(whatsappNoticeBlock({ ...adult, birthDate: null }, now), null);
        assert.equal(whatsappNoticeBlock({ ...adult, consentVersion: null }, now), 'no_consent');

        assert.equal(
            whatsappNoticeBlock({ ...adult, consentVersion: '2026-01-01' }, now),
            'no_consent',
        );

        assert.equal(whatsappNoticeBlock({ ...adult, phone: null }, now), 'no_phone');
        assert.equal(whatsappNoticeBlock({ ...adult, birthDate: '2010-01-01' }, now), 'minor');
        assert.equal(whatsappNoticeBlock({ ...adult, deactivated: true }, now), 'deactivated');
    });
});

describe('WhatsApp notice retries and days', () => {
    it('tries three times at most, waiting longer each time', () => {
        assert.equal(WHATSAPP_NOTICE_MAX_ATTEMPTS, 3);
        assert.equal(whatsappNoticeRetryDelayMs(1), 300_000);
        assert.equal(whatsappNoticeRetryDelayMs(2), 1_800_000);
    });

    it('starts the next Lima day at 05:00 UTC', () => {
        assert.equal(
            nextLimaDayStart('2026-12-17T15:00:00Z').toISOString(),
            '2026-12-18T05:00:00.000Z',
        );

        assert.equal(
            nextLimaDayStart('2026-12-18T03:00:00Z').toISOString(),
            '2026-12-18T05:00:00.000Z',
        );

        assert.deepEqual(limaDayRange('2026-12-17'), {
            start: new Date('2026-12-17T05:00:00Z'),
            end: new Date('2026-12-18T05:00:00Z'),
        });
    });
});

describe('WhatsApp notice daily limit', () => {
    it('allows 200 notices a day, separate from the sign-in codes', () => {
        assert.equal(DEFAULT_WHATSAPP_NOTICE_DAILY_LIMIT, 200);
        assert.equal(whatsappNoticeDailyLimit({}), 200);
        assert.equal(whatsappNoticeDailyLimit({ RUNKAY_WHATSAPP_NOTICE_DAILY_LIMIT: '5' }), 5);
        assert.equal(whatsappNoticeDailyLimit({ RUNKAY_WHATSAPP_NOTICE_DAILY_LIMIT: '0' }), 200);
        assert.equal(phoneCodeDailyLimit({ RUNKAY_WHATSAPP_NOTICE_DAILY_LIMIT: '5' }), 300);
    });

    it('estimates 0.10 soles per notice unless the environment says otherwise', () => {
        assert.equal(DEFAULT_WHATSAPP_NOTICE_COST_PEN, 0.1);
        assert.equal(whatsappNoticeCostPen({}), 0.1);
        assert.equal(whatsappNoticeCostPen({ RUNKAY_WHATSAPP_NOTICE_COST_PEN: '0,25' }), 0.25);
        assert.equal(whatsappNoticeCostPen({ RUNKAY_WHATSAPP_NOTICE_COST_PEN: 'gratis' }), 0.1);
    });

    it('alerts once a day', () => {
        const alert = whatsappNoticeLimitAlert(200, '2026-12-17');

        assert.equal(alert.key, 'whatsapp-notice-daily-limit:2026-12-17');
        assert.match(alert.body, /RUNKAY_WHATSAPP_NOTICE_DAILY_LIMIT/);
    });
});
