import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./BarChart-D4-ViamS.js";var o,s,c,l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),o=r(),i(),t(),{expect:s,fn:c,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,d=[{id:`2027-03`,label:`Mar 2027`,value:4},{id:`2027-04`,label:`Abr 2027`,value:7},{id:`2027-05`,label:`May 2027`,value:2},{id:`2027-06`,label:`Jun 2027`,value:0},{id:`2027-07`,label:`Jul 2027`,value:5},{id:`2027-08`,label:`Ago 2027`,value:3}],f={title:`Molecules/BarChart`,component:a,args:{label:`Reservas por mes`,items:d},decorators:[e=>(0,o.jsx)(`div`,{style:{maxWidth:640},children:(0,o.jsx)(e,{})})]},p={play:async({canvasElement:e})=>{let t=u(e);await s(t.getByRole(`img`,{name:/^Reservas por mes\. Mar 2027: 4; Abr 2027: 7/})).toBeVisible(),await l.click(t.getByRole(`button`,{name:`Ver como tabla`})),await s(t.getByRole(`table`,{name:`Reservas por mes`})).toBeVisible(),await s(t.getByRole(`row`,{name:`Abr 2027 7`})).toBeVisible(),await s(t.getByRole(`button`,{name:`Ver como gráfico`})).toHaveAttribute(`aria-pressed`,`true`)}},m={args:{status:`loading`},play:async({canvasElement:e})=>{await s(u(e).getByRole(`status`,{name:`Cargando datos`})).toBeInTheDocument()}},h={args:{items:d.map(e=>({...e,value:0})),emptyTitle:`Sin reservas en estos meses`},play:async({canvasElement:e})=>{await s(u(e).getByText(`Sin reservas en estos meses`)).toBeVisible()}},g={args:{status:`error`,onRetry:c()},play:async({args:e,canvasElement:t})=>{let n=u(t);await s(n.getByText(`No pudimos cargar estos datos`)).toBeVisible(),await l.click(n.getByRole(`button`,{name:`Reintentar`})),await s(e.onRetry).toHaveBeenCalledOnce()}},_=e=>(0,o.jsx)(`div`,{style:{maxWidth:320},children:(0,o.jsx)(e,{})}),v={decorators:[_]},y={globals:{viewport:{value:`compact`,isRotated:!1}}},b=[`Default`,`Loading`,`Empty`,`ErrorWithRetry`,`Narrow`,`Mobile`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByRole('img', { name: /^Reservas por mes\\. Mar 2027: 4; Abr 2027: 7/ }),
        ).toBeVisible();

        await userEvent.click(canvas.getByRole('button', { name: 'Ver como tabla' }));
        await expect(canvas.getByRole('table', { name: 'Reservas por mes' })).toBeVisible();
        await expect(canvas.getByRole('row', { name: 'Abr 2027 7' })).toBeVisible();

        await expect(canvas.getByRole('button', { name: 'Ver como gráfico' })).toHaveAttribute(
            'aria-pressed',
            'true',
        );
    },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    args: { status: 'loading' },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('status', { name: 'Cargando datos' }),
        ).toBeInTheDocument();
    },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: {
        items: months.map((month) => ({ ...month, value: 0 })),
        emptyTitle: 'Sin reservas en estos meses',
    },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByText('Sin reservas en estos meses')).toBeVisible();
    },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: { status: 'error', onRetry: fn() },
    play: async ({ args, canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('No pudimos cargar estos datos')).toBeVisible();
        await userEvent.click(canvas.getByRole('button', { name: 'Reintentar' }));
        await expect(args.onRetry).toHaveBeenCalledOnce();
    },
}`,...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    decorators: [narrowFrame],
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ globals: { viewport: { value: 'compact', isRotated: false } } }`,...y.parameters?.docs?.source}}}})))()}x();export{p as Default,h as Empty,g as ErrorWithRetry,m as Loading,y as Mobile,v as Narrow,b as __namedExportsOrder,f as default};