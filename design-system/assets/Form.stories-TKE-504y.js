import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{t as i}from"./Button-CLDUPR7k.js";import{t as a}from"./Button-Wgnj0NJk.js";import{n as o,t as s}from"./Form-Cy1_Nzes.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{n(),c=r(),a(),o(),t(),{expect:l,fn:u,userEvent:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Organisms/Form`,component:s,tags:[`autodocs`],args:{fields:[{name:`name`,label:`Nombre`,required:!0,placeholder:`Ana Pérez`},{name:`email`,label:`Correo`,type:`email`,required:!0,helper:`Te escribiremos a esta dirección.`},{name:`password`,label:`Contraseña`,type:`password`,required:!0,minLength:8},{name:`role`,label:`Equipo`,type:`select`,required:!0,options:[{value:`design`,label:`Diseño`},{value:`eng`,label:`Ingeniería`}]},{name:`notes`,label:`Notas`,type:`textarea`,maxLength:200},{name:`news`,label:`Quiero recibir novedades`,type:`switch`},{name:`terms`,label:`Acepto los términos`,type:`checkbox`,required:!0}],onSubmit:()=>void 0},decorators:[e=>(0,c.jsx)(`div`,{style:{maxWidth:440},children:(0,c.jsx)(e,{})})]},m={},h={args:{pending:!0}},g={args:{error:`No pudimos guardar los datos. Inténtalo de nuevo.`}},_={args:{cancel:(0,c.jsx)(i,{label:`Cancelar`,variant:`ghost`})}},v={play:async({canvasElement:e})=>{let t=f(e);await d.click(t.getByRole(`button`,{name:`Guardar`})),await l(t.getAllByText(`Completa este campo.`).length).toBeGreaterThanOrEqual(2),await l(t.getByLabelText(`Nombre *`)).toHaveFocus(),await l(t.getByText(`Marca esta opción para continuar.`)).toBeVisible()}},y={play:async({canvasElement:e})=>{let t=f(e);await d.type(t.getByLabelText(`Correo *`),`no-es-correo`),await d.type(t.getByLabelText(`Contraseña *`),`corta`),await d.click(t.getByRole(`button`,{name:`Guardar`})),await l(t.getByText(`Ingresa un correo válido, por ejemplo nombre@dominio.com.`)).toBeVisible(),await l(t.getByText(`Usa al menos 8 caracteres.`)).toBeVisible()}},b={play:async({canvasElement:e})=>{let t=f(e);await d.click(t.getByRole(`button`,{name:`Guardar`})),await d.type(t.getByLabelText(`Nombre *`),`Ana`),await l(t.getAllByText(`Completa este campo.`).length).toBeGreaterThanOrEqual(1),await l(t.getByLabelText(`Nombre *`)).toHaveValue(`Ana`),await l(t.getByLabelText(`Nombre *`)).not.toBeInvalid()}},x={args:{onSubmit:u()},play:async({canvasElement:e,args:t})=>{let n=f(e);await d.type(n.getByLabelText(`Nombre *`),`Ana Pérez`),await d.type(n.getByLabelText(`Correo *`),`ana@example.test`),await d.type(n.getByLabelText(`Contraseña *`),`clave-segura-1`),await d.click(n.getByRole(`combobox`,{name:/Equipo/})),await d.click(n.getByRole(`option`,{name:`Diseño`})),await d.click(n.getByRole(`checkbox`,{name:`Acepto los términos`})),await d.click(n.getByRole(`button`,{name:`Guardar`})),await l(t.onSubmit).toHaveBeenCalledWith(l.objectContaining({name:`Ana Pérez`,email:`ana@example.test`,role:`design`,terms:!0}))}},S={play:async({canvasElement:e})=>{let t=f(e);await d.type(t.getByLabelText(`Nombre *`),`Ana Pérez`),await d.type(t.getByLabelText(`Correo *`),`ana@example.test`),await d.type(t.getByLabelText(`Contraseña *`),`clave-segura-1`),await d.click(t.getByRole(`button`,{name:`Guardar`}));let n=t.getByRole(`combobox`,{name:/Equipo/});await l(n).toHaveFocus(),await l(n).toHaveAttribute(`aria-required`,`true`)}},C=[`Default`,`Pending`,`WithError`,`WithCancel`,`EmptySubmit`,`FieldRules`,`ClearsErrorWhileTyping`,`ValidSubmit`,`FocusesInvalidSelect`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ args: { pending: true } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: { error: 'No pudimos guardar los datos. Inténtalo de nuevo.' },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ args: { cancel: <Button label="Cancelar" variant="ghost" /> } }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Guardar' }));
        await expect(canvas.getAllByText('Completa este campo.').length).toBeGreaterThanOrEqual(2);
        await expect(canvas.getByLabelText('Nombre *')).toHaveFocus();
        await expect(canvas.getByText('Marca esta opción para continuar.')).toBeVisible();
    },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByLabelText('Correo *'), 'no-es-correo');
        await userEvent.type(canvas.getByLabelText('Contraseña *'), 'corta');
        await userEvent.click(canvas.getByRole('button', { name: 'Guardar' }));

        await expect(
            canvas.getByText('Ingresa un correo válido, por ejemplo nombre@dominio.com.'),
        ).toBeVisible();

        await expect(canvas.getByText('Usa al menos 8 caracteres.')).toBeVisible();
    },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Guardar' }));
        await userEvent.type(canvas.getByLabelText('Nombre *'), 'Ana');
        await expect(canvas.getAllByText('Completa este campo.').length).toBeGreaterThanOrEqual(1);
        await expect(canvas.getByLabelText('Nombre *')).toHaveValue('Ana');
        await expect(canvas.getByLabelText('Nombre *')).not.toBeInvalid();
    },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
    args: { onSubmit: fn() },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByLabelText('Nombre *'), 'Ana Pérez');
        await userEvent.type(canvas.getByLabelText('Correo *'), 'ana@example.test');
        await userEvent.type(canvas.getByLabelText('Contraseña *'), 'clave-segura-1');
        await userEvent.click(canvas.getByRole('combobox', { name: /Equipo/ }));
        await userEvent.click(canvas.getByRole('option', { name: 'Diseño' }));
        await userEvent.click(canvas.getByRole('checkbox', { name: 'Acepto los términos' }));
        await userEvent.click(canvas.getByRole('button', { name: 'Guardar' }));

        await expect(args.onSubmit).toHaveBeenCalledWith(
            expect.objectContaining({
                name: 'Ana Pérez',
                email: 'ana@example.test',
                role: 'design',
                terms: true,
            }),
        );
    },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByLabelText('Nombre *'), 'Ana Pérez');
        await userEvent.type(canvas.getByLabelText('Correo *'), 'ana@example.test');
        await userEvent.type(canvas.getByLabelText('Contraseña *'), 'clave-segura-1');
        await userEvent.click(canvas.getByRole('button', { name: 'Guardar' }));
        const select = canvas.getByRole('combobox', { name: /Equipo/ });

        await expect(select).toHaveFocus();
        await expect(select).toHaveAttribute('aria-required', 'true');
    },
}`,...S.parameters?.docs?.source},description:{story:`With everything else filled in, the first error is the select: focus goes to its button, which
is announced as required.`,...S.parameters?.docs?.description}}}})))()}w();export{b as ClearsErrorWhileTyping,m as Default,v as EmptySubmit,y as FieldRules,S as FocusesInvalidSelect,h as Pending,x as ValidSubmit,_ as WithCancel,g as WithError,C as __namedExportsOrder,p as default};