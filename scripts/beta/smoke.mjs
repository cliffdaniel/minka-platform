#!/usr/bin/env node
/**
 * Automatic part of the block I smoke test. Usage:
 *   node scripts/beta/smoke.mjs <web url> <api url> [--public] [--indexed]
 * `--public` checks the public beta (`RUNKAY_BETA_GATE=false` on the web, since 2026-12-22): no gate,
 * the beta banner on every page, still `noindex`.
 * `--indexed` (with `--public`) checks the beta open to search engines (`RUNKAY_BETA_INDEXING=true`):
 * robots.txt names the sitemap, public pages carry no `noindex` and the sitemap lists pages.
 * Checks the health endpoints, robots.txt, that a fresh browser is sent to the gate, that the API
 * refuses direct calls, and that the gate page names Runkay and nobody else. The access code is never
 * needed here: what needs it (sign-in, demo script, WhatsApp, email, bib search) is in DEMO_SCRIPT.md.
 */
const args = process.argv.slice(2);
const publicBeta = args.includes('--public');
const indexed = args.includes('--indexed');

const [web, api] = args
    .filter((arg) => !arg.startsWith('--'))
    .map((url) => url.replace(/\/+$/, ''));

if (!web || !api || (indexed && !publicBeta)) {
    console.error('Usage: node scripts/beta/smoke.mjs <web url> <api url> [--public [--indexed]]');
    process.exit(2);
}

const checks = [];

const check = async (name, run) => {
    try {
        await run();
        checks.push([name, 'ok']);
    } catch (error) {
        checks.push([name, `FAIL: ${error instanceof Error ? error.message : String(error)}`]);
    }
};

const expect = (condition, message) => {
    if (!condition) {
        throw new Error(message);
    }
};

const get = (url, init) => fetch(url, { redirect: 'manual', ...init });

await check('web /health is 200', async () =>
    expect((await get(`${web}/health`)).status === 200, 'not 200'),
);

await check('api /api/health is 200', async () =>
    expect((await get(`${api}/api/health`)).status === 200, 'not 200'),
);

const robotsRule = indexed ? 'lets search engines in' : 'disallows everything';

await check(`robots.txt ${robotsRule}`, async () => {
    const text = await (await get(`${web}/robots.txt`)).text();
    const isClosed = /Disallow:\s*\/\s*$/m.test(text);

    expect(isClosed !== indexed, text.slice(0, 80));
    expect(!indexed || text.includes(`Sitemap: ${web}/sitemap.xml`), 'no sitemap address');
});

if (indexed) {
    await check('the sitemap lists the public pages', async () => {
        const response = await get(`${web}/sitemap.xml`);
        const text = await response.text();

        expect(response.status === 200, `status ${response.status}`);
        expect(text.includes(`<loc>${web}/eventos</loc>`), 'the events page is missing');
        expect(text.includes(`<loc>${web}/eventos/`), 'no event is listed');
    });

    await check('sign-in stays out of search engines', async () =>
        expect((await (await get(`${web}/login`)).text()).includes('noindex'), 'no noindex'),
    );
}

if (publicBeta) {
    const noindexRule = indexed ? 'without noindex' : 'with noindex';

    await check(`a fresh browser sees the page with the beta banner, ${noindexRule}`, async () => {
        const response = await get(`${web}/eventos`, { headers: { accept: 'text/html' } });

        expect(response.status === 200, `status ${response.status}`);
        const isHidden = (response.headers.get('x-robots-tag') ?? '').includes('noindex');

        expect(isHidden !== indexed, `X-Robots-Tag noindex: ${isHidden}`);
        // The banner marks «beta» with <strong>, and React may add comments: compare the text.
        const text = (await response.text()).replaceAll(/<[^>]*>/g, '').replaceAll(/\s+/g, ' ');

        expect(
            text.includes('Versión beta de demostración. Los datos pueden cambiar.'),
            'banner missing',
        );
    });

    await check('images need no code (an unknown photo is a 404)', async () => {
        const response = await get(
            `${web}/media/photos/00000000-0000-4000-8000-000000000000/thumb`,
        );

        expect(response.status === 404, `status ${response.status}`);
    });

    await check('the gate page sends people back to the site', async () => {
        const response = await get(`${web}/beta?volver=%2Feventos`, {
            headers: { accept: 'text/html' },
        });

        expect([302, 303, 307, 308].includes(response.status), `status ${response.status}`);

        expect(
            (response.headers.get('location') ?? '').endsWith('/eventos'),
            'no redirect to the page',
        );
    });
} else {
    await check('a fresh browser is sent to the gate, with noindex', async () => {
        const response = await get(`${web}/eventos`, { headers: { accept: 'text/html' } });

        expect([302, 303, 307, 308].includes(response.status), `status ${response.status}`);

        expect(
            (response.headers.get('location') ?? '').includes('/beta?volver='),
            'no redirect to /beta',
        );

        expect((response.headers.get('x-robots-tag') ?? '').includes('noindex'), 'no X-Robots-Tag');
    });

    await check('photos are refused without the code', async () => {
        const response = await get(
            `${web}/media/photos/00000000-0000-4000-8000-000000000000/thumb`,
        );

        expect(response.status === 401, `status ${response.status}`);
    });

    await check('the gate page shows the Runkay prompt only', async () => {
        const html = await (await get(`${web}/beta`, { headers: { accept: 'text/html' } })).text();

        expect(html.includes('Estamos probando Runkay'), 'prompt missing');
        expect(!/Per[uú] Trail/i.test(html), 'mentions another organization');
    });
}

await check('the API refuses calls that do not come from the web', async () => {
    expect((await get(`${api}/api/events`)).status === 403, 'public endpoint answered');
});

for (const [name, result] of checks) {
    console.log(`${result === 'ok' ? '✓' : '✗'} ${name}${result === 'ok' ? '' : ` — ${result}`}`);
}

process.exit(checks.every(([, result]) => result === 'ok') ? 0 : 1);
