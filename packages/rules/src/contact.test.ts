import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    contactErrorMessages,
    contactFieldError,
    formatWhatsapp,
    isValidRuc,
    normalizeContactField,
    normalizeRuc,
    normalizeSocial,
    normalizeWhatsapp,
    socialLabel,
    socialNetworks,
    whatsappLink,
} from './contact.js';

describe('RUC', () => {
    it('accepts RUCs with a valid prefix and check digit', () => {
        assert.equal(isValidRuc('20100070970'), true);
        assert.equal(isValidRuc('20131312955'), true);
        assert.equal(normalizeRuc(' 20100070970 '), '20100070970');
        assert.equal(normalizeRuc('20-10007097-0'), '20100070970');
    });

    it('rejects RUCs with a wrong check digit, prefix or length', () => {
        assert.equal(isValidRuc('20100070971'), false);
        assert.equal(isValidRuc('30100070970'), false);
        assert.equal(isValidRuc('2010007097'), false);
        assert.equal(isValidRuc('20-10007097-0'), false);
        assert.equal(normalizeRuc('abc'), null);
    });
});

describe('WhatsApp', () => {
    it('normalizes Peruvian mobile numbers with or without +51', () => {
        assert.equal(normalizeWhatsapp('987 654 321'), '+51987654321');
        assert.equal(normalizeWhatsapp('+51 987-654-321'), '+51987654321');
        assert.equal(normalizeWhatsapp('51987654321'), '+51987654321');
        assert.equal(normalizeWhatsapp('987654321'), '+51987654321');
    });

    it('rejects landlines and numbers that do not start with 9', () => {
        assert.equal(normalizeWhatsapp('054 123456'), null);
        assert.equal(normalizeWhatsapp('887654321'), null);
        assert.equal(normalizeWhatsapp('12345'), null);
    });

    it('builds the wa.me link and the display format', () => {
        assert.equal(whatsappLink('+51987654321'), 'https://wa.me/51987654321');
        assert.equal(formatWhatsapp('+51987654321'), '987 654 321');
    });
});

describe('social links', () => {
    it('turns handles and links into canonical links of the right network', () => {
        assert.equal(
            normalizeSocial('instagram', '@club.misti'),
            'https://www.instagram.com/club.misti',
        );

        assert.equal(
            normalizeSocial('instagram', 'club.misti'),
            'https://www.instagram.com/club.misti',
        );

        assert.equal(
            normalizeSocial('instagram', 'instagram.com/club.misti/'),
            'https://www.instagram.com/club.misti',
        );

        assert.equal(
            normalizeSocial('facebook', 'https://m.facebook.com/clubmisti'),
            'https://www.facebook.com/clubmisti',
        );

        assert.equal(
            normalizeSocial('facebook', 'https://m.facebook.com/clubmisti/'),
            'https://www.facebook.com/clubmisti',
        );

        assert.equal(
            normalizeSocial('facebook', 'm.facebook.com/clubmisti'),
            'https://www.facebook.com/clubmisti',
        );

        assert.equal(normalizeSocial('tiktok', '@clubmisti'), 'https://www.tiktok.com/@clubmisti');
        assert.equal(normalizeSocial('tiktok', 'clubmisti'), 'https://www.tiktok.com/@clubmisti');

        assert.equal(
            normalizeSocial('tiktok', 'https://www.tiktok.com/@clubmisti'),
            'https://www.tiktok.com/@clubmisti',
        );

        assert.equal(
            normalizeSocial('strava', 'misti-runners'),
            'https://www.strava.com/clubs/misti-runners',
        );

        assert.equal(
            normalizeSocial('strava', 'https://www.strava.com/athletes/12345'),
            'https://www.strava.com/athletes/12345',
        );

        assert.equal(
            normalizeSocial('strava', 'https://www.strava.com/athletes/123'),
            'https://www.strava.com/athletes/123',
        );
    });

    it('keeps Strava paths written without the domain and Facebook profile ids', () => {
        assert.equal(
            normalizeSocial('strava', 'clubs/misti-runners'),
            'https://www.strava.com/clubs/misti-runners',
        );

        assert.equal(
            normalizeSocial('strava', 'athletes/12345'),
            'https://www.strava.com/athletes/12345',
        );

        assert.equal(
            normalizeSocial('facebook', 'https://www.facebook.com/profile.php?id=100012345678'),
            'https://www.facebook.com/profile.php?id=100012345678',
        );

        assert.equal(
            normalizeSocial('facebook', 'facebook.com/profile.php?id=100012345678'),
            'https://www.facebook.com/profile.php?id=100012345678',
        );

        assert.equal(normalizeSocial('facebook', 'facebook.com/profile.php'), null);
    });

    it('rejects a bare network domain and malformed escapes instead of failing', () => {
        assert.equal(normalizeSocial('instagram', 'www.instagram.com'), null);
        assert.equal(normalizeSocial('facebook', 'facebook.com'), null);
        assert.equal(normalizeSocial('instagram', 'instagram.com/%E0%A4%A'), null);
    });

    it('rejects links to other sites and invalid handles', () => {
        assert.equal(normalizeSocial('instagram', 'https://evil.example/club'), null);
        assert.equal(normalizeSocial('facebook', 'https://instagram.com/clubmisti'), null);
        assert.equal(normalizeSocial('instagram', 'club misti'), null);
        assert.equal(normalizeSocial('strava', 'https://www.strava.com/routes/1'), null);
        assert.equal(normalizeSocial('strava', 'strava.com/routes/1'), null);
    });

    it('names every network', () => {
        assert.deepEqual(socialNetworks.map(socialLabel), [
            'Instagram',
            'Facebook',
            'TikTok',
            'Strava',
        ]);
    });
});

describe('field errors', () => {
    it('gives one Spanish message per field and nothing for valid or empty optional fields', () => {
        assert.equal(contactFieldError('ruc', ''), '');
        assert.equal(contactFieldError('ruc', '   '), '');
        assert.equal(contactFieldError('ruc', '20100070970'), '');

        assert.equal(
            contactFieldError('ruc', '123'),
            'El RUC no es válido: revisa los 11 dígitos.',
        );

        assert.equal(contactFieldError('whatsapp', '054 123456'), contactErrorMessages.whatsapp);

        assert.equal(
            contactFieldError('instagram', 'club misti'),
            'Ingresa tu usuario o un enlace de Instagram.',
        );

        assert.equal(
            contactFieldError('facebook', 'https://instagram.com/x'),
            'Ingresa tu usuario o un enlace de Facebook.',
        );
    });

    it('normalizes any contact field by name', () => {
        assert.equal(normalizeContactField('ruc', '20-10007097-0'), '20100070970');
        assert.equal(normalizeContactField('whatsapp', '987654321'), '+51987654321');

        assert.equal(
            normalizeContactField('strava', 'misti-runners'),
            'https://www.strava.com/clubs/misti-runners',
        );

        assert.equal(normalizeContactField('tiktok', 'no válido'), null);
    });
});
