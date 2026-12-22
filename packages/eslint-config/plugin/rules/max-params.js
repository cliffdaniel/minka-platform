import { AST_NODE_TYPES } from '@typescript-eslint/utils';

import { createRule } from './create-rule.js';

/** @typedef {import('@typescript-eslint/utils').TSESTree.Parameter} Parameter */
/** @typedef {import('@typescript-eslint/utils').TSESTree.FunctionLike} FunctionLike */

/**
 * A parameter that the framework fills in: a constructor parameter property (`private readonly
 * events: EventsService`) or a decorated parameter (`@Inject(TOKEN) clock: Clock`).
 *
 * @param {Parameter} parameter
 */
const isInjected = (parameter) =>
    parameter.type === AST_NODE_TYPES.TSParameterProperty ||
    ('decorators' in parameter && parameter.decorators.length > 0);

/** @param {FunctionLike} node */
const isInjectedConstructor = (node) =>
    node.parent.type === AST_NODE_TYPES.MethodDefinition &&
    node.parent.kind === 'constructor' &&
    node.params.every((parameter) => isInjected(parameter));

/** `this` in a TypeScript signature is a type annotation, not a parameter. */
/** @param {Parameter} parameter */
const isThisParameter = (parameter) =>
    parameter.type === AST_NODE_TYPES.Identifier && parameter.name === 'this';

/**
 * At most `max` parameters (3 by default); beyond that, an options object. A constructor whose
 * parameters are all injected by dependency injection (NestJS) is not counted: the framework calls
 * it, and an options object cannot carry the injection tokens.
 */
export default createRule({
    name: 'max-params',
    meta: {
        type: 'suggestion',
        docs: {
            description:
                'Limit the parameters of a function, except constructors filled by dependency injection.',
        },
        schema: [
            {
                type: 'object',
                properties: { max: { type: 'integer', minimum: 0 } },
                additionalProperties: false,
            },
        ],
        messages: {
            tooMany:
                '{{name}} has {{count}} parameters; the limit is {{max}}. Group them in an options object.',
        },
    },
    defaultOptions: [{ max: 3 }],
    create(context, [{ max }]) {
        /** @param {FunctionLike} node */
        const check = (node) => {
            const count = node.params.filter((parameter) => !isThisParameter(parameter)).length;

            if (count <= max || isInjectedConstructor(node)) {
                return;
            }

            const name = 'id' in node && node.id ? `«${node.id.name}»` : 'This function';

            context.report({
                node,
                loc: node.params[max]?.loc ?? node.loc,
                messageId: 'tooMany',
                data: { name, count, max },
            });
        };

        return {
            FunctionDeclaration: check,
            FunctionExpression: check,
            ArrowFunctionExpression: check,
            TSDeclareFunction: check,
        };
    },
});
