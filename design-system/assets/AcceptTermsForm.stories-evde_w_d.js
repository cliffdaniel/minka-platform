import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{r as i,t as a}from"./AcceptTermsForm-DjT0zlPg.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),o=r(),i(),t(),{expect:s,userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u={title:`Product/AcceptTermsForm`,component:a,decorators:[e=>(0,o.jsx)(`div`,{style:{maxWidth:448},children:(0,o.jsx)(e,{})})],parameters:{nextjs:{appDirectory:!0}}},d={play:async({canvasElement:e})=>{let t=l(e);await c.click(t.getByRole(`button`,{name:`Aceptar y continuar`})),await s(await t.findByText(`Marca esta casilla para continuar.`)).toBeVisible()}},f={args:{renewal:!0},play:async({canvasElement:e})=>{await s(l(e).getByText(/Actualizamos los términos/)).toBeVisible()}},p=[`FirstTime`,`Renewal`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Aceptar y continuar' }));
        await expect(await canvas.findByText('Marca esta casilla para continuar.')).toBeVisible();
    },
}`,...d.parameters?.docs?.source},description:{story:`Account created with a social network: the user never accepted the texts.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    args: { renewal: true },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByText(/Actualizamos los términos/)).toBeVisible();
    },
}`,...f.parameters?.docs?.source},description:{story:`The user had already accepted an earlier version.`,...f.parameters?.docs?.description}}}})))()}m();export{d as FirstTime,f as Renewal,p as __namedExportsOrder,u as default};