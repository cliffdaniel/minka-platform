import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{r as i,t as a}from"./ComplaintForm-DQdwoOU0.js";var o,s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),o=r(),i(),t(),{expect:s,userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u={title:`Product/ComplaintForm`,component:a,decorators:[e=>(0,o.jsx)(`div`,{style:{maxWidth:760},children:(0,o.jsx)(e,{})})],parameters:{nextjs:{appDirectory:!0}}},d=async(e,t)=>{let n=l(e);return await c.type(n.getByLabelText(`Nombre y apellidos`),`Ana Quispe (demo)`),await c.type(n.getByLabelText(`Número de documento`),`12345678`),await c.type(n.getByLabelText(`Domicilio`),`Av. Demostración 123, Lima`),await c.type(n.getByLabelText(`Celular`),`987654321`),await c.type(n.getByLabelText(`Correo electrónico`),t),await c.type(n.getByLabelText(`Servicio o evento`),`Inscripción a un evento`),await c.type(n.getByLabelText(/^Detalle/),`No recibí la confirmación de mi inscripción.`),await c.type(n.getByLabelText(/^Pedido/),`Que revisen mi inscripción.`),await c.click(n.getByRole(`button`,{name:`Enviar reclamo`})),n},f={play:async({canvasElement:e})=>{let t=l(e);await s(t.getByRole(`radio`,{name:`Reclamo`})).toBeChecked(),await s(t.queryByLabelText(`Nombre del padre, madre o apoderado`)).not.toBeInTheDocument()}},p={play:async({canvasElement:e})=>{let t=await d(e,`ana@example.test`);await s(await t.findByText(`LR-2026-000001`)).toBeVisible(),await s(t.getByText(`Te enviamos la constancia a ana@example.test. Te responderemos a ese correo.`)).toBeVisible()}},m={play:async({canvasElement:e})=>{let t=await d(e,`sin-correo@example.test`);await s(await t.findByText(/no pudimos enviar la constancia/)).toBeVisible()}},h={play:async({canvasElement:e})=>{let t=l(e);await c.click(t.getByRole(`checkbox`,{name:`Soy menor de edad`})),await s(t.getByLabelText(`Nombre del padre, madre o apoderado`)).toBeRequired()}},g={play:async({canvasElement:e})=>{let t=l(e);await c.click(t.getByRole(`button`,{name:`Enviar reclamo`})),await s(t.getAllByText(`Completa este campo.`).length).toBeGreaterThanOrEqual(6)}},_=[`Default`,`Filed`,`ReceiptNotSent`,`Minor`,`EmptySubmit`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('radio', { name: 'Reclamo' })).toBeChecked();

        await expect(
            canvas.queryByLabelText('Nombre del padre, madre o apoderado'),
        ).not.toBeInTheDocument();
    },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = await fill(canvasElement, 'ana@example.test');

        await expect(await canvas.findByText('LR-2026-000001')).toBeVisible();

        await expect(
            canvas.getByText(
                'Te enviamos la constancia a ana@example.test. Te responderemos a ese correo.',
            ),
        ).toBeVisible();
    },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = await fill(canvasElement, 'sin-correo@example.test');

        await expect(await canvas.findByText(/no pudimos enviar la constancia/)).toBeVisible();
    },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('checkbox', { name: 'Soy menor de edad' }));
        await expect(canvas.getByLabelText('Nombre del padre, madre o apoderado')).toBeRequired();
    },
}`,...h.parameters?.docs?.source},description:{story:`A minor must name their father, mother or guardian.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Enviar reclamo' }));
        await expect(canvas.getAllByText('Completa este campo.').length).toBeGreaterThanOrEqual(6);
    },
}`,...g.parameters?.docs?.source}}}})))()}v();export{f as Default,g as EmptySubmit,p as Filed,h as Minor,m as ReceiptNotSent,_ as __namedExportsOrder,u as default};