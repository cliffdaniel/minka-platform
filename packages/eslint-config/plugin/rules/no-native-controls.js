import { AST_NODE_TYPES } from '@typescript-eslint/utils';

import { createRule } from './create-rule.js';

/** @typedef {import('@typescript-eslint/utils').TSESTree.Node} Node */
/** @typedef {import('@typescript-eslint/utils').TSESTree.JSXAttribute} JSXAttribute */
/** @typedef {import('@typescript-eslint/utils').TSESTree.JSXOpeningElement} JSXOpeningElement */

/** The native input types the design system replaces, with the component to use instead. */
const REPLACEMENTS = new Map([
    ['date', 'DatePicker'],
    ['month', 'DatePicker'],
    ['week', 'DatePicker'],
    ['time', 'TimeField'],
    ['datetime-local', 'DatePicker with a TimeField'],
    ['range', 'Slider'],
]);

/**
 * The text a literal always has: `'date'` or a template literal without expressions.
 *
 * @param {Node} node
 * @returns {string | null | undefined}
 */
const literalText = (node) => {
    if (node.type === AST_NODE_TYPES.TemplateLiteral) {
        return node.expressions.length === 0 ? node.quasis[0]?.value.cooked : null;
    }

    return node.type === AST_NODE_TYPES.Literal && typeof node.value === 'string'
        ? node.value
        : null;
};

/**
 * The text an attribute value always has: `type="date"`, `type={'date'}` or `` type={`date`} ``.
 * A dynamic value (`type={kind}`) has none.
 *
 * @param {JSXAttribute['value']} value
 */
const staticText = (value) => {
    if (value === null) {
        return null;
    }

    return literalText(
        value.type === AST_NODE_TYPES.JSXExpressionContainer ? value.expression : value,
    );
};

/**
 * The `type` attribute of an element, if it has one written out (not in a spread).
 *
 * @param {JSXOpeningElement} node
 * @returns {JSXAttribute | undefined}
 */
const typeAttribute = (node) =>
    node.attributes.find(
        (attribute) =>
            attribute.type === AST_NODE_TYPES.JSXAttribute &&
            attribute.name.type === AST_NODE_TYPES.JSXIdentifier &&
            attribute.name.name === 'type',
    );

/**
 * No native form controls in the web UI (owner, 2026-12-22): every select, date, time and slider
 * is a design-system component built on React Aria Components. Only lowercase intrinsic elements
 * are checked, so a component named `Select` is fine.
 */
export default createRule({
    name: 'no-native-controls',
    meta: {
        type: 'problem',
        docs: {
            description:
                'Disallow native <select> and date, time and range inputs: use the design-system components.',
        },
        schema: [],
        messages: {
            select: 'Native <select> is not allowed: use the design-system Select or ComboBox (React Aria Components).',
            input: 'Native <input type="{{type}}"> is not allowed: use the design-system {{component}} (React Aria Components).',
        },
    },
    defaultOptions: [],
    create(context) {
        /** @param {JSXOpeningElement} node */
        const checkInput = (node) => {
            const attribute = typeAttribute(node);

            if (!attribute) {
                return;
            }

            const type = staticText(attribute.value)?.toLowerCase() ?? '';
            const component = REPLACEMENTS.get(type);

            if (component) {
                context.report({
                    node: attribute,
                    messageId: 'input',
                    data: { type, component },
                });
            }
        };

        return {
            JSXOpeningElement: (node) => {
                if (node.name.type !== AST_NODE_TYPES.JSXIdentifier) {
                    return;
                }

                if (node.name.name === 'select') {
                    context.report({ node: node.name, messageId: 'select' });
                } else if (node.name.name === 'input') {
                    checkInput(node);
                }
            },
        };
    },
});
