import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{t as i}from"./Avatar-Bq14wvh9.js";import{t as a}from"./Button-CLDUPR7k.js";import{t as o}from"./IconButton-BuJNx6J_.js";import{t as s}from"./Avatar-DaonLiMX.js";import{t as c}from"./Text-z5p241Lp.js";import{t as l}from"./IconButton-DzKwm-DL.js";import{t as u}from"./Logo-DR598Wzo.js";import{t as d}from"./Logo-uwYdJIq9.js";import{t as f}from"./Button-Wgnj0NJk.js";import{t as p}from"./Text-BwZFn6zg.js";import{n as m,t as h}from"./Navbar-BSBkuh9l.js";var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{n(),g=r(),s(),f(),l(),p(),d(),m(),t(),{expect:_,fireEvent:v,fn:y,within:b}=__STORYBOOK_MODULE_TEST__,x={title:`Organisms/Navbar`,component:h,tags:[`autodocs`],args:{brand:(0,g.jsx)(u,{}),items:[{label:`Inicio`,href:`#inicio`,current:!0},{label:`Proyectos`,href:`#proyectos`},{label:`Equipo`,href:`#equipo`}],actions:(0,g.jsx)(i,{name:`Ana Pérez`})},parameters:{layout:`fullscreen`}},S=e=>(0,g.jsx)(`div`,{style:{background:`var(--runkay-color-canvas)`,minHeight:160},children:(0,g.jsx)(e,{})}),C=e=>(0,g.jsx)(`div`,{style:{position:`relative`,minHeight:220,background:`linear-gradient(180deg, var(--runkay-color-sunset-top), var(--runkay-color-sunset-bottom))`},children:(0,g.jsx)(e,{})}),w={},T={args:{onMenu:y()}},E={args:{items:[]}},D={args:{onMenu:y()},play:async({canvasElement:e,args:t})=>{v.click(b(e).getByLabelText(`Abrir menú`)),await _(t.onMenu).toHaveBeenCalled()}},O={args:{leading:(0,g.jsx)(o,{icon:`chevron-left`,variant:`soft`,label:`Volver`,href:`#`}),brand:(0,g.jsx)(c,{weight:`bold`,children:`Detalle del proyecto`}),items:[],actions:(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(a,{label:`Nuevo`,leadingIcon:`plus`,size:`sm`,href:`#`}),(0,g.jsx)(i,{name:`Ana Pérez`})]})},play:async({canvasElement:e})=>{await _(b(e).getByRole(`link`,{name:`Volver`})).toBeVisible()}},k={args:{brandOn:`compact`,items:[]},globals:{viewport:{value:`compact`,isRotated:!1}}},A={args:{variant:`plain`,actions:(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(a,{label:`Ingresar`,variant:`ghost`,href:`#`}),(0,g.jsx)(a,{label:`Crear cuenta`,href:`#`})]})},decorators:[S]},j={args:{variant:`floating`,actions:(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(a,{label:`Ingresar`,variant:`ghost`,href:`#`}),(0,g.jsx)(a,{label:`Crear cuenta`,href:`#`})]})},decorators:[C],play:async({canvasElement:e})=>{await _(b(e).getByRole(`navigation`,{name:`Principal`})).toBeVisible()}},M={...j,globals:{viewport:{value:`compact`,isRotated:!1}}},N=[`Default`,`WithMenuButton`,`NoLinks`,`CallsOnMenu`,`WithBackAndTitle`,`CompactBrand`,`Plain`,`Floating`,`FloatingMobile`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{ args: { onMenu: fn() } }`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ args: { items: [] } }`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
    args: { onMenu: fn() },
    play: async ({ canvasElement, args }) => {
        // The button only shows on narrow screens; the call is the same at any width.
        void fireEvent.click(within(canvasElement).getByLabelText('Abrir menú'));
        await expect(args.onMenu).toHaveBeenCalled();
    },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
    args: {
        leading: <IconButton icon="chevron-left" variant="soft" label="Volver" href="#" />,
        brand: <Text weight="bold">Detalle del proyecto</Text>,
        items: [],
        actions: (
            <>
                <Button label="Nuevo" leadingIcon="plus" size="sm" href="#" />
                <Avatar name="Ana Pérez" />
            </>
        ),
    },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByRole('link', { name: 'Volver' })).toBeVisible();
    },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
    args: { brandOn: 'compact', items: [] },
    globals: { viewport: { value: 'compact', isRotated: false } },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
    args: {
        variant: 'plain',
        actions: (
            <>
                <Button label="Ingresar" variant="ghost" href="#" />
                <Button label="Crear cuenta" href="#" />
            </>
        ),
    },
    decorators: [withCanvasBackground],
}`,...A.parameters?.docs?.source},description:{story:`Design System v1: on the page background, with the navigation in a pill.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
    args: {
        variant: 'floating',
        actions: (
            <>
                <Button label="Ingresar" variant="ghost" href="#" />
                <Button label="Crear cuenta" href="#" />
            </>
        ),
    },
    decorators: [withSunsetHero],
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('navigation', { name: 'Principal' }),
        ).toBeVisible();
    },
}`,...j.parameters?.docs?.source},description:{story:`Floats over a hero; on a phone, the navigation moves to a second row.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
    ...Floating,
    globals: { viewport: { value: 'compact', isRotated: false } },
}`,...M.parameters?.docs?.source}}}})))()}P();export{D as CallsOnMenu,k as CompactBrand,w as Default,j as Floating,M as FloatingMobile,E as NoLinks,A as Plain,O as WithBackAndTitle,T as WithMenuButton,N as __namedExportsOrder,x as default};