import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{r as i,t as a}from"./AccountPhonePanel-Qwk_APJs.js";var o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),o=r(),i(),t(),{expect:s,userEvent:c,waitFor:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Product/AccountPhonePanel`,component:a,tags:[`autodocs`],args:{phone:null,channels:[`whatsapp`,`sms`]},parameters:{docs:{description:{component:`«Celular para entrar» in «Mi cuenta».`}},nextjs:{appDirectory:!0}},decorators:[e=>(0,o.jsx)(`div`,{style:{maxWidth:448,padding:`var(--runkay-space-6)`,background:`var(--runkay-color-surface)`},children:(0,o.jsx)(e,{})})]},f={play:async({canvasElement:e})=>{let t=u(e);await c.click(t.getByRole(`button`,{name:`Agregar celular`})),await c.type(await t.findByLabelText(`Número de celular`),`987654321`),await c.click(t.getByRole(`button`,{name:`Enviarme el código`})),await l(()=>s(t.getByLabelText(`Dígito 1 de 6`)).toHaveFocus()),await c.paste(`482913`),await s(await t.findByText(`Listo: ya puedes entrar con tu celular y un código.`)).toBeVisible()}},p={args:{phone:`+51987654321`},play:async({canvasElement:e})=>{let t=u(e);await s(t.getByText(`+51 987 654 321`)).toBeVisible(),await s(t.getByText(`Verificado`)).toBeVisible(),await c.click(t.getByRole(`button`,{name:`Quitar celular`})),await c.click(t.getByRole(`button`,{name:`Sí, quitar`})),await l(()=>s(t.getByText(`Quitamos tu celular. Ya no podrás entrar con él.`)).toBeVisible())}},m={args:{channels:[]},play:async({canvasElement:e})=>{await s(u(e).getByText(`Pronto podrás entrar con tu celular.`)).toBeVisible(),await s(u(e).queryByRole(`button`,{name:`Agregar celular`})).toBeNull()}},h=[`WithoutPhone`,`WithPhone`,`Unavailable`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Agregar celular' }));
        await userEvent.type(await canvas.findByLabelText('Número de celular'), '987654321');
        await userEvent.click(canvas.getByRole('button', { name: 'Enviarme el código' }));
        // The boxes stay disabled while the code is being sent: paste once the form focuses them.
        await waitFor(() => expect(canvas.getByLabelText('Dígito 1 de 6')).toHaveFocus());
        await userEvent.paste('482913');

        await expect(
            await canvas.findByText('Listo: ya puedes entrar con tu celular y un código.'),
        ).toBeVisible();
    },
}`,...f.parameters?.docs?.source},description:{story:`Without a phone: «Agregar celular» opens the same code flow.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    args: { phone: '+51987654321' },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('+51 987 654 321')).toBeVisible();
        await expect(canvas.getByText('Verificado')).toBeVisible();
        await userEvent.click(canvas.getByRole('button', { name: 'Quitar celular' }));
        await userEvent.click(canvas.getByRole('button', { name: 'Sí, quitar' }));

        await waitFor(() =>
            expect(
                canvas.getByText('Quitamos tu celular. Ya no podrás entrar con él.'),
            ).toBeVisible(),
        );
    },
}`,...p.parameters?.docs?.source},description:{story:`With a verified phone: it shows in full and can be removed, after a confirmation.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    args: { channels: [] },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText('Pronto podrás entrar con tu celular.'),
        ).toBeVisible();

        await expect(
            within(canvasElement).queryByRole('button', { name: 'Agregar celular' }),
        ).toBeNull();
    },
}`,...m.parameters?.docs?.source},description:{story:`No provider configured in the API.`,...m.parameters?.docs?.description}}}})))()}g();export{m as Unavailable,p as WithPhone,f as WithoutPhone,h as __namedExportsOrder,d as default};