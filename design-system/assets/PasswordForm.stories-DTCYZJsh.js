import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{t as i}from"./Panel-DALVJ1Od.js";import{t as a}from"./Panel-DU80WgyL.js";import{r as o,t as s}from"./PasswordForm-tgRKRJZG.js";var c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),c=r(),a(),o(),t(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Product/PasswordForm`,component:s,tags:[`autodocs`],decorators:[e=>(0,c.jsx)(`div`,{style:{maxWidth:448},children:(0,c.jsx)(i,{title:`Contraseña`,children:(0,c.jsx)(e,{})})})],parameters:{nextjs:{appDirectory:!0}}},p=async(e,{current:t,next:n,repeat:r=n})=>{let i=d(e);return await u.type(i.getByLabelText(`Contraseña actual`),t),await u.type(i.getByLabelText(`Nueva contraseña`),n),await u.type(i.getByLabelText(`Repite la nueva contraseña`),r),await u.click(i.getByRole(`button`,{name:`Cambiar contraseña`})),i},m={},h={play:async({canvasElement:e})=>{let t=await p(e,{current:`demo-password-2027`,next:`otra-password-2027`});await l(await t.findByText(/Contraseña cambiada/)).toBeVisible()}},g={play:async({canvasElement:e})=>{let t=await p(e,{current:`incorrecta`,next:`otra-password-2027`});await l(await t.findByRole(`alert`)).toHaveTextContent(`La contraseña actual no es correcta.`)}},_=[`Default`,`Changed`,`WrongCurrentPassword`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = await fill(canvasElement, {
            current: 'demo-password-2027',
            next: 'otra-password-2027',
        });

        await expect(await canvas.findByText(/Contraseña cambiada/)).toBeVisible();
    },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = await fill(canvasElement, {
            current: 'incorrecta',
            next: 'otra-password-2027',
        });

        await expect(await canvas.findByRole('alert')).toHaveTextContent(
            'La contraseña actual no es correcta.',
        );
    },
}`,...g.parameters?.docs?.source}}}})))()}v();export{h as Changed,m as Default,g as WrongCurrentPassword,_ as __namedExportsOrder,f as default};