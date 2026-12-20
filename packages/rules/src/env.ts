/**
 * Environment variables moved from `MINKA_*` to `RUNKAY_*` on December 20, 2026 (internal rename,
 * block C). For one release a variable read through `readEnv` still accepts its old name when the
 * new one is missing or blank, and warns once per old name, so a server whose dashboard still has
 * the old names (Vercel, the Vultr API) keeps working until the owner renames them.
 *
 * Remove this fallback one release after the owner renamed the variables in Vercel and on the Vultr
 * server (docs/HANDOFF.md, «Old-name fallbacks»). No `process` here: mobile imports this package too.
 */

export type Env = Record<string, string | undefined>;

export const ENV_PREFIX = 'RUNKAY_';

/** The prefix before the internal rename. Kept only for this fallback (rename-internal-runkay section 3). */
export const LEGACY_ENV_PREFIX = 'MINKA_';

/** `MINKA_SITE_URL` for `RUNKAY_SITE_URL`; `null` for a variable that never had an old name. */
export const legacyEnvName = (name: string): string | null =>
    name.startsWith(ENV_PREFIX) ? `${LEGACY_ENV_PREFIX}${name.slice(ENV_PREFIX.length)}` : null;

export type LegacyEnvWarning = (message: string) => void;

const warnedLegacyNames = new Set<string>();

/** `console.warn` without the DOM or Node types (the package builds for every runtime). */
const consoleWarning: LegacyEnvWarning = (message) =>
    (globalThis as { console?: { warn: (text: string) => void } }).console?.warn(message);

const blank = (value: string | undefined) => value === undefined || value.trim() === '';

/** The warning logged the first time an old name is used. Names only, never the value. */
export const legacyEnvWarning = (legacy: string, name: string) =>
    `${legacy} is deprecated: rename it to ${name} (the old name stops working in the next release).`;

/**
 * The raw value of `name`. For a `RUNKAY_*` name that is missing or blank, the value of its old
 * `MINKA_*` name if that one has a value, logging one warning per old name for the whole process.
 */
export const readEnv = (env: Env, name: string, warn: LegacyEnvWarning = consoleWarning): string | undefined => {
    const value = env[name];
    const legacy = legacyEnvName(name);
    if (!legacy || !blank(value)) return value;
    const old = env[legacy];
    if (blank(old)) return value;
    if (!warnedLegacyNames.has(legacy)) {
        warnedLegacyNames.add(legacy);
        warn(legacyEnvWarning(legacy, name));
    }
    return old;
};

/** Only for tests: forget which old names already warned. */
export const resetLegacyEnvWarnings = () => warnedLegacyNames.clear();
