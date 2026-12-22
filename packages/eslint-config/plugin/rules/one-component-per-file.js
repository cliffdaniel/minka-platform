import { AST_NODE_TYPES } from '@typescript-eslint/utils';

import { createRule } from './create-rule.js';

/** @typedef {import('@typescript-eslint/utils').TSESTree.Node} Node */
/** @typedef {import('@typescript-eslint/utils').TSESLint.Scope.Scope} Scope */

const WRAPPERS = new Set(['forwardRef', 'lazy', 'memo']);

/** A component name: PascalCase, not an UPPER_CASE constant. */
/** @param {string} name */
const isComponentName = (name) => /^[A-Z]/u.test(name) && /[a-z]/u.test(name);

/** `memo(...)`, `React.forwardRef(...)`, `lazy(...)`. */
/** @param {Node} node */
const isWrapperCall = (node) => {
    if (node.type !== AST_NODE_TYPES.CallExpression) {
        return false;
    }

    const { callee } = node;

    if (callee.type === AST_NODE_TYPES.Identifier) {
        return WRAPPERS.has(callee.name);
    }

    return (
        callee.type === AST_NODE_TYPES.MemberExpression &&
        callee.property.type === AST_NODE_TYPES.Identifier &&
        WRAPPERS.has(callee.property.name)
    );
};

/** A value that can be a component: a function, a class or a `memo`/`forwardRef` call. */
/** @param {Node | null | undefined} node */
const isComponentValue = (node) => {
    switch (node?.type) {
        case AST_NODE_TYPES.ArrowFunctionExpression:
        case AST_NODE_TYPES.FunctionExpression:
        case AST_NODE_TYPES.FunctionDeclaration:
        case AST_NODE_TYPES.ClassDeclaration:
        case AST_NODE_TYPES.ClassExpression: {
            return true;
        }

        case AST_NODE_TYPES.CallExpression: {
            return isWrapperCall(node);
        }

        case AST_NODE_TYPES.TSAsExpression:
        case AST_NODE_TYPES.TSSatisfiesExpression: {
            return isComponentValue(node.expression);
        }

        default: {
            return false;
        }
    }
};

/**
 * The declaration a local name points to, if it is a component.
 *
 * @param {Scope} scope
 * @param {string} name
 */
const isLocalComponent = (scope, name) => {
    const variable = scope.set.get(name);
    const definition = variable?.defs[0];

    if (!definition || !isComponentName(name)) {
        return false;
    }

    if (definition.node.type === AST_NODE_TYPES.VariableDeclarator) {
        return isComponentValue(definition.node.init);
    }

    return isComponentValue(definition.node);
};

/** @typedef {{ name: string; node: Node }} Component */
/** @typedef {import('@typescript-eslint/utils').TSESTree.ExportDefaultDeclaration} ExportDefault */
/** @typedef {import('@typescript-eslint/utils').TSESTree.ExportNamedDeclaration} ExportNamed */

/**
 * The component an `export default` exports, if it is one.
 *
 * @param {ExportDefault} node
 * @param {Scope} scope
 * @returns {Component[]}
 */
const defaultComponents = (node, scope) => {
    const { declaration } = node;

    if (declaration.type === AST_NODE_TYPES.Identifier) {
        return isLocalComponent(scope, declaration.name) ? [{ name: declaration.name, node }] : [];
    }

    if (!isComponentValue(declaration)) {
        return [];
    }

    const id = 'id' in declaration ? declaration.id : null;

    return [{ name: id?.type === AST_NODE_TYPES.Identifier ? id.name : 'default', node }];
};

/**
 * The components a declaration exports: `export const A = () => …`, `export function A() {}`.
 *
 * @param {NonNullable<ExportNamed['declaration']>} declaration
 * @returns {Component[]}
 */
const declaredComponents = (declaration) => {
    if (declaration.type === AST_NODE_TYPES.VariableDeclaration) {
        return declaration.declarations.flatMap((declarator) =>
            declarator.id.type === AST_NODE_TYPES.Identifier &&
            isComponentName(declarator.id.name) &&
            isComponentValue(declarator.init)
                ? [{ name: declarator.id.name, node: declarator }]
                : [],
        );
    }

    const isNamed =
        (declaration.type === AST_NODE_TYPES.FunctionDeclaration ||
            declaration.type === AST_NODE_TYPES.ClassDeclaration) &&
        declaration.id !== null;

    return isNamed && isComponentName(declaration.id.name)
        ? [{ name: declaration.id.name, node: declaration }]
        : [];
};

/**
 * The components a named export exports; re-exports from other modules are not counted.
 *
 * @param {ExportNamed} node
 * @param {Scope} scope
 * @returns {Component[]}
 */
const namedComponents = (node, scope) => {
    if (node.source) {
        return [];
    }

    if (node.declaration) {
        return declaredComponents(node.declaration);
    }

    return node.specifiers.flatMap(({ local }) =>
        local.type === AST_NODE_TYPES.Identifier && isLocalComponent(scope, local.name)
            ? [{ name: local.name, node: local }]
            : [],
    );
};

/**
 * A component file exports one component (owner, 2026-12-22). Its props type, helpers and
 * non-component exports may sit next to it; a second exported component gets its own file.
 */
export default createRule({
    name: 'one-component-per-file',
    meta: {
        type: 'suggestion',
        docs: { description: 'Allow one exported React component per file.' },
        schema: [],
        messages: {
            second: '«{{name}}» is a second exported component («{{first}}» is the first): move it to its own file.',
        },
    },
    defaultOptions: [],
    create(context) {
        /** @type {Component[]} */
        const components = [];

        /** @param {Component[]} found */
        const add = (found) => {
            for (const component of found) {
                if (!components.some(({ name }) => name === component.name)) {
                    components.push(component);
                }
            }
        };

        return {
            ExportDefaultDeclaration: (node) => {
                add(defaultComponents(node, context.sourceCode.getScope(node)));
            },
            ExportNamedDeclaration: (node) => {
                add(namedComponents(node, context.sourceCode.getScope(node)));
            },
            'Program:exit': () => {
                const [first, ...others] = components;

                for (const other of others) {
                    context.report({
                        node: other.node,
                        messageId: 'second',
                        data: { name: other.name, first: first?.name ?? '' },
                    });
                }
            },
        };
    },
});
