import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{r as i,t as a}from"./SocialSignUpForm-BfkULHFw.js";var o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),o=r(),i(),t(),{expect:s,userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u={title:`Product/SocialSignUpForm`,component:a,tags:[`autodocs`],args:{provider:`strava`,name:`Rosa Mamani`},decorators:[e=>(0,o.jsx)(`div`,{style:{maxWidth:448},children:(0,o.jsx)(e,{})})],parameters:{nextjs:{appDirectory:!0}}},d={play:async({canvasElement:e})=>{let t=l(e);await s(t.getByText(/Strava no nos compartió tu correo/)).toBeVisible(),await s(t.getByLabelText(`Nombre`)).toHaveValue(`Rosa Mamani`),await c.type(t.getByLabelText(`Correo electrónico`),`rosa@example.test`),await c.click(t.getByRole(`checkbox`,{name:/Acepto los términos/})),await c.click(t.getByRole(`button`,{name:`Crear cuenta`})),await s(await t.findByText(`Cuenta de demostración creada.`)).toBeVisible()}},f={play:async({canvasElement:e})=>{let t=l(e);await c.type(t.getByLabelText(`Correo electrónico`),`ocupado@example.test`),await c.click(t.getByRole(`checkbox`,{name:/Acepto los términos/})),await c.click(t.getByRole(`button`,{name:`Crear cuenta`})),await s(await t.findByRole(`alert`)).toHaveTextContent(`Ya existe una cuenta con ese correo.`)}},p={args:{provider:`facebook`,name:void 0},play:async({canvasElement:e})=>{let t=l(e);await s(t.getByText(/Facebook no nos compartió tu correo/)).toBeVisible(),await c.click(t.getByRole(`button`,{name:`Crear cuenta`})),await s(t.getAllByText(`Completa este campo.`)).toHaveLength(2),await s(t.getByText(`Marca esta casilla para continuar.`)).toBeVisible()}},m=[`Strava`,`EmailInUse`,`FacebookEmptySubmit`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText(/Strava no nos compartió tu correo/)).toBeVisible();
        await expect(canvas.getByLabelText('Nombre')).toHaveValue('Rosa Mamani');
        await userEvent.type(canvas.getByLabelText('Correo electrónico'), 'rosa@example.test');
        await userEvent.click(canvas.getByRole('checkbox', { name: /Acepto los términos/ }));
        await userEvent.click(canvas.getByRole('button', { name: 'Crear cuenta' }));
        await expect(await canvas.findByText('Cuenta de demostración creada.')).toBeVisible();
    },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByLabelText('Correo electrónico'), 'ocupado@example.test');
        await userEvent.click(canvas.getByRole('checkbox', { name: /Acepto los términos/ }));
        await userEvent.click(canvas.getByRole('button', { name: 'Crear cuenta' }));

        await expect(await canvas.findByRole('alert')).toHaveTextContent(
            'Ya existe una cuenta con ese correo.',
        );
    },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    args: { provider: 'facebook', name: undefined },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText(/Facebook no nos compartió tu correo/)).toBeVisible();
        await userEvent.click(canvas.getByRole('button', { name: 'Crear cuenta' }));
        await expect(canvas.getAllByText('Completa este campo.')).toHaveLength(2);
        await expect(canvas.getByText('Marca esta casilla para continuar.')).toBeVisible();
    },
}`,...p.parameters?.docs?.source},description:{story:`Facebook with no name or e-mail: both fields are required, as in sign-up.`,...p.parameters?.docs?.description}}}})))()}h();export{f as EmailInUse,p as FacebookEmptySubmit,d as Strava,m as __namedExportsOrder,u as default};