import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{t as i}from"./Button-CLDUPR7k.js";import{t as a}from"./Logo-DR598Wzo.js";import{t as o}from"./Logo-uwYdJIq9.js";import{t as s}from"./Button-Wgnj0NJk.js";import{n as c,t as l}from"./Sidebar-DNX6VG31.js";var u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),u=r(),s(),o(),c(),t(),{expect:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Organisms/Sidebar`,component:l,tags:[`autodocs`],args:{sections:[]},parameters:{layout:`fullscreen`},decorators:[e=>(0,u.jsx)(`div`,{style:{minHeight:480,display:`flex`},children:(0,u.jsx)(e,{})})]},m=[{items:[{id:`home`,label:`Inicio`,icon:`home`,current:!0},{id:`inbox`,label:`Bandeja`,icon:`bell`,badge:3}]},{title:`Gestión`,items:[{id:`projects`,label:`Proyectos`,icon:`flag`},{id:`team`,label:`Equipo`,icon:`users`},{id:`settings`,label:`Ajustes`,icon:`settings`}]}],h={args:{sections:m}},g={args:{sections:m,collapsed:!0}},_={args:{sections:m,header:(0,u.jsx)(a,{}),footer:(0,u.jsx)(i,{label:`Cerrar sesión`,variant:`ghost`,size:`sm`})}},v={args:{sections:m},play:async({canvasElement:e})=>{await d(f(e).getByRole(`link`,{name:/Inicio/})).toHaveAttribute(`aria-current`,`page`)}},y={args:{sections:m,collapsed:`auto`,header:(0,u.jsx)(a,{})},globals:{viewport:{value:`tablet`,isRotated:!1}}},b={args:{sections:m,header:(0,u.jsx)(a,{}),account:{name:`Ana Pérez`,detail:`ana@example.test`}},play:async({canvasElement:e})=>{await d(f(e).getByText(`ana@example.test`)).toBeVisible()}},x={args:{sections:m,collapsed:`auto`,header:(0,u.jsx)(a,{}),account:{name:`Ana Pérez`,detail:`ana@example.test`}},globals:{viewport:{value:`tablet`,isRotated:!1}}},S=[`Default`,`Collapsed`,`WithHeaderAndFooter`,`MarksCurrent`,`AutoRail`,`WithAccount`,`AutoRailWithAccount`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ args: { sections } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { sections, collapsed: true } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: {
        sections,
        header: <Logo />,
        footer: <Button label="Cerrar sesión" variant="ghost" size="sm" />,
    },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    args: { sections },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByRole('link', { name: /Inicio/ })).toHaveAttribute(
            'aria-current',
            'page',
        );
    },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    args: { sections, collapsed: 'auto', header: <Logo /> },
    globals: { viewport: { value: 'tablet', isRotated: false } },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    args: {
        sections,
        header: <Logo />,
        account: { name: 'Ana Pérez', detail: 'ana@example.test' },
    },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByText('ana@example.test')).toBeVisible();
    },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
    args: {
        sections,
        collapsed: 'auto',
        header: <Logo />,
        account: { name: 'Ana Pérez', detail: 'ana@example.test' },
    },
    globals: { viewport: { value: 'tablet', isRotated: false } },
}`,...x.parameters?.docs?.source}}}})))()}C();export{y as AutoRail,x as AutoRailWithAccount,g as Collapsed,h as Default,v as MarksCurrent,b as WithAccount,_ as WithHeaderAndFooter,S as __namedExportsOrder,p as default};