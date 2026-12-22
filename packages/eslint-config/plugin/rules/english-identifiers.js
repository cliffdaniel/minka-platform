import { AST_NODE_TYPES } from '@typescript-eslint/utils';

import { hasNonAscii, spanishWordsOf } from '../words.js';

import { createRule } from './create-rule.js';

/** @typedef {import('@typescript-eslint/utils').TSESTree.Node} Node */
/** @typedef {import('@typescript-eslint/utils').TSESTree.Parameter} Parameter */

/**
 * The binding names a pattern declares: `{ a, b: c, ...rest }` → `a`, `c`, `rest`.
 *
 * @param {Node | null | undefined} pattern
 * @returns {import('@typescript-eslint/utils').TSESTree.Identifier[]}
 */
export const bindingNames = (pattern) => {
    switch (pattern?.type) {
        case AST_NODE_TYPES.Identifier: {
            return [pattern];
        }

        case AST_NODE_TYPES.ObjectPattern: {
            return pattern.properties.flatMap((property) =>
                bindingNames(
                    property.type === AST_NODE_TYPES.RestElement
                        ? property.argument
                        : property.value,
                ),
            );
        }

        case AST_NODE_TYPES.ArrayPattern: {
            return pattern.elements.flatMap((element) => bindingNames(element));
        }

        case AST_NODE_TYPES.RestElement: {
            return bindingNames(pattern.argument);
        }

        case AST_NODE_TYPES.AssignmentPattern: {
            return bindingNames(pattern.left);
        }

        case AST_NODE_TYPES.TSParameterProperty: {
            return bindingNames(pattern.parameter);
        }

        default: {
            return [];
        }
    }
};

/**
 * The handlers that pass every declared name to `check`.
 *
 * @param {(node: Node | null | undefined) => void} check
 * @returns {import('@typescript-eslint/utils').TSESLint.RuleListener}
 */
const declarationVisitors = (check) => {
    /** @param {{ id?: Node | null; params: Parameter[] }} node */
    const checkFunction = (node) => {
        check(node.id);

        for (const parameter of node.params) {
            check(parameter);
        }
    };

    /** @param {{ key: Node; computed: boolean }} node */
    const checkKey = (node) => {
        if (!node.computed) {
            check(node.key);
        }
    };

    /** @param {{ id: Node | null }} node */
    const checkId = (node) => {
        check(node.id);
    };

    return {
        VariableDeclarator: checkId,
        FunctionDeclaration: checkFunction,
        FunctionExpression: checkFunction,
        ArrowFunctionExpression: checkFunction,
        TSDeclareFunction: checkFunction,
        ClassDeclaration: checkId,
        MethodDefinition: checkKey,
        PropertyDefinition: checkKey,
        Property: (node) => {
            if (node.parent.type === AST_NODE_TYPES.ObjectExpression) {
                checkKey(node);
            }
        },
        CatchClause: (node) => {
            check(node.param);
        },
        TSInterfaceDeclaration: checkId,
        TSTypeAliasDeclaration: checkId,
        TSEnumDeclaration: checkId,
        TSEnumMember: checkId,
        TSPropertySignature: checkKey,
        TSMethodSignature: checkKey,
    };
};

/**
 * Names declared in the code are in English (owner, 2026-12-22): variables, functions, parameters,
 * classes, methods, properties, types, interfaces, enums and their members. Imported names are
 * checked where they are declared. Exact names that an external contract imposes go in `allow`.
 */
export default createRule({
    name: 'english-identifiers',
    meta: {
        type: 'suggestion',
        docs: { description: 'Require English identifiers: no Spanish words and no accents.' },
        schema: [
            {
                type: 'object',
                properties: { allow: { type: 'array', items: { type: 'string' } } },
                additionalProperties: false,
            },
        ],
        messages: {
            spanish: '«{{name}}» has Spanish words ({{words}}): name it in English.',
            nonAscii: '«{{name}}» has a non-ASCII character: name it in English.',
        },
    },
    defaultOptions: [{ allow: /** @type {string[]} */ ([]) }],
    create(context, [{ allow }]) {
        const allowed = new Set(allow);

        /** @param {Node | null | undefined} node */
        const check = (node) => {
            for (const identifier of bindingNames(node)) {
                const { name } = identifier;
                const words = spanishWordsOf(name);

                if (allowed.has(name)) {
                    continue;
                }

                if (hasNonAscii(name)) {
                    context.report({ node: identifier, messageId: 'nonAscii', data: { name } });
                } else if (words.length > 0) {
                    context.report({
                        node: identifier,
                        messageId: 'spanish',
                        data: { name, words: words.join(', ') },
                    });
                }
            }
        };

        return declarationVisitors(check);
    },
});
