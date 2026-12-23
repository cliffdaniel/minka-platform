/**
 * Brands (events-brands, block A): the public identity of an organizer. The organizer is the company
 * that operates (RUC, Yape, staff, registrations, money); a brand is how its events show in public
 * (name, logo, cover, accent and its own page `/marcas/{slug}`, later its own subdomain). One
 * organizer can have several brands; events and circuits may carry one brand of the same organizer.
 */
import { BRAND_NAME } from './beta.js';
import { BYTES_PER_KILOBYTE } from './file-sizes.js';
import { normalizeText } from './search.js';

/** An organizer can have at most this many brands, hidden ones included. */
export const BRAND_MAX_PER_ORGANIZER = 5;
export const BRAND_NAME_MAX = 80;
export const BRAND_DESCRIPTION_MAX = 800;
export const BRAND_SLUG_MIN = 3;
/** Short enough for a subdomain label (63 at most) with room to spare. */
export const BRAND_SLUG_MAX = 40;
/** Logo and cover: PNG or JPEG up to 512 KB, like the organizer logo. */
const BRAND_IMAGE_MAX_KILOBYTES = 512;

export const BRAND_IMAGE_MAX_BYTES = BRAND_IMAGE_MAX_KILOBYTES * BYTES_PER_KILOBYTE;
export const BRAND_IMAGE_TYPES = ['image/png', 'image/jpeg'] as const;

export const BRAND_STATUSES = ['active', 'hidden'] as const;
export type BrandStatus = (typeof BRAND_STATUSES)[number];

export const brandStatusLabels: Record<BrandStatus, string> = {
    active: 'Visible',
    hidden: 'Oculta',
};

export const isBrandStatus = (value: unknown): value is BrandStatus =>
    typeof value === 'string' && (BRAND_STATUSES as readonly string[]).includes(value);

/**
 * Accent colors a brand can choose (decision J1): existing Design System tokens only, never a free
 * color. Each one is a `color.*` token of `@runkay/design-tokens` with the same name.
 */
export const BRAND_ACCENTS = ['brand', 'sky', 'sun', 'coral', 'violet', 'mint'] as const;
export type BrandAccent = (typeof BRAND_ACCENTS)[number];
export const BRAND_DEFAULT_ACCENT: BrandAccent = 'brand';

export const brandAccentLabels: Record<BrandAccent, string> = {
    brand: `Verde ${BRAND_NAME}`,
    sky: 'Cielo',
    sun: 'Sol',
    coral: 'Coral',
    violet: 'Violeta',
    mint: 'Menta',
};

export const isBrandAccent = (value: unknown): value is BrandAccent =>
    typeof value === 'string' && (BRAND_ACCENTS as readonly string[]).includes(value);

/**
 * Slugs no brand can take: they are (or will be) paths and subdomains of Runkay itself. Brand
 * subdomains (block G) use the same list, so a brand can never shadow `api.<domain>` or similar.
 */
export const RESERVED_BRAND_SLUGS: readonly string[] = [
    'www',
    'api',
    'admin',
    'app',
    'beta',
    'mail',
    'email',
    'smtp',
    'static',
    'media',
    'img',
    'images',
    'marcas',
    'marca',
    'eventos',
    'evento',
    'organizadores',
    'circuitos',
    'deportistas',
    'fotografos',
    'dashboard',
    'panel',
    'cdn',
    'assets',
    'files',
    'staging',
    'stage',
    'dev',
    'test',
    'demo',
    'preview',
    'help',
    'ayuda',
    'soporte',
    'support',
    'status',
    'docs',
    'design',
    'storybook',
    'blog',
    'login',
    'auth',
    'cuenta',
    'runkay',
    'manage',
    'nueva',
    'nuevo',
    'health',
    'ftp',
    'ns1',
    'ns2',
];

export const isReservedBrandSlug = (slug: string): boolean =>
    RESERVED_BRAND_SLUGS.includes(slug.toLowerCase());

/** The first and the last character of a slug: a letter or a digit, never a hyphen. */
const SLUG_EDGE_CHARACTERS = 2;

const SLUG_PATTERN = new RegExp(
    `^[a-z0-9](?:[a-z0-9-]{${BRAND_SLUG_MIN - SLUG_EDGE_CHARACTERS},${BRAND_SLUG_MAX - SLUG_EDGE_CHARACTERS}})[a-z0-9]$`,
);

export const brandMessages = {
    name: `Escribe el nombre de la marca (hasta ${BRAND_NAME_MAX} caracteres).`,
    description: `La descripción puede tener hasta ${BRAND_DESCRIPTION_MAX} caracteres.`,
    slugFormat: `La dirección debe tener de ${BRAND_SLUG_MIN} a ${BRAND_SLUG_MAX} letras minúsculas, números o guiones, sin empezar ni terminar con guion.`,
    slugReserved: `Esa dirección está reservada por ${BRAND_NAME}. Elige otra.`,
    slugTaken: 'Otra marca ya usa esa dirección. Elige otra.',
    accent: 'Elige uno de los colores de la lista.',
    status: 'El estado debe ser «Visible» u «Oculta».',
    limit: `Cada organizador puede tener hasta ${BRAND_MAX_PER_ORGANIZER} marcas.`,
    image: 'La imagen debe ser PNG o JPG y pesar hasta 512 KB.',
    imageMissing: 'Elige una imagen PNG o JPG.',
    website: 'Escribe la dirección completa de la web, por ejemplo https://tumarca.pe.',
    notFound: 'Marca no encontrada.',
    forbidden: 'La marca es de otro organizador.',
    unknownBrand: 'La marca elegida no existe.',
    otherOrganizer: 'Solo puedes usar marcas de la organización dueña del evento o del circuito.',
    organizerNotFound: 'El organizador no existe.',
} as const;

/**
 * The address a brand gets from its name: lower case, without accents, words joined by hyphens,
 * cut at {@link BRAND_SLUG_MAX}. It can still be too short or reserved: check it with
 * {@link brandSlugProblem} (or let {@link uniqueBrandSlug} pick a free one).
 */
export const brandSlugFromName = (name: string): string =>
    normalizeText(name)
        .replaceAll('&', ' y ')
        .replaceAll(/[^a-z0-9]+/g, '-')
        .replaceAll(/^-+|-+$/g, '')
        .slice(0, BRAND_SLUG_MAX)
        .replaceAll(/-+$/g, '');

/** The Spanish message of what is wrong with a slug, or `null` when it can be used. */
export const brandSlugProblem = (slug: string): string | null => {
    if (!SLUG_PATTERN.test(slug) || slug.includes('--')) {
        return brandMessages.slugFormat;
    }

    if (isReservedBrandSlug(slug)) {
        return brandMessages.slugReserved;
    }

    return null;
};

/**
 * A slug from the name that is valid, not reserved and not in `taken`: the name itself, or the
 * name with «-2», «-3»… (or «mi-marca» when the name has no letters or numbers).
 */
/** The slug a name starts from: the name itself, «<name>-marca» when too short, or «mi-marca». */
const brandSlugBase = (name: string) => {
    const base = brandSlugFromName(name);

    if (base.length >= BRAND_SLUG_MIN) {
        return base;
    }

    return base ? `${base}-marca` : 'mi-marca';
};

/** Longest suffix `uniqueBrandSlug` adds in practice («-999»): the base is cut by this much at most. */
const BRAND_SLUG_SUFFIX_ROOM = 4;

/** The first suffix tried when the bare slug is taken: «mi-marca-2». */
const FIRST_BRAND_SLUG_SUFFIX = 2;

/**
 * What every slug `uniqueBrandSlug` can give for this name starts with (the base cut to leave room
 * for a «-N» suffix), to look up the slugs already taken in one query.
 */
export const brandSlugPrefix = (name: string): string =>
    brandSlugBase(name)
        .slice(0, BRAND_SLUG_MAX - BRAND_SLUG_SUFFIX_ROOM)
        .replaceAll(/-+$/g, '');

export const uniqueBrandSlug = (name: string, taken: ReadonlySet<string>): string => {
    const base = brandSlugBase(name);
    const free = (slug: string) => !taken.has(slug) && brandSlugProblem(slug) === null;

    if (free(base)) {
        return base;
    }

    for (let suffix = FIRST_BRAND_SLUG_SUFFIX; ; suffix += 1) {
        const tail = `-${suffix}`;
        const slug = `${base.slice(0, BRAND_SLUG_MAX - tail.length).replaceAll(/-+$/g, '')}${tail}`;

        if (free(slug)) {
            return slug;
        }
    }
};

/** A cut between words keeps at least this share of the limit; otherwise it cuts inside a word. */
const BRAND_DESCRIPTION_WORD_CUT_SHARE = 0.5;

/** A description fitted to a brand: as it is up to the limit, longer ones cut between words with «…». */
export const fitBrandDescription = (description: string | null | undefined): string | null => {
    const text = description?.trim();

    if (!text) {
        return null;
    }

    if (text.length <= BRAND_DESCRIPTION_MAX) {
        return text;
    }

    const room = text.slice(0, BRAND_DESCRIPTION_MAX - 1);
    const space = room.search(/\s\S*$/);

    const cut =
        space > BRAND_DESCRIPTION_MAX * BRAND_DESCRIPTION_WORD_CUT_SHARE
            ? room.slice(0, space)
            : room;

    return `${cut.trimEnd()}…`;
};

/** Whether an organizer with `count` brands can create another one. */
export const canAddBrand = (count: number): boolean => count < BRAND_MAX_PER_ORGANIZER;

/** Longest website a brand can save. */
const WEBSITE_MAX_LENGTH = 300;

/**
 * A website as a canonical `https://` (or `http://`) address: accepts it with or without the
 * protocol. `null` when it is not a web address (another protocol, spaces, no domain with a dot).
 * Written without `URL` so it works the same in Node, browsers and React Native.
 */
export const normalizeWebsite = (value: string): string | null => {
    const input = value.trim();

    if (!input || /\s/.test(input) || input.length > WEBSITE_MAX_LENGTH) {
        return null;
    }

    const withProtocol = /^[a-z][a-z0-9+.-]*:/i.test(input) ? input : `https://${input}`;
    const match = /^(https?):\/\/([^/?#:@]+)(:\d{1,5})?([/?#].*)?$/i.exec(withProtocol);

    if (!match) {
        return null;
    }

    // The port and the rest are optional groups: `undefined` when the address has none.
    const [, protocol, rawHost, port = '', rest = ''] = match;
    const host = rawHost.toLowerCase();

    if (!/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(host)) {
        return null;
    }

    return `${protocol.toLowerCase()}://${host}${port}${rest}`;
};

/** The CSS variable of an accent token (web): `var(--runkay-color-sky)`. */
export const brandAccentVar = (accent: BrandAccent): string => `var(--runkay-color-${accent})`;
