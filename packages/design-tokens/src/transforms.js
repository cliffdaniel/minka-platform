/** Style Dictionary transforms of our own: fluid text sizes, gradients and the JavaScript values. */

/** @typedef {import('style-dictionary/types').TransformedToken} Token */
/** @typedef {import('style-dictionary/types').ValueTransform} ValueTransform */

/** Fluid sizes grow between these viewport widths (the mobile and wide breakpoints). */
const FLUID_FROM = 390;

const FLUID_TO = 1280;

const PERCENT = 100;

const DECIMALS = 4;

const PX = /^(-?\d+(?:\.\d+)?)px$/u;

const MS = /^(\d+(?:\.\d+)?)ms$/u;

/** @param {number} value */
const round = (value) => Number(value.toFixed(DECIMALS));

/**
 * The fluid minimum of a text size (`$extensions["com.runkay.fluid"].min`), if it has one.
 *
 * @param {Token} token
 * @returns {string | undefined}
 */
export const fluidMinOf = (token) => {
    /** @type {{ 'com.runkay.fluid'?: { min?: string } } | undefined} */
    const extensions = token.$extensions;

    return extensions?.['com.runkay.fluid']?.min;
};

/**
 * `clamp(min, intercept + slope·vw, max)`: the size grows linearly from 390 to 1280 px wide.
 *
 * @param {string} min
 * @param {string} max
 * @returns {string}
 */
export const fluidClamp = (min, max) => {
    const low = Number(PX.exec(min)?.[1]);
    const high = Number(PX.exec(max)?.[1]);
    const slope = (high - low) / (FLUID_TO - FLUID_FROM);
    const intercept = low - slope * FLUID_FROM;

    return `clamp(${min}, calc(${round(intercept)}px + ${round(slope * PERCENT)}vw), ${max})`;
};

/** @type {ValueTransform & { name: string }} */
export const fluidSizeCss = {
    name: 'runkay/size/fluid-css',
    type: 'value',
    filter: (token) => fluidMinOf(token) !== undefined,
    transform: (token) => fluidClamp(/** @type {string} */ (fluidMinOf(token)), token.$value),
};

/** @type {ValueTransform & { name: string }} */
export const gradientCss = {
    name: 'runkay/gradient/css',
    type: 'value',
    transitive: true,
    filter: (token) => token.$type === 'gradient',
    transform: (token) => {
        /** @type {{ color: string; position: number }[]} */
        const stops = token.$value;
        const list = stops.map(({ color, position }) => `${color} ${round(position * PERCENT)}%`);

        return `linear-gradient(180deg, ${list.join(', ')})`;
    },
};

/**
 * A px length as a number of logical units, a duration in ms as a number; anything else as is.
 *
 * @param {unknown} value
 * @returns {unknown}
 */
export const toNumberIfUnit = (value) => {
    if (typeof value !== 'string') {
        return value;
    }

    const px = PX.exec(value) ?? MS.exec(value);

    return px ? Number(px[1]) : value;
};

/** @type {ValueTransform & { name: string }} */
export const unitsToNumbers = {
    name: 'runkay/js/units',
    type: 'value',
    transitive: true,
    filter: (token) => token.$type === 'dimension' || token.$type === 'duration',
    transform: (token) => toNumberIfUnit(token.$value),
};

/** @type {ValueTransform & { name: string }} */
export const shadowToNumbers = {
    name: 'runkay/js/shadow',
    type: 'value',
    transitive: true,
    filter: (token) => token.$type === 'shadow',
    transform: (token) => {
        /** @type {Record<string, unknown> | Record<string, unknown>[]} */
        const value = token.$value;

        /** @param {Record<string, unknown>} layer */
        const convert = (layer) =>
            Object.fromEntries(
                Object.entries(layer).map(([key, part]) => [key, toNumberIfUnit(part)]),
            );

        return Array.isArray(value) ? value.map(convert) : convert(value);
    },
};
