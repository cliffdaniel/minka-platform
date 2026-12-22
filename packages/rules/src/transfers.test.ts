import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
    checkTransferEmail,
    REGISTRATION_TRANSFER_TTL_DAYS,
    transferClosed,
    transferDeadlineProblem,
    transferLimit,
    transferLinkExpiry,
    transferMessages,
} from './transfers';

const eventDate = '2026-12-20T07:00:00-05:00';
const start = Date.parse(eventDate);
const day = 24 * 60 * 60 * 1000;

test('sin permiso del organizador no se cede', () => {
    assert.equal(
        transferClosed({ allowsTransfer: false, transferDeadline: null, eventDate }, start - day),
        'not_allowed',
    );
});

test('sin plazo se cede hasta que empieza el evento', () => {
    const policy = { allowsTransfer: true, transferDeadline: null, eventDate };

    assert.equal(transferClosed(policy, start - 1), null);
    assert.equal(transferClosed(policy, start), 'deadline_passed');
});

test('con plazo vale el plazo, nunca después del inicio', () => {
    const policy = { allowsTransfer: true, transferDeadline: new Date(start - 2 * day), eventDate };

    assert.equal(transferClosed(policy, start - 3 * day), null);
    assert.equal(transferClosed(policy, start - day), 'deadline_passed');
    assert.equal(transferLimit({ ...policy, transferDeadline: new Date(start + day) }), start);
});

test('el enlace dura una semana o hasta el plazo, lo que llegue primero', () => {
    const policy = { allowsTransfer: true, transferDeadline: null, eventDate };
    const now = start - 30 * day;

    assert.equal(transferLinkExpiry(policy, now), now + REGISTRATION_TRANSFER_TTL_DAYS * day);
    assert.equal(transferLinkExpiry(policy, start - day), start);
});

test('el plazo que escribe el organizador cae antes del inicio', () => {
    assert.equal(transferDeadlineProblem(null, eventDate), null);
    assert.equal(transferDeadlineProblem(new Date(start - day), eventDate), null);

    assert.equal(
        transferDeadlineProblem(new Date(start), eventDate),
        transferMessages.deadlineAfterStart,
    );

    assert.equal(transferDeadlineProblem('nada', eventDate), transferMessages.deadlineInvalid);
});

test('el correo es de otra persona', () => {
    assert.deepEqual(checkTransferEmail(' Ana@Correo.pe ', 'yo@correo.pe'), {
        email: 'ana@correo.pe',
    });

    assert.deepEqual(checkTransferEmail('YO@correo.pe', 'yo@correo.pe'), {
        error: transferMessages.ownEmail,
    });

    assert.deepEqual(checkTransferEmail('no es correo', 'yo@correo.pe'), {
        error: transferMessages.email,
    });
});
