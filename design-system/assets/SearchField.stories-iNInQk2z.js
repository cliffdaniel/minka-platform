import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./react-Cdudld29.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{n as a,t as o}from"./SearchField-BoHCti7e.js";var s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),s=i(),c=r(),a(),t(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Molecules/SearchField`,component:o,tags:[`autodocs`],args:{label:`Buscar eventos`,value:``,onChange:()=>void 0},decorators:[e=>(0,s.jsx)(`div`,{style:{maxWidth:360},children:(0,s.jsx)(e,{})})]},p=({value:e,...t})=>{let[n,r]=(0,c.useState)(e);return(0,s.jsx)(o,{...t,value:n,onChange:r})},m={render:e=>(0,s.jsx)(p,{...e})},h={args:{value:`Chiguata`},render:e=>(0,s.jsx)(p,{...e})},g={args:{value:`Chiguata`},render:e=>(0,s.jsx)(p,{...e}),play:async({canvasElement:e})=>{let t=d(e);await u.click(t.getByRole(`button`,{name:`Borrar búsqueda`})),await l(t.getByRole(`searchbox`,{name:`Buscar eventos`})).toHaveValue(``)}},_=[`Empty`,`WithValue`,`ClearButton`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ render: (args) => <Demo {...args} /> }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: { value: 'Chiguata' },
    render: (args) => <Demo {...args} />,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: { value: 'Chiguata' },
    render: (args) => <Demo {...args} />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Borrar búsqueda' }));
        await expect(canvas.getByRole('searchbox', { name: 'Buscar eventos' })).toHaveValue('');
    },
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as ClearButton,m as Empty,h as WithValue,_ as __namedExportsOrder,f as default};