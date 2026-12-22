import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{r as i}from"./dist-C6EDL9hm.js";import{n as a,t as o}from"./DonutChart-ANosmcLQ.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),s=r(),c=i(),a(),t(),{expect:l,fn:u,userEvent:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Molecules/DonutChart`,component:o,args:{label:`Reparto por categoría`,items:[{id:`a`,label:`Categoría A`,value:12},{id:`b`,label:`Categoría B`,value:6},{id:`c`,label:`Categoría C`,value:4},{id:`d`,label:`Categoría D`,value:2},{id:c.OTHERS_BREAKDOWN_ID,label:`Otros`,value:1}],centerValue:`25`,centerLabel:`en total`},decorators:[e=>(0,s.jsx)(`div`,{style:{maxWidth:420},children:(0,s.jsx)(e,{})})]},m={play:async({canvasElement:e})=>{let t=f(e);await l(t.getByRole(`img`,{name:/^Reparto por categoría\. Categoría A: 12/})).toBeVisible(),await d.click(t.getByRole(`button`,{name:`Ver como tabla`})),await l(t.getByRole(`row`,{name:`Categoría A 12 48 %`})).toBeVisible()}},h={args:{items:[{id:`a`,label:`Categoría A`,value:3}],centerValue:`3`}},g={args:{status:`loading`},play:async({canvasElement:e})=>{await l(f(e).getByRole(`status`,{name:`Cargando datos`})).toBeInTheDocument()}},_={args:{items:[],emptyTitle:`Todavía no hay datos`},play:async({canvasElement:e})=>{await l(f(e).getByText(`Todavía no hay datos`)).toBeVisible()}},v={args:{status:`error`,onRetry:u()},play:async({args:e,canvasElement:t})=>{await d.click(f(t).getByRole(`button`,{name:`Reintentar`})),await l(e.onRetry).toHaveBeenCalledOnce()}},y=e=>(0,s.jsx)(`div`,{style:{maxWidth:280},children:(0,s.jsx)(e,{})}),b={decorators:[y]},x=[`Default`,`SingleSlice`,`Loading`,`Empty`,`ErrorWithRetry`,`Narrow`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByRole('img', { name: /^Reparto por categoría\\. Categoría A: 12/ }),
        ).toBeVisible();

        await userEvent.click(canvas.getByRole('button', { name: 'Ver como tabla' }));
        await expect(canvas.getByRole('row', { name: 'Categoría A 12 48 %' })).toBeVisible();
    },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: { items: [{ id: 'a', label: 'Categoría A', value: 3 }], centerValue: '3' },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: { status: 'loading' },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('status', { name: 'Cargando datos' }),
        ).toBeInTheDocument();
    },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: { items: [], emptyTitle: 'Todavía no hay datos' },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByText('Todavía no hay datos')).toBeVisible();
    },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    args: { status: 'error', onRetry: fn() },
    play: async ({ args, canvasElement }) => {
        await userEvent.click(within(canvasElement).getByRole('button', { name: 'Reintentar' }));
        await expect(args.onRetry).toHaveBeenCalledOnce();
    },
}`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    decorators: [narrowFrame],
}`,...b.parameters?.docs?.source}}}})))()}S();export{m as Default,_ as Empty,v as ErrorWithRetry,g as Loading,b as Narrow,h as SingleSlice,x as __namedExportsOrder,p as default};