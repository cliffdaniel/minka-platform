/**
 * The steps that publish the design system (runkay-web's static Storybook build). Pure: the CLI
 * (`scripts/deploy-storybook.mjs`) runs them, and `steps.test.mjs` checks them.
 */

/** Where the static build ends up, relative to the platform root. */
export const BUILD_DIR = 'runkay-web/storybook-static';

/** The folder of the `gh-pages` branch that holds the design system. */
export const GH_PAGES_FOLDER = 'design-system';

/** The architecture docs, published next to the design system so the home page can link them. */
export const ARCHITECTURE_DIR = 'docs/architecture';

export const GH_PAGES_ARCHITECTURE = 'architecture';

/**
 * The library's other pages, copied on every deploy so they never go stale: the home page (in
 * Spanish, people read it) and redirects from the old Spanish diagram copy (`diagramas/`) to the
 * architecture docs, for the links that still point there. Source in the repository → path on
 * `gh-pages`.
 */
export const GH_PAGES_FILES = [
    ['scripts/storybook-deploy/gh-pages/home.html', 'index.html'],
    ['scripts/storybook-deploy/gh-pages/old-diagrams.html', 'diagramas/index.html'],
    ['scripts/storybook-deploy/gh-pages/old-architecture.html', 'diagramas/arquitectura.html'],
    ['scripts/storybook-deploy/gh-pages/old-database.html', 'diagramas/base-de-datos.html'],
];

/** Everything the deploy replaces on `gh-pages`; the rest of the branch (`.nojekyll`) stays. */
export const GH_PAGES_MANAGED = [GH_PAGES_FOLDER, GH_PAGES_ARCHITECTURE, 'diagramas', 'index.html'];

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
 * Replaces the design system, the architecture docs, the home page and the old `diagramas/`
 * redirects on the `gh-pages` branch, in a fresh clone of that branch, and commits it. It never
 * deletes the branch nor rewrites its history; the push is a plain fast-forward and only happens
 * with `push`.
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
            args: ['rm', '-r', '-q', '--ignore-unmatch', ...GH_PAGES_MANAGED],
            cwd: cloneDir,
        },
        { command: 'cp', args: ['-R', BUILD_DIR, `${cloneDir}/${GH_PAGES_FOLDER}`] },
        { command: 'cp', args: ['-R', ARCHITECTURE_DIR, `${cloneDir}/${GH_PAGES_ARCHITECTURE}`] },
        { command: 'mkdir', args: ['-p', `${cloneDir}/diagramas`] },
        ...GH_PAGES_FILES.map(([source, target]) => ({
            command: 'cp',
            args: [source, `${cloneDir}/${target}`],
        })),
        { command: 'git', args: ['add', '--all', ...GH_PAGES_MANAGED], cwd: cloneDir },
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
