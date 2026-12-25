import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { checkComplaint, complaintCode, complaintErrorMessages } from './complaints.js';
import type { ComplaintInput } from './complaints.js';

const complaint: ComplaintInput = {
    kind: 'claim',
    fullName: '  Ana   Quispe ',
    documentType: 'dni',
    documentNumber: '12345678',
    address: 'Av. Siempre Viva 123, Lima',
    phone: '987 654 321',
    email: ' Ana@Correo.PE ',
    minor: '',
    guardianName: '',
    guardianAddress: '',
    guardianPhone: '',
    guardianEmail: '',
    replyChannel: '',
    service: 'Inscripción a la Media Maratón',
    amount: '80,50',
    detail: 'No recibí la confirmación de mi inscripción.',
    request: 'Que revisen mi inscripción.',
};

describe('complaints book', () => {
    it('normalizes a valid complaint', () => {
        const { errors, values } = checkComplaint(complaint);

        assert.deepEqual(errors, {});
        assert.equal(values.fullName, 'Ana Quispe');
        assert.equal(values.email, 'ana@correo.pe');
        assert.equal(values.phone, '+51987654321');
        assert.equal(values.amount, 80.5);
        assert.equal(values.minor, false);
        assert.equal(values.guardianName, null);
        assert.equal(values.guardianEmail, null);
        assert.equal(values.replyChannel, 'email');
    });

    it('leaves the amount optional and refuses a malformed one', () => {
        assert.equal(checkComplaint({ ...complaint, amount: '' }).values.amount, null);

        assert.equal(
            checkComplaint({ ...complaint, amount: '-3' }).errors.amount,
            complaintErrorMessages.amount,
        );

        assert.equal(
            checkComplaint({ ...complaint, amount: '1.999' }).errors.amount,
            complaintErrorMessages.amount,
        );
    });

    it('refuses document types inherited from Object, like constructor', () => {
        for (const documentType of ['constructor', 'toString', '__proto__', 'hasOwnProperty']) {
            assert.equal(
                checkComplaint({ ...complaint, documentType }).errors.documentType,
                complaintErrorMessages.documentType,
                documentType,
            );
        }
    });

    it('asks a minor for the name, address, phone and email of a parent or guardian', () => {
        assert.deepEqual(checkComplaint({ ...complaint, minor: '1' }).errors, {
            guardianName: complaintErrorMessages.guardianName,
            guardianAddress: complaintErrorMessages.guardianAddress,
            guardianPhone: complaintErrorMessages.guardianPhone,
            guardianEmail: complaintErrorMessages.guardianEmail,
        });

        const { errors, values } = checkComplaint({
            ...complaint,
            minor: '1',
            guardianName: 'Luis Quispe',
            guardianAddress: 'Av. Siempre Viva 123, Lima',
            guardianPhone: '912 345 678',
            guardianEmail: 'Luis@Correo.PE',
        });

        assert.deepEqual(errors, {});
        assert.equal(values.guardianName, 'Luis Quispe');
        assert.equal(values.guardianAddress, 'Av. Siempre Viva 123, Lima');
        assert.equal(values.guardianPhone, '+51912345678');
        assert.equal(values.guardianEmail, 'luis@correo.pe');
    });

    it('keeps the guardian data of an adult out of the sheet', () => {
        const { errors, values } = checkComplaint({ ...complaint, guardianEmail: 'no-es-correo' });

        assert.deepEqual(errors, {});
        assert.equal(values.guardianEmail, null);
    });

    it('lets the complainant choose the reply by email or by letter', () => {
        assert.equal(
            checkComplaint({ ...complaint, replyChannel: 'letter' }).values.replyChannel,
            'letter',
        );

        assert.equal(
            checkComplaint({ ...complaint, replyChannel: 'whatsapp' }).errors.replyChannel,
            complaintErrorMessages.replyChannel,
        );
    });

    it('flags every missing field', () => {
        const empty = Object.fromEntries(
            Object.keys(complaint).map((key) => [key, '']),
        ) as unknown as ComplaintInput;

        const { errors } = checkComplaint(empty);

        assert.deepEqual(Object.keys(errors).sort(), [
            'address',
            'detail',
            'documentType',
            'email',
            'fullName',
            'kind',
            'phone',
            'request',
            'service',
        ]);
    });

    it('numbers complaints by their year in Peru', () => {
        assert.equal(complaintCode(12, '2026-05-01T10:00:00Z'), 'LR-2026-000012');
        // January 1 at 02:00 UTC is still December 31 in Peru.
        assert.equal(complaintCode(3, '2027-01-01T02:00:00Z'), 'LR-2026-000003');
    });
});
