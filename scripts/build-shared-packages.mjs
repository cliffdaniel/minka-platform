// Builds the shared packages (packages/*) after `npm ci` at the root, so the apps
// find them ready when run directly (for example `npm run dev` in runkay-web).
// In Docker, the install stage only has the package.json files: there is no code there, so it is skipped.
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const packages = [
    { name: '@runkay/rules', source: 'packages/rules/src' },
    { name: '@runkay/design-tokens', source: 'packages/design-tokens/tokens' },
];

for (const { name, source } of packages) {
    if (!existsSync(source)) {
        console.log(`[postinstall] ${name}: no source code, skipping the build.`);
        continue;
    }

    execSync(`npm run build --workspace ${name}`, { stdio: 'inherit' });
}
