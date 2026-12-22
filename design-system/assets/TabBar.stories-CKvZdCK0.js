import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./react-Cdudld29.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{n as a,t as o}from"./TabBar-CbQOyC2G.js";var s,c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),s=i(),c=r(),a(),t(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Organisms/TabBar`,component:o,tags:[`autodocs`],args:{items:[],value:`home`,onChange:()=>void 0},parameters:{layout:`fullscreen`},decorators:[e=>(0,s.jsx)(`div`,{style:{maxWidth:420},children:(0,s.jsx)(e,{})})]},p=[{id:`home`,label:`Inicio`,icon:`home`},{id:`search`,label:`Buscar`,icon:`search`},{id:`inbox`,label:`Bandeja`,icon:`bell`,badge:4},{id:`me`,label:`Perfil`,icon:`user`}],m=({value:e,...t})=>{let[n,r]=(0,c.useState)(e);return(0,s.jsx)(o,{...t,value:n,onChange:r})},h={args:{items:p},render:e=>(0,s.jsx)(m,{...e})},g={args:{items:p.slice(0,3)},render:e=>(0,s.jsx)(m,{...e})},_={args:{items:p},render:e=>(0,s.jsx)(m,{...e}),play:async({canvasElement:e})=>{let t=d(e);await u.click(t.getByRole(`button`,{name:`Buscar`})),await l(t.getByRole(`button`,{name:`Buscar`})).toHaveAttribute(`aria-current`,`page`)}},v={args:{items:p.map(e=>({...e,href:`#${e.id}`})),value:`search`},play:async({canvasElement:e})=>{await l(d(e).getByRole(`link`,{name:`Buscar`})).toHaveAttribute(`aria-current`,`page`)}},y=[`Default`,`ThreeItems`,`Navigate`,`WithLinks`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ args: { items }, render: (args) => <Demo {...args} /> }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: { items: items.slice(0, 3) },
    render: (args) => <Demo {...args} />,
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: { items },
    render: (args) => <Demo {...args} />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Buscar' }));

        await expect(canvas.getByRole('button', { name: 'Buscar' })).toHaveAttribute(
            'aria-current',
            'page',
        );
    },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    args: { items: items.map((item) => ({ ...item, href: \`#\${item.id}\` })), value: 'search' },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByRole('link', { name: 'Buscar' })).toHaveAttribute(
            'aria-current',
            'page',
        );
    },
}`,...v.parameters?.docs?.source}}}})))()}b();export{h as Default,_ as Navigate,g as ThreeItems,v as WithLinks,y as __namedExportsOrder,f as default};