import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { nextBibs, normalizeDeliveredTo, normalizeKitCode, normalizeRegistrationBib, parseBibStart } from './kits';

describe('kits and bibs', () => {
    it('normalizes bibs like the photo search', () => {
        assert.equal(normalizeRegistrationBib(' #008 '), '8');
        assert.equal(normalizeRegistrationBib('a12'), 'A12');
        assert.equal(normalizeRegistrationBib('ABC'), null);
        assert.equal(normalizeRegistrationBib(null), null);
    });

    it('numbers a modality skipping the bibs already used', () => {
        assert.deepEqual(nextBibs(new Set(['2', '3', '7']), 4, 1), ['1', '4', '5', '6']);
        assert.deepEqual(nextBibs(new Set(), 2, 100), ['100', '101']);
        assert.deepEqual(nextBibs(new Set(), 0, 1), []);
    });

    it('reads the start number', () => {
        assert.equal(parseBibStart(''), 1);
        assert.equal(parseBibStart('100'), 100);
        assert.equal(parseBibStart('0'), null);
        assert.equal(parseBibStart('1e3'), null);
    });

    it('takes the code from the QR address or from what was typed', () => {
        const code = 'Ab_cd-0123456789xyzABCDEF';
        assert.equal(normalizeKitCode(code), code);
        assert.equal(normalizeKitCode(`http://192.168.1.20:3000/dashboard/eventos/e1/kits?codigo=${code}`), code);
        assert.equal(normalizeKitCode('corto'), null);
        assert.equal(normalizeKitCode('%E0%A4%A' + code), null);
        assert.equal(normalizeKitCode(''), null);
    });

    it('keeps who received the kit short', () => {
        assert.equal(normalizeDeliveredTo('  Ana   Torres '), 'Ana Torres');
        assert.equal(normalizeDeliveredTo(''), null);
        assert.equal(normalizeDeliveredTo('x'.repeat(121)), false);
    });
});
