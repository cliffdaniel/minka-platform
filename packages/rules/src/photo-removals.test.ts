import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    checkPhotoRemoval,
    PHOTO_REMOVAL_REASON_MAX,
    photoRemovalCode,
    photoRemovalMessages,
    photoRemovalStatusLabels,
    photoRemovalStatusLabelsFor,
} from './photo-removals.js';

describe('photoRemovalCode', () => {
    it('takes the first six hex characters of the id, without dashes, in upper case', () => {
        assert.equal(photoRemovalCode('1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d'), 'R-1A2B3C');
        assert.equal(photoRemovalCode('0a-1b2c3d4e'), 'R-0A1B2C');
    });
});

describe('photoRemovalStatusLabelsFor', () => {
    it('tells the super administrator that a pending request waits for the photographer', () => {
        assert.deepEqual(photoRemovalStatusLabelsFor('admin'), {
            pending: 'Esperando al fotógrafo',
            hidden: 'Foto retirada',
            dismissed: 'Descartado',
        });
    });

    it('tells the photographer that a pending request is theirs to answer', () => {
        assert.deepEqual(photoRemovalStatusLabelsFor('photographer'), {
            pending: 'Por responder',
            hidden: 'Foto retirada',
            dismissed: 'Descartado',
        });
    });

    it('keeps the old labels for the screens that still use them', () => {
        assert.equal(photoRemovalStatusLabels.pending, 'Pendiente');
        assert.equal(photoRemovalStatusLabels.hidden, 'Foto oculta');
    });
});

describe('checkPhotoRemoval', () => {
    it('normalizes the e-mail and the spaces of the reason', () => {
        const { errors, values } = checkPhotoRemoval({
            email: ' Ana@Correo.PE ',
            reason: '  Aparezco   en esta foto  y no quiero que se vea. ',
        });

        assert.deepEqual(errors, {});

        assert.deepEqual(values, {
            email: 'ana@correo.pe',
            reason: 'Aparezco en esta foto y no quiero que se vea.',
        });
    });

    it('asks for a valid e-mail and a reason of the right length', () => {
        assert.deepEqual(checkPhotoRemoval({ email: 'no-es-correo', reason: 'corto' }).errors, {
            email: photoRemovalMessages.email,
            reason: photoRemovalMessages.reason,
        });

        const long = 'a'.repeat(PHOTO_REMOVAL_REASON_MAX + 1);

        assert.deepEqual(checkPhotoRemoval({ email: 'ana@correo.pe', reason: long }).errors, {
            reason: photoRemovalMessages.reason,
        });
    });
});
