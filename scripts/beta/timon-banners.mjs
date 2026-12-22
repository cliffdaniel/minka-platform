#!/usr/bin/env node
// Draws Runkay's own banner for each published Timón race (owner, December 20, 2026: Timón takes
// registrations in Runkay, and its flyers are redesigned for Runkay's pages). The facts are the ones
// timon.pe publishes (imports/timon/timon.json); the art is Runkay's illustrated landscape with the
// design system's colors and Geist. The banner carries only Timón's logo and the race name (owner,
// December 21, 2026): date, price and distances live on the event page. Both sit centered in
// x 400–1200, y 250–650, so the wide hero, the small card and the square tile show them whole.
// Writes imports/timon/files/events/<id>/runkay-banner.jpg (git-ignored), which the Timón import uses
// as the cover. Usage: node scripts/beta/timon-banners.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const { chromium } = createRequire(join(root, 'runkay-web/package.json'))('@playwright/test');
const dir = join(root, 'imports/timon');

const font = readFileSync(
    join(root, 'node_modules/next/dist/next-devtools/server/font/geist-latin.woff2'),
).toString('base64');

const logo = readFileSync(join(dir, 'files/logo/timon-logo.png')).toString('base64');

/** Shown names, shortened from timon.pe's titles; `scene` picks the landscape and its palette. */
const RACES = [
    { id: 39, title: 'Corre a Toda Costa', scene: 'sea' },
    { id: 38, title: 'Reyes Run', scene: 'mountains' },
    { id: 37, title: 'Corre frente al mar', scene: 'sea' },
    { id: 34, title: 'Miau Run', scene: 'hills' },
    { id: 36, title: 'Fun Run Arequipa', scene: 'mountains' },
    { id: 32, title: 'Miculla Trail', scene: 'hills' },
    { id: 33, title: 'Tierra Bendita', scene: 'sea' },
];

const timon = JSON.parse(readFileSync(join(dir, 'timon.json'), 'utf8'));
const ids = new Set(timon.events.map((event) => event.timonEventId));

/** Sky, sun and four layers from far to near, per scene. */
const palettes = {
    sea: {
        sky: ['#FFE7B8', '#FF9E7A'],
        sun: '#FFF3D6',
        layers: ['#F2A285', '#7CC4E8', '#3D8BFF', '#F4E3BE'],
    },
    mountains: {
        sky: ['#D9DEFF', '#FFC2A6'],
        sun: '#FFF1DC',
        layers: ['#A9A6E0', '#7672C4', '#4B4894', '#265846'],
    },
    hills: {
        sky: ['#F1FAD2', '#FFD98A'],
        sun: '#FFFBF2',
        layers: ['#B9DDA0', '#6FAA84', '#3F7F62', '#265846'],
    },
};

const shapes = {
    sea: [
        'M0 600 C 260 520 470 560 700 520 S 1180 480 1600 540 L1600 900 L0 900Z',
        'M0 680 C 300 640 520 690 820 650 S 1300 620 1600 660 L1600 900 L0 900Z',
        'M0 750 C 320 720 620 770 900 735 S 1340 720 1600 745 L1600 900 L0 900Z',
        'M0 820 C 400 800 760 840 1100 815 S 1460 810 1600 820 L1600 900 L0 900Z',
    ],
    mountains: [
        'M0 620 L200 420 L380 540 L600 340 L860 580 L1100 380 L1340 560 L1600 400 L1600 900 L0 900Z',
        'M0 700 L280 520 L540 660 L800 500 L1060 680 L1320 540 L1600 660 L1600 900 L0 900Z',
        'M0 770 C 300 720 600 790 900 745 S 1400 735 1600 770 L1600 900 L0 900Z',
        'M0 845 C 400 815 800 865 1200 835 S 1500 835 1600 845 L1600 900 L0 900Z',
    ],
    hills: [
        'M0 600 C 200 480 420 510 620 560 S 1000 440 1240 510 S 1500 470 1600 500 L1600 900 L0 900Z',
        'M0 680 C 260 590 520 630 760 670 S 1200 590 1600 650 L1600 900 L0 900Z',
        'M0 760 C 300 710 640 780 960 740 S 1400 720 1600 750 L1600 900 L0 900Z',
        'M0 840 C 360 810 760 860 1140 830 S 1480 825 1600 840 L1600 900 L0 900Z',
    ],
};

const html = (race) => {
    const palette = palettes[race.scene];

    const layers = shapes[race.scene]
        .map((d, i) => `<path d="${d}" fill="${palette.layers[i]}"/>`)
        .join('');

    return `<!doctype html><html lang="es-PE"><head><meta charset="utf-8"><style>
@font-face { font-family: Geist; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 100 900; }
* { margin:0; box-sizing:border-box; }
body { width:1600px; height:900px; font-family:Geist, sans-serif; color:#14231C; overflow:hidden; position:relative;
  background: linear-gradient(180deg, ${palette.sky[0]} 0%, ${palette.sky[1]} 100%); }
svg { position:absolute; inset:0; }
.safe { position:absolute; left:400px; top:250px; width:800px; height:400px; display:flex; flex-direction:column;
  align-items:center; justify-content:center; gap:22px; text-align:center; }
.logo { width:104px; height:104px; border-radius:50%; background:#FFFBF2; padding:8px; box-shadow:0 12px 32px rgba(20,35,28,.22); }
.logo img { width:100%; height:100%; object-fit:contain; }
h1 { white-space:nowrap; font-size:${Math.min(150, Math.floor(1700 / race.title.length))}px; line-height:.95;
  letter-spacing:-.045em; font-weight:800; color:#14231C; text-shadow:0 0 40px rgba(255,251,242,.9), 0 3px 0 rgba(255,251,242,.7); }
</style></head><body>
<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
  <circle cx="800" cy="470" r="330" fill="${palette.sun}" opacity=".35"/>
  <circle cx="800" cy="470" r="250" fill="${palette.sun}" opacity=".6"/>
  <circle cx="800" cy="470" r="180" fill="${palette.sun}"/>
  ${layers}
  <path d="M120 880 C 420 780 640 840 860 760 S 1240 700 1460 640" fill="none" stroke="#FFFBF2" stroke-width="8" stroke-dasharray="2 24" stroke-linecap="round"/>
  <circle cx="1460" cy="640" r="16" fill="#FFFBF2"/><circle cx="1460" cy="640" r="9" fill="#FF6B4A"/>
</svg>
<div class="safe">
  <div class="logo"><img src="data:image/png;base64,${logo}" alt=""></div>
  <h1>${race.title}</h1>
</div></body></html>`;
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });

for (const race of RACES) {
    if (!ids.has(race.id)) {
        throw new Error(`Race ${race.id} is not in timon.json`);
    }

    await page.setContent(html(race), { waitUntil: 'load' });
    const file = join(dir, `files/events/${race.id}/runkay-banner.jpg`);

    writeFileSync(file, await page.screenshot({ type: 'jpeg', quality: 88 }));
    console.log(`${race.id} ${race.title} → ${file}`);
}

await browser.close();
