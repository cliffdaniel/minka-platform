import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { accountState } from './accounts.js';

const now = Date.parse('2027-03-01T12:00:00Z');

describe('accountState', () => {
    it('tells active, deactivated, invited and expired invitations apart', () => {
        assert.equal(accountState({}, now), 'active');
        assert.equal(accountState({ invitationExpiresAt: '2027-03-05T12:00:00Z' }, now), 'invited');

        assert.equal(
            accountState({ invitationExpiresAt: '2027-02-27T12:00:00Z' }, now),
            'invitationExpired',
        );

        assert.equal(
            accountState(
                {
                    deactivatedAt: '2027-02-01T12:00:00Z',
                    invitationExpiresAt: '2027-03-05T12:00:00Z',
                },
                now,
            ),
            'deactivated',
        );
    });
});
