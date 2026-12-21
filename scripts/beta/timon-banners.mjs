#!/usr/bin/env node
// Draws Runkay's own banner for each published Timón race (owner, December 20, 2026: Timón takes
// registrations in Runkay, and its flyers are redesigned for Runkay's pages). The facts are the ones
// timon.pe publishes (imports/timon/timon.json); the art is Runkay's illustrated landscape with the
// design system's colors and Geist. Everything that matters is centered in x 400–1200, y 240–660 and
// set large: the event page's wide hero (about 3.4:1), the small event card (its date badge, discipline
// and credit cover the corners) and the square discipline tile all show it whole and readable.
// Writes imports/timon/files/events/<id>/runkay-banner.jpg (git-ignored), which the Timón import uses
// as the cover. Usage: node scripts/beta/timon-banners.mjs
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const { chromium } = createRequire(join(root, "runkay-web/package.json"))(
  "@playwright/test"
);
const dir = join(root, "imports/timon");
const font = readFileSync(
  join(
    root,
    "node_modules/next/dist/next-devtools/server/font/geist-latin.woff2"
  )
).toString("base64");
const logo = readFileSync(join(dir, "files/logo/timon-logo.png")).toString(
  "base64"
);

/** Shown names and lines, shortened from timon.pe's titles; `scene` picks the landscape. */
const RACES = [
  {
    id: 39,
    title: "Corre a Toda Costa",
    tag: "Running de playa",
    distances: ["7.7K"],
    price: "S/ 25",
    scene: "sea",
    place: "Playa Boca del Río",
    city: "Tacna",
  },
  {
    id: 38,
    title: "Reyes Run",
    tag: "Running",
    distances: ["8K"],
    price: "S/ 30",
    scene: "mountains",
    place: "Complejo Marianitas, Hunter",
    city: "Arequipa",
  },
  {
    id: 37,
    title: "Corre frente al mar",
    tag: "Running y ciclismo",
    distances: ["13K running", "13K ciclismo", "1K niños"],
    price: "Desde S/ 25",
    scene: "sea",
    place: "La Yarada Los Palos",
    city: "Tacna",
  },
  {
    id: 34,
    title: "Miau Run",
    tag: "Trail running",
    distances: ["7K"],
    price: "S/ 30",
    scene: "hills",
    place: "Plaza de Calana",
    city: "Tacna",
  },
  {
    id: 36,
    title: "Fun Run Arequipa",
    tag: "Día de los Muertos",
    distances: ["8K"],
    price: "S/ 30",
    scene: "mountains",
    place: "Villa Ecológica, Selva Alegre",
    city: "Arequipa",
  },
  {
    id: 32,
    title: "Miculla Trail",
    tag: "Trail running",
    distances: ["8.8K"],
    price: "S/ 30",
    scene: "hills",
    place: "Balneario Calientes, Pachía",
    city: "Tacna",
  },
  {
    id: 33,
    title: "Tierra Bendita",
    tag: "Running",
    distances: ["2K", "5K", "8K"],
    price: "Gratis",
    scene: "sea",
    place: "La Yarada Los Palos",
    city: "Tacna",
  },
];

/**
 * Optional real photos from timon.pe (imports/timon/files/photos/photos.json, git-ignored):
 * `{ "<race id>": "<file under files/photos>" }`. A race with one gets the photo behind its text.
 */
const photosFile = join(dir, "files/photos/photos.json");
const photos = existsSync(photosFile)
  ? JSON.parse(readFileSync(photosFile, "utf8"))
  : {};
const photoData = (id) => {
  const file = photos[String(id)];
  if (!file) return undefined;
  const type = file.endsWith(".png") ? "png" : "jpeg";
  return `data:image/${type};base64,${readFileSync(
    join(dir, "files/photos", file)
  ).toString("base64")}`;
};

const timon = JSON.parse(readFileSync(join(dir, "timon.json"), "utf8"));
const byId = new Map(timon.events.map((event) => [event.timonEventId, event]));
const now = Date.now();

const dayLabel = (date, time) => {
  const at = new Date(`${date}T${time || "08:00"}:00-05:00`);
  const day = new Intl.DateTimeFormat("es-PE", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "America/Lima",
  })
    .format(at)
    .replace(/\./g, "")
    .replace(/^./, (first) => first.toUpperCase());
  const hour = time ? ` · ${time.replace(/^0/, "")} a. m.` : "";
  return { text: `${day}${hour}`, past: at.getTime() < now };
};

const scenes = {
  sea: `
        <path d="M0 560 C 260 470 470 520 700 470 S 1180 430 1600 500 L1600 900 L0 900Z" fill="var(--m2)"/>
        <path d="M0 640 C 300 600 520 650 820 610 S 1300 580 1600 620 L1600 900 L0 900Z" fill="var(--sea1)"/>
        <path d="M0 720 C 320 690 620 740 900 705 S 1340 690 1600 715 L1600 900 L0 900Z" fill="var(--sea2)"/>
        <path d="M0 800 C 400 780 760 820 1100 795 S 1460 790 1600 800 L1600 900 L0 900Z" fill="#F4E3BE"/>`,
  mountains: `
        <path d="M0 600 L240 380 L420 520 L640 300 L900 560 L1120 340 L1360 520 L1600 360 L1600 900 L0 900Z" fill="var(--m1)"/>
        <path d="M0 680 L300 480 L560 640 L820 470 L1080 660 L1340 500 L1600 640 L1600 900 L0 900Z" fill="var(--m2)"/>
        <path d="M0 760 C 300 700 600 780 900 730 S 1400 720 1600 760 L1600 900 L0 900Z" fill="var(--m3)"/>
        <path d="M0 840 C 400 810 800 860 1200 830 S 1500 830 1600 840 L1600 900 L0 900Z" fill="var(--m4)"/>`,
  hills: `
        <path d="M0 560 C 200 440 420 470 620 520 S 1000 400 1240 470 S 1500 430 1600 460 L1600 900 L0 900Z" fill="var(--m1)"/>
        <path d="M0 650 C 260 560 520 600 760 640 S 1200 560 1600 620 L1600 900 L0 900Z" fill="var(--m2)"/>
        <path d="M0 740 C 300 690 640 760 960 720 S 1400 700 1600 730 L1600 900 L0 900Z" fill="var(--m3)"/>
        <path d="M0 830 C 360 800 760 850 1140 820 S 1480 815 1600 830 L1600 900 L0 900Z" fill="var(--m4)"/>`,
};

const html = (race, event) => {
  const photo = photoData(race.id);
  const day = dayLabel(event.date, event.startTime);
  const cta = day.past ? "Ver en Runkay" : "Inscríbete en Runkay";
  return `<!doctype html><html lang="es-PE"><head><meta charset="utf-8"><style>
@font-face { font-family: Geist; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 100 900; }
:root { --ink:#14231C; --brand:#265846; --lime:#C6F135; --coral:#FF6B4A; --sun:#FFC83D; --canvas:#FFFBF2;
  --m1:#A8C9A8; --m2:#6FAA84; --m3:#3F7F62; --m4:#265846; --sea1:#7CC4E8; --sea2:#3D8BFF; }
* { margin:0; box-sizing:border-box; }
body { width:1600px; height:900px; font-family:Geist, sans-serif; color:var(--ink); overflow:hidden;
  background: linear-gradient(180deg, #FFE7B8 0%, #FFA982 100%); position:relative; }
svg.art { position:absolute; inset:0; }
img.photo { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
.scrim { position:absolute; inset:0; background: radial-gradient(ellipse 62% 58% at 50% 50%, rgba(20,35,28,.62) 0%, rgba(20,35,28,.38) 60%, rgba(20,35,28,.12) 100%); }
body.has-photo h1 { color:var(--canvas); text-shadow:0 4px 24px rgba(0,0,0,.45); }
.safe { position:absolute; left:400px; top:240px; width:800px; height:420px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:16px; text-align:center; }
.top { display:flex; align-items:center; gap:16px; }
.logo { width:84px; height:84px; border-radius:50%; background:var(--canvas); padding:6px; box-shadow:0 10px 30px rgba(20,35,28,.2); }
.logo img { width:100%; height:100%; object-fit:contain; }
.kicker { display:inline-flex; gap:10px; align-items:center; background:rgba(255,251,242,.95); padding:10px 22px; border-radius:999px; font-weight:700; font-size:26px; letter-spacing:.04em; text-transform:uppercase; }
.kicker b { color:var(--coral); }
h1 { white-space:nowrap; font-size:${Math.min(
    116,
    Math.floor(1560 / race.title.length)
  )}px; line-height:.92; letter-spacing:-.04em; font-weight:800; text-shadow:0 2px 0 rgba(255,251,242,.6); }
.when { background:var(--ink); color:var(--canvas); padding:10px 22px; border-radius:16px; font-size:34px; font-weight:700; }
.deal { display:flex; align-items:center; gap:14px; }
.price { background:var(--lime); color:var(--ink); font-weight:800; font-size:48px; padding:6px 24px; border-radius:18px; letter-spacing:-.02em; white-space:nowrap; }
.cta { background:var(--brand); color:var(--canvas); font-weight:700; font-size:38px; padding:14px 32px; border-radius:999px; box-shadow:0 14px 34px rgba(20,35,28,.3); white-space:nowrap; }
.cta::after { content:' →'; }
</style></head><body class="${photo ? "has-photo" : ""}">
${
  photo
    ? `<img class="photo" src="${photo}" alt=""><div class="scrim"></div>`
    : `<svg class="art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
  <circle cx="1300" cy="300" r="190" fill="#FFF6E4"/>
  ${scenes[race.scene]}
  <path d="M260 860 C 520 760 760 820 980 700 S 1300 640 1420 560" fill="none" stroke="#FFFBF2" stroke-width="7" stroke-dasharray="2 22" stroke-linecap="round"/>
  <circle cx="1420" cy="560" r="14" fill="#FFFBF2"/><circle cx="1420" cy="560" r="8" fill="var(--coral)"/>
</svg>`
}
<div class="safe">
  <div class="top"><div class="logo"><img src="data:image/png;base64,${logo}" alt=""></div><span class="kicker"><b>●</b> ${[
    ...new Set(race.distances.map((d) => d.split(" ")[0])),
  ].join(" · ")} · ${race.city}</span></div>
  <h1>${race.title}</h1>
  <span class="when">${day.text}</span>
  <div class="deal">${
    day.past ? "" : `<span class="price">${race.price}</span>`
  }<span class="cta">${cta}</span></div>
</div></body></html>`;
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
for (const race of RACES) {
  const event = byId.get(race.id);
  if (!event) throw new Error(`Race ${race.id} is not in timon.json`);
  await page.setContent(html(race, event), { waitUntil: "load" });
  const file = join(dir, `files/events/${race.id}/runkay-banner.jpg`);
  writeFileSync(file, await page.screenshot({ type: "jpeg", quality: 88 }));
  console.log(`${race.id} ${race.title} → ${file}`);
}
await browser.close();
