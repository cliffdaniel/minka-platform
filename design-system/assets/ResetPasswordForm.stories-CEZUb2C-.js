import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{t as i}from"./Panel-DALVJ1Od.js";import{t as a}from"./Panel-DU80WgyL.js";import{r as o,t as s}from"./ResetPasswordForm-DyMcUlAP.js";var c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),c=r(),a(),o(),t(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Product/ResetPasswordForm`,component:s,tags:[`autodocs`],args:{token:`demo-token-de-43-caracteres-para-storybook-0`,email:`ana@example.test`},decorators:[e=>(0,c.jsx)(`div`,{style:{maxWidth:448},children:(0,c.jsx)(i,{title:`Elige una contraseña nueva`,children:(0,c.jsx)(e,{})})})],parameters:{nextjs:{appDirectory:!0}}},p={play:async({canvasElement:e})=>{await l(d(e).getByText(`ana@example.test`)).toBeVisible()}},m={play:async({canvasElement:e})=>{let t=d(e);await u.type(t.getByLabelText(`Contraseña nueva`),`una-clave-larga-2027`),await u.type(t.getByLabelText(`Repite la contraseña nueva`),`otra-clave-larga-2027`),await u.click(t.getByRole(`button`,{name:`Cambiar contraseña`})),await l(await t.findByRole(`alert`)).toHaveTextContent(`Las contraseñas no coinciden.`)}},h=[`Default`,`PasswordsDoNotMatch`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByText('ana@example.test')).toBeVisible();
    },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByLabelText('Contraseña nueva'), 'una-clave-larga-2027');

        await userEvent.type(
            canvas.getByLabelText('Repite la contraseña nueva'),
            'otra-clave-larga-2027',
        );

        await userEvent.click(canvas.getByRole('button', { name: 'Cambiar contraseña' }));

        await expect(await canvas.findByRole('alert')).toHaveTextContent(
            'Las contraseñas no coinciden.',
        );
    },
}`,...m.parameters?.docs?.source}}}})))()}g();export{p as Default,m as PasswordsDoNotMatch,h as __namedExportsOrder,f as default};