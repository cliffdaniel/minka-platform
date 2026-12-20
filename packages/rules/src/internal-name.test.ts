import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';

/**
 * The project uses `runkay` everywhere (docs/rename-internal-runkay/INSTRUCTIONS.md). This scan reads
 * every file Git tracks in the platform repository (code, config, scripts and docs; the submodules
 * have their own scan) and fails on any «minka», in any case, outside the list below. The list
 * mirrors section 3 of those instructions: keep it short and give each entry its reason.
 */
const ROOT = join(__dirname, '..', '..', '..');

/** Folders and files kept whole: the rename instructions themselves and the work log. */
const KEPT_WHOLE: { path: RegExp; why: string }[] = [
    { path: /^docs\/rebrand-runkay\//, why: 'instructions of the product rename, history' },
    { path: /^docs\/rename-internal-runkay\//, why: 'instructions of this rename: they name what changed' },
    { path: /^\.claude\/commands\/(rebrand-runkay|rename-internal-runkay)\.md$/, why: 'commands that launch those instructions' },
    { path: /^docs\/HANDOFF\.md$/, why: 'work log: past entries keep their history' },
    { path: /^packages\/rules\/src\/internal-name\.test\.ts$/, why: 'this scan names what it looks for' },
];

/** From this heading to the end of the file, a past instruction document is its agent's work log. */
const WORK_LOG_HEADING = /^#{2,3} .*(work log|bit[aá]cora del agente)/i;

/** Allowed anywhere: links to old pull requests and repositories, which GitHub redirects. */
const OLD_LINKS = [
    /github\.com\/(cliffdaniel|jdanielarenasv)\/minka-(platform|backend|web|mobile)[\w/#.-]*/gi,
    /\b((cliffdaniel|jdanielarenasv)\/)?minka-(platform|backend|web|mobile)#\d+/gi,
];

/** Names section 3 keeps, as pattern sources to combine per file. */
const KEPT = {
    /** Old environment variable names that `readEnv` and the scripts still read for one release. */
    oldEnv: String.raw`\bMINKA_(\w+|\*)?`,
    /** WhatsApp templates Meta approved before the rename, and the default prefix that names them. */
    templates: String.raw`\bminka_(codigo|registration_received|payment_confirmed|payment_rejected|documents_pending|event_reminder|photos_ready|\*)|\`minka_\`|(default|vacío:|empty means|means|siendo) \`?minka\`?|\`minka\` mientras|'minka'`,
    /** Owner's external resources: the beta's Vercel project and domain, R2 bucket, Neon project, Meta system user, IAM user, mailbox. */
    external: String.raw`minka-beta(-rekognition|-vultr|-api|\.vercel\.app)?|minka\.beta(\.demo)?(\+[\w-]+)?@gmail\.com`,
    /** The two Docker volumes that hold the local data. */
    volumes: String.raw`minka-platform(_postgres_data|_backend_storage)?`,
    /** The example database password of before, which production still refuses. */
    oldPassword: String.raw`minka_secret`,
    /** The product's former name, as history. */
    formerly: String.raw`(formerly|antes) Minka`,
};
const allow = (...sources: string[]) => new RegExp(sources.join('|'), 'gi');

/** One file and what it may say. Section 3 of docs/rename-internal-runkay/INSTRUCTIONS.md. */
const ALLOWED: { file: string; text: RegExp; why: string }[] = [
    { file: 'AGENTS.md', text: allow(KEPT.formerly, 'remaining `minka` names', '«minka»'), why: 'product history; points to section 3' },
    { file: 'README.md', text: allow(KEPT.formerly, 'remaining `minka` names'), why: 'product history; points to section 3' },
    { file: 'FEATURES.md', text: allow(KEPT.templates, "`minka` and more", 'remaining `minka` names', '«Minka»', '«minka»'), why: 'template prefix, reserved slug, the guards' },
    { file: 'packages/rules/README.md', text: allow(KEPT.formerly), why: 'product history' },
    { file: 'docs/legal/README.md', text: allow(KEPT.formerly), why: 'product history' },
    { file: 'docs/DEV_USERS.md', text: allow(String.raw`(admin)?@minka\.test`), why: 'the seed moves accounts made before the rename' },
    { file: '.env.example', text: allow(KEPT.oldPassword, KEPT.volumes, KEPT.templates), why: 'refused old password, volumes, template prefix' },
    { file: 'docker-compose.yml', text: allow(KEPT.volumes), why: 'the volumes that hold the local data' },
    { file: '.github/workflows/ci.yml', text: allow(KEPT.oldEnv), why: 'the old secret name, used until the owner creates the new one' },
    { file: 'render.yaml', text: allow(KEPT.templates, KEPT.external, '«minka»'), why: 'template prefix, Rekognition collections that exist' },
    { file: 'docs/despliegue.md', text: allow(KEPT.oldEnv, KEPT.templates, KEPT.external, KEPT.volumes, KEPT.oldPassword, KEPT.formerly, String.raw`minka-album-\*|x-minka-\*|\bminka_\*|pe\.minka\.mobile\.session|\.env\.minka-demo|minka-(postgres|backend|web|mobile-metro)\b|\`minka\*\`|role \`minka\`|admin@minka\.pe|minka-db-|minka → runkay|variables(-cookies-and-headers)?-minka--runkay|No \(\`minka\`\)`), why: 'the old names each fallback, cleanup step and external resource still uses' },
    { file: 'docs/beta-launch/INSTRUCTIONS.md', text: allow(KEPT.external), why: 'the beta Vercel project' },
    { file: 'docs/beta-launch/OWNER_SETUP.md', text: allow(KEPT.external), why: 'the beta Vercel project, bucket and mailbox' },
    { file: 'docs/beta-launch/OWNER_TODO.md', text: allow(KEPT.external, KEPT.templates, KEPT.oldEnv, String.raw`portfolio «Minka»|app password \(«minka»|collection\/minka-album-\*|com\.minkaapp|/opt/minka(/api\.env)?|minka-api`), why: 'external resources, templates, old names the steps remove' },
    { file: 'docs/beta-launch/env-beta.example', text: allow(KEPT.external, KEPT.templates), why: 'the beta resources and templates in use' },
    { file: 'docs/beta-launch/whatsapp-templates.md', text: allow(KEPT.templates, KEPT.formerly, '«Minka»', '«minka»'), why: 'the approved templates and their old texts' },
    { file: 'packages/rules/src/beta.ts', text: allow("'minka_beta'"), why: 'old beta cookie, read for one release' },
    { file: 'packages/rules/src/brands.ts', text: allow("'minka'"), why: 'reserved slug: nobody registers the old name' },
    { file: 'packages/rules/src/brands.test.ts', text: allow("'minka'"), why: 'reserved slug' },
    { file: 'packages/rules/src/brand-hosts.test.ts', text: allow(KEPT.external), why: 'the beta host is not a brand host' },
    { file: 'packages/rules/src/document-signing.ts', text: allow("'MinkaApp'"), why: 'user agent of app installs made before the rename' },
    { file: 'packages/rules/src/document-signing.test.ts', text: allow(String.raw`MinkaApp \(Android 14\)`), why: 'user agent of app installs made before the rename' },
    { file: 'packages/rules/src/env.ts', text: allow(KEPT.oldEnv), why: 'the old-name fallback itself' },
    { file: 'packages/rules/src/env.test.ts', text: allow(KEPT.oldEnv), why: 'tests of the old-name fallback' },
    { file: 'packages/rules/src/photos.test.ts', text: allow(String.raw`\(minka\|runkay\)\\\.pe`), why: 'checks the old domain never comes back' },
    { file: 'packages/rules/src/whatsapp-notices.ts', text: allow(KEPT.templates), why: 'the approved template prefix' },
    { file: 'packages/rules/src/whatsapp-notices.test.ts', text: allow(KEPT.templates, String.raw`\bminka_ until`), why: 'the approved template prefix' },
    { file: 'scripts/backup.sh', text: allow(String.raw`minka-…`), why: 'backups made before the rename' },
    { file: 'scripts/restore.sh', text: allow(String.raw`minka-(db-)?(…|\.\.\.)?`), why: 'restores backups made before the rename' },
    { file: 'scripts/demo.mjs', text: allow(KEPT.oldEnv, String.raw`\.env\.minka-demo`), why: 'the demo reads the old names for one release' },
    { file: 'scripts/beta/load-env.sh', text: allow(KEPT.oldEnv), why: 'reads an old .env.beta for one release' },
    { file: 'scripts/beta/api-env.py', text: allow(KEPT.oldEnv), why: 'reads an old .env.beta for one release' },
    { file: 'scripts/beta/deploy-api.sh', text: allow(KEPT.external, String.raw`/opt/minka(/api\.env)?|\bminka-api\b`), why: 'removes the old container, image, folder and key on the first run' },
    { file: 'scripts/rename-local-db.sh', text: allow(KEPT.oldPassword, String.raw`\bminka(_db|_demo|…)?\b|«minka»`), why: 'renames the local databases and role made before the rename' },
];

const BINARY = /\.(png|jpe?g|gif|webp|ico|pdf|ttf|otf|woff2?|zip|gz|keystore|jar|mp4|mov)$/i;

const trackedFiles = () =>
    execFileSync('git', ['ls-files', '-z'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
        .split('\0')
        .filter((file) => file && !BINARY.test(file));

/** Every «minka» left in the text of `file` once the allowed ones are taken out. */
const leftoverNames = (file: string, text: string): string[] => {
    if (KEPT_WHOLE.some(({ path }) => path.test(file))) return [];
    const allowed = ALLOWED.filter((entry) => entry.file === file).map((entry) => entry.text);
    const found: string[] = [];
    let inWorkLog = false;
    text.split('\n').forEach((line, index) => {
        if (WORK_LOG_HEADING.test(line)) inWorkLog = true;
        if (inWorkLog || !/minka/i.test(line)) return;
        const rest = [...OLD_LINKS, ...allowed].reduce(
            (current, pattern) => current.replace(new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`), ''),
            line,
        );
        if (/minka/i.test(rest)) found.push(`${file}:${index + 1}: ${line.trim().slice(0, 160)}`);
    });
    return found;
};

describe('the old internal name', () => {
    it('is gone from the platform repository, except the names section 3 keeps', () => {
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

    it('fails on a planted name and on one hidden in another case', () => {
        assert.equal(leftoverNames('docs/nuevo.md', 'Bienvenido a MINKA').length, 1);
        assert.equal(leftoverNames('docs/nuevo.md', 'see minka-web#12 and https://github.com/cliffdaniel/minka-web/pull/3').length, 0);
        assert.equal(leftoverNames('docs/nuevo.md', 'see minka-web#12 in minka_db').length, 1);
        assert.equal(leftoverNames('docs/HANDOFF.md', 'minka_db').length, 0);
        assert.equal(leftoverNames('docs/x/INSTRUCTIONS.md', 'minka\n## G. Agent work log\nminka_db').length, 1);
    });
});
