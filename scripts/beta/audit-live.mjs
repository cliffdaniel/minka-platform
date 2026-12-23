#!/usr/bin/env node
/**
 * Read-only audit of a published web (block M): every public page and every event, organizer and
 * brand it can find, at 390 px and 1440 px, with Playwright. Usage:
 *   node scripts/beta/audit-live.mjs <web url> <output folder> [--widths=390,1440] [--limit=N]
 *       [--seeds=<file>] [--only-seeds]
 * `--seeds` names a file with one more path per line (for example events that no page links to):
 * they are audited too, and `discovery.json` says which of them the site links to. With
 * `--only-seeds`, only the seeds are audited (no discovery), for example on a brand subdomain.
 * Anonymous GET requests only: the browser aborts every request that is not GET, HEAD or OPTIONS
 * (server actions, beacons), so nothing is created on the site. Two pages load at a time.
 * Writes `discovery.json`, `pages.json` (one row per page and width), `summary.json` and
 * screenshots to the output folder. It never signs in and needs no secret.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { discover, pool, STATIC_PAGES } from './audit-live/discover.mjs';
import { auditPage, problemsOf } from './audit-live/page-audit.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const { chromium } = createRequire(join(root, 'runkay-web/package.json'))('@playwright/test');

const args = process.argv.slice(2);

const option = (name, fallback) =>
    args.find((arg) => arg.startsWith(`--${name}=`))?.split('=')[1] ?? fallback;

const [webArgument, out] = args.filter((arg) => !arg.startsWith('--'));

if (!webArgument || !out) {
    console.error('Usage: node scripts/beta/audit-live.mjs <web url> <output folder>');
    process.exit(2);
}

const web = webArgument.replace(/\/+$/, '');
const widths = option('widths', '390,1440').split(',').map(Number);
const limit = Number(option('limit', '0'));
const seedsFile = option('seeds', '');
const onlySeeds = args.includes('--only-seeds');

const seeds = seedsFile
    ? readFileSync(seedsFile, 'utf8')
          .split('\n')
          .map((line) => line.trim())
          .filter((line) => line.startsWith('/'))
    : [];

/** How many rows match. */
const countOf = (rows, filter) => rows.filter(filter).length;

/** The totals of the run. */
const summarize = (rows, seconds) => {
    const count = (filter) => countOf(rows, filter);
    const loaded = rows.filter((row) => !row.error);

    return {
        web,
        loads: rows.length,
        seconds,
        errors: count((row) => row.error),
        status4xx5xx: count((row) => row.status >= 400),
        overflow: count((row) => row.overflow),
        brokenImages: count((row) => row.brokenImages?.length),
        consoleErrors: count((row) => row.consoleErrors.length),
        pageErrors: count((row) => row.pageErrors.length),
        badSubresources: count((row) => row.badResponses.length),
        failedRequests: count((row) => row.failedRequests.length),
        blockedNonGet: count((row) => row.blocked.length),
        noBanner: countOf(loaded, (row) => !row.bannerVisible),
        noMakerCredit: countOf(loaded, (row) => !row.makerCredit),
        noIndexHeaderMissing: countOf(
            loaded,
            (row) => !row.headers?.xRobotsTag?.includes('noindex'),
        ),
        localhostInHtml: count((row) => row.localhostInHtml),
    };
};

mkdirSync(join(out, 'shots'), { recursive: true });

const discovery = onlySeeds
    ? { fetched: 0, found: Object.fromEntries(seeds.map((seed) => [seed, 'seed'])) }
    : await discover(web, seeds);

writeFileSync(join(out, 'discovery.json'), JSON.stringify(discovery, null, 4));

console.log(
    `discovery: ${discovery.fetched} fetched, ${Object.keys(discovery.found).length} found`,
);

const targets = [
    ...(onlySeeds ? [] : STATIC_PAGES.map((path) => [path, 'static'])),
    ...Object.entries(discovery.found),
].slice(0, limit || undefined);

const jobs = targets.flatMap(([path, kind]) => widths.map((width) => ({ path, width, kind })));
const browser = await chromium.launch();
const started = Date.now();

const rows = await pool(jobs, async (job, index) => {
    const row = await auditPage(browser, job, { web, out });
    const problems = problemsOf(row);

    console.log(
        `[${index + 1}/${jobs.length}] ${job.width} ${job.path} ${problems.join(', ') || 'ok'}`,
    );

    return row;
});

await browser.close();
writeFileSync(join(out, 'pages.json'), JSON.stringify(rows, null, 4));

const summary = summarize(rows, Math.round((Date.now() - started) / 1000));

writeFileSync(join(out, 'summary.json'), JSON.stringify(summary, null, 4));
console.log(JSON.stringify(summary, null, 4));
