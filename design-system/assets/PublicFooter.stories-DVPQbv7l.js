import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{n as r,t as i}from"./PublicFooter-D5djBDI3.js";var a,o,s,c,l,u,d;function f(){return(f=e((()=>{n(),r(),t(),{expect:a,within:o}=__STORYBOOK_MODULE_TEST__,s={title:`Product/PublicFooter`,component:i,args:{year:2026},parameters:{docs:{description:{component:"Public footer of Design System v1: composes the `Footer` organism with the site links."}},layout:`fullscreen`}},c={play:async({canvasElement:e})=>{let t=o(e);await a(t.getByRole(`link`,{name:`Créditos de las fotos`})).toHaveAttribute(`href`,`/creditos`),await a(t.getByRole(`link`,{name:`Crear cuenta`})).toBeVisible(),await a(t.getByText(/Centralizado · Parejo · Abierto a todos · © 2026/)).toBeVisible()}},l={args:{signedIn:!0},play:async({canvasElement:e})=>{await a(o(e).getByRole(`link`,{name:`Ir a mi panel`})).toBeVisible()}},u={globals:{viewport:{value:`compact`,isRotated:!1}}},d=[`Default`,`SignedIn`,`Mobile`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('link', { name: 'Créditos de las fotos' })).toHaveAttribute(
            'href',
            '/creditos',
        );

        await expect(canvas.getByRole('link', { name: 'Crear cuenta' })).toBeVisible();

        await expect(
            canvas.getByText(/Centralizado · Parejo · Abierto a todos · © 2026/),
        ).toBeVisible();
    },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    args: { signedIn: true },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('link', { name: 'Ir a mi panel' }),
        ).toBeVisible();
    },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{ globals: { viewport: { value: 'compact', isRotated: false } } }`,...u.parameters?.docs?.source}}}})))()}f();export{c as Default,u as Mobile,l as SignedIn,d as __namedExportsOrder,s as default};