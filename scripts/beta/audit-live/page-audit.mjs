/**
 * One page at one width for `audit-live.mjs`: loads it as an anonymous visitor, lets it settle and
 * records what the audit checks. Every request that is not GET, HEAD or OPTIONS is aborted.
 */
import { join } from 'node:path';

import {
    readChrome,
    readImages,
    readMakerCredit,
    readMetadata,
    readOverflow,
    scrollThrough,
} from './inspect.mjs';

const READ_ONLY_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

/** Long enough for the header to finish its transition after the scroll back to the top. */
const SETTLE_MS = 800;

const slugOf = (path) =>
    path
        .replace(/^\//, '')
        .replaceAll(/[/?=&]+/g, '_')
        .replace(/_+$/, '') || 'home';

/** Aborts writes and collects console errors, failed requests and 4xx/5xx responses. */
const watch = async (page) => {
    const seen = {
        consoleErrors: [],
        pageErrors: [],
        badResponses: [],
        failedRequests: [],
        blocked: [],
    };

    await page.route('**/*', (route) => {
        const request = route.request();

        if (READ_ONLY_METHODS.has(request.method())) {
            return route.continue();
        }

        seen.blocked.push(`${request.method()} ${request.url()}`);

        return route.abort('blockedbyclient');
    });

    page.on('console', (message) => {
        if (message.type() === 'error') {
            seen.consoleErrors.push(message.text().slice(0, 300));
        }
    });

    page.on('pageerror', (error) => seen.pageErrors.push(String(error).slice(0, 300)));

    page.on('response', (response) => {
        if (response.status() >= 400) {
            const type = response.request().resourceType();

            seen.badResponses.push(`${response.status()} ${type} ${response.url()}`);
        }
    });

    page.on('requestfailed', (request) => {
        const failure = request.failure()?.errorText ?? '';

        if (!failure.includes('BLOCKED_BY_CLIENT')) {
            seen.failedRequests.push(`${failure} ${request.resourceType()} ${request.url()}`);
        }
    });

    return seen;
};

/** Opens the page, lets lazy content load and reads it. */
const load = async (page, url) => {
    const response = await page.goto(url, { waitUntil: 'load', timeout: 45_000 });
    const headers = response?.headers() ?? {};

    await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => undefined);
    await page.evaluate(scrollThrough);
    await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => undefined);
    await page.waitForTimeout(SETTLE_MS);

    return {
        status: response?.status(),
        finalUrl: page.url(),
        headers: {
            cacheControl: headers['cache-control'] ?? null,
            xRobotsTag: headers['x-robots-tag'] ?? null,
            xVercelCache: headers['x-vercel-cache'] ?? null,
        },
        ...(await page.evaluate(readMetadata)),
        ...(await page.evaluate(readOverflow)),
        ...(await page.evaluate(readImages)),
        ...(await page.evaluate(readChrome)),
        ...(await page.evaluate(readMakerCredit)),
    };
};

/** Audits `path` at `width`; static pages get a full-page PNG, the rest a viewport JPEG. */
export const auditPage = async (browser, { path, width, kind }, { web, out }) => {
    const context = await browser.newContext({
        viewport: { width, height: width < 600 ? 844 : 900 },
        deviceScaleFactor: 1,
    });

    const page = await context.newPage();
    const seen = await watch(page);
    const row = { path, width, kind };
    const full = kind === 'static';

    try {
        Object.assign(row, await load(page, `${web}${path}`));

        await page.screenshot({
            path: join(out, 'shots', `${slugOf(path)}-${width}.${full ? 'png' : 'jpeg'}`),
            fullPage: full,
            ...(full ? {} : { type: 'jpeg', quality: 60 }),
        });
    } catch (error) {
        row.error = String(error).slice(0, 300);
    }

    await context.close();

    return { ...row, ...seen };
};

/** The problems of one row, for the progress line. */
export const problemsOf = (row) =>
    [
        row.error && 'error',
        row.status >= 400 && `status ${row.status}`,
        row.overflow && 'overflow',
        row.brokenImages?.length && `${row.brokenImages.length} broken img`,
        row.consoleErrors.length && `${row.consoleErrors.length} console`,
        row.badResponses.length && `${row.badResponses.length} 4xx/5xx`,
    ].filter(Boolean);
