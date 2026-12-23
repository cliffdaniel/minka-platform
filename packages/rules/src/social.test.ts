import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { isSocialProvider, socialProviderName, socialProviders } from './social.js';

describe('social sign-in providers', () => {
    it('recognizes only the five supported providers', () => {
        for (const provider of socialProviders) {
            assert.equal(isSocialProvider(provider), true);
        }

        assert.equal(isSocialProvider('garmin'), true);
        assert.equal(isSocialProvider('Google'), false);
        assert.equal(isSocialProvider('twitter'), false);
        assert.equal(isSocialProvider('sign-up'), false);
        assert.equal(isSocialProvider(undefined), false);
    });

    it('names each provider for its button', () => {
        assert.deepEqual(socialProviders.map(socialProviderName), [
            'Google',
            'Facebook',
            'Apple',
            'Strava',
            'Garmin Connect',
        ]);
    });
});
