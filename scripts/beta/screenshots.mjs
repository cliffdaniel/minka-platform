#!/usr/bin/env node
/**
 * Screenshots of the beta at 390 px and 1440 px with Playwright (block I and the per-block browser
 * check). They go to .agents/tasks/archive/beta-launch/screenshots/ (ignored by Git: they may show photos).
 *   RUNKAY_BETA_CODE=<code> node scripts/beta/screenshots.mjs <web url> <name>=<path> [<name>=<path> …]
 * The code is read from the environment and typed in the gate once per viewport; it is never printed.
 * To capture signed-in pages, also set RUNKAY_SCREENSHOT_EMAIL and RUNKAY_SCREENSHOT_PASSWORD (a demo
 * account, never a real person's). The script never accepts terms for an account: if the account
 * is asked to, it stops.
 */
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const { chromium } = createRequire(join(root, 'runkay-web/package.json'))('@playwright/test');
const [web, ...pages] = process.argv.slice(2);
const code = process.env.RUNKAY_BETA_CODE;
const out = join(root, '.agents/tasks/archive/beta-launch/screenshots');

mkdirSync(out, { recursive: true });

/** Passes the private beta gate, if the site shows it. */
const passBetaGate = async (page, label) => {
    if (!page.url().includes('/beta')) {
        return;
    }

    await page.screenshot({ path: join(out, `gate-${label}.png`), fullPage: true });

    if (!code) {
        throw new Error('RUNKAY_BETA_CODE is missing');
    }

    await page.getByLabel('Código de acceso').fill(code);
    await page.getByRole('button', { name: 'Entrar a la beta' }).click();
    await page.waitForURL((url) => !url.pathname.startsWith('/beta'));
};

/** Signs in with the screenshot account, if one is set. */
const signIn = async (page) => {
    const email = process.env.RUNKAY_SCREENSHOT_EMAIL;

    if (!email) {
        return;
    }

    // The email form: with phone sign-in on, `/login` opens on «Celular».
    await page.goto(`${web}/login?correo=1`);
    await page.getByLabel('Correo electrónico', { exact: true }).fill(email);

    await page
        .getByLabel('Contraseña', { exact: true })
        .fill(process.env.RUNKAY_SCREENSHOT_PASSWORD ?? '');

    await page.getByRole('button', { name: 'Ingresar', exact: true }).click();
    await page.waitForURL((url) => !url.pathname.startsWith('/login'));
    await page.waitForLoadState('networkidle');

    const terms = /^(Actualizamos nuestros términos|Acepta los términos para empezar)$/;

    if (await page.getByRole('heading', { name: terms, level: 1 }).count()) {
        throw new Error('The screenshot account has to accept the terms itself first.');
    }
};

const browser = await chromium.launch();

try {
    for (const [label, viewport] of [
        ['390', { width: 390, height: 844 }],
        ['1440', { width: 1440, height: 900 }],
    ]) {
        const context = await browser.newContext({ viewport, locale: 'es-PE' });
        const page = await context.newPage();

        await page.goto(`${web}/`);
        await passBetaGate(page, label);
        await signIn(page);

        for (const entry of pages) {
            const [name, path] = entry.split('=');

            await page.goto(`${web}${path}`);
            await page.waitForLoadState('networkidle');
            await page.screenshot({ path: join(out, `${name}-${label}.png`), fullPage: true });
        }

        await context.close();
    }
} finally {
    await browser.close();
}

console.log(`Screenshots in ${out}`);
