import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { describe, it } from 'node:test';

/**
 * Every relative link in a Markdown file of the platform repository points to a file or folder that
 * exists, and every `#anchor` into a Markdown file names one of its headings (section 1f of
 * .agents/tasks/archive/web-redesign/INSTRUCTIONS.md: moved and translated documents keep working links).
 * Web addresses and mail links are not checked.
 */
const ROOT = join(__dirname, '..', '..', '..');

const INLINE_LINK = /!?\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g;
const REFERENCE_LINK = /^\s*\[[^\]]+\]:\s*<?(\S+?)>?(?:\s+"[^"]*")?\s*$/gm;
const FENCE = /^(```|~~~)[\s\S]*?^\1/gm;
const INLINE_CODE = /`[^`\n]*`/g;

const isExternal = (target: string): boolean =>
    /^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('/');

const HEADING = /^#{1,6}\s+(.+?)\s*#*\s*$/gm;
const HTML_ANCHOR = /<a\s+(?:id|name)="([^"]+)"/g;

/** GitHub's anchor for a heading: rendered text, lowercase, punctuation removed, spaces → hyphens. */
export const headingSlug = (heading: string): string =>
    heading
        .replaceAll(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replaceAll(/[`*]/g, '')
        .toLowerCase()
        .replaceAll(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, '')
        .replaceAll(' ', '-');

/** Every anchor a Markdown text offers, with GitHub's `-1`, `-2` suffixes for repeated headings. */
export const anchorsOf = (text: string): Set<string> => {
    const seen = new Map<string, number>();
    const anchors = new Set<string>();
    const prose = text.replaceAll(FENCE, '');

    for (const match of prose.matchAll(HEADING)) {
        const slug = headingSlug(match[1]);
        const count = seen.get(slug) ?? 0;

        anchors.add(count === 0 ? slug : `${slug}-${String(count)}`);
        seen.set(slug, count + 1);
    }

    for (const match of prose.matchAll(HTML_ANCHOR)) {
        anchors.add(match[1]);
    }

    return anchors;
};

/** The relative link targets of a Markdown text, without code blocks or inline code. */
export const relativeLinks = (text: string): string[] => {
    const prose = text.replaceAll(FENCE, '').replaceAll(INLINE_CODE, '');

    const targets = [...prose.matchAll(INLINE_LINK), ...prose.matchAll(REFERENCE_LINK)].map(
        (match) => match[1],
    );

    return targets.filter((target) => target !== '' && !isExternal(target));
};

const anchorCache = new Map<string, Set<string>>();

const anchorsOfFile = (path: string): Set<string> => {
    const cached = anchorCache.get(path);

    if (cached) {
        return cached;
    }

    const anchors = anchorsOf(readFileSync(path, 'utf8'));

    anchorCache.set(path, anchors);

    return anchors;
};

const brokenLinks = (file: string): string[] => {
    const text = readFileSync(join(ROOT, file), 'utf8');

    return relativeLinks(text).flatMap((target) => {
        const parts = target.split('#');
        const path = decodeURIComponent(parts[0]);

        const resolved =
            path === '' ? join(ROOT, file) : normalize(join(ROOT, dirname(file), path));

        if (path !== '' && !existsSync(resolved)) {
            return [`${file}: ${target}`];
        }

        // `at` is `undefined` when the target has no `#`.
        const anchor = decodeURIComponent(parts.at(1) ?? '');
        const checksAnchor = anchor !== '' && resolved.endsWith('.md');

        return checksAnchor && !anchorsOfFile(resolved).has(anchor) ? [`${file}: ${target}`] : [];
    });
};

const markdownFiles = (): string[] =>
    execFileSync('git', ['ls-files', '-z', '*.md'], { cwd: ROOT, encoding: 'utf8' })
        .split('\0')
        .filter((file) => file !== '' && existsSync(join(ROOT, file)));

describe('Markdown links', () => {
    it('point to files that exist in every Markdown file of the platform repository', () => {
        const files = markdownFiles();

        assert.ok(files.length > 20, 'git ls-files listed the Markdown files');
        assert.deepEqual(files.flatMap(brokenLinks), []);
    });

    it('are read from inline links, images and references, but not from code', () => {
        const text = [
            'See [the guide](docs/guide.md#start) and ![logo](brand/logo.svg "Logo").',
            '[ref]: ../other.md',
            'Not `[code](skipped.md)` nor [web](https://runkay.com), but [anchor](#top).',
            '```',
            '[fenced](skipped-too.md)',
            '```',
        ].join('\n');

        assert.deepEqual(relativeLinks(text), [
            'docs/guide.md#start',
            'brand/logo.svg',
            '#top',
            '../other.md',
        ]);
    });

    it('find anchors the way GitHub builds them', () => {
        const text = [
            '# Runkay deployment',
            '## Amazon Rekognition (owner steps)',
            '## Brand subdomains (`events-brands` block G)',
            '## Búsqueda por selfie',
            '## Summary',
            '## Summary',
            '<a id="custom-anchor"></a>',
        ].join('\n');

        assert.deepEqual(
            [...anchorsOf(text)],
            [
                'runkay-deployment',
                'amazon-rekognition-owner-steps',
                'brand-subdomains-events-brands-block-g',
                'búsqueda-por-selfie',
                'summary',
                'summary-1',
                'custom-anchor',
            ],
        );
    });
});
