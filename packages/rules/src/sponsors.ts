/**
 * Sponsors per event (events-brands, block B; ACT-10 Sponsor or brand): each event lists its
 * sponsors by tier, with a logo and an optional `https` link. Clicks on those links are counted per
 * sponsor and day only (no IP, no account).
 */
import { BYTES_PER_KILOBYTE } from './file-sizes.js';
import { normalizeText } from './search.js';

/** An event can list at most this many sponsors. */
export const SPONSOR_MAX_PER_EVENT = 30;
export const SPONSOR_NAME_MAX = 80;
export const SPONSOR_URL_MAX = 300;
/** Logo: PNG, JPEG or SVG (sanitized by the API) up to 512 KB, like the organizer logo. */
const SPONSOR_LOGO_MAX_KILOBYTES = 512;

export const SPONSOR_LOGO_MAX_BYTES = SPONSOR_LOGO_MAX_KILOBYTES * BYTES_PER_KILOBYTE;
export const SPONSOR_LOGO_TYPES = ['image/png', 'image/jpeg', 'image/svg+xml'] as const;
export type SponsorLogoType = (typeof SPONSOR_LOGO_TYPES)[number];
/** Days of daily clicks the organizer sees in «Clics por auspiciador» (today included). */
export const SPONSOR_CLICK_DAYS = 30;

/** Tiers, in the order they show: the principal sponsors first and larger. */
export const SPONSOR_TIERS = ['principal', 'official', 'collaborator'] as const;
export type SponsorTier = (typeof SPONSOR_TIERS)[number];

export const sponsorTierLabels: Record<SponsorTier, string> = {
    principal: 'Auspiciador principal',
    official: 'Auspiciador oficial',
    collaborator: 'Colaborador',
};

/** Headings of each tier on public pages. */
export const sponsorTierHeadings: Record<SponsorTier, string> = {
    principal: 'Auspiciadores principales',
    official: 'Auspiciadores oficiales',
    collaborator: 'Colaboradores',
};

export const isSponsorTier = (value: unknown): value is SponsorTier =>
    typeof value === 'string' && (SPONSOR_TIERS as readonly string[]).includes(value);

export const isSponsorLogoType = (value: unknown): value is SponsorLogoType =>
    typeof value === 'string' && (SPONSOR_LOGO_TYPES as readonly string[]).includes(value);

export const sponsorMessages = {
    name: `Escribe el nombre del auspiciador (hasta ${SPONSOR_NAME_MAX} caracteres).`,
    tier: 'Elige el nivel: «Auspiciador principal», «Auspiciador oficial» o «Colaborador».',
    url: 'El enlace debe ser una dirección segura que empiece con https://, por ejemplo https://auspiciador.pe.',
    limit: `Cada evento puede tener hasta ${SPONSOR_MAX_PER_EVENT} auspiciadores.`,
    logo: 'El logo debe ser PNG, JPG o SVG y pesar hasta 512 KB.',
    logoUnsafe: 'No pudimos usar ese SVG. Expórtalo de nuevo como SVG simple o súbelo como PNG.',
    logoMissing: 'Elige un logo PNG, JPG o SVG.',
    order: 'El orden debe incluir a todos los auspiciadores del evento, una vez cada uno.',
    notFound: 'Auspiciador no encontrado.',
    eventNotFound: 'Evento no encontrado.',
    forbidden:
        'Solo el organizador del evento o un super administrador gestionan sus auspiciadores.',
} as const;

/** The Spanish message of what is wrong with a sponsor name, or `null`. */
export const sponsorNameProblem = (name: string): string | null => {
    const text = name.trim();

    return text && text.length <= SPONSOR_NAME_MAX ? null : sponsorMessages.name;
};

/** A host label: Unicode letters and digits (IDN, like `ñandú`) or punycode, hyphens inside. */
const HOST = /^([\p{L}\p{N}]([\p{L}\p{N}-]*[\p{L}\p{N}])?\.)+(\p{L}{2,}|xn--[a-z0-9-]+)$/u;
/** A scheme (`http:`, `javascript:`…), but not `host:port` such as `auspiciador.pe:8443/promo`. */
const SCHEME = /^[a-z][a-z0-9+.-]*:(?!\d{1,5}(?:[/?#]|$))/i;

/**
 * A sponsor link as a canonical `https://` address. Accepts it without the protocol (adds
 * `https://`, also before `host:port`); refuses any other protocol (`http:`, `javascript:`,
 * `data:`…), credentials, spaces, quotes, control and invisible format characters, and hosts
 * without a dot. Hosts may be international (`https://ñandú.pe`) or punycode. `null` when it cannot
 * be used or when the canonical address is longer than `SPONSOR_URL_MAX`. Written without `URL` so
 * it works the same in Node, browsers and React Native.
 */
export const normalizeSponsorUrl = (value: string): string | null => {
    const input = value.trim();

    // Adding `https://` only makes it longer: an input over the limit is refused before parsing.
    if (!input || input.length > SPONSOR_URL_MAX) {
        return null;
    }

    if (/[\s"'<>\\`\p{Cc}\p{Cf}]/u.test(input)) {
        return null;
    }

    const withProtocol = SCHEME.test(input) ? input : `https://${input}`;
    const match = /^https:\/\/([^/?#:@]+)(:\d{1,5})?([/?#].*)?$/i.exec(withProtocol);

    if (!match) {
        return null;
    }

    // The port and the rest are optional groups: `undefined` when the link has none.
    const [, rawHost, port = '', rest = ''] = match;
    const host = rawHost.normalize('NFC').toLowerCase();

    if (!HOST.test(host)) {
        return null;
    }

    const url = `https://${host}${port}${rest}`;

    return url.length <= SPONSOR_URL_MAX ? url : null;
};

/** The Spanish message of what is wrong with an optional link (empty is fine), or `null`. */
export const sponsorUrlProblem = (value: string | null | undefined): string | null =>
    !value?.trim() || normalizeSponsorUrl(value) ? null : sponsorMessages.url;

/** Whether an event with `count` sponsors can add another one. */
export const canAddSponsor = (count: number): boolean => count < SPONSOR_MAX_PER_EVENT;

/**
 * Whether `ids` is a new order of exactly the sponsors in `current`: same ones, each once.
 */
export const isSponsorOrder = (ids: readonly string[], current: readonly string[]): boolean =>
    ids.length === current.length &&
    new Set(ids).size === ids.length &&
    ids.every((id) => current.includes(id));

export interface SponsorLike {
    name: string;
    tier: SponsorTier;
    position: number;
}

const tierRank = (tier: SponsorTier) => SPONSOR_TIERS.indexOf(tier);

/** Sponsors as they show: by tier (principal first), then by the organizer's order. */
export const sortSponsors = <T extends SponsorLike>(sponsors: readonly T[]): T[] =>
    [...sponsors].sort((a, b) => tierRank(a.tier) - tierRank(b.tier) || a.position - b.position);

/** Sponsors grouped by tier in show order; tiers without sponsors are left out. */
export const sponsorsByTier = <T extends SponsorLike>(
    sponsors: readonly T[],
): { tier: 'principal' | 'official' | 'collaborator'; sponsors: T[] }[] =>
    SPONSOR_TIERS.map((tier) => ({
        tier,
        sponsors: sortSponsors(sponsors.filter((sponsor) => sponsor.tier === tier)),
    })).filter((group) => group.sponsors.length > 0);

/**
 * The key that tells two sponsors of different events apart: the name's letters and digits (any
 * script) without case or accents. A name with no letter or digit (only symbols or emoji) keys to
 * its whole normalized text, so different ones never collapse into one.
 */
export const sponsorKey = (name: string): string => {
    const text = normalizeText(name);

    return text.replaceAll(/[^\p{L}\p{N}]+/gu, '') || text.replaceAll(/\s+/g, ' ');
};

/**
 * The sponsors of several events without repeats (the brand page): `sponsors` comes most recent
 * event first; a sponsor that appears in several keeps its highest tier and the entry of the most
 * recent event with that tier. The result is in show order.
 */
export const uniqueSponsors = <T extends SponsorLike>(
    sponsors: readonly T[],
    limit = SPONSOR_MAX_PER_EVENT,
): T[] => {
    const best = new Map<string, { sponsor: T; seen: number }>();

    for (const [seen, sponsor] of sponsors.entries()) {
        const key = sponsorKey(sponsor.name);
        const kept = best.get(key);

        if (!kept || tierRank(sponsor.tier) < tierRank(kept.sponsor.tier)) {
            best.set(key, { sponsor, seen });
        }
    }

    return [...best.values()]
        .sort((a, b) => tierRank(a.sponsor.tier) - tierRank(b.sponsor.tier) || a.seen - b.seen)
        .slice(0, limit)
        .map((entry) => entry.sponsor);
};

/** The link text of a sponsor for screen readers: it opens in a new tab. */
export const sponsorLinkLabel = (name: string): string =>
    `${name} (auspiciador, se abre en una pestaña nueva)`;
