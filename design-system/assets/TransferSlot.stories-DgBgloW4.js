import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./TransferSlot-b5I-Ffuc.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),o=r(),i(),t(),{expect:s,userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u={title:`Product/TransferSlot`,component:a,tags:[`autodocs`],args:{registrationId:`r-4`,fullName:`Jorge Ramos`,modalityName:`Caminata 6K`,limit:`2026-12-27T08:00:00-05:00`,offer:null},decorators:[e=>(0,o.jsx)(`div`,{style:{maxWidth:520},children:(0,o.jsx)(e,{})})],parameters:{nextjs:{appDirectory:!0}}},d={play:async({canvasElement:e})=>{let t=l(e);await c.click(t.getByRole(`button`,{name:/^Ceder mi cupo: Jorge Ramos/}));let n=l(e.ownerDocument.body);await c.type(n.getByLabelText(/Correo de la otra persona/),`lucia.quispe@runkay.test`),await c.click(n.getByRole(`button`,{name:`Enviar el enlace`})),await s(await t.findByText(/Le enviamos el enlace a lucia.quispe@runkay.test/)).toBeInTheDocument()}},f={args:{offer:{email:`lucia.quispe@runkay.test`,expiresAt:`2026-12-23T18:00:00-05:00`}}},p=[`Offer`,`PendingOffer`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: /^Ceder mi cupo: Jorge Ramos/ }));
        const dialog = within(canvasElement.ownerDocument.body);

        await userEvent.type(
            dialog.getByLabelText(/Correo de la otra persona/),
            'lucia.quispe@runkay.test',
        );

        await userEvent.click(dialog.getByRole('button', { name: 'Enviar el enlace' }));

        await expect(
            await canvas.findByText(/Le enviamos el enlace a lucia.quispe@runkay.test/),
        ).toBeInTheDocument();
    },
}`,...d.parameters?.docs?.source},description:{story:`«Ceder mi cupo» opens the dialog and sends the link to the other person's e-mail.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    args: { offer: { email: 'lucia.quispe@runkay.test', expiresAt: '2026-12-23T18:00:00-05:00' } },
}`,...f.parameters?.docs?.source},description:{story:`With the link sent: to whom, until when and how to cancel it.`,...f.parameters?.docs?.description}}}})))()}m();export{d as Offer,f as PendingOffer,p as __namedExportsOrder,u as default};