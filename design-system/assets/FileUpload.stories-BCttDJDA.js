import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./react-Cdudld29.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{n as a,t as o}from"./FileUpload-BZDxdcEu.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),s=i(),c=r(),a(),t(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f=`/illustrations/andes-landscape.svg`,p=({initial:e,error:t})=>{let n=(0,c.useRef)(null),[r,i]=(0,c.useState)(e),[a,l]=(0,c.useState)();return(0,s.jsx)(`div`,{style:{maxWidth:520},children:(0,s.jsx)(o,{label:`Imagen de portada`,help:`PNG o JPG · Hasta 2 MB`,accept:`image/png,image/jpeg`,chooseLabel:`Subir imagen`,changeLabel:`Cambiar imagen`,removeLabel:`Quitar imagen`,preview:r,filename:a,error:t,inputRef:n,onChoose:e=>{e&&(l(e.name),i(f))},onRemove:()=>{i(void 0),l(void 0)}})})},m={title:`Molecules/FileUpload`,component:p,tags:[`autodocs`]},h={},g={args:{initial:f}},_={args:{error:`La imagen debe pesar hasta 2 MB.`}},v={play:async({canvasElement:e})=>{let t=d(e),n=new File([`x`],`portada.png`,{type:`image/png`});await u.upload(t.getByLabelText(`Imagen de portada`,{selector:`input`}),n),await l(await t.findByRole(`button`,{name:`Quitar imagen`})).toBeVisible(),await u.click(t.getByRole(`button`,{name:`Quitar imagen`})),await l(t.getByText(`Subir imagen`)).toBeVisible()}},y={render:()=>(0,s.jsx)(`div`,{style:{width:300},children:(0,s.jsx)(p,{})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.runkay-upload`);if(!t)throw Error(`The story did not render the file upload`);await l(getComputedStyle(t).gridTemplateColumns.split(` `)).toHaveLength(1)}},b=[`Empty`,`WithFile`,`WithError`,`ChooseAndRemove`,`InNarrowColumn`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { initial: photo } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ args: { error: 'La imagen debe pesar hasta 2 MB.' } }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const file = new File(['x'], 'portada.png', { type: 'image/png' });

        await userEvent.upload(
            canvas.getByLabelText('Imagen de portada', { selector: 'input' }),
            file,
        );

        await expect(await canvas.findByRole('button', { name: 'Quitar imagen' })).toBeVisible();
        await userEvent.click(canvas.getByRole('button', { name: 'Quitar imagen' }));
        await expect(canvas.getByText('Subir imagen')).toBeVisible();
    },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div style={{ width: 300 }}>
            <Demo />
        </div>
    ),
    play: async ({ canvasElement }) => {
        // In a narrow column (for example a side card) the upload stacks.
        const upload = canvasElement.querySelector('.runkay-upload');

        if (!upload) {
            throw new Error('The story did not render the file upload');
        }

        await expect(getComputedStyle(upload).gridTemplateColumns.split(' ')).toHaveLength(1);
    },
}`,...y.parameters?.docs?.source}}}})))()}x();export{v as ChooseAndRemove,h as Empty,y as InNarrowColumn,_ as WithError,g as WithFile,b as __namedExportsOrder,m as default};