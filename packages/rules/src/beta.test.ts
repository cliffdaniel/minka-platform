import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
    BETA_ACCESS_ATTEMPTS,
    BETA_ACCESS_DAYS,
    BETA_ACCESS_WINDOW_MS,
    betaAccessCode,
    betaAccessCodeProblem,
    betaMessages,
    BRAND_NAME,
    isBetaGateOn,
    isBetaMode,
    isHiddenFromSearch,
    normalizeBetaAccessCode,
} from './beta.js';

test('the gate limits match the owner decision', () => {
    assert.equal(BETA_ACCESS_ATTEMPTS, 10);
    assert.equal(BETA_ACCESS_WINDOW_MS, 10 * 60 * 1000);
    assert.equal(BETA_ACCESS_DAYS, 30);
});

test('beta mode is on only with RUNKAY_BETA_MODE=true', () => {
    assert.equal(isBetaMode({}), false);
    assert.equal(isBetaMode({ RUNKAY_BETA_MODE: 'false' }), false);
    assert.equal(isBetaMode({ RUNKAY_BETA_MODE: '1' }), false);
    assert.equal(isBetaMode({ RUNKAY_BETA_MODE: ' TRUE ' }), true);
});

test('the gate is on with the beta unless RUNKAY_BETA_GATE=false (public beta)', () => {
    assert.equal(isBetaGateOn({}), false);
    assert.equal(isBetaGateOn({ RUNKAY_BETA_GATE: 'true' }), false);
    assert.equal(isBetaGateOn({ RUNKAY_BETA_MODE: 'true' }), true);
    assert.equal(isBetaGateOn({ RUNKAY_BETA_MODE: 'true', RUNKAY_BETA_GATE: 'true' }), true);
    assert.equal(isBetaGateOn({ RUNKAY_BETA_MODE: 'true', RUNKAY_BETA_GATE: ' FALSE ' }), false);
    assert.equal(isBetaGateOn({ RUNKAY_BETA_MODE: 'true', RUNKAY_BETA_GATE: 'no' }), true);
});

test('the beta is hidden from search engines unless the public beta opens to them', () => {
    const open = { RUNKAY_BETA_MODE: 'true', RUNKAY_BETA_GATE: 'false' };

    assert.equal(isHiddenFromSearch({}), false);
    assert.equal(isHiddenFromSearch({ RUNKAY_BETA_INDEXING: 'false' }), false);
    assert.equal(isHiddenFromSearch({ RUNKAY_BETA_MODE: 'true' }), true);
    assert.equal(isHiddenFromSearch(open), true);
    assert.equal(isHiddenFromSearch({ ...open, RUNKAY_BETA_INDEXING: '1' }), true);
    assert.equal(isHiddenFromSearch({ ...open, RUNKAY_BETA_INDEXING: ' TRUE ' }), false);

    assert.equal(
        isHiddenFromSearch({ RUNKAY_BETA_MODE: 'true', RUNKAY_BETA_INDEXING: 'true' }),
        true,
    );
});

test('the public beta still requires the access code, so the gate can come back', () => {
    assert.match(
        betaAccessCodeProblem({ RUNKAY_BETA_MODE: 'true', RUNKAY_BETA_GATE: 'false' }) ?? '',
        /RUNKAY_BETA_ACCESS_CODE: falta/,
    );
});

test('the access code is required, and long enough, only when the beta is on', () => {
    assert.equal(betaAccessCodeProblem({}), null);

    assert.match(
        betaAccessCodeProblem({ RUNKAY_BETA_MODE: 'true' }) ?? '',
        /RUNKAY_BETA_ACCESS_CODE: falta/,
    );

    assert.match(
        betaAccessCodeProblem({ RUNKAY_BETA_MODE: 'true', RUNKAY_BETA_ACCESS_CODE: 'corto' }) ?? '',
        /entre 8 y 64/,
    );

    assert.equal(
        betaAccessCodeProblem({
            RUNKAY_BETA_MODE: 'true',
            RUNKAY_BETA_ACCESS_CODE: 'trail-2026-demo',
        }),
        null,
    );

    assert.match(
        betaAccessCodeProblem({
            RUNKAY_BETA_MODE: 'true',
            RUNKAY_BETA_ACCESS_CODE: 'trail 2026 demo',
        }) ?? '',
        /espacios/,
    );

    assert.equal(betaAccessCode({ RUNKAY_BETA_ACCESS_CODE: '  ' }), undefined);
});

test('the typed code keeps its case and drops spaces', () => {
    assert.equal(normalizeBetaAccessCode(' Trail 2026 '), 'Trail2026');
    assert.equal(normalizeBetaAccessCode(42), '');
    assert.equal(normalizeBetaAccessCode('x'.repeat(100)).length, 64);
});

test('the copy names the brand from one place and never another organization', () => {
    assert.equal(BRAND_NAME, 'Runkay');
    assert.equal(betaMessages.gateHeading, 'Estamos probando Runkay');
    assert.equal(betaMessages.gateBadge, 'Beta privada');

    assert.equal(
        betaMessages.gateHint,
        'Ingresa el código de acceso que te compartimos para entrar a la versión de prueba.',
    );

    assert.equal(betaMessages.submit, 'Entrar a la beta');
    assert.equal(betaMessages.noCode, '¿No tienes código? Pídeselo a quien te invitó.');

    assert.equal(
        betaMessages.gatePrompt,
        'Beta privada de Runkay. Ingresa el código que te compartimos.',
    );

    assert.equal(betaMessages.banner, 'Versión beta de demostración. Los datos pueden cambiar.');
    assert.ok(Object.values(betaMessages).every((text) => !/Per[uú] Trail/i.test(text)));
});
