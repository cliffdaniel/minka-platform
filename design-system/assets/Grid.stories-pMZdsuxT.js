import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{t as i}from"./Surface-B5tAAr2b.js";import{t as a}from"./Surface-Bz3PYjQq.js";import{n as o,t as s}from"./GridItem-DqidU6MG.js";import{n as c,t as l}from"./Grid-CE-i5Ir8.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{n(),u=r(),s(),a(),c(),t(),{expect:d}=__STORYBOOK_MODULE_TEST__,f={title:`Atoms/Grid`,component:l,tags:[`autodocs`]},p={render:e=>(0,u.jsx)(l,{...e,children:Array.from({length:4},(e,t)=>(0,u.jsx)(i,{padding:4,children:t+1},t))})},m={args:{columns:3},render:e=>(0,u.jsx)(l,{...e,children:Array.from({length:6},(e,t)=>(0,u.jsx)(i,{padding:4,children:t+1},t))})},h=e=>Array.from({length:e},(e,t)=>(0,u.jsx)(i,{padding:4,children:t+1},t)),g=e=>{let t=e.querySelector(`.ds-grid`);if(!t)throw Error(`The grid (.ds-grid) did not render`);return t},_=e=>getComputedStyle(g(e)).gridTemplateColumns.split(` `).length,v=()=>window.innerWidth>=1024?4:window.innerWidth>=640?2:1,y={args:{layout:`quarters`},render:e=>(0,u.jsx)(l,{...e,children:h(4)}),play:async({canvasElement:e})=>{await d(_(e)).toBe(v())}},b={...y,globals:{viewport:{value:`tablet`,isRotated:!1}}},x={...y,globals:{viewport:{value:`compact`,isRotated:!1}}},S={args:{layout:`thirds`},render:e=>(0,u.jsx)(l,{...e,children:h(3)}),play:async({canvasElement:e})=>{await d(_(e)).toBe(window.innerWidth>=1024?3:1)}},C={...S,globals:{viewport:{value:`compact`,isRotated:!1}}},w={args:{layout:`main-aside`},render:e=>(0,u.jsx)(l,{...e,children:h(2)}),play:async({canvasElement:e})=>{await d(_(e)).toBe(window.innerWidth>=1024?2:1)}},T={...w,globals:{viewport:{value:`tablet`,isRotated:!1}}},E=({label:e})=>(0,u.jsx)(i,{padding:3,children:e}),D={render:()=>(0,u.jsxs)(l,{layout:`fields`,gap:4,children:[(0,u.jsx)(o,{span:`full`,children:(0,u.jsx)(E,{label:`Nombre (todo el ancho)`})}),(0,u.jsx)(E,{label:`Ciudad`}),(0,u.jsx)(E,{label:`Lugar`}),(0,u.jsx)(o,{span:`full`,children:(0,u.jsx)(E,{label:`Descripción (todo el ancho)`})})]}),play:async({canvasElement:e})=>{let t=g(e);await d(getComputedStyle(t).gridTemplateColumns.split(` `)).toHaveLength(2)}},O={...D,play:void 0,globals:{viewport:{value:`compact`,isRotated:!1}}},k={render:()=>(0,u.jsxs)(l,{layout:`main-aside`,align:`start`,gap:4,children:[(0,u.jsxs)(i,{padding:6,children:[`Contenido largo`,(0,u.jsx)(`br`,{}),`con varias líneas`,(0,u.jsx)(`br`,{}),`de alto`]}),(0,u.jsx)(E,{label:`Tarjeta lateral con su altura`})]})},A=[`TwoColumns`,`ThreeColumns`,`Quarters`,`QuartersTablet`,`QuartersCompact`,`Thirds`,`ThirdsCompact`,`MainAside`,`MainAsideTablet`,`Fields`,`FieldsOnMobile`,`AlignStart`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    render: (args) => (
        <Grid {...args}>
            {Array.from({ length: 4 }, (_, index) => (
                <Surface key={index} padding={4}>
                    {index + 1}
                </Surface>
            ))}
        </Grid>
    ),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    args: { columns: 3 },
    render: (args) => (
        <Grid {...args}>
            {Array.from({ length: 6 }, (_, index) => (
                <Surface key={index} padding={4}>
                    {index + 1}
                </Surface>
            ))}
        </Grid>
    ),
}`,...m.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    args: { layout: 'quarters' },
    render: (args) => <Grid {...args}>{cells(4)}</Grid>,
    play: async ({ canvasElement }) => {
        await expect(columnsOf(canvasElement)).toBe(quarterColumns());
    },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    ...Quarters,
    globals: { viewport: { value: 'tablet', isRotated: false } },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
    ...Quarters,
    globals: { viewport: { value: 'compact', isRotated: false } },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    args: { layout: 'thirds' },
    render: (args) => <Grid {...args}>{cells(3)}</Grid>,
    play: async ({ canvasElement }) => {
        await expect(columnsOf(canvasElement)).toBe(window.innerWidth >= 1024 ? 3 : 1);
    },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
    ...Thirds,
    globals: { viewport: { value: 'compact', isRotated: false } },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
    args: { layout: 'main-aside' },
    render: (args) => <Grid {...args}>{cells(2)}</Grid>,
    play: async ({ canvasElement }) => {
        await expect(columnsOf(canvasElement)).toBe(window.innerWidth >= 1024 ? 2 : 1);
    },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
    ...MainAside,
    globals: { viewport: { value: 'tablet', isRotated: false } },
}`,...T.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Grid layout="fields" gap={4}>
            <GridItem span="full">
                <Cell label="Nombre (todo el ancho)" />
            </GridItem>
            <Cell label="Ciudad" />
            <Cell label="Lugar" />
            <GridItem span="full">
                <Cell label="Descripción (todo el ancho)" />
            </GridItem>
        </Grid>
    ),
    play: async ({ canvasElement }) => {
        const grid = gridOf(canvasElement);

        await expect(getComputedStyle(grid).gridTemplateColumns.split(' ')).toHaveLength(2);
    },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
    ...Fields,
    play: undefined,
    globals: { viewport: { value: 'compact', isRotated: false } },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Grid layout="main-aside" align="start" gap={4}>
            <Surface padding={6}>
                Contenido largo
                <br />
                con varias líneas
                <br />
                de alto
            </Surface>
            <Cell label="Tarjeta lateral con su altura" />
        </Grid>
    ),
}`,...k.parameters?.docs?.source}}}})))()}j();export{k as AlignStart,D as Fields,O as FieldsOnMobile,w as MainAside,T as MainAsideTablet,y as Quarters,x as QuartersCompact,b as QuartersTablet,S as Thirds,C as ThirdsCompact,m as ThreeColumns,p as TwoColumns,A as __namedExportsOrder,f as default};