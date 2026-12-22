import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    BUILD_DIR,
    chooseTarget,
    DEFAULT_REMOTE,
    GH_PAGES_FOLDER,
    ghPagesSteps,
    vercelSteps,
} from './steps.mjs';

const vercelEnv = { VERCEL_TOKEN: 'token', VERCEL_ORG_ID: 'team', VERCEL_PROJECT_ID: 'design' };

describe('storybook:deploy', () => {
    it('deploys to Vercel when its token is set and falls back to gh-pages otherwise', () => {
        assert.equal(chooseTarget(undefined, vercelEnv), 'vercel');
        assert.equal(chooseTarget(undefined, {}), 'gh-pages');
        assert.equal(chooseTarget('gh-pages', vercelEnv), 'gh-pages');
        assert.throws(() => chooseTarget('netlify', {}), /Unknown --target/u);
    });

    it('deploys the static build to the Vercel project as production', () => {
        const [step] = vercelSteps(vercelEnv);

        assert.equal(step.command, 'npx');
        assert.deepEqual(step.args, ['--yes', 'vercel', 'deploy', BUILD_DIR, '--prod', '--yes']);
        assert.deepEqual(step.env, vercelEnv);

        assert.throws(
            () => vercelSteps({ VERCEL_TOKEN: 'token' }),
            /VERCEL_ORG_ID, VERCEL_PROJECT_ID/u,
        );
    });

    it('only replaces design-system/ on gh-pages and never deletes or force-pushes the branch', () => {
        const steps = ghPagesSteps({
            cloneDir: '/tmp/pages',
            remote: DEFAULT_REMOTE,
            sourceSha: 'abc1234',
            push: true,
        });

        const lines = steps.map(({ command, args }) => [command, ...args].join(' '));

        assert.ok(lines[0].startsWith('git clone --branch gh-pages --single-branch'));
        assert.ok(lines.includes(`git rm -r -q --ignore-unmatch ${GH_PAGES_FOLDER}`));
        assert.ok(lines.includes(`cp -R ${BUILD_DIR} /tmp/pages/${GH_PAGES_FOLDER}`));
        assert.equal(lines.at(-1), `git push ${DEFAULT_REMOTE} gh-pages`);

        for (const line of lines) {
            assert.doesNotMatch(line, /--force|\s-f\b|--delete|:gh-pages|branch -D/u);
        }
    });

    it('stops after the commit without --push', () => {
        const steps = ghPagesSteps({
            cloneDir: '/tmp/pages',
            remote: DEFAULT_REMOTE,
            sourceSha: 'abc1234',
            push: false,
        });

        assert.ok(steps.every(({ args }) => args[0] !== 'push'));

        assert.match(
            steps.at(-1)?.args.join(' ') ?? '',
            /^commit -q -m Deploy the Runkay design system/u,
        );
    });
});
