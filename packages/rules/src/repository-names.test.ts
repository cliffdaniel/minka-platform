import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { spanishNameProblems } from './repository-names';

/**
 * The word list `@runkay/eslint-config` checks the names in the code with (its
 * `runkay/english-identifiers` rule): one list for names in code and names of files.
 */
const SPANISH_WORDS: ReadonlySet<string> = new Set(
    JSON.parse(
        readFileSync(require.resolve('@runkay/eslint-config/spanish-words.json'), 'utf8'),
    ) as string[],
);

const problems = (path: string): string[] => spanishNameProblems(path, SPANISH_WORDS);

/**
 * Every folder and file name in the platform repository is in English (owner, 2026-12-22; section
 * 1e of .agents/tasks/web-redesign/INSTRUCTIONS.md). Only the content of the user-facing legal
 * texts and of the owner's product PDFs stays in Spanish: their names are English too. The
 * submodules have their own scans.
 */
const ROOT = join(__dirname, '..', '..', '..');

/**
 * The old design system site, which Storybook replaces in block A of the web redesign. Block A
 * deletes the folder and this entry with it.
 */
const RETIRING = ['docs/design-system/'];

const trackedFiles = (): string[] =>
    execFileSync('git', ['ls-files', '-z'], {
        cwd: ROOT,
        encoding: 'utf8',
        maxBuffer: 64 * 1024 * 1024,
    })
        .split('\0')
        .filter((file) => file !== '' && !RETIRING.some((prefix) => file.startsWith(prefix)));

describe('repository names', () => {
    it('are in English for every folder and file of the platform repository', () => {
        const files = trackedFiles();

        assert.ok(files.length > 100, 'git ls-files listed the repository');
        assert.deepEqual(files.flatMap(problems), []);
    });

    it('fail on a Spanish word or an accent in any part of the path', () => {
        assert.equal(problems('docs/despliegue.md').length, 1);
        assert.equal(problems('docs/diagramas/index.html').length, 1);
        assert.equal(problems('.agents/tasks/archive/x/INSTRUCCIONES.md').length, 1);
        assert.equal(problems('docs/portfolio/web_04_inscripcion.png').length, 1);
        assert.equal(problems('src/app/eventos/[id]/page.tsx').length, 1);
        assert.equal(problems('docs/product/diseño.md').length, 1);
        assert.equal(problems('components/EventoCard.tsx').length, 1);
    });

    it('pass English names, including words that are English and Spanish alike', () => {
        assert.deepEqual(problems('docs/operations/deployment.md'), []);
        assert.deepEqual(problems('docs/product/01-product-vision-v0.1.pdf'), []);
        assert.deepEqual(problems('src/presentation/components/EventCard.tsx'), []);
        assert.deepEqual(problems('docs/brand/wiku-idle.svg'), []);
        assert.deepEqual(problems('scripts/beta/promote.sh'), []);
        assert.deepEqual(problems('docs/legal/selfie-search.md'), []);
    });
});
