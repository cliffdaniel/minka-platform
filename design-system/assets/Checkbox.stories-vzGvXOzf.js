import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{n as r,t as i}from"./Checkbox-DlxTkTLj.js";var a,o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),r(),t(),{expect:a,userEvent:o,within:s}=__STORYBOOK_MODULE_TEST__,c={title:`Atoms/Checkbox`,component:i,tags:[`autodocs`]},l={args:{label:`Acepto las bases`}},u={args:{label:`Acepto las bases`,defaultChecked:!0}},d={args:{label:`Seleccionar todos`,indeterminate:!0}},f={args:{label:`Acepto las bases`,invalid:!0}},p={args:{label:`No disponible`,disabled:!0,defaultChecked:!0}},m={args:{label:`Acepto las bases`},play:async({canvasElement:e})=>{let t=s(e).getByRole(`checkbox`,{name:`Acepto las bases`});await o.click(t),await a(t).toBeChecked(),await o.click(t),await a(t).not.toBeChecked()}},h=[`Unchecked`,`Checked`,`Indeterminate`,`Invalid`,`Disabled`,`Toggle`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ args: { label: 'Acepto las bases' } }`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{ args: { label: 'Acepto las bases', defaultChecked: true } }`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{ args: { label: 'Seleccionar todos', indeterminate: true } }`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{ args: { label: 'Acepto las bases', invalid: true } }`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    args: { label: 'No disponible', disabled: true, defaultChecked: true },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    args: { label: 'Acepto las bases' },
    play: async ({ canvasElement }) => {
        const box = within(canvasElement).getByRole('checkbox', { name: 'Acepto las bases' });

        await userEvent.click(box);
        await expect(box).toBeChecked();
        await userEvent.click(box);
        await expect(box).not.toBeChecked();
    },
}`,...m.parameters?.docs?.source}}}})))()}g();export{u as Checked,p as Disabled,d as Indeterminate,f as Invalid,m as Toggle,l as Unchecked,h as __namedExportsOrder,c as default};