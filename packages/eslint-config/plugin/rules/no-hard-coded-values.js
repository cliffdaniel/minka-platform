import { AST_NODE_TYPES } from '@typescript-eslint/utils';

import { createRule } from './create-rule.js';

/** @typedef {import('@typescript-eslint/utils').TSESTree.Node} Node */
/** @typedef {import('@typescript-eslint/utils').TSESTree.Literal} Literal */
/** @typedef {import('@typescript-eslint/utils').TSESTree.TemplateLiteral} TemplateLiteral */
/** @typedef {'color' | 'length'} MessageId */
/** @typedef {{ messageId: MessageId; value: string; index: number }} Found */

/**
 * `#` and 3, 4, 6 or 8 hex digits, as a whole token after the start, a space, `(`, `,`, `:` or the `[`
 * of a Tailwind arbitrary value: `#fff`, `0 0 0 1px #14231C`, `#14231C80`, `bg-[#edf4ee]`; not
 * `#main` nor `#section-2`.
 */
const HEX_COLOR = /(?<=^|[\s(,:[])#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})(?![\w-])/iu;

/** `rgb(…)`, `rgba(…)`, `hsl(…)` and `hsla(…)`. */
const FUNCTIONAL_COLOR = /\b(?:rgba?|hsla?)\([^)]*\)?/iu;

/** A number in `px` as a whole token: `12px`, `calc(100% - 8px)`, `-1px`, `0px`; not `--space-12px`. */
const PX_LENGTH = /(?<![\w.-])-?(?:\d+(?:\.\d+)?|\.\d+)px(?![\w-])/iu;

/** @type {readonly { messageId: MessageId; pattern: RegExp }[]} */
const PATTERNS = [
    { messageId: 'color', pattern: HEX_COLOR },
    { messageId: 'color', pattern: FUNCTIONAL_COLOR },
    { messageId: 'length', pattern: PX_LENGTH },
];

const COLOR_PATTERNS = PATTERNS.filter(({ messageId }) => messageId === 'color');

/** SVG attributes whose values are geometry, not CSS. */
const SVG_DATA_ATTRIBUTES = new Set(['d', 'points', 'viewBox']);

/** A JSX attribute that only takes px: the media conditions of an image's `sizes`. */
const PX_ONLY_ATTRIBUTES = new Set(['sizes']);

/** Object keys that only take px: `sizes`, and an IntersectionObserver's `rootMargin` (px or %). */
const PX_ONLY_KEYS = new Set(['rootMargin', 'sizes']);

/** A string that is an image's `sizes` value kept in a constant: `(min-width: 1280px) 400px, 100vw`. */
const IMAGE_SIZES_VALUE = /^\s*\((?:min|max)-width:\s*[\d.]+px\)\s/u;

/**
 * Where a parent keeps a literal that names something instead of being a value: a module source,
 * the name of a module or an enum member, the key of an object, class or type member.
 */
const NAME_PROPERTIES = new Map([
    [AST_NODE_TYPES.ExportAllDeclaration, 'source'],
    [AST_NODE_TYPES.ExportNamedDeclaration, 'source'],
    [AST_NODE_TYPES.ImportDeclaration, 'source'],
    [AST_NODE_TYPES.ImportExpression, 'source'],
    [AST_NODE_TYPES.TSExternalModuleReference, 'expression'],
    [AST_NODE_TYPES.TSEnumMember, 'id'],
    [AST_NODE_TYPES.TSModuleDeclaration, 'id'],
    [AST_NODE_TYPES.AccessorProperty, 'key'],
    [AST_NODE_TYPES.MethodDefinition, 'key'],
    [AST_NODE_TYPES.Property, 'key'],
    [AST_NODE_TYPES.PropertyDefinition, 'key'],
    [AST_NODE_TYPES.TSAbstractAccessorProperty, 'key'],
    [AST_NODE_TYPES.TSAbstractMethodDefinition, 'key'],
    [AST_NODE_TYPES.TSAbstractPropertyDefinition, 'key'],
    [AST_NODE_TYPES.TSMethodSignature, 'key'],
    [AST_NODE_TYPES.TSPropertySignature, 'key'],
]);

/**
 * The first match of the patterns in a text, if any.
 *
 * @param {string} text
 * @param {readonly { messageId: MessageId; pattern: RegExp }[]} patterns
 * @returns {Found | undefined}
 */
const firstMatch = (text, patterns) =>
    patterns
        .flatMap(({ messageId, pattern }) => {
            const match = pattern.exec(text);

            return match ? [{ messageId, value: match[0], index: match.index }] : [];
        })
        .toSorted((left, right) => left.index - right.index)[0];

/**
 * The first hard-coded value in a literal: in its text, or in the first part of a template literal
 * that has one.
 *
 * @param {string[]} texts
 * @param {readonly { messageId: MessageId; pattern: RegExp }[]} patterns
 */
const firstHardCodedValue = (texts, patterns) =>
    texts.map((text) => firstMatch(text, patterns)).find(Boolean);

/**
 * A literal that is not a value: an import or export source, a module name, a directive
 * (`'use client'`), a string literal type, or the key of an object, class or type member.
 *
 * @param {Literal | TemplateLiteral} node
 */
const isNotAValue = (node) => {
    const { parent } = node;
    const property = NAME_PROPERTIES.get(parent.type);

    if (parent.type === AST_NODE_TYPES.ExpressionStatement) {
        return parent.directive !== undefined;
    }

    return (
        parent.type === AST_NODE_TYPES.TSLiteralType ||
        (property !== undefined && property in parent && parent[property] === node)
    );
};

/** `console.log(…)`, `console.error(…)`. */
/** @param {Node} node */
const isConsoleCall = (node) =>
    node.type === AST_NODE_TYPES.CallExpression &&
    node.callee.type === AST_NODE_TYPES.MemberExpression &&
    node.callee.object.type === AST_NODE_TYPES.Identifier &&
    node.callee.object.name === 'console';

/**
 * Whether the nearest JSX attribute around a literal holds SVG geometry (`d`, `points`, `viewBox`).
 *
 * @param {Node[]} ancestors From the root down to the literal's parent.
 */
const isSvgData = (ancestors) => {
    const attribute = ancestors.findLast((node) => node.type === AST_NODE_TYPES.JSXAttribute);

    return (
        attribute?.type === AST_NODE_TYPES.JSXAttribute &&
        attribute.name.type === AST_NODE_TYPES.JSXIdentifier &&
        SVG_DATA_ATTRIBUTES.has(attribute.name.name)
    );
};

/**
 * Whether a literal's text is not CSS: an argument of `console.*` or SVG geometry.
 *
 * @param {Node[]} ancestors
 */
const isOutsideCss = (ancestors) =>
    ancestors.some((ancestor) => isConsoleCall(ancestor)) || isSvgData(ancestors);

/**
 * The name of a non-computed object key: `rootMargin` in `{ rootMargin: … }` or `{ 'rootMargin': … }`.
 *
 * @param {import('@typescript-eslint/utils').TSESTree.Property} property
 */
const keyName = (property) => {
    const { key } = property;

    if (property.computed) {
        return '';
    }

    return key.type === AST_NODE_TYPES.Identifier ? key.name : String('value' in key && key.value);
};

/**
 * Whether the nearest JSX attribute or object property around a literal only takes px: an image's
 * `sizes` media conditions or an IntersectionObserver's `rootMargin`.
 *
 * @param {Node[]} ancestors
 */
const isPxOnly = (ancestors) => {
    const owner = ancestors.findLast(
        (node) =>
            node.type === AST_NODE_TYPES.JSXAttribute || node.type === AST_NODE_TYPES.Property,
    );

    if (owner?.type === AST_NODE_TYPES.JSXAttribute) {
        return (
            owner.name.type === AST_NODE_TYPES.JSXIdentifier &&
            PX_ONLY_ATTRIBUTES.has(owner.name.name)
        );
    }

    return owner?.type === AST_NODE_TYPES.Property && PX_ONLY_KEYS.has(keyName(owner));
};

/**
 * Colors and pixel lengths come from the design tokens (`var(--runkay-…)` or
 * `@runkay/design-tokens`), never from literals: no hex or `rgb()`/`hsl()` colors and no `px`
 * values in strings, template literals or JSX attributes.
 */
export default createRule({
    name: 'no-hard-coded-values',
    meta: {
        type: 'suggestion',
        docs: {
            description:
                'Disallow hard-coded colors and pixel lengths: use the design tokens instead.',
        },
        schema: [],
        messages: {
            color: 'Hard-coded color "{{value}}": use a design token (var(--runkay-color-…)).',
            length: 'Hard-coded length "{{value}}": use a design token (var(--runkay-space-…)) or a rem/%/em value.',
        },
    },
    defaultOptions: [],
    create(context) {
        /**
         * @param {Literal | TemplateLiteral} node
         * @param {string[]} texts The literal's text, or each part of a template literal.
         */
        const check = (node, texts) => {
            const found = firstHardCodedValue(texts, PATTERNS);

            if (!found || isNotAValue(node)) {
                return;
            }

            const ancestors = context.sourceCode.getAncestors(node);

            const reported =
                isPxOnly(ancestors) || IMAGE_SIZES_VALUE.test(texts.join(''))
                    ? firstHardCodedValue(texts, COLOR_PATTERNS)
                    : found;

            if (reported && !isOutsideCss(ancestors)) {
                context.report({
                    node,
                    messageId: reported.messageId,
                    data: { value: reported.value },
                });
            }
        };

        return {
            Literal: (node) => {
                if (typeof node.value === 'string') {
                    check(node, [node.value]);
                }
            },
            TemplateLiteral: (node) => {
                check(
                    node,
                    node.quasis.map((quasi) => quasi.value.cooked ?? quasi.value.raw),
                );
            },
        };
    },
});
