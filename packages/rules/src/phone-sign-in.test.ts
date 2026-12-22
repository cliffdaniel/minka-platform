import assert from 'node:assert/strict';
import { test } from 'node:test';

import { normalizeWhatsapp } from './contact';
import {
    DEFAULT_PHONE_CODE_CHANNEL,
    formatCountdown,
    formatPhone,
    isPhoneCodeChannel,
    maskPhone,
    normalizePhoneCode,
    normalizeSignInPhone,
    PHONE_CODE_LENGTH,
    PHONE_CODE_MAX_ATTEMPTS,
    PHONE_CODE_RESEND_SECONDS,
    PHONE_CODE_TTL_MINUTES,
    PHONE_CODES_PER_HOUR,
    phoneCodeChannels,
    phoneCodeClosed,
    phoneCodeMessage,
    phoneCodeRequestProblem,
    phoneSignInMessages,
    resendWaitSeconds,
    wrongPhoneCodeMessage,
} from './phone-sign-in';

const now = new Date('2026-12-16T15:00:00Z');
const secondsAgo = (seconds: number) => new Date(now.getTime() - seconds * 1000);

test('las constantes del código son las aprobadas', () => {
    assert.equal(PHONE_CODE_LENGTH, 6);
    assert.equal(PHONE_CODE_TTL_MINUTES, 10);
    assert.equal(PHONE_CODE_MAX_ATTEMPTS, 5);
    assert.equal(PHONE_CODE_RESEND_SECONDS, 30);
    assert.equal(PHONE_CODES_PER_HOUR, 5);
    assert.deepEqual([...phoneCodeChannels].sort(), ['sms', 'whatsapp']);
    assert.equal(DEFAULT_PHONE_CODE_CHANNEL, 'whatsapp');
});

test('el número es un celular peruano guardado como +519XXXXXXXX, con la regla del WhatsApp', () => {
    assert.equal(normalizeSignInPhone, normalizeWhatsapp);
    assert.equal(normalizeSignInPhone('987 654 123'), '+51987654123');
    assert.equal(normalizeSignInPhone('+51 987-654-123'), '+51987654123');
    assert.equal(normalizeSignInPhone('887654123'), null);
    assert.equal(normalizeSignInPhone('+56912345678'), null);
    assert.equal(normalizeSignInPhone('98765412'), null);
});

test('el número se enmascara para la pantalla y los logs', () => {
    assert.equal(maskPhone('+51987654123'), '+51 9•• ••• 123');
    assert.equal(maskPhone('987654123'), '+51 9•• ••• 123');
    assert.equal(maskPhone('cualquier cosa'), '+51 ••• ••• •••');
    assert.equal(formatPhone('+51987654123'), '+51 987 654 123');
});

test('canales y código', () => {
    assert.ok(isPhoneCodeChannel('sms'));
    assert.ok(isPhoneCodeChannel('whatsapp'));
    assert.ok(!isPhoneCodeChannel('telegram'));
    assert.ok(!isPhoneCodeChannel(undefined));
    assert.equal(normalizePhoneCode('123456'), '123456');
    assert.equal(normalizePhoneCode(' 123 456 '), '123456');
    assert.equal(normalizePhoneCode('123-456'), '123456');
    assert.equal(normalizePhoneCode('12345'), null);
    assert.equal(normalizePhoneCode('12345a'), null);
});

test('un código se puede comprobar mientras esté pendiente, vigente y con intentos', () => {
    const expiresAt = new Date(now.getTime() + 60_000);

    assert.equal(phoneCodeClosed({ status: 'pending', expiresAt, attempts: 0 }, now), null);
    assert.equal(phoneCodeClosed({ status: 'pending', expiresAt, attempts: 4 }, now), null);
    assert.equal(phoneCodeClosed({ status: 'pending', expiresAt, attempts: 5 }, now), 'locked');
    assert.equal(phoneCodeClosed({ status: 'locked', expiresAt, attempts: 5 }, now), 'locked');

    assert.equal(
        phoneCodeClosed({ status: 'pending', expiresAt: now, attempts: 0 }, now),
        'expired',
    );

    assert.equal(phoneCodeClosed({ status: 'used', expiresAt, attempts: 0 }, now), 'expired');
    assert.equal(phoneCodeClosed({ status: 'replaced', expiresAt, attempts: 0 }, now), 'expired');
});

test('reenviar solo a los 30 segundos y como máximo 5 códigos por hora', () => {
    assert.equal(phoneCodeRequestProblem([], now), null);

    assert.deepEqual(phoneCodeRequestProblem([secondsAgo(10)], now), {
        problem: 'resend_too_soon',
        retryAfterSeconds: 20,
    });

    assert.equal(phoneCodeRequestProblem([secondsAgo(30)], now), null);

    const five = [
        secondsAgo(3000),
        secondsAgo(2000),
        secondsAgo(1000),
        secondsAgo(500),
        secondsAgo(60),
    ];

    assert.deepEqual(phoneCodeRequestProblem(five, now), {
        problem: 'hourly_limit',
        retryAfterSeconds: 600,
    });

    // Los de hace más de una hora no cuentan.
    assert.equal(phoneCodeRequestProblem([secondsAgo(4000), ...five.slice(1)], now), null);
});

test('mensajes en español', () => {
    assert.equal(phoneSignInMessages.unavailable, 'Pronto podrás entrar con tu celular.');
    assert.equal(wrongPhoneCodeMessage(3), 'El código no es correcto. Te quedan 3 intentos.');
    assert.equal(wrongPhoneCodeMessage(1), 'El código no es correcto. Te queda 1 intento.');
    assert.equal(wrongPhoneCodeMessage(0), phoneSignInMessages.locked);
    assert.match(phoneCodeMessage('123456'), /123456.*10 minutos/);
});

test('cuenta regresiva para reenviar', () => {
    assert.equal(formatCountdown(30), '0:30');
    assert.equal(formatCountdown(5), '0:05');
    assert.equal(formatCountdown(65), '1:05');
    assert.equal(formatCountdown(-3), '0:00');
    assert.equal(resendWaitSeconds(new Date(now.getTime() + 29_500), now), 30);
    assert.equal(resendWaitSeconds(now.toISOString(), now), 0);
});
