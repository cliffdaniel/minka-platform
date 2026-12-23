import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { accountLinkProblemOf, accountLinkStatus } from './account-links.js';

describe('account links', () => {
    it('maps each problem to its HTTP status and back', () => {
        assert.equal(accountLinkProblemOf(accountLinkStatus.expired), 'expired');
        assert.equal(accountLinkProblemOf(409), 'used');
        assert.equal(accountLinkProblemOf(404), 'invalid');
        assert.equal(accountLinkProblemOf(500), null);
    });
});
