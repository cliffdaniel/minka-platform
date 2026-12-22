import rule from '../plugin/rules/no-hard-coded-values.js';

import { ruleTester } from './rule-tester.js';

ruleTester.run('no-hard-coded-values', rule, {
    valid: [
        "const color = 'var(--runkay-color-brand)';",
        "const gap = 'var(--runkay-space-3)';",
        "const width = '1.5rem';",
        "const width = 'calc(100% - var(--runkay-space-2))';",
        "const size = '50%';",
        // Not colors: fragments and ids.
        '<a href="#main">Ir al contenido</a>',
        '<a href="#section-2">Sección</a>',
        "const anchor = 'page#fff';",
        "const id = '#12345';",
        "const id = '#1234567';",
        "const label = 'Color #fffz';",
        // Not lengths: token names and words.
        "const token = 'var(--runkay-space-12px)';",
        "const name = 'size12px';",
        "const name = '12pxl';",
        // Dynamic template literals.
        'const width = `${size}px`;',
        'const color = `#${hex}`;',
        // Not values.
        "import shadow from './12px.css';",
        "import '#fff';",
        "export * from '#fff';",
        "export { tone } from '#fff';",
        "const theme = import('./12px');",
        "'use client';\nexport const ready = true;",
        "type Gap = '12px' | '16px';",
        'type Color = `#${string}`;',
        "const sizes = { '12px': 'small', '#fff': 'white' };",
        "interface Palette { '#fff': string }",
        "class Theme { '12px' = 'small'; }",
        "enum Size { '12px' = 'small' }",
        "declare module '#fff' {}",
        "console.log('width: 12px');",
        'console.warn(`color ${name}: #fff`);',
        // SVG geometry is not CSS.
        '<svg viewBox="0 0 24 24"><path d="M0 0h24v24H0z" /></svg>',
        '<path d="M12 2 #fff 12px" />',
        '<polygon points="0,0 12px,4 8,8" />',
        '<path d={`M${x} 0 L 12px 0`} />',
        // Media conditions and observer margins only take px.
        '<img sizes="(max-width: 768px) 100vw, 50vw" alt="" />',
        '<Image sizes={`(min-width: 1024px) 33vw, ${fallback}`} alt="" />',
        "const image = { sizes: '(max-width: 768px) 100vw' };",
        "const CARD_SIZES = '(min-width: 1280px) 400px, (min-width: 640px) 50vw, 100vw';",
        "new IntersectionObserver(load, { rootMargin: '600px 0px' });",
        "const options = { 'rootMargin': '0px 0px 200px 0px' };",
        "<List options={{ rootMargin: isWide ? '600px' : '200px' }} />",
    ],
    invalid: [
        {
            code: "const color = '#fff';",
            errors: [{ messageId: 'color', data: { value: '#fff' } }],
        },
        {
            code: "const color = '#FFFA';",
            errors: [{ messageId: 'color', data: { value: '#FFFA' } }],
        },
        {
            code: "const color = '#14231C';",
            errors: [{ messageId: 'color', data: { value: '#14231C' } }],
        },
        {
            code: "const color = '#14231C80';",
            errors: [{ messageId: 'color', data: { value: '#14231C80' } }],
        },
        {
            code: '<b className="hover:bg-[#edf4ee]" />;',
            errors: [{ messageId: 'color', data: { value: '#edf4ee' } }],
        },
        {
            code: "const border = '1px solid #14231C';",
            errors: [{ messageId: 'length', data: { value: '1px' } }],
        },
        {
            code: "const border = 'solid #14231C 1px';",
            errors: [{ messageId: 'color', data: { value: '#14231C' } }],
        },
        {
            code: "const shadow = 'inset 0 0 0 var(--runkay-border-1),#000';",
            errors: [{ messageId: 'color', data: { value: '#000' } }],
        },
        {
            code: "const css = 'color:#fff';",
            errors: [{ messageId: 'color', data: { value: '#fff' } }],
        },
        {
            code: "const gradient = 'linear-gradient(#fff, #000)';",
            errors: [{ messageId: 'color', data: { value: '#fff' } }],
        },
        {
            code: "const color = 'rgb(20, 35, 28)';",
            errors: [{ messageId: 'color', data: { value: 'rgb(20, 35, 28)' } }],
        },
        {
            code: "const color = 'RGBA(0, 0, 0, 0.5)';",
            errors: [{ messageId: 'color', data: { value: 'RGBA(0, 0, 0, 0.5)' } }],
        },
        {
            code: "const color = 'hsl(150 27% 11%)';",
            errors: [{ messageId: 'color', data: { value: 'hsl(150 27% 11%)' } }],
        },
        {
            code: "const color = 'hsla(150, 27%, 11%, 0.4)';",
            errors: [{ messageId: 'color', data: { value: 'hsla(150, 27%, 11%, 0.4)' } }],
        },
        {
            code: "const width = '12px';",
            errors: [{ messageId: 'length', data: { value: '12px' } }],
        },
        {
            code: "const width = '0px';",
            errors: [{ messageId: 'length', data: { value: '0px' } }],
        },
        {
            code: "const width = '1.5px';",
            errors: [{ messageId: 'length', data: { value: '1.5px' } }],
        },
        {
            code: "const offset = 'translateY(-4px)';",
            errors: [{ messageId: 'length', data: { value: '-4px' } }],
        },
        {
            code: "const width = 'calc(100% - 8px)';",
            errors: [{ messageId: 'length', data: { value: '8px' } }],
        },
        {
            code: "const shadow = '0 1px 2px';",
            errors: [{ messageId: 'length', data: { value: '1px' } }],
        },
        {
            code: "const query = '(min-width: 768PX)';",
            errors: [{ messageId: 'length', data: { value: '768PX' } }],
        },
        {
            code: 'const shadow = `0 0 0 1px ${color}`;',
            errors: [{ messageId: 'length', data: { value: '1px' } }],
        },
        {
            code: 'const border = `${width} solid #14231C`;',
            errors: [{ messageId: 'color', data: { value: '#14231C' } }],
        },
        {
            code: 'const rule = css`color: #fff;`;',
            errors: [{ messageId: 'color', data: { value: '#fff' } }],
        },
        {
            code: '<div style={{ color: "#fff", padding: "8px" }} />',
            errors: [
                { messageId: 'color', data: { value: '#fff' } },
                { messageId: 'length', data: { value: '8px' } },
            ],
        },
        {
            code: '<path fill="#14231C" d="M0 0h24" />',
            errors: [{ messageId: 'color', data: { value: '#14231C' } }],
        },
        {
            code: '<svg width="24px" viewBox="0 0 24 24" />',
            errors: [{ messageId: 'length', data: { value: '24px' } }],
        },
        {
            code: '<div className="w-[12px]" />',
            errors: [{ messageId: 'length', data: { value: '12px' } }],
        },
        {
            code: "enum Brand { Green = '#14231C' }",
            errors: [{ messageId: 'color', data: { value: '#14231C' } }],
        },
        {
            code: "const sizes = { small: '12px' } as const;",
            errors: [{ messageId: 'length', data: { value: '12px' } }],
        },
        {
            code: "const CARD_SIZES = '(min-width: 1280px) #fff';",
            errors: [{ messageId: 'color', data: { value: '#fff' } }],
        },
        {
            code: '<img sizes="(max-width: 768px) #fff" alt="" />',
            errors: [{ messageId: 'color', data: { value: '#fff' } }],
        },
        {
            code: "const options = { rootMargin: '600px', color: 'rgb(0, 0, 0)' };",
            errors: [{ messageId: 'color', data: { value: 'rgb(0, 0, 0)' } }],
        },
        {
            code: "const options = { rootMargin: '600px #000' };",
            errors: [{ messageId: 'color', data: { value: '#000' } }],
        },
        {
            code: "const options = { [rootMargin]: '600px', margin: '8px' };",
            errors: [
                { messageId: 'length', data: { value: '600px' } },
                { messageId: 'length', data: { value: '8px' } },
            ],
        },
        {
            code: '<img sizes="100vw" style={{ width: \'12px\' }} alt="" />',
            errors: [{ messageId: 'length', data: { value: '12px' } }],
        },
        {
            code: "const sizes = { ['#fff']: '#000' };",
            errors: [{ messageId: 'color', data: { value: '#000' } }],
        },
    ],
});
