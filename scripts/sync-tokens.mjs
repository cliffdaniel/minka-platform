// Generates runkay-web/src/presentation/theme/tokens.css from docs/design-system/tokens.json.
// If docs/design-system/tokens.experimental.json exists (values under review), it also generates
// tokens.experimental.css with the same variables, to load after tokens.css.
// Usage: node scripts/sync-tokens.mjs
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const theme = join(root, 'runkay-web/src/presentation/theme');

const unit = {
    space: 'px',
    radius: 'px',
    typeSize: 'px',
    layout: 'px',
    motionMs: 'ms',
    breakpoint: 'px',
    focus: 'px',
};

const prefix = {
    color: 'color',
    space: 'space',
    radius: 'radius',
    typeSize: 'type',
    layout: 'layout',
    motionMs: 'motion',
    layers: 'layer',
    lineHeight: 'line',
    letterSpacing: 'tracking',
    fontWeight: 'weight',
    breakpoint: 'breakpoint',
    shadow: 'shadow',
    focus: 'focus',
    font: 'font',
};

const declarations = (tokens) => {
    const lines = [];

    for (const [group, values] of Object.entries(tokens)) {
        if (!prefix[group]) {
            continue;
        }

        lines.push(`    /* ${group} */`);

        for (const [name, value] of Object.entries(values)) {
            lines.push(
                `    --runkay-${prefix[group]}-${name}: ${value}${typeof value === 'number' ? (unit[group] ?? '') : ''};`,
            );
        }
    }

    return lines;
};

const write = (source, target, header) => {
    const lines = declarations(JSON.parse(readFileSync(join(root, source), 'utf8')));

    writeFileSync(join(theme, target), `${header}\n:root {\n${lines.join('\n')}\n}\n`);
    console.log(`${target}: ${lines.filter((line) => line.includes('--runkay-')).length} tokens`);
};

write(
    'docs/design-system/tokens.json',
    'tokens.css',
    '/* Generado por scripts/sync-tokens.mjs desde docs/design-system/tokens.json. No editar a mano. */',
);

const experimental = 'docs/design-system/tokens.experimental.json';

if (existsSync(join(root, experimental))) {
    write(
        experimental,
        'tokens.experimental.css',
        '/* Generado por scripts/sync-tokens.mjs desde docs/design-system/tokens.experimental.json (en revisión). No editar a mano. Se borra al fusionarlo en tokens.json. */',
    );
} else {
    rmSync(join(theme, 'tokens.experimental.css'), { force: true });
}
