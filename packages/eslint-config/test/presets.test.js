import assert from 'node:assert/strict';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { ESLint } from 'eslint';

import { base, nest, next, reactNative } from '../index.js';

const FIXTURES = join(import.meta.dirname, 'fixtures');

/** @param {import('eslint').Linter.Config[]} config */
const lint = async (config, file) => {
    const eslint = new ESLint({ cwd: FIXTURES, overrideConfigFile: true, overrideConfig: config });
    const [result] = await eslint.lintFiles([file]);

    return result?.messages ?? [];
};

/** @param {import('eslint').Linter.LintMessage[]} messages */
const ruleIds = (messages) => [...new Set(messages.map(({ ruleId }) => ruleId ?? 'fatal'))].sort();

const options = { tsconfigRootDir: FIXTURES };

describe('presets', () => {
    for (const [name, preset] of Object.entries({ base, nest, next, reactNative })) {
        it(`${name} lints clean code without problems`, async () => {
            const messages = await lint(preset(options), 'src/domain/event-capacity.ts');

            assert.deepEqual(messages, []);
        });
    }

    it('reports crowded code: blank lines, braces and magic numbers', async () => {
        const messages = await lint(base(options), 'src/domain/crowded.ts');

        assert.deepEqual(ruleIds(messages), [
            '@stylistic/padding-line-between-statements',
            '@typescript-eslint/no-magic-numbers',
            'curly',
        ]);
    });

    it('next lints a component and an App Router page without problems', async () => {
        const config = next(options);

        assert.deepEqual(
            await lint(config, 'src/presentation/components/EventCard/EventCard.tsx'),
            [],
        );

        assert.deepEqual(await lint(config, 'app/(public)/events/page.tsx'), []);
    });
});
