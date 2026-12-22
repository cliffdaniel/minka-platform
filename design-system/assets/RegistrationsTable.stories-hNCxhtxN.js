import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{n as r,o as i,s as a,t as o}from"./RegistrationsTable-qK3WC8ie.js";var s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),a(),r(),t(),{expect:s,userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u={title:`Product/RegistrationsTable`,component:o,args:{eventId:`e-demo`,eventTitle:`Trail de demostración`,modalities:[{id:`m-21k`,name:`21K`},{id:`m-5k`,name:`5K`}],summary:{registered:3,confirmed:2,pending:1,confirmedIncome:80},registrations:i},parameters:{nextjs:{appDirectory:!0}}},d={play:async({canvasElement:e})=>{let t=l(e);await s(t.getByText(`Ingreso confirmado`)).toBeVisible(),await s(t.getAllByText(`S/ 80.00`).length).toBeGreaterThan(1),await s(t.getAllByRole(`button`,{name:/^Confirmar pago de/})).toHaveLength(1)}},f={globals:{viewport:{value:`compact`,isRotated:!1}}},p={args:{registrations:[],summary:{registered:0,confirmed:0,pending:0,confirmedIncome:0}}},m={play:async({canvasElement:e})=>{let t=l(e);await c.click(t.getByRole(`button`,{name:`Confirmar pago de Ana Quispe (demo)`})),await s(await t.findByText(/Pago confirmado/)).toBeVisible()}},h={play:async({canvasElement:e})=>{let t=l(e);await c.click(t.getByRole(`button`,{name:`Cancelar la inscripción de José Ñáñez (demo)`}));let n=await l(document.body).findByRole(`dialog`,{name:`¿Cancelar esta inscripción?`});await c.click(l(n).getByRole(`button`,{name:`Cancelar inscripción`})),await s(await t.findByText(/el cupo quedó libre/)).toBeVisible()}},g={play:async({canvasElement:e})=>{let t=l(e);await c.type(t.getByRole(`searchbox`),`ab1234`),await s(t.getByText(`José Ñáñez (demo)`)).toBeVisible(),await s(t.queryByText(`Ana Quispe (demo)`)).not.toBeInTheDocument()}},_=[`Default`,`Mobile`,`Empty`,`ConfirmsPayment`,`CancelsRegistration`,`SearchesByDocument`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        // «Ingreso confirmado» at the top and each registration's amount in the table.
        await expect(canvas.getByText('Ingreso confirmado')).toBeVisible();
        await expect(canvas.getAllByText('S/ 80.00').length).toBeGreaterThan(1);

        await expect(canvas.getAllByRole('button', { name: /^Confirmar pago de/ })).toHaveLength(1);
    },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{ globals: { viewport: { value: 'compact', isRotated: false } } }`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    args: {
        registrations: [],
        summary: { registered: 0, confirmed: 0, pending: 0, confirmedIncome: 0 },
    },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(
            canvas.getByRole('button', { name: 'Confirmar pago de Ana Quispe (demo)' }),
        );

        await expect(await canvas.findByText(/Pago confirmado/)).toBeVisible();
    },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(
            canvas.getByRole('button', { name: 'Cancelar la inscripción de José Ñáñez (demo)' }),
        );

        const dialog = await within(document.body).findByRole('dialog', {
            name: '¿Cancelar esta inscripción?',
        });

        await userEvent.click(within(dialog).getByRole('button', { name: 'Cancelar inscripción' }));
        await expect(await canvas.findByText(/el cupo quedó libre/)).toBeVisible();
    },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByRole('searchbox'), 'ab1234');
        await expect(canvas.getByText('José Ñáñez (demo)')).toBeVisible();
        await expect(canvas.queryByText('Ana Quispe (demo)')).not.toBeInTheDocument();
    },
}`,...g.parameters?.docs?.source}}}})))()}v();export{h as CancelsRegistration,m as ConfirmsPayment,d as Default,p as Empty,f as Mobile,g as SearchesByDocument,_ as __namedExportsOrder,u as default};