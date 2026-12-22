import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{t as i}from"./Panel-DALVJ1Od.js";import{t as a}from"./Panel-DU80WgyL.js";import{r as o,t as s}from"./OrganizerForm-CPYiBx1o.js";var c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),c=r(),a(),o(),t(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Product/OrganizerForm`,component:s,tags:[`autodocs`],decorators:[e=>(0,c.jsx)(`div`,{style:{maxWidth:448},children:(0,c.jsx)(i,{title:`Dar de alta un organizador`,children:(0,c.jsx)(e,{})})})],parameters:{nextjs:{appDirectory:!0}}},p={},m={play:async({canvasElement:e})=>{let t=d(e);await l(t.queryByLabelText(/Contraseña/)).not.toBeInTheDocument(),await u.type(t.getByLabelText(`Nombre del organizador`),`Organización de prueba`),await u.type(t.getByLabelText(`Correo del organizador`),`club@example.test`),await u.click(t.getByRole(`button`,{name:`Crear e invitar`})),await l(await t.findByRole(`status`)).toHaveTextContent(`Le enviamos a club@example.test el enlace`)}},h={args:{role:`photographer`},play:async({canvasElement:e})=>{let t=d(e);await l(t.getByLabelText(`Nombre del fotógrafo`)).toBeInTheDocument(),await l(t.getByLabelText(`Correo del fotógrafo`)).toBeInTheDocument()}},g={play:async({canvasElement:e})=>{let t=d(e);await u.type(t.getByLabelText(`Nombre del organizador`),`Organización de prueba`),await u.type(t.getByLabelText(`Correo del organizador`),`ocupado@example.test`),await u.click(t.getByRole(`button`,{name:`Crear e invitar`})),await l(await t.findByRole(`alert`)).toHaveTextContent(`El correo ya está registrado.`)}},_=[`Default`,`Invited`,`Photographer`,`DuplicateEmail`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.queryByLabelText(/Contraseña/)).not.toBeInTheDocument();

        await userEvent.type(
            canvas.getByLabelText('Nombre del organizador'),
            'Organización de prueba',
        );

        await userEvent.type(canvas.getByLabelText('Correo del organizador'), 'club@example.test');
        await userEvent.click(canvas.getByRole('button', { name: 'Crear e invitar' }));

        await expect(await canvas.findByRole('status')).toHaveTextContent(
            'Le enviamos a club@example.test el enlace',
        );
    },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: { role: 'photographer' },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByLabelText('Nombre del fotógrafo')).toBeInTheDocument();
        await expect(canvas.getByLabelText('Correo del fotógrafo')).toBeInTheDocument();
    },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(
            canvas.getByLabelText('Nombre del organizador'),
            'Organización de prueba',
        );

        await userEvent.type(
            canvas.getByLabelText('Correo del organizador'),
            'ocupado@example.test',
        );

        await userEvent.click(canvas.getByRole('button', { name: 'Crear e invitar' }));

        await expect(await canvas.findByRole('alert')).toHaveTextContent(
            'El correo ya está registrado.',
        );
    },
}`,...g.parameters?.docs?.source}}}})))()}v();export{p as Default,g as DuplicateEmail,m as Invited,h as Photographer,_ as __namedExportsOrder,f as default};