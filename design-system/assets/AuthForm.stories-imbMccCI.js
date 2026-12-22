import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{r as i,t as a}from"./AuthForm-DMznGCn6.js";var o,s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),o=r(),i(),t(),{expect:s,userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u={title:`Product/AuthForm`,component:a,tags:[`autodocs`],args:{registering:!1},parameters:{nextjs:{appDirectory:!0}},decorators:[e=>(0,o.jsx)(`div`,{style:{maxWidth:420},children:(0,o.jsx)(e,{})})]},d={play:async({canvasElement:e})=>{let t=l(e);await s(t.getByRole(`link`,{name:`¿La olvidaste?`})).toHaveAttribute(`href`,`/recuperar-contrasena`),await s(t.queryByRole(`checkbox`)).toBeNull()}},f={args:{registering:!0},play:async({canvasElement:e})=>{let t=l(e);await s(t.queryByRole(`link`,{name:`¿La olvidaste?`})).not.toBeInTheDocument(),await s(t.getByLabelText(`Contraseña`,{selector:`input`})).toHaveAttribute(`autocomplete`,`new-password`)}},p={play:async({canvasElement:e})=>{let t=l(e);await c.click(t.getByRole(`button`,{name:`Ingresar`})),await s(t.getAllByText(`Completa este campo.`)).toHaveLength(2)}},m={play:async({canvasElement:e})=>{let t=l(e);await c.type(t.getByLabelText(`Correo electrónico`),`incorrecto@example.test`),await c.type(t.getByLabelText(`Contraseña`,{selector:`input`}),`demo-password`),await c.click(t.getByRole(`button`,{name:`Ingresar`})),await s(await t.findByRole(`alert`)).toHaveTextContent(`Correo o contraseña incorrectos.`)}},h={args:{registering:!0},play:async({canvasElement:e})=>{let t=l(e),n=t.getByLabelText(`Contraseña`,{selector:`input`});await c.type(n,`montaña`),await s(t.getByText(`Casi lista: usa al menos 12 caracteres.`)).toBeVisible(),await c.type(n,`-arequipa`),await s(t.getByText(`Lista: tiene 12 caracteres o más.`)).toBeVisible()}},g={args:{registering:!0},play:async({canvasElement:e})=>{let t=l(e),n=t.getByRole(`checkbox`,{name:/Acepto los términos/});await s(n).not.toBeChecked(),await c.type(t.getByLabelText(`Nombre y apellido`),`Ana Quispe`),await c.type(t.getByLabelText(`Correo electrónico`),`ana@example.test`),await c.type(t.getByLabelText(`Contraseña`,{selector:`input`}),`una-clave-larga-de-demo`),await c.click(t.getByRole(`button`,{name:`Crear cuenta`})),await s(await t.findByText(`Marca esta casilla para continuar.`)).toBeVisible(),await s(t.queryByText(`Cuenta de demostración creada.`)).not.toBeInTheDocument(),await c.click(n),await c.click(t.getByRole(`button`,{name:`Crear cuenta`})),await s(await t.findByText(`Cuenta de demostración creada.`)).toBeVisible()}},_=[`SignIn`,`RegisterAthlete`,`EmptySubmit`,`IncorrectCredentials`,`PasswordStrengthWhileTyping`,`RegisterRequiresConsent`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('link', { name: '¿La olvidaste?' })).toHaveAttribute(
            'href',
            '/recuperar-contrasena',
        );

        // No «Mantener sesión» checkbox: the session always lasts 7 days.
        await expect(canvas.queryByRole('checkbox')).toBeNull();
    },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    args: { registering: true },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.queryByRole('link', { name: '¿La olvidaste?' }),
        ).not.toBeInTheDocument();

        await expect(canvas.getByLabelText('Contraseña', { selector: 'input' })).toHaveAttribute(
            'autocomplete',
            'new-password',
        );
    },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Ingresar' }));
        await expect(canvas.getAllByText('Completa este campo.')).toHaveLength(2);
    },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(
            canvas.getByLabelText('Correo electrónico'),
            'incorrecto@example.test',
        );

        await userEvent.type(
            canvas.getByLabelText('Contraseña', { selector: 'input' }),
            'demo-password',
        );

        await userEvent.click(canvas.getByRole('button', { name: 'Ingresar' }));

        await expect(await canvas.findByRole('alert')).toHaveTextContent(
            'Correo o contraseña incorrectos.',
        );
    },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: { registering: true },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const password = canvas.getByLabelText('Contraseña', { selector: 'input' });

        await userEvent.type(password, 'montaña');
        await expect(canvas.getByText('Casi lista: usa al menos 12 caracteres.')).toBeVisible();
        await userEvent.type(password, '-arequipa');
        await expect(canvas.getByText('Lista: tiene 12 caracteres o más.')).toBeVisible();
    },
}`,...h.parameters?.docs?.source},description:{story:`The strength bar measures the real rule: 12 characters or more.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: { registering: true },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const consent = canvas.getByRole('checkbox', { name: /Acepto los términos/ });

        await expect(consent).not.toBeChecked();
        await userEvent.type(canvas.getByLabelText('Nombre y apellido'), 'Ana Quispe');
        await userEvent.type(canvas.getByLabelText('Correo electrónico'), 'ana@example.test');

        await userEvent.type(
            canvas.getByLabelText('Contraseña', { selector: 'input' }),
            'una-clave-larga-de-demo',
        );

        await userEvent.click(canvas.getByRole('button', { name: 'Crear cuenta' }));
        await expect(await canvas.findByText('Marca esta casilla para continuar.')).toBeVisible();
        await expect(canvas.queryByText('Cuenta de demostración creada.')).not.toBeInTheDocument();
        await userEvent.click(consent);
        await userEvent.click(canvas.getByRole('button', { name: 'Crear cuenta' }));
        await expect(await canvas.findByText('Cuenta de demostración creada.')).toBeVisible();
    },
}`,...g.parameters?.docs?.source}}}})))()}v();export{p as EmptySubmit,m as IncorrectCredentials,h as PasswordStrengthWhileTyping,f as RegisterAthlete,g as RegisterRequiresConsent,d as SignIn,_ as __namedExportsOrder,u as default};