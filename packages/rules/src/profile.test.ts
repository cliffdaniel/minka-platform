import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { listMissing, missingProfileParts } from './profile.js';

describe('incomplete profile', () => {
    it('lists what the profile still needs', () => {
        assert.deepEqual(
            missingProfileParts({
                description: 'x',
                city: 'Arequipa',
                hasLogo: true,
                contactEmail: null,
                whatsapp: '+51987654321',
            }),
            [],
        );

        assert.deepEqual(
            missingProfileParts({
                description: 'x',
                city: 'Arequipa',
                hasLogo: true,
                contactEmail: 'a@b.pe',
                whatsapp: null,
            }),
            [],
        );

        assert.deepEqual(
            missingProfileParts({
                description: null,
                city: null,
                hasLogo: false,
                contactEmail: null,
                whatsapp: null,
            }),
            ['description', 'city', 'logo', 'contact'],
        );
    });

    it('describes what is missing in Spanish', () => {
        assert.equal(listMissing([]), '');
        assert.equal(listMissing(['logo']), 'el logo');

        assert.equal(
            listMissing(['description', 'logo', 'contact']),
            'la descripción, el logo y un contacto (correo o WhatsApp)',
        );

        assert.equal(
            listMissing(['description', 'city', 'contact']),
            'la descripción, la ciudad y un contacto (correo o WhatsApp)',
        );
    });
});
