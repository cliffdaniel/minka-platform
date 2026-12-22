import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    checkPaymentProof,
    needsDoubleCheck,
    parseSolesText,
    parseYapeProof,
    paymentProofCheckLabel,
    paymentProofReasonLabels,
    recipientMatches,
} from './payment-proofs';

// Texts like the ones the OCR reads from the «¡Yapeaste!» screen. They are made up: never real
// screenshots.
const lightTheme = `
¡Yapeaste!
S/ 120
María L. Quispe H.
17 dic. 2026 - 10:35 a. m.
CÓDIGO DE SEGURIDAD
5 2 8
Datos de la transacción
Nro. de celular *** *** 789
Destino Yape
Nro. de operación 03456789
`;

const darkThemeNoisy = `
iYapeaste!
S/. 1,250.50
MARIA L. QUISPE
17 Dic 2026 | 10:35 PM
Codigo de seguridad
| 5 | 2 | 8 |
Nro. de operacion: 03456789
`;

const cropped = `
S/ 120
Maria L. Quispe...
CODIGO DE SEGURIDAD 528
`;

const zoomedNumericDate = `
Yapeaste
S/120.00
Maria Luisa Quispe
17/12/2026 08:05
Código de seguridad
528
Número de operación
12345678
`;

describe('parseYapeProof', () => {
    it('reads the light «¡Yapeaste!» screen', () => {
        const reading = parseYapeProof(lightTheme);

        assert.equal(reading.amount, 120);
        assert.equal(reading.recipient, 'María L. Quispe H.');
        assert.equal(reading.securityCode, '528');
        assert.equal(reading.operationNumber, '03456789');
        // 10:35 in Lima is 15:35 UTC.
        assert.equal(reading.paidAt?.toISOString(), '2026-12-17T15:35:00.000Z');
    });

    it('reads the dark theme with OCR noise, thousands and PM', () => {
        const reading = parseYapeProof(darkThemeNoisy);

        assert.equal(reading.amount, 1250.5);
        assert.equal(reading.recipient, 'MARIA L. QUISPE');
        assert.equal(reading.securityCode, '528');
        assert.equal(reading.operationNumber, '03456789');
        assert.equal(reading.paidAt?.toISOString(), '2026-12-18T03:35:00.000Z');
    });

    it('reads a cropped capture without date or operation', () => {
        const reading = parseYapeProof(cropped);

        assert.equal(reading.amount, 120);
        assert.equal(reading.recipient, 'Maria L. Quispe');
        assert.equal(reading.securityCode, '528');
        assert.equal(reading.operationNumber, null);
        assert.equal(reading.paidAt, null);
    });

    it('reads a zoomed capture with a numeric date and the label on its own line', () => {
        const reading = parseYapeProof(zoomedNumericDate);

        assert.equal(reading.amount, 120);
        assert.equal(reading.securityCode, '528');
        assert.equal(reading.operationNumber, '12345678');
        assert.equal(reading.paidAt?.toISOString(), '2026-12-17T13:05:00.000Z');
    });

    it('takes the security code only from a line of 3 digits after its label', () => {
        assert.equal(
            parseYapeProof('S/ 150\nCódigo de seguridad\nS/ 150\n10:35 a. m.').securityCode,
            null,
        );

        assert.equal(parseYapeProof('Código de seguridad: 7 4 1').securityCode, '741');
        assert.equal(parseYapeProof('Código de seguridad\n\n0 0 9').securityCode, '009');
    });

    it('leaves the date unread when the time is missing', () => {
        assert.equal(parseYapeProof('S/ 50\n17 dic. 2026').paidAt, null);
        assert.equal(parseYapeProof('S/ 50\n31/02/2026 10:00').paidAt, null);
    });

    it('reads nothing from text that is not a Yape capture', () => {
        assert.deepEqual(parseYapeProof('Hola\nfoto de un perro'), {
            amount: null,
            paidAt: null,
            recipient: 'Hola',
            operationNumber: null,
            securityCode: null,
        });

        assert.equal(parseYapeProof('').amount, null);
    });

    it('parses Peruvian amounts', () => {
        assert.equal(parseSolesText('25'), 25);
        assert.equal(parseSolesText('25,5'), 25.5);
        assert.equal(parseSolesText('1.250,50'), 1250.5);
        assert.equal(parseSolesText('1,250'), 1250);
        assert.equal(parseSolesText('abc'), null);
    });
});

describe('recipientMatches', () => {
    it('tolerates accents, case, initials and cuts', () => {
        assert.equal(recipientMatches('María L. Quispe H.', 'Maria Luisa Quispe Huamán'), true);
        assert.equal(recipientMatches('MARIA L. QUISP', 'María Luisa Quispe Huamán'), true);
        assert.equal(recipientMatches('Martín R.', 'Martín Rojas'), true);
    });

    it('rejects another person or a single shared name', () => {
        assert.equal(recipientMatches('Juan Pérez', 'María Luisa Quispe Huamán'), false);
        assert.equal(recipientMatches('María', 'María Luisa Quispe Huamán'), false);
        assert.equal(recipientMatches('Quispe María', 'María Quispe'), false);
    });

    it('does not take initials or a cut first name as the holder', () => {
        assert.equal(recipientMatches('M. Q.', 'María Quispe'), false);
        assert.equal(recipientMatches('Mari Q.', 'María Quispe'), false);
        assert.equal(recipientMatches('Mariana Q.', 'María Luisa Quispe'), false);
        assert.equal(recipientMatches('María Q.', 'Mariana Quiroz'), false);
    });
});

describe('checkPaymentProof', () => {
    const expected = {
        total: 120,
        holder: 'María Luisa Quispe Huamán',
        orderCreatedAt: new Date('2026-12-17T15:30:00Z'),
        operationReused: false,
        imageReused: false,
    };

    it('says «coincide» when everything matches', () => {
        assert.deepEqual(checkPaymentProof(parseYapeProof(lightTheme), expected), {
            check: 'coincide',
            reasons: [],
        });
    });

    it('gives the reasons to review', () => {
        const result = checkPaymentProof(
            {
                ...parseYapeProof(lightTheme),
                amount: 100,
                recipient: 'Juan Pérez',
                securityCode: null,
            },
            { ...expected, operationReused: true, imageReused: true },
        );

        assert.equal(result.check, 'revisar');

        assert.deepEqual(result.reasons, [
            'amount_mismatch',
            'recipient_mismatch',
            'operation_reused',
            'image_reused',
            'security_code_missing',
        ]);

        assert.deepEqual(
            checkPaymentProof(
                { ...parseYapeProof(lightTheme), recipient: null, paidAt: null },
                expected,
            ).reasons,
            ['recipient_unread', 'date_unread'],
        );

        assert.deepEqual(
            checkPaymentProof(parseYapeProof(lightTheme), { ...expected, holder: null }).reasons,
            ['recipient_unread'],
        );

        for (const reason of result.reasons) {
            assert.ok(paymentProofReasonLabels[reason]);
        }
    });

    it('checks the date: not before the order, not 72 hours after', () => {
        const reading = parseYapeProof(lightTheme);

        // Paid in the same minute the order was created: it is valid.
        assert.equal(
            checkPaymentProof(reading, {
                ...expected,
                orderCreatedAt: new Date('2026-12-17T15:35:40Z'),
            }).check,
            'coincide',
        );

        assert.deepEqual(
            checkPaymentProof(reading, {
                ...expected,
                orderCreatedAt: new Date('2026-12-17T16:00:00Z'),
            }).reasons,
            ['date_out_of_range'],
        );

        assert.deepEqual(
            checkPaymentProof(reading, {
                ...expected,
                orderCreatedAt: new Date('2026-12-14T15:00:00Z'),
            }).reasons,
            ['date_out_of_range'],
        );
    });

    it('says «ilegible» when nothing was read, keeping a repeated image', () => {
        const nothing = parseYapeProof('');

        assert.deepEqual(checkPaymentProof(nothing, expected), { check: 'ilegible', reasons: [] });

        assert.deepEqual(checkPaymentProof(nothing, { ...expected, imageReused: true }), {
            check: 'ilegible',
            reasons: ['image_reused'],
        });
    });

    it('asks for the extra tap unless it matches', () => {
        assert.equal(needsDoubleCheck('coincide'), false);
        assert.equal(needsDoubleCheck('revisar'), true);
        assert.equal(needsDoubleCheck('ilegible'), true);
        assert.equal(needsDoubleCheck(null), true);
    });
});

describe('paymentProofCheckLabel', () => {
    it('labels the reading, the manual review and the reading in progress', () => {
        assert.equal(paymentProofCheckLabel('coincide', '2026-12-17T15:00:00Z'), 'Coincide');
        assert.equal(paymentProofCheckLabel('ilegible', new Date()), 'No se pudo leer');
        assert.equal(paymentProofCheckLabel(null, '2026-12-17T15:00:00Z'), 'Revisar a mano');
        assert.equal(paymentProofCheckLabel(null, null), 'Leyendo la captura…');
    });
});
