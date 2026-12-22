import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./react-Cdudld29.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{t as a}from"./Text-z5p241Lp.js";import{t as o}from"./Text-BwZFn6zg.js";import{n as s,t as c}from"./Dropzone-Cg0191qT.js";var l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),l=i(),u=r(),o(),s(),t(),{expect:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m=({error:e,disabled:t})=>{let[n,r]=(0,u.useState)([]);return(0,l.jsxs)(`div`,{style:{maxWidth:560,display:`grid`,gap:12},children:[(0,l.jsx)(c,{label:`Arrastra tus archivos aquí`,help:`JPEG, PNG o WebP · Hasta 25 MB por archivo`,accept:`image/jpeg,image/png,image/webp`,chooseLabel:`Elegir archivos`,error:e,disabled:t,onFiles:e=>{r(e.map(e=>e.name))}}),n.length>0&&(0,l.jsx)(a,{role:`status`,children:n.join(`, `)})]})},h={title:`Molecules/Dropzone`,component:m,tags:[`autodocs`]},g={play:async({canvasElement:e})=>{let t=p(e),n=t.getByLabelText(`Arrastra tus archivos aquí`);await f.upload(n,[new File([`a`],`foto-1.jpg`,{type:`image/jpeg`}),new File([`b`],`foto-2.png`,{type:`image/png`})]),await d(t.getByRole(`status`)).toHaveTextContent(`foto-1.jpg, foto-2.png`)}},_={args:{error:`Puedes subir hasta 2000 archivos por tanda.`}},v={args:{disabled:!0}},y=[`Default`,`WithError`,`Disabled`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByLabelText('Arrastra tus archivos aquí');

        await userEvent.upload(input, [
            new File(['a'], 'foto-1.jpg', { type: 'image/jpeg' }),
            new File(['b'], 'foto-2.png', { type: 'image/png' }),
        ]);

        await expect(canvas.getByRole('status')).toHaveTextContent('foto-1.jpg, foto-2.png');
    },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ args: { error: 'Puedes subir hasta 2000 archivos por tanda.' } }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ args: { disabled: true } }`,...v.parameters?.docs?.source}}}})))()}b();export{g as Default,v as Disabled,_ as WithError,y as __namedExportsOrder,h as default};