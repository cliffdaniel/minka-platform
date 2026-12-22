import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{i,o as a}from"./athletes-C049rByk.js";import{n as o,t as s}from"./YapeQrField-CU8f4iKP.js";var c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),c=r(),a(),o(),t(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Product/YapeQrField`,component:s,tags:[`autodocs`],args:{role:`organizer`,saved:!1},decorators:[e=>(0,c.jsx)(`div`,{style:{maxWidth:420},children:(0,c.jsx)(e,{})})],parameters:{nextjs:{appDirectory:!0}}},p={play:async({canvasElement:e})=>{await l(d(e).getByText(/Menú → Mi QR → Descargar/)).toBeVisible()}},m={args:{saved:!0,previewSrc:i,role:`photographer`}},h={play:async({canvasElement:e})=>{let t=d(e);await u.upload(t.getByLabelText(`Imagen de tu QR`),new File([`%PDF`],`qr.pdf`,{type:`application/pdf`}),{applyAccept:!1}),await l(await t.findByRole(`alert`)).toHaveTextContent(`El QR debe ser una imagen PNG o JPG.`)}},g=[`Empty`,`Saved`,`WrongType`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByText(/Menú → Mi QR → Descargar/)).toBeVisible();
    },
}`,...p.parameters?.docs?.source},description:{story:`No QR: it explains where to get one in Yape.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ args: { saved: true, previewSrc: demoYapeQr, role: 'photographer' } }`,...m.parameters?.docs?.source},description:{story:`With a saved QR: it can be changed or removed.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.upload(
            canvas.getByLabelText('Imagen de tu QR'),
            new File(['%PDF'], 'qr.pdf', { type: 'application/pdf' }),
            { applyAccept: false },
        );

        await expect(await canvas.findByRole('alert')).toHaveTextContent(
            'El QR debe ser una imagen PNG o JPG.',
        );
    },
}`,...h.parameters?.docs?.source},description:{story:`A file that is not PNG or JPG is rejected before it is uploaded.`,...h.parameters?.docs?.description}}}})))()}_();export{p as Empty,m as Saved,h as WrongType,g as __namedExportsOrder,f as default};