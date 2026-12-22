import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

/** @type {readonly string[]} */
const WORD_LIST = require('../spanish-words.json');

/**
 * Spanish words that must not appear in names (owner, 2026-12-22: everything in the repository is
 * in English; only what users read stays in Spanish). Words that are also English (`demo`,
 * `plan`, `base`, `kit`, `selfie`, `logo`, `album`, `staff`, `total`, `general`) are left out on
 * purpose.
 */
export const SPANISH_WORDS = new Set(WORD_LIST);

/**
 * The lowercase words of a name, split on separators and camelCase: `EventoCard.tsx` → `evento`,
 * `card`, `tsx`; `MAX_CUPOS` → `max`, `cupos`.
 *
 * @param {string} name
 * @returns {string[]}
 */
export const nameWords = (name) =>
    name
        .replaceAll(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replaceAll(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
        .split(/[^A-Za-z0-9]+/)
        .filter((word) => word !== '')
        .map((word) => word.toLowerCase());

/**
 * The Spanish words of a name.
 *
 * @param {string} name
 * @returns {string[]}
 */
export const spanishWordsOf = (name) => nameWords(name).filter((word) => SPANISH_WORDS.has(word));

/**
 * Whether a name has a character outside printable ASCII (an accent, an «ñ»).
 *
 * @param {string} name
 * @returns {boolean}
 */
export const hasNonAscii = (name) => /[^\u0020-\u007E]/.test(name);
