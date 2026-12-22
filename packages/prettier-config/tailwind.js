import config from './index.js';

/**
 * The web variant: the shared config plus `prettier-plugin-tailwindcss`, which sorts the classes.
 * Tailwind 4 reads its classes from the stylesheet, so the web passes its path.
 *
 * @param {{ stylesheet: string; functions?: string[] }} options
 * @returns {import('prettier').Config}
 */
export const tailwind = ({ stylesheet, functions = ['clsx', 'cn', 'cva'] }) => ({
    ...config,
    plugins: ['prettier-plugin-tailwindcss'],
    tailwindStylesheet: stylesheet,
    tailwindFunctions: functions,
});

export default tailwind;
