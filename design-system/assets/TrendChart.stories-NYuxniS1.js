import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./TrendChart-BKTFKybn.js";var o,s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),o=r(),i(),t(),{expect:s,userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u=Array.from({length:45},(e,t)=>{let n=new Date(Date.UTC(2027,1,1+t));return{id:n.toISOString().slice(0,10),label:new Intl.DateTimeFormat(`es-PE`,{day:`numeric`,month:`short`,timeZone:`UTC`}).format(n),value:[0,1,3,0,2,5,8,4,0,1][t%10]+(t>38?6:0)}}),d={title:`Molecules/TrendChart`,component:a,args:{label:`Reservas por día`,items:u},decorators:[e=>(0,o.jsx)(`div`,{style:{maxWidth:640},children:(0,o.jsx)(e,{})})]},f={play:async({canvasElement:e})=>{let t=l(e);await s(t.getByRole(`img`,{name:/^Reservas por día\. Total: \d+\. Máximo: 9 \(.+\)\. Del 1 feb\.? al 17 mar\.?\.?$/})).toBeVisible(),await c.click(t.getByRole(`button`,{name:`Ver como tabla`})),await s(t.getByRole(`table`,{name:`Reservas por día`})).toBeVisible(),await s(t.getAllByRole(`row`)).toHaveLength(46)}},p={args:{items:u.slice(0,3)}},m={args:{status:`loading`}},h={args:{items:u.map(e=>({...e,value:0})),emptyTitle:`Todavía no hay reservas`},play:async({canvasElement:e})=>{await s(l(e).getByText(`Todavía no hay reservas`)).toBeVisible()}},g={globals:{viewport:{value:`compact`,isRotated:!1}}},_=[`Default`,`FewPoints`,`Loading`,`Empty`,`Mobile`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByRole('img', {
                name: /^Reservas por día\\. Total: \\d+\\. Máximo: 9 \\(.+\\)\\. Del 1 feb\\.? al 17 mar\\.?\\.?$/,
            }),
        ).toBeVisible();

        await userEvent.click(canvas.getByRole('button', { name: 'Ver como tabla' }));
        await expect(canvas.getByRole('table', { name: 'Reservas por día' })).toBeVisible();
        await expect(canvas.getAllByRole('row')).toHaveLength(46);
    },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ args: { items: days.slice(0, 3) } }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ args: { status: 'loading' } }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: {
        items: days.map((day) => ({ ...day, value: 0 })),
        emptyTitle: 'Todavía no hay reservas',
    },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByText('Todavía no hay reservas')).toBeVisible();
    },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ globals: { viewport: { value: 'compact', isRotated: false } } }`,...g.parameters?.docs?.source}}}})))()}v();export{f as Default,h as Empty,p as FewPoints,m as Loading,g as Mobile,_ as __namedExportsOrder,d as default};