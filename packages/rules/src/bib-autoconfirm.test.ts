import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    bibAutoconfirmConfidence,
    bibAutoconfirmMessages,
    bibAutoconfirmProblem,
    DEFAULT_BIB_AUTOCONFIRM_CONFIDENCE,
    isHighConfidenceBib,
} from './bib-autoconfirm.js';

describe('bib auto-confirmation', () => {
    it('uses 0.95 unless the environment sets a valid threshold', () => {
        assert.equal(DEFAULT_BIB_AUTOCONFIRM_CONFIDENCE, 0.95);
        assert.equal(bibAutoconfirmConfidence({}), 0.95);
        assert.equal(bibAutoconfirmConfidence({ RUNKAY_BIB_AUTOCONFIRM_CONFIDENCE: '0.9' }), 0.9);
        assert.equal(bibAutoconfirmConfidence({ RUNKAY_BIB_AUTOCONFIRM_CONFIDENCE: '1' }), 1);

        for (const wrong of ['95', '0', '1.5', 'alta', '-0.5']) {
            assert.equal(
                bibAutoconfirmConfidence({ RUNKAY_BIB_AUTOCONFIRM_CONFIDENCE: wrong }),
                0.95,
            );

            assert.match(
                bibAutoconfirmProblem({ RUNKAY_BIB_AUTOCONFIRM_CONFIDENCE: wrong }) ?? '',
                /above 0 and up to 1/,
            );
        }

        assert.equal(bibAutoconfirmProblem({}), null);
        assert.equal(bibAutoconfirmProblem({ RUNKAY_BIB_AUTOCONFIRM_CONFIDENCE: '0.97' }), null);
    });

    it('confirms only suggestions at or above the threshold, never one without a confidence', () => {
        assert.equal(isHighConfidenceBib(0.95, 0.95), true);
        assert.equal(isHighConfidenceBib(0.99, 0.95), true);
        assert.equal(isHighConfidenceBib(0.9499, 0.95), false);
        assert.equal(isHighConfidenceBib(null, 0.95), false);
        assert.equal(isHighConfidenceBib(undefined, 0.95), false);
        assert.equal(isHighConfidenceBib(Number.NaN, 0.95), false);
    });

    it('explains the action and its result in Spanish', () => {
        assert.match(bibAutoconfirmMessages.help, /confianza alta/);

        assert.equal(
            bibAutoconfirmMessages.done(1, 1),
            'Confirmamos 1 dorsal en 1 foto. Ya aparecen en la búsqueda.',
        );

        assert.match(bibAutoconfirmMessages.done(0, 0), /No hay sugerencias/);
    });
});
