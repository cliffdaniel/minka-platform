import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./jsx-runtime-mpJRzLmx.js";import{r as o,t as s}from"./PhoneCodeForm-x71jSj7X.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{i(),c=a(),t(),o(),r(),{expect:l,fn:u,userEvent:d,waitFor:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Product/PhoneCodeForm`,component:s,tags:[`autodocs`],args:{purpose:`sign_in`,channels:[`whatsapp`,`sms`],backHref:n.login()},parameters:{docs:{description:{component:"Fixture: `000000` is a wrong code, `111111` an expired one; a number ending in 000 has hit the\nhourly limit."}},nextjs:{appDirectory:!0}},decorators:[e=>(0,c.jsx)(`div`,{style:{maxWidth:420},children:(0,c.jsx)(e,{})})]},h=async(e,t=`987654321`)=>{let n=p(e);return await d.type(n.getByLabelText(`Número de celular`),t),await d.click(n.getByRole(`button`,{name:`Enviarme el código`})),n},g=async e=>{let t=p(e);await f(()=>l(t.getByLabelText(`Dígito 1 de 6`)).toHaveFocus())},_={play:async({canvasElement:e})=>{let t=p(e);await l(t.getByLabelText(`Número de celular`)).toHaveFocus(),await l(t.getByText(`+51`)).toBeVisible();let n=t.getByRole(`radiogroup`,{name:`Recibir el código por`});await l(p(n).getByRole(`radio`,{name:`WhatsApp`})).toBeChecked(),await l(t.getByRole(`link`,{name:`Volver a otras opciones`})).toHaveAttribute(`href`,`/login`)}},v={play:async({canvasElement:e})=>{let t=await h(e,`12345`);await l(await t.findByText(`Ingresa un celular peruano de 9 dígitos que empiece con 9.`)).toBeVisible(),await l(t.getByLabelText(`Número de celular`)).toHaveFocus()}},y={play:async({canvasElement:e})=>{let t=p(e);await d.click(t.getByLabelText(`Número de celular`)),await d.paste(`+51 987 654 321`),await d.click(t.getByRole(`button`,{name:`Enviarme el código`})),await l(await t.findByText(`+51 9•• ••• 321`)).toBeVisible()}},b={play:async({canvasElement:e})=>{let t=await h(e);await l(await t.findByText(`+51 9•• ••• 321`)).toBeVisible(),await l(t.getByText(/por WhatsApp\. Vence en 10 minutos\./)).toBeVisible(),await f(()=>l(t.getByLabelText(`Dígito 1 de 6`)).toHaveFocus()),await l(t.getByRole(`button`,{name:/^Reenviar en 0:[0-3]\d$/})).toBeDisabled(),await l(t.getByRole(`button`,{name:`Verificar y entrar`})).toBeVisible()}},x={play:async({canvasElement:e})=>{let t=p(e);await d.click(t.getByRole(`radio`,{name:`SMS`})),await h(e),await l(await t.findByText(/por SMS\./)).toBeVisible()}},S={play:async({canvasElement:e})=>{let t=await h(e);await g(e),await d.keyboard(`000000`),await l(await t.findByRole(`alert`)).toHaveTextContent(`El código no es correcto. Te quedan 4 intentos.`),await f(()=>l(t.getByLabelText(`Dígito 1 de 6`)).toHaveFocus()),await l(t.getByLabelText(`Dígito 1 de 6`)).toHaveValue(``)}},C={play:async({canvasElement:e})=>{let t=await h(e);await g(e),await d.keyboard(`111111`),await l(await t.findByRole(`alert`)).toHaveTextContent(`El código venció. Pide uno nuevo.`),await l(t.getByRole(`button`,{name:`Verificar y entrar`})).toBeDisabled()}},w={play:async({canvasElement:e})=>{let t=await h(e);await d.click(await t.findByRole(`button`,{name:`Cambiar número`})),await f(()=>l(t.getByLabelText(`Número de celular`)).toHaveFocus()),await l(t.getByLabelText(`Número de celular`)).toHaveValue(`987654321`)}},T={play:async({canvasElement:e})=>{let t=await h(e,`987654000`);await l(await t.findByText(`Pediste demasiados códigos para este número. Vuelve a intentarlo en una hora.`)).toBeVisible()}},E={play:async({canvasElement:e})=>{let t=await h(e,`987654300`);await l(await t.findByText(`Por hoy no podemos enviar más códigos; entra con tu correo o con Google.`)).toBeVisible(),await l(t.getByLabelText(`Número de celular`)).toBeVisible()}},D={args:{channels:[]},play:async({canvasElement:e})=>{let t=p(e);await l(t.getByText(`Pronto podrás entrar con tu celular.`)).toBeVisible(),await l(t.queryByLabelText(`Número de celular`)).toBeNull()}},O={args:{channels:[`sms`]},play:async({canvasElement:e})=>{await l(p(e).queryByRole(`radiogroup`)).toBeNull()}},k={args:{channels:[`whatsapp`]},play:async({canvasElement:e})=>{let t=p(e);await l(t.queryByRole(`radiogroup`)).toBeNull(),await l(t.queryByText(`SMS`)).toBeNull()}},A={args:{purpose:`link`,backHref:void 0,onCancel:u(),onLinked:u()},play:async({args:e,canvasElement:t})=>{let n=await h(t);await g(t),await d.paste(`482913`),await f(()=>l(e.onLinked).toHaveBeenCalled()),await l(n.getByRole(`button`,{name:`Cancelar`})).toBeVisible()}},j=[`PhoneStep`,`InvalidPhone`,`PastedWithCountryCode`,`CodeStep`,`BySms`,`WrongCode`,`ExpiredCode`,`ChangeNumber`,`HourlyLimit`,`DailyLimit`,`Unavailable`,`OnlySms`,`OnlyWhatsapp`,`LinkToAccount`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByLabelText('Número de celular')).toHaveFocus();
        await expect(canvas.getByText('+51')).toBeVisible();
        const channels = canvas.getByRole('radiogroup', { name: 'Recibir el código por' });

        await expect(within(channels).getByRole('radio', { name: 'WhatsApp' })).toBeChecked();

        await expect(canvas.getByRole('link', { name: 'Volver a otras opciones' })).toHaveAttribute(
            'href',
            '/login',
        );
    },
}`,..._.parameters?.docs?.source},description:{story:`Step 1: the number with a fixed +51 and the channel, WhatsApp by default.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = await askForCode(canvasElement, '12345');

        await expect(
            await canvas.findByText('Ingresa un celular peruano de 9 dígitos que empiece con 9.'),
        ).toBeVisible();

        await expect(canvas.getByLabelText('Número de celular')).toHaveFocus();
    },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByLabelText('Número de celular'));
        await userEvent.paste('+51 987 654 321');
        await userEvent.click(canvas.getByRole('button', { name: 'Enviarme el código' }));
        await expect(await canvas.findByText('+51 9•• ••• 321')).toBeVisible();
    },
}`,...y.parameters?.docs?.source},description:{story:`Pasted from a contact with the country code: it is still accepted.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = await askForCode(canvasElement);

        await expect(await canvas.findByText('+51 9•• ••• 321')).toBeVisible();
        await expect(canvas.getByText(/por WhatsApp\\. Vence en 10 minutos\\./)).toBeVisible();
        await waitFor(() => expect(canvas.getByLabelText('Dígito 1 de 6')).toHaveFocus());

        await expect(
            canvas.getByRole('button', { name: /^Reenviar en 0:[0-3]\\d$/ }),
        ).toBeDisabled();

        await expect(canvas.getByRole('button', { name: 'Verificar y entrar' })).toBeVisible();
    },
}`,...b.parameters?.docs?.source},description:{story:`Step 2: the masked number, the code in 6 boxes and the countdown to resend.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('radio', { name: 'SMS' }));
        await askForCode(canvasElement);
        await expect(await canvas.findByText(/por SMS\\./)).toBeVisible();
    },
}`,...x.parameters?.docs?.source},description:{story:`SMS chosen: the notice names it.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = await askForCode(canvasElement);

        await codeBoxesReady(canvasElement);
        await userEvent.keyboard('000000');

        await expect(await canvas.findByRole('alert')).toHaveTextContent(
            'El código no es correcto. Te quedan 4 intentos.',
        );

        await waitFor(() => expect(canvas.getByLabelText('Dígito 1 de 6')).toHaveFocus());
        await expect(canvas.getByLabelText('Dígito 1 de 6')).toHaveValue('');
    },
}`,...S.parameters?.docs?.source},description:{story:`A wrong code says how many attempts are left and clears the boxes.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = await askForCode(canvasElement);

        await codeBoxesReady(canvasElement);
        await userEvent.keyboard('111111');

        await expect(await canvas.findByRole('alert')).toHaveTextContent(
            'El código venció. Pide uno nuevo.',
        );

        await expect(canvas.getByRole('button', { name: 'Verificar y entrar' })).toBeDisabled();
    },
}`,...C.parameters?.docs?.source},description:{story:`Expired: a new one must be requested; «Verificar» is disabled.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = await askForCode(canvasElement);

        await userEvent.click(await canvas.findByRole('button', { name: 'Cambiar número' }));
        await waitFor(() => expect(canvas.getByLabelText('Número de celular')).toHaveFocus());
        await expect(canvas.getByLabelText('Número de celular')).toHaveValue('987654321');
    },
}`,...w.parameters?.docs?.source},description:{story:`«Cambiar número» goes back to step 1 with the number already typed.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = await askForCode(canvasElement, '987654000');

        await expect(
            await canvas.findByText(
                'Pediste demasiados códigos para este número. Vuelve a intentarlo en una hora.',
            ),
        ).toBeVisible();
    },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = await askForCode(canvasElement, '987654300');

        await expect(
            await canvas.findByText(
                'Por hoy no podemos enviar más códigos; entra con tu correo o con Google.',
            ),
        ).toBeVisible();

        await expect(canvas.getByLabelText('Número de celular')).toBeVisible();
    },
}`,...E.parameters?.docs?.source},description:{story:`Runkay's daily cap of codes was reached: the number step says so and offers the other ways to
sign in.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
    args: { channels: [] },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('Pronto podrás entrar con tu celular.')).toBeVisible();
        await expect(canvas.queryByLabelText('Número de celular')).toBeNull();
    },
}`,...D.parameters?.docs?.source},description:{story:`No provider configured in the API: the notice and the way back to the other options.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
    args: { channels: ['sms'] },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).queryByRole('radiogroup')).toBeNull();
    },
}`,...O.parameters?.docs?.source},description:{story:`A single channel: no choice is offered.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
    args: { channels: ['whatsapp'] },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.queryByRole('radiogroup')).toBeNull();
        await expect(canvas.queryByText('SMS')).toBeNull();
    },
}`,...k.parameters?.docs?.source},description:{story:`WhatsApp with Meta: the only channel is WhatsApp and SMS is not offered.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
    args: { purpose: 'link', backHref: undefined, onCancel: fn(), onLinked: fn() },
    play: async ({ args, canvasElement }) => {
        const canvas = await askForCode(canvasElement);

        await codeBoxesReady(canvasElement);
        await userEvent.paste('482913');
        await waitFor(() => expect(args.onLinked).toHaveBeenCalled());
        await expect(canvas.getByRole('button', { name: 'Cancelar' })).toBeVisible();
    },
}`,...A.parameters?.docs?.source},description:{story:`In «Mi cuenta»: linking the phone number to the account.`,...A.parameters?.docs?.description}}}})))()}M();export{x as BySms,w as ChangeNumber,b as CodeStep,E as DailyLimit,C as ExpiredCode,T as HourlyLimit,v as InvalidPhone,A as LinkToAccount,O as OnlySms,k as OnlyWhatsapp,y as PastedWithCountryCode,_ as PhoneStep,D as Unavailable,S as WrongCode,j as __namedExportsOrder,m as default};