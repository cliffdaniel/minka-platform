import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{n as r,t as i}from"./Textarea-mD5PAWsd.js";var a,o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),r(),t(),{expect:a,userEvent:o,within:s}=__STORYBOOK_MODULE_TEST__,c={title:`Atoms/Textarea`,component:i,tags:[`autodocs`]},l={args:{"aria-label":`Descripción`,placeholder:`Cuenta de qué trata el evento`,rows:4}},u={args:{"aria-label":`Descripción`,maxLength:200,showCount:!0,defaultValue:`Salida desde el Parque Selva Alegre.`}},d={args:{"aria-label":`Descripción`,invalid:!0,defaultValue:``}},f={args:{"aria-label":`Descripción`,disabled:!0,defaultValue:`No editable`}},p={args:{"aria-label":`Descripción`,maxLength:50,showCount:!0},play:async({canvasElement:e})=>{let t=s(e);await o.type(t.getByLabelText(`Descripción`),`Hola Runkay`),await a(t.getByText(`11 / 50`)).toBeVisible()}},m=[`Default`,`WithCounter`,`Invalid`,`Disabled`,`Typing`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    args: { 'aria-label': 'Descripción', placeholder: 'Cuenta de qué trata el evento', rows: 4 },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
    args: {
        'aria-label': 'Descripción',
        maxLength: 200,
        showCount: true,
        defaultValue: 'Salida desde el Parque Selva Alegre.',
    },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    args: { 'aria-label': 'Descripción', invalid: true, defaultValue: '' },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    args: { 'aria-label': 'Descripción', disabled: true, defaultValue: 'No editable' },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    args: { 'aria-label': 'Descripción', maxLength: 50, showCount: true },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByLabelText('Descripción'), 'Hola Runkay');
        await expect(canvas.getByText('11 / 50')).toBeVisible();
    },
}`,...p.parameters?.docs?.source}}}})))()}h();export{l as Default,f as Disabled,d as Invalid,p as Typing,u as WithCounter,m as __namedExportsOrder,c as default};