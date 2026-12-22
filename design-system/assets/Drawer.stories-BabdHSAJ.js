import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./react-Cdudld29.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{t as a}from"./Button-CLDUPR7k.js";import{t as o}from"./Button-Wgnj0NJk.js";import{n as s,t as c}from"./Drawer-DhFl8WPS.js";var l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),l=i(),u=r(),o(),s(),t(),{expect:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Organisms/Drawer`,component:c,tags:[`autodocs`],args:{open:!1,title:`Filtros`,onClose:()=>void 0,children:`Elige cómo quieres ver la lista.`}},h=({open:e,...t})=>{let[n,r]=(0,u.useState)(e);return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(a,{label:`Abrir panel`,size:`sm`,onClick:()=>{r(!0)}}),(0,l.jsx)(c,{...t,open:n,onClose:()=>{r(!1)},actions:(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(a,{label:`Cancelar`,variant:`ghost`,size:`sm`,onClick:()=>{r(!1)}}),(0,l.jsx)(a,{label:`Aplicar`,size:`sm`,onClick:()=>{r(!1)}})]})})]})},g={render:e=>(0,l.jsx)(h,{...e})},_={args:{side:`start`},render:e=>(0,l.jsx)(h,{...e})},v={render:e=>(0,l.jsx)(h,{...e}),play:async({canvasElement:e})=>{let t=p(e);await f.click(t.getByRole(`button`,{name:`Abrir panel`}));let n=await t.findByRole(`dialog`,{name:`Filtros`});await d(n).toBeVisible(),await f.click(p(n).getByRole(`button`,{name:`Cancelar`})),await d(t.queryByRole(`dialog`)).toBeNull()}},y={render:e=>(0,l.jsx)(h,{...e}),play:async({canvasElement:e})=>{await f.click(p(e).getByRole(`button`,{name:`Abrir panel`}));let t=await p(e).findByRole(`dialog`);await d(Math.round(t.getBoundingClientRect().right)).toBe(window.innerWidth)}},b=[`End`,`Start`,`OpenAndClose`,`SitsAtTheEdge`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ render: (args) => <Demo {...args} /> }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ args: { side: 'start' }, render: (args) => <Demo {...args} /> }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    render: (args) => <Demo {...args} />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Abrir panel' }));
        const drawer = await canvas.findByRole('dialog', { name: 'Filtros' });

        await expect(drawer).toBeVisible();
        await userEvent.click(within(drawer).getByRole('button', { name: 'Cancelar' }));
        await expect(canvas.queryByRole('dialog')).toBeNull();
    },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    render: (args) => <Demo {...args} />,
    play: async ({ canvasElement }) => {
        await userEvent.click(within(canvasElement).getByRole('button', { name: 'Abrir panel' }));
        const drawer = await within(canvasElement).findByRole('dialog');

        await expect(Math.round(drawer.getBoundingClientRect().right)).toBe(window.innerWidth);
    },
}`,...y.parameters?.docs?.source}}}})))()}x();export{g as End,v as OpenAndClose,y as SitsAtTheEdge,_ as Start,b as __namedExportsOrder,m as default};