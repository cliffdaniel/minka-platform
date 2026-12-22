import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{t as i}from"./Button-CLDUPR7k.js";import{t as a}from"./Button-Wgnj0NJk.js";import{n as o,t as s}from"./FormFooter-DxpVl8dP.js";var c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),c=r(),a(),o(),t(),{expect:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Molecules/FormFooter`,component:s,tags:[`autodocs`],args:{note:`* Campos obligatorios.`,actions:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{label:`Descartar`,variant:`outline`}),(0,c.jsx)(i,{label:`Guardar`,type:`submit`})]})}},f={play:async({canvasElement:e})=>{let t=u(e),n=t.getByRole(`button`,{name:`Descartar`}),r=t.getByRole(`button`,{name:`Guardar`});await l(r.getBoundingClientRect().left).toBeGreaterThan(n.getBoundingClientRect().left)}},p={args:{note:void 0}},m={globals:{viewport:{value:`compact`,isRotated:!1}}},h=[`Default`,`WithoutNote`,`Mobile`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const discard = canvas.getByRole('button', { name: 'Descartar' });
        const save = canvas.getByRole('button', { name: 'Guardar' });

        // Actions on the right, the primary one last.
        await expect(save.getBoundingClientRect().left).toBeGreaterThan(
            discard.getBoundingClientRect().left,
        );
    },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ args: { note: undefined } }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ globals: { viewport: { value: 'compact', isRotated: false } } }`,...m.parameters?.docs?.source}}}})))()}g();export{f as Default,m as Mobile,p as WithoutNote,h as __namedExportsOrder,d as default};