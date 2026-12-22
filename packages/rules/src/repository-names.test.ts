import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { spanishNameProblems } from './repository-names';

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
        assert.deepEqual(files.flatMap(spanishNameProblems), []);
    });

    it('fail on a Spanish word or an accent in any part of the path', () => {
        assert.equal(spanishNameProblems('docs/despliegue.md').length, 1);
        assert.equal(spanishNameProblems('docs/diagramas/index.html').length, 1);
        assert.equal(spanishNameProblems('.agents/tasks/archive/x/INSTRUCCIONES.md').length, 1);
        assert.equal(spanishNameProblems('docs/portfolio/web_04_inscripcion.png').length, 1);
        assert.equal(spanishNameProblems('src/app/eventos/[id]/page.tsx').length, 1);
        assert.equal(spanishNameProblems('docs/product/diseño.md').length, 1);
        assert.equal(spanishNameProblems('components/EventoCard.tsx').length, 1);
    });

    it('pass English names, including words that are English and Spanish alike', () => {
        assert.deepEqual(spanishNameProblems('docs/operations/deployment.md'), []);
        assert.deepEqual(spanishNameProblems('docs/product/01-product-vision-v0.1.pdf'), []);
        assert.deepEqual(spanishNameProblems('src/presentation/components/EventCard.tsx'), []);
        assert.deepEqual(spanishNameProblems('docs/brand/wiku-idle.svg'), []);
        assert.deepEqual(spanishNameProblems('scripts/beta/promote.sh'), []);
        assert.deepEqual(spanishNameProblems('docs/legal/selfie-search.md'), []);
    });
});
