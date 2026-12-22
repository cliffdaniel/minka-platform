import{n as e,o as t}from"./rolldown-runtime-ltQkTZr0.js";import{n,t as r}from"./runtime-B1GINMZG.js";import{t as i}from"./react-Cdudld29.js";import{t as a}from"./jsx-runtime-mpJRzLmx.js";import{t as o}from"./IconButton-BuJNx6J_.js";import{t as s}from"./IconButton-DzKwm-DL.js";var c,l,u;function d(){return(d=e((()=>{c=a(),l=t(i()),u=({content:e,placement:t=`top`,children:n})=>{let r=(0,l.useId)();return(0,c.jsxs)(`span`,{className:`ds-tooltip-wrap`,children:[l.cloneElement(n,{"aria-describedby":r}),(0,c.jsx)(`span`,{role:`tooltip`,id:r,"data-placement":t,className:`ds-tooltip`,children:e})]})}})))()}var f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{r(),f=a(),s(),d(),n(),{expect:p,within:m}=__STORYBOOK_MODULE_TEST__,h={title:`Atoms/Tooltip`,component:u,tags:[`autodocs`],decorators:[e=>(0,f.jsx)(`div`,{style:{display:`grid`,placeItems:`center`,minHeight:140},children:(0,f.jsx)(e,{})})],args:{content:`Editar evento`,children:(0,f.jsx)(o,{icon:`edit`,label:`Editar`})}},g={args:{content:`Editar evento`,children:(0,f.jsx)(o,{icon:`edit`,label:`Editar`})}},_={args:{content:`Eliminar evento`,placement:`bottom`,children:(0,f.jsx)(o,{icon:`trash`,label:`Eliminar`})}},v={args:{content:`Editar evento`,children:(0,f.jsx)(o,{icon:`edit`,label:`Editar`})},play:async({canvasElement:e})=>{let t=m(e).getByRole(`button`,{name:`Editar`});await p(t).toHaveAccessibleDescription(`Editar evento`)}},y=[`Top`,`Bottom`,`Linked`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: { content: 'Editar evento', children: <IconButton icon="edit" label="Editar" /> },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: {
        content: 'Eliminar evento',
        placement: 'bottom',
        children: <IconButton icon="trash" label="Eliminar" />,
    },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    args: { content: 'Editar evento', children: <IconButton icon="edit" label="Editar" /> },
    play: async ({ canvasElement }) => {
        const trigger = within(canvasElement).getByRole('button', { name: 'Editar' });

        await expect(trigger).toHaveAccessibleDescription('Editar evento');
    },
}`,...v.parameters?.docs?.source}}}})))()}b();export{_ as Bottom,v as Linked,g as Top,y as __namedExportsOrder,h as default};