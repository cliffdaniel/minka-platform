import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./PublicHeader-DiBJIhJd.js";var o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),o=r(),i(),t(),{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,l={title:`Product/PublicHeader`,component:a,parameters:{docs:{description:{component:"Public header of Design System v1: composes `Navbar` (plain or floating) with the logo and the\naccount."}},layout:`fullscreen`,nextjs:{appDirectory:!0}},decorators:[e=>(0,o.jsx)(`div`,{style:{position:`relative`,minHeight:200,background:`var(--runkay-color-canvas)`},children:(0,o.jsx)(e,{})})]},u={args:{current:`events`},play:async({canvasElement:e})=>{let t=c(e);await s(t.getByRole(`link`,{name:`Eventos`})).toHaveAttribute(`aria-current`,`page`),await s(t.getByRole(`link`,{name:`Crear cuenta`})).toHaveAttribute(`href`,`/login?registro=1`),await s(t.getByRole(`link`,{name:`Saltar al contenido`})).toHaveAttribute(`href`,`#contenido`)}},d={args:{signedIn:!0},play:async({canvasElement:e})=>{let t=c(e);await s(t.getByRole(`link`,{name:`Ir a mi panel`})).toBeVisible(),await s(t.queryByRole(`link`,{name:`Crear cuenta`})).toBeNull()}},f=e=>(0,o.jsx)(`div`,{style:{position:`relative`,minHeight:220,background:`linear-gradient(180deg, var(--runkay-color-sunset-top), var(--runkay-color-sunset-bottom))`},children:(0,o.jsx)(e,{})}),p={args:{variant:`floating`,onHome:!0},decorators:[f],play:async({canvasElement:e})=>{await s(c(e).getByRole(`link`,{name:`Disciplinas`})).toHaveAttribute(`href`,`#disciplinas`)}},m={args:{},globals:{viewport:{value:`compact`,isRotated:!1}},play:async({canvasElement:e})=>{await s(e.scrollWidth).toBeLessThanOrEqual(e.clientWidth+1)}},h=[`Plain`,`SignedIn`,`Floating`,`Mobile`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
    args: { current: 'events' },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('link', { name: 'Eventos' })).toHaveAttribute(
            'aria-current',
            'page',
        );

        await expect(canvas.getByRole('link', { name: 'Crear cuenta' })).toHaveAttribute(
            'href',
            '/login?registro=1',
        );

        await expect(canvas.getByRole('link', { name: 'Saltar al contenido' })).toHaveAttribute(
            'href',
            '#contenido',
        );
    },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    args: { signedIn: true },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('link', { name: 'Ir a mi panel' })).toBeVisible();
        await expect(canvas.queryByRole('link', { name: 'Crear cuenta' })).toBeNull();
    },
}`,...d.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    args: { variant: 'floating', onHome: true },
    decorators: [withSunsetHero],
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('link', { name: 'Disciplinas' }),
        ).toHaveAttribute('href', '#disciplinas');
    },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    args: {},
    globals: { viewport: { value: 'compact', isRotated: false } },
    play: async ({ canvasElement }) => {
        await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(canvasElement.clientWidth + 1);
    },
}`,...m.parameters?.docs?.source}}}})))()}g();export{p as Floating,m as Mobile,u as Plain,d as SignedIn,h as __namedExportsOrder,l as default};