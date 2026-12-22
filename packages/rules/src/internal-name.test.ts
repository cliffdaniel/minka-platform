import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';

/**
 * The project uses `runkay` everywhere: nothing keeps the product's previous name (owner,
 * 2026-12-20; section 3 of .agents/tasks/archive/rename-internal-runkay/INSTRUCTIONS.md). This scan reads every file
 * Git tracks in the platform repository (code, config, scripts and docs, history included; the
 * submodules have their own scan) and fails on any occurrence of that name, in any case. There is no
 * allow-list, and this file builds the word instead of writing it, so it passes its own scan.
 */
const ROOT = join(__dirname, '..', '..', '..');

/** The previous name, built from two halves so no tracked file contains it. */
const PREVIOUS_NAME = ['min', 'ka'].join('');
const PREVIOUS = new RegExp(PREVIOUS_NAME, 'i');

const BINARY = /\.(png|jpe?g|gif|webp|ico|pdf|ttf|otf|woff2?|zip|gz|keystore|jar|mp4|mov)$/i;

const trackedFiles = () =>
    execFileSync('git', ['ls-files', '-z'], {
        cwd: ROOT,
        encoding: 'utf8',
        maxBuffer: 64 * 1024 * 1024,
    })
        .split('\0')
        .filter((file) => file && !BINARY.test(file));

/** Every line of `file` that names the previous name, and the file's path itself if it does. */
const leftoverNames = (file: string, text: string): string[] => [
    ...(PREVIOUS.test(file) ? [`${file}: (file name)`] : []),
    ...text
        .split('\n')
        .flatMap((line, index) =>
            PREVIOUS.test(line) ? [`${file}:${index + 1}: ${line.trim().slice(0, 160)}`] : [],
        ),
];

describe('the previous name', () => {
    it('is gone from every file of the platform repository', () => {
        const files = trackedFiles();

        assert.ok(files.length > 100, 'git ls-files listed the repository');

        const found = files.flatMap((file) => {
            let text: string;

            try {
                text = readFileSync(join(ROOT, file), 'utf8');
            } catch {
                return []; // a submodule (a folder) or a file deleted but not yet committed
            }

            return text.includes('\0') ? [] : leftoverNames(file, text);
        });

        assert.deepEqual(found, []);
    });

    it('fails on a planted name in any case, in a link, in history and in a file name', () => {
        const upper = PREVIOUS_NAME.toUpperCase();
        const title = PREVIOUS_NAME[0].toUpperCase() + PREVIOUS_NAME.slice(1);

        assert.equal(leftoverNames('docs/nuevo.md', `Bienvenido a ${upper}`).length, 1);

        assert.equal(
            leftoverNames(
                'docs/nuevo.md',
                `see https://github.com/jdanielarenasv/${PREVIOUS_NAME}-web/pull/3`,
            ).length,
            1,
        );

        assert.equal(
            leftoverNames('docs/handoff.md', `old entry\n${title} history\n${PREVIOUS_NAME}_db`)
                .length,
            2,
        );

        assert.equal(leftoverNames(`scripts/${PREVIOUS_NAME}.sh`, 'echo ok').length, 1);
        assert.deepEqual(leftoverNames('docs/nuevo.md', 'Runkay, runkay_db, RUNKAY_SITE_URL'), []);
    });
});
