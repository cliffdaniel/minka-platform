import js from '@eslint/js';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';

export default [
    { ignores: ['dist/**', 'test-dist/**'] },
    js.configs.recommended,
    {
        files: ['**/*.ts'],
        languageOptions: { parser: tsParser, sourceType: 'module' },
        plugins: { '@typescript-eslint': tsPlugin },
        rules: {
            ...tsPlugin.configs.strict.rules,
            'no-unused-vars': 'off',
            'no-undef': 'off',
        },
    },
];
