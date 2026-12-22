/** How a token's path becomes its CSS variable and its JavaScript key. */

/** The CSS prefix of each top-level group (`--runkay-<prefix>-<name>`). */
export const CSS_PREFIXES = Object.freeze({
    color: 'color',
    gradient: 'gradient',
    space: 'space',
    radius: 'radius',
    shadow: 'shadow',
    z: 'z',
    layers: 'layer',
    duration: 'duration',
    easing: 'ease',
    spring: 'spring',
    motionMs: 'motion',
    font: 'font',
    fontWeight: 'weight',
    text: 'text',
    typeSize: 'type',
    lineHeight: 'line',
    letterSpacing: 'tracking',
    layout: 'layout',
    breakpoint: 'breakpoint',
    focus: 'focus',
    border: 'border',
});

/**
 * Groups that never become CSS variables: the Wiku drawing's colors are for the illustration only.
 */
export const NON_CSS_GROUPS = new Set(['illustration']);

/**
 * The CSS variable of a token, or `undefined` for a group that is not emitted as CSS.
 *
 * @param {readonly string[]} path
 * @returns {string | undefined}
 */
export const cssVariableOf = (path) => {
    const [group, ...rest] = path;

    if (group === undefined || NON_CSS_GROUPS.has(group)) {
        return;
    }

    const prefix = CSS_PREFIXES[/** @type {keyof typeof CSS_PREFIXES} */ (group)];

    if (prefix === undefined) {
        throw new Error(`Token group "${group}" has no CSS prefix in src/naming.js.`);
    }

    return `--runkay-${[prefix, ...rest].join('-')}`;
};

/**
 * A JavaScript key: kebab-case segments become camelCase (`panel-bg` → `panelBg`); numbers stay.
 *
 * @param {string} segment
 * @returns {string}
 */
export const camelKey = (segment) =>
    segment.replaceAll(/-([a-z0-9])/gu, (_match, letter) => String(letter).toUpperCase());
