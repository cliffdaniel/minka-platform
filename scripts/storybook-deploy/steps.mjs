/**
 * The steps that publish the design system (runkay-web's static Storybook build). Pure: the CLI
 * (`scripts/deploy-storybook.mjs`) runs them, and `steps.test.mjs` checks them.
 */

/** Where the static build ends up, relative to the platform root. */
export const BUILD_DIR = 'runkay-web/storybook-static';

/** The only folder of the `gh-pages` branch the fallback replaces: the rest of the branch stays. */
export const GH_PAGES_FOLDER = 'design-system';

/** The platform repository, pushed only as jdanielarenasv (AGENTS.md). */
export const DEFAULT_REMOTE = 'git@github.com:jdanielarenasv/runkay-platform.git';

/**
 * Vercel when its token is set (design.runkay.com), else the `gh-pages` fallback
 * (https://jdanielarenasv.github.io/runkay-platform/design-system/).
 *
 * @param {string | undefined} requested `--target`
 * @param {NodeJS.ProcessEnv} env
 * @returns {'vercel' | 'gh-pages'}
 */
export const chooseTarget = (requested, env) => {
    if (requested === 'vercel' || requested === 'gh-pages') {
        return requested;
    }

    if (requested !== undefined) {
        throw new Error(`Unknown --target "${requested}": use vercel or gh-pages.`);
    }

    return env.VERCEL_TOKEN ? 'vercel' : 'gh-pages';
};

/** @typedef {{ command: string; args: string[]; cwd?: string; env?: Record<string, string> }} Step */

/** @returns {Step} */
export const buildStep = () => ({
    command: 'npm',
    args: ['run', 'build-storybook', '--workspace', 'runkay-web'],
});

/**
 * Deploys the build as a production deployment of the Vercel project that serves
 * design.runkay.com. `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` pick the project; the CLI is fetched
 * by npx when it runs, so it is not a dependency of the repository.
 *
 * @param {NodeJS.ProcessEnv} env
 * @returns {Step[]}
 */
export const vercelSteps = (env) => {
    const missing = ['VERCEL_TOKEN', 'VERCEL_ORG_ID', 'VERCEL_PROJECT_ID'].filter(
        (name) => !env[name],
    );

    if (missing.length > 0) {
        throw new Error(`Set ${missing.join(', ')} to deploy to Vercel (see deployment.md).`);
    }

    return [
        {
            command: 'npx',
            args: ['--yes', 'vercel', 'deploy', BUILD_DIR, '--prod', '--yes'],
            env: {
                VERCEL_TOKEN: String(env.VERCEL_TOKEN),
                VERCEL_ORG_ID: String(env.VERCEL_ORG_ID),
                VERCEL_PROJECT_ID: String(env.VERCEL_PROJECT_ID),
            },
        },
    ];
};

/**
 * Replaces `design-system/` on the `gh-pages` branch with the build, in a fresh clone of that
 * branch, and commits it. It never deletes the branch nor rewrites its history; the push is a
 * plain fast-forward and only happens with `push`.
 *
 * @param {{ cloneDir: string; remote: string; sourceSha: string; push: boolean }} options
 * @returns {Step[]}
 */
export const ghPagesSteps = ({ cloneDir, remote, sourceSha, push }) => {
    const steps = [
        {
            command: 'git',
            args: [
                'clone',
                '--branch',
                'gh-pages',
                '--single-branch',
                '--depth',
                '1',
                remote,
                cloneDir,
            ],
        },
        {
            command: 'git',
            args: ['rm', '-r', '-q', '--ignore-unmatch', GH_PAGES_FOLDER],
            cwd: cloneDir,
        },
        { command: 'cp', args: ['-R', BUILD_DIR, `${cloneDir}/${GH_PAGES_FOLDER}`] },
        { command: 'git', args: ['add', '--all', GH_PAGES_FOLDER], cwd: cloneDir },
        {
            command: 'git',
            args: [
                'commit',
                '-q',
                '-m',
                `Deploy the Runkay design system (Storybook) from runkay-web ${sourceSha}`,
            ],
            cwd: cloneDir,
        },
    ];

    return push
        ? [...steps, { command: 'git', args: ['push', remote, 'gh-pages'], cwd: cloneDir }]
        : steps;
};
