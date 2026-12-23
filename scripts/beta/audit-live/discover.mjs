/**
 * Discovery for `audit-live.mjs`: follows the links of the public pages, then of the seeds, to every
 * detail page they reach. Plain GET requests, two at a time, with a pause after each.
 */

/** Public pages with no parameter. */
export const STATIC_PAGES = [
    '/',
    '/eventos',
    '/eventos?pagina=2',
    '/organizadores',
    '/creditos',
    '/terminos',
    '/privacidad',
    '/libro-de-reclamaciones',
    '/terminos-de-compra-de-fotos',
    '/login',
    '/recuperar-contrasena',
    '/verificar',
    '/busqueda-por-selfie',
    '/reclamar',
    '/ceder-cupo',
    '/pedidos/descarga',
    '/documentos/enlace-vencido',
    '/staff/invitacion',
    '/apoderados/invitacion',
];

/** Detail pages that discovery follows, by kind. */
const DETAIL_PATTERNS = {
    event: /^\/eventos\/[0-9a-f-]{36}$/,
    organizer: /^\/organizadores\/[^/]+$/,
    brand: /^\/marcas\/[^/]+$/,
    circuit: /^\/circuitos\/[^/]+$/,
    photographer: /^\/fotografos\/[^/]+$/,
    athlete: /^\/deportistas\/[^/]+$/,
    eventSubpage: /^\/eventos\/[0-9a-f-]{36}\/(fotos|podios|resultados)$/,
};

/** Most pages discovery fetches. */
const MAX_FETCHES = 500;

/** Pause after each fetch, in milliseconds. */
const PAUSE_MS = 250;

export const CONCURRENCY = 2;

export const kindOf = (path) =>
    Object.entries(DETAIL_PATTERNS).find(([, pattern]) => pattern.test(path))?.[0];

const sleep = (ms) =>
    new Promise((resolve) => {
        setTimeout(resolve, ms);
    });

/** Runs `task` over `items`, `CONCURRENCY` at a time, keeping the order of the results. */
export const pool = async (items, task) => {
    const results = Array.from({ length: items.length });
    let next = 0;

    const worker = async () => {
        while (next < items.length) {
            const index = next;

            next += 1;
            results[index] = await task(items[index], index);
        }
    };

    await Promise.all(Array.from({ length: CONCURRENCY }, worker));

    return results;
};

/** The internal paths linked from an HTML page, without query or hash. */
const linksOf = (html, origin) => {
    const paths = new Set();

    for (const match of html.matchAll(/href="([^"]+)"/g)) {
        const href = match[1].replaceAll('&amp;', '&');
        const url = URL.canParse(href, origin) ? new URL(href, origin) : undefined;

        if (url?.origin === origin) {
            paths.add(decodeURI(url.pathname));
        }
    }

    return [...paths];
};

/** Fetches one page and records the detail pages it links to; returns the ones to follow. */
const visit = async (web, path, { seen, found }) => {
    const response = await fetch(`${web}${path}`, { headers: { accept: 'text/html' } });
    const html = await response.text();
    const follow = [];

    await sleep(PAUSE_MS);

    for (const link of linksOf(html, new URL(web).origin)) {
        const kind = kindOf(link);

        if (!kind || seen.has(link)) {
            continue;
        }

        seen.add(link);
        found.set(link, kind);

        if (kind !== 'eventSubpage') {
            follow.push(link);
        }
    }

    return follow;
};

/**
 * Every detail page the public pages reach, and then the seeds and what they reach. `seedsLinked`
 * and `seedsNotLinked` say which seeds the public pages link to before any seed is added.
 */
export const discover = async (web, seeds) => {
    const state = { seen: new Set(STATIC_PAGES), found: new Map() };
    let queue = [...STATIC_PAGES];
    let fetched = 0;
    let linked;

    while ((queue.length > 0 || !linked) && fetched < MAX_FETCHES) {
        if (queue.length === 0) {
            linked = new Set(state.found.keys());
            queue = seeds.filter((seed) => !state.seen.has(seed));

            for (const seed of queue) {
                state.seen.add(seed);
                state.found.set(seed, kindOf(seed) ?? 'seed');
            }

            continue;
        }

        const batch = queue;

        fetched += batch.length;
        queue = (await pool(batch, (path) => visit(web, path, state))).flat();
    }

    return {
        fetched,
        found: Object.fromEntries(state.found),
        seedsLinked: seeds.filter((seed) => linked?.has(seed)),
        seedsNotLinked: seeds.filter((seed) => !linked?.has(seed)),
    };
};
