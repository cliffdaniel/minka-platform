import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{r as i}from"./dist-C6EDL9hm.js";import{r as a,t as o}from"./PhoneSignUpForm-qDZjG77n.js";var s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),s=r(),c=i(),a(),t(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Product/PhoneSignUpForm`,component:o,tags:[`autodocs`],args:{phone:`+51 9•• ••• 321`},parameters:{docs:{description:{component:"`/login/completar` after verifying a new phone number: only the name is missing (and the email,\nif they want)."}},nextjs:{appDirectory:!0}},decorators:[e=>(0,s.jsx)(`div`,{style:{maxWidth:420},children:(0,s.jsx)(e,{})})]},p={play:async({canvasElement:e})=>{let t=d(e);await l(t.getByText(`+51 9•• ••• 321`)).toBeVisible(),await l(t.getByLabelText(`Nombre y apellido`)).toBeRequired(),await l(t.getByLabelText(`Correo electrónico (opcional)`)).not.toBeRequired(),await l(t.getByText(`Para recibir tus comprobantes y recordatorios.`)).toBeVisible()}},m={play:async({canvasElement:e})=>{let t=d(e);await u.type(t.getByLabelText(`Nombre y apellido`),`Rosa Mamani`),await u.click(t.getByRole(`button`,{name:`Crear cuenta`})),await l(await t.findByText(`Marca esta casilla para continuar.`)).toBeVisible()}},h={play:async({canvasElement:e})=>{let t=d(e);await u.type(t.getByLabelText(`Nombre y apellido`),`Rosa Mamani`),await u.type(t.getByLabelText(`Correo electrónico (opcional)`),`ocupado@example.test`),await u.click(t.getByRole(`checkbox`,{name:/Acepto los términos/})),await u.click(t.getByRole(`button`,{name:`Crear cuenta`})),await l(await t.findByText(c.phoneSignInMessages.email_in_use)).toBeVisible()}},g=[`Default`,`RequiresConsent`,`EmailInUse`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('+51 9•• ••• 321')).toBeVisible();
        await expect(canvas.getByLabelText('Nombre y apellido')).toBeRequired();
        await expect(canvas.getByLabelText('Correo electrónico (opcional)')).not.toBeRequired();

        await expect(
            canvas.getByText('Para recibir tus comprobantes y recordatorios.'),
        ).toBeVisible();
    },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByLabelText('Nombre y apellido'), 'Rosa Mamani');
        await userEvent.click(canvas.getByRole('button', { name: 'Crear cuenta' }));
        await expect(await canvas.findByText('Marca esta casilla para continuar.')).toBeVisible();
    },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByLabelText('Nombre y apellido'), 'Rosa Mamani');

        await userEvent.type(
            canvas.getByLabelText('Correo electrónico (opcional)'),
            'ocupado@example.test',
        );

        await userEvent.click(canvas.getByRole('checkbox', { name: /Acepto los términos/ }));
        await userEvent.click(canvas.getByRole('button', { name: 'Crear cuenta' }));
        await expect(await canvas.findByText(phoneSignInMessages.email_in_use)).toBeVisible();
    },
}`,...h.parameters?.docs?.source},description:{story:`The email already belongs to another account: it offers to sign in with it or leave it empty.`,...h.parameters?.docs?.description}}}})))()}_();export{p as Default,h as EmailInUse,m as RequiresConsent,g as __namedExportsOrder,f as default};