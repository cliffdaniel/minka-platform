import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./react-Cdudld29.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{t as a}from"./Button-CLDUPR7k.js";import{t as o}from"./Button-Wgnj0NJk.js";import{n as s,t as c}from"./FilterBar-DBA_WjiJ.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{n(),l=i(),u=r(),o(),s(),t(),{expect:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Organisms/FilterBar`,component:c,tags:[`autodocs`],args:{value:{search:``,filters:{}},onChange:()=>void 0}},h=[{id:`state`,label:`Estado`,options:[{value:`open`,label:`Abierto`},{value:`closed`,label:`Cerrado`}]},{id:`owner`,label:`Responsable`,options:[{value:`ana`,label:`Ana`},{value:`luis`,label:`Luis`}]}],g=({value:e,...t})=>{let[n,r]=(0,u.useState)(e);return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(c,{...t,value:n,onChange:r}),(0,l.jsx)(`p`,{className:`ds-caption`,role:`status`,children:JSON.stringify(n)})]})},_={args:{filters:h},render:e=>(0,l.jsx)(g,{...e})},v={render:e=>(0,l.jsx)(g,{...e})},y={args:{filters:h,value:{search:`alfa`,filters:{state:`open`}}},render:e=>(0,l.jsx)(g,{...e})},b={args:{filters:h},render:e=>(0,l.jsx)(g,{...e}),play:async({canvasElement:e})=>{let t=p(e);await f.type(t.getByRole(`searchbox`,{name:`Buscar`}),`alfa`),await f.click(t.getByRole(`combobox`,{name:`Estado`})),await f.click(t.getByRole(`option`,{name:`Abierto`})),await d(t.getByRole(`status`)).toHaveTextContent(`"search":"alfa"`),await f.click(t.getByRole(`button`,{name:`Limpiar`})),await d(t.getByRole(`status`)).toHaveTextContent(`{"search":"","filters":{}}`)}},x=(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(a,{label:`Exportar`,variant:`outline`,size:`sm`,leadingIcon:`download`}),(0,l.jsx)(a,{label:`Nuevo`,size:`sm`,leadingIcon:`plus`})]}),S={args:{filters:h,actions:x},render:e=>(0,l.jsx)(g,{...e}),play:async({canvasElement:e})=>{await d(p(e).getByRole(`button`,{name:`Nuevo`})).toBeVisible()}},C={args:{filters:h,actions:x},render:e=>(0,l.jsx)(g,{...e}),globals:{viewport:{value:`compact`,isRotated:!1}}},w=[`Default`,`SearchOnly`,`WithActiveFilters`,`FilterAndClear`,`WithActions`,`WithActionsOnMobile`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ args: { filters }, render: (args) => <Demo {...args} /> }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ render: (args) => <Demo {...args} /> }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    args: { filters, value: { search: 'alfa', filters: { state: 'open' } } },
    render: (args) => <Demo {...args} />,
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    args: { filters },
    render: (args) => <Demo {...args} />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByRole('searchbox', { name: 'Buscar' }), 'alfa');
        await userEvent.click(canvas.getByRole('combobox', { name: 'Estado' }));
        await userEvent.click(canvas.getByRole('option', { name: 'Abierto' }));
        await expect(canvas.getByRole('status')).toHaveTextContent('"search":"alfa"');
        await userEvent.click(canvas.getByRole('button', { name: 'Limpiar' }));
        await expect(canvas.getByRole('status')).toHaveTextContent('{"search":"","filters":{}}');
    },
}`,...b.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    args: { filters, actions },
    render: (args) => <Demo {...args} />,
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByRole('button', { name: 'Nuevo' })).toBeVisible();
    },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
    args: { filters, actions },
    render: (args) => <Demo {...args} />,
    globals: { viewport: { value: 'compact', isRotated: false } },
}`,...C.parameters?.docs?.source}}}})))()}T();export{_ as Default,b as FilterAndClear,v as SearchOnly,S as WithActions,C as WithActionsOnMobile,y as WithActiveFilters,w as __namedExportsOrder,m as default};