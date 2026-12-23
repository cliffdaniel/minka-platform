#!/usr/bin/env node
/**
 * Builds runkay-web's Storybook (the design system) and publishes it.
 *
 * Usage, from the platform root:
 *   npm run storybook:deploy                     Vercel (design.runkay.com) when VERCEL_TOKEN,
 *                                                VERCEL_ORG_ID and VERCEL_PROJECT_ID are set;
 *                                                otherwise the gh-pages fallback, as a dry run
 *   npm run storybook:deploy -- --target gh-pages --push
 *                                                replaces design-system/, architecture/, the
 *                                                home page and the diagramas/ redirects on the
 *                                                gh-pages branch and pushes it (as jdanielarenasv)
 *   --skip-build      publish the build already in runkay-web/storybook-static
 *   --remote <url>    the repository of the gh-pages branch (default: runkay-platform)
 *
 * See docs/operations/deployment.md.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';

import {
    BUILD_DIR,
    buildStep,
    chooseTarget,
    DEFAULT_REMOTE,
    ghPagesSteps,
    vercelSteps,
} from './storybook-deploy/steps.mjs';

const { values } = parseArgs({
    options: {
        target: { type: 'string' },
        push: { type: 'boolean', default: false },
        'skip-build': { type: 'boolean', default: false },
        remote: { type: 'string', default: DEFAULT_REMOTE },
    },
});

/** @param {import('./storybook-deploy/steps.mjs').Step} step */
const run = ({ command, args, cwd, env }) => {
    console.log(`$ ${command} ${args.join(' ')}`);

    const result = spawnSync(command, args, {
        cwd,
        stdio: 'inherit',
        env: { ...process.env, ...env },
    });

    if (result.status !== 0) {
        throw new Error(`${command} exited with ${String(result.status)}`);
    }
};

const target = chooseTarget(values.target, process.env);

if (!values['skip-build']) {
    run(buildStep());
}

if (!existsSync(path.join(BUILD_DIR, 'index.html'))) {
    throw new Error(`No Storybook build in ${BUILD_DIR}: run without --skip-build.`);
}

if (target === 'vercel') {
    for (const step of vercelSteps(process.env)) {
        run(step);
    }
} else {
    const sourceSha = execFileSync('git', ['-C', 'runkay-web', 'rev-parse', '--short', 'HEAD'], {
        encoding: 'utf8',
    }).trim();

    const cloneDir = path.join(mkdtempSync(path.join(tmpdir(), 'runkay-gh-pages-')), 'pages');

    for (const step of ghPagesSteps({
        cloneDir,
        remote: values.remote,
        sourceSha,
        push: values.push,
    })) {
        run(step);
    }

    console.log(
        values.push
            ? 'Published: https://jdanielarenasv.github.io/runkay-platform/design-system/'
            : `Dry run: the commit is in ${cloneDir}. Run again with --push to publish it.`,
    );
}
