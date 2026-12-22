import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{n as r,t as i}from"./PasswordInput-DDFGDbdE.js";var a,o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),r(),t(),{expect:a,userEvent:o,within:s}=__STORYBOOK_MODULE_TEST__,c={title:`Molecules/PasswordInput`,component:i,tags:[`autodocs`]},l={args:{label:`Contraseña`,placeholder:`••••••••`}},u={args:{label:`Contraseña`,placeholder:`••••••••`,error:`La contraseña debe tener al menos 12 caracteres.`}},d={args:{label:`Nueva contraseña`,placeholder:`••••••••`,hint:`Usa al menos 12 caracteres.`}},f={args:{label:`Contraseña`,disabled:!0}},p={args:{label:`Contraseña`,defaultValue:`ejemplo-runkay`,initiallyVisible:!0}},m={args:{label:`Contraseña`,defaultValue:`ejemplo-runkay`},play:async({canvasElement:e})=>{let t=s(e),n=t.getByLabelText(`Contraseña`,{exact:!0});await a(n).toHaveAttribute(`type`,`password`),await o.click(t.getByRole(`button`,{name:`Mostrar contraseña`})),await a(n).toHaveAttribute(`type`,`text`)}},h={args:{label:`Contraseña`,placeholder:`Mínimo 12 caracteres`,fieldSize:`lg`},play:async({canvasElement:e})=>{let t=s(e);await a(t.getByLabelText(`Contraseña`,{selector:`input`})).toHaveAttribute(`type`,`password`),await o.click(t.getByRole(`button`,{name:`Mostrar contraseña`})),await a(t.getByRole(`button`,{name:`Ocultar contraseña`})).toBeVisible(),await a(t.getByLabelText(`Contraseña`,{selector:`input`})).toHaveAttribute(`type`,`text`)}},g=[`Default`,`WithError`,`WithHint`,`Disabled`,`PasswordVisible`,`ToggleVisibility`,`LargeWithIconToggle`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    args: {
        label: 'Contraseña',
        placeholder: '••••••••',
    },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
    args: {
        label: 'Contraseña',
        placeholder: '••••••••',
        error: 'La contraseña debe tener al menos 12 caracteres.',
    },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    args: {
        label: 'Nueva contraseña',
        placeholder: '••••••••',
        hint: 'Usa al menos 12 caracteres.',
    },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{ args: { label: 'Contraseña', disabled: true } }`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    args: { label: 'Contraseña', defaultValue: 'ejemplo-runkay', initiallyVisible: true },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    args: { label: 'Contraseña', defaultValue: 'ejemplo-runkay' },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const field = canvas.getByLabelText('Contraseña', { exact: true });

        await expect(field).toHaveAttribute('type', 'password');
        await userEvent.click(canvas.getByRole('button', { name: 'Mostrar contraseña' }));
        await expect(field).toHaveAttribute('type', 'text');
    },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: { label: 'Contraseña', placeholder: 'Mínimo 12 caracteres', fieldSize: 'lg' },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByLabelText('Contraseña', { selector: 'input' })).toHaveAttribute(
            'type',
            'password',
        );

        await userEvent.click(canvas.getByRole('button', { name: 'Mostrar contraseña' }));
        await expect(canvas.getByRole('button', { name: 'Ocultar contraseña' })).toBeVisible();

        await expect(canvas.getByLabelText('Contraseña', { selector: 'input' })).toHaveAttribute(
            'type',
            'text',
        );
    },
}`,...h.parameters?.docs?.source},description:{story:`Large size: the show button is an eye icon; its name says what it will do.`,...h.parameters?.docs?.description}}}})))()}_();export{l as Default,f as Disabled,h as LargeWithIconToggle,p as PasswordVisible,m as ToggleVisibility,u as WithError,d as WithHint,g as __namedExportsOrder,c as default};