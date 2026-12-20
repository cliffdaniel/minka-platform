#!/usr/bin/env node
/**
 * Automatic part of the block I smoke test. Usage:
 *   node scripts/beta/smoke.mjs <web url> <api url>
 * Checks the health endpoints, robots.txt, that a fresh browser is sent to the gate, that the API
 * refuses direct calls, and that the gate page names Runkay and nobody else. The access code is never
 * needed here: what needs it (sign-in, demo script, WhatsApp, email, bib search) is in DEMO_SCRIPT.md.
 */
const [web, api] = process.argv.slice(2).map((url) => url?.replace(/\/+$/, ''));
if (!web || !api) {
  console.error('Usage: node scripts/beta/smoke.mjs <web url> <api url>');
  process.exit(2);
}

const checks = [];
const check = async (name, run) => {
  try {
    await run();
    checks.push([name, 'ok']);
  } catch (error) {
    checks.push([name, `FAIL: ${error instanceof Error ? error.message : String(error)}`]);
  }
};
const expect = (condition, message) => {
  if (!condition) throw new Error(message);
};
const get = (url, init) => fetch(url, { redirect: 'manual', ...init });

await check('web /health is 200', async () => expect((await get(`${web}/health`)).status === 200, 'not 200'));
await check('api /api/health is 200', async () => expect((await get(`${api}/api/health`)).status === 200, 'not 200'));
await check('robots.txt disallows everything', async () => {
  const text = await (await get(`${web}/robots.txt`)).text();
  expect(/Disallow:\s*\/\s*$/m.test(text), text.slice(0, 80));
});
await check('a fresh browser is sent to the gate, with noindex', async () => {
  const response = await get(`${web}/eventos`, { headers: { accept: 'text/html' } });
  expect([302, 303, 307, 308].includes(response.status), `status ${response.status}`);
  expect((response.headers.get('location') ?? '').includes('/beta?volver='), 'no redirect to /beta');
  expect((response.headers.get('x-robots-tag') ?? '').includes('noindex'), 'no X-Robots-Tag');
});
await check('photos are refused without the code', async () => {
  const response = await get(`${web}/media/photos/00000000-0000-4000-8000-000000000000/thumb`);
  expect(response.status === 401, `status ${response.status}`);
});
await check('the gate page shows the Runkay prompt only', async () => {
  const html = await (await get(`${web}/beta`, { headers: { accept: 'text/html' } })).text();
  expect(html.includes('Ingresa el código que te compartimos'), 'prompt missing');
  expect(!/Per[uú] Trail/i.test(html), 'mentions another organization');
});
await check('the API refuses calls that do not come from the web', async () => {
  expect((await get(`${api}/api/events`)).status === 403, 'public endpoint answered');
});

for (const [name, result] of checks) console.log(`${result === 'ok' ? '✓' : '✗'} ${name}${result === 'ok' ? '' : ` — ${result}`}`);
process.exit(checks.every(([, result]) => result === 'ok') ? 0 : 1);
