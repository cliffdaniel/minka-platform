import { brandSlugProblem } from './brands.js';
import { readEnv } from './env.js';

/**
 * Brand subdomains (events-brands block G): each active brand at `{slug}.<root domain>`, for
 * example `timon.<domain>`. Off by default: without the variable every brand lives at
 * `/marcas/{slug}` only, as in the private beta.
 */
export const BRAND_ROOT_DOMAIN_ENV = 'RUNKAY_BRAND_ROOT_DOMAIN';

type Env = Record<string, string | undefined>;

/** A host name label: letters, digits and inner hyphens, 1 to 63 characters. */
const LABEL = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

/** Longest host name DNS allows, dots included. */
const HOST_NAME_MAX_LENGTH = 253;

const isHostName = (value: string): boolean =>
    value.length <= HOST_NAME_MAX_LENGTH && value.split('.').every((label) => LABEL.test(label));

/**
 * The host name of a `Host` header: lower case, without the port or a trailing dot. `undefined` for
 * an IPv6 literal, an empty value or anything that is not a host name.
 */
export const hostNameOf = (host: string | null | undefined): string | undefined => {
    if (!host) {
        return undefined;
    }

    const name = host
        .trim()
        .toLowerCase()
        .replace(/:\d{1,5}$/, '')
        .replace(/\.$/, '');

    return name && isHostName(name) ? name : undefined;
};

/**
 * What is wrong with `RUNKAY_BRAND_ROOT_DOMAIN`, or `null` when it is unset or valid. The value is a
 * bare host name (`runkay.pe`, or `localhost` to try it locally): no scheme, port, path or wildcard.
 */
export const brandRootDomainProblem = (env: Env): string | null => {
    const raw = readEnv(env, BRAND_ROOT_DOMAIN_ENV)?.trim();

    if (!raw) {
        return null;
    }

    if (!isHostName(raw.toLowerCase().replace(/\.$/, ''))) {
        return `${BRAND_ROOT_DOMAIN_ENV}: write the bare domain of the web, for example runkay.pe (no https://, port, path or *.).`;
    }

    return null;
};

/** The configured root domain, or `undefined` when brand subdomains are off (unset or invalid). */
export const brandRootDomain = (env: Env): string | undefined => {
    if (brandRootDomainProblem(env)) {
        return undefined;
    }

    const raw = readEnv(env, BRAND_ROOT_DOMAIN_ENV)?.trim().toLowerCase().replace(/\.$/, '');

    return raw === '' ? undefined : raw;
};

/**
 * What a request host is with brand subdomains on:
 * - `root`: the root domain itself, the whole site;
 * - `www`: `www.<root>`, which goes to the root domain;
 * - `brand`: `{slug}.<root>` with a slug a brand could have (it may still not exist);
 * - `refused`: a reserved slug (`api`, `admin`…), a malformed one or a deeper subdomain;
 * - `outside`: any other host (a preview URL, an IP): served as if subdomains were off.
 */
export type BrandHost =
    | { kind: 'root' }
    | { kind: 'www' }
    | { kind: 'brand'; slug: string }
    | { kind: 'refused' }
    | { kind: 'outside' };

export const brandHostOf = (host: string | null | undefined, rootDomain: string): BrandHost => {
    const name = hostNameOf(host);

    if (!name) {
        return { kind: 'outside' };
    }

    if (name === rootDomain) {
        return { kind: 'root' };
    }

    const suffix = `.${rootDomain}`;

    if (!name.endsWith(suffix)) {
        return { kind: 'outside' };
    }

    const label = name.slice(0, -suffix.length);

    if (label === 'www') {
        return { kind: 'www' };
    }

    // A brand slug never has dots: `a.b.<root>` is refused. Reserved slugs are refused too, so a
    // brand can never shadow `api.<root>` or `admin.<root>`.
    if (label.includes('.') || brandSlugProblem(label) !== null) {
        return { kind: 'refused' };
    }

    return { kind: 'brand', slug: label };
};
