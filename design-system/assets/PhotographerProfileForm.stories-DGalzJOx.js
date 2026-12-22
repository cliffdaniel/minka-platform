import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{i as r,o as i}from"./athletes-C049rByk.js";import{c as a,d as o}from"./photos-Cmkqcp3B.js";import{r as s,t as c}from"./PhotographerProfileForm-CkqxC44p.js";var l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),i(),a(),s(),t(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Product/PhotographerProfileForm`,component:c,tags:[`autodocs`],parameters:{nextjs:{appDirectory:!0}},args:{profile:o}},p={play:async({canvasElement:e})=>{let t=d(e);await l(t.getByLabelText(/WhatsApp/)).toHaveValue(`987 654 321`),await u.click(t.getByRole(`button`,{name:`Guardar perfil`})),await l(await t.findByText(`Perfil guardado.`)).toBeInTheDocument()}},m={args:{profile:{...o,city:null,bio:null,instagram:null,website:null,contactEmail:null,whatsapp:null,yape:null,yapeHolder:null}}},h={args:{profile:{...o,yapeQr:!0},yapeQrPreview:r}},g=[`Default`,`Empty`,`WithYapeQr`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByLabelText(/WhatsApp/)).toHaveValue('987 654 321');
        await userEvent.click(canvas.getByRole('button', { name: 'Guardar perfil' }));
        await expect(await canvas.findByText('Perfil guardado.')).toBeInTheDocument();
    },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    args: {
        profile: {
            ...photographerProfile,
            city: null,
            bio: null,
            instagram: null,
            website: null,
            contactEmail: null,
            whatsapp: null,
            yape: null,
            yapeHolder: null,
        },
    },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: { profile: { ...photographerProfile, yapeQr: true }, yapeQrPreview: demoYapeQr },
}`,...h.parameters?.docs?.source},description:{story:`With their Yape QR, to collect payment for their photos.`,...h.parameters?.docs?.description}}}})))()}_();export{p as Default,m as Empty,h as WithYapeQr,g as __namedExportsOrder,f as default};