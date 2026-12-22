import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./CodeInput-Cv1jGrKN.js";var o,s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),o=r(),i(),t(),{expect:s,fn:c,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Molecules/CodeInput`,component:a,tags:[`autodocs`],args:{name:`code`,label:`Código de 6 dígitos`,onChange:c(),onComplete:c()},decorators:[e=>(0,o.jsx)(`div`,{style:{maxWidth:420},children:(0,o.jsx)(e,{})})]},f={play:async({args:e,canvasElement:t})=>{let n=u(t);await s(n.getByRole(`group`,{name:`Código de 6 dígitos`})).toBeVisible(),await l.click(n.getByLabelText(`Dígito 1 de 6`)),await l.keyboard(`482913`),await s(e.onComplete).toHaveBeenCalledWith(`482913`),await s(t.querySelector(`input[name="code"]`)).toHaveValue(`482913`),await l.keyboard(`{Backspace}{Backspace}`),await s(n.getByLabelText(`Dígito 5 de 6`)).toHaveFocus()}},p={play:async({args:e,canvasElement:t})=>{let n=u(t);await l.click(n.getByLabelText(`Dígito 1 de 6`)),await l.paste(`Tu código es 120 934`),await s(e.onComplete).toHaveBeenCalledWith(`120934`),await s(n.getByLabelText(`Dígito 6 de 6`)).toHaveValue(`4`)}},m={args:{error:`El código no es correcto. Te quedan 4 intentos.`},play:async({canvasElement:e})=>{let t=u(e);await s(t.getByRole(`alert`)).toHaveTextContent(`Te quedan 4 intentos.`),await s(t.getByLabelText(`Dígito 1 de 6`)).toHaveAttribute(`aria-invalid`,`true`)}},h={args:{hint:`Vence en 10 minutos.`}},g={args:{disabled:!0}},_=[`Default`,`Paste`,`WithError`,`WithHint`,`Disabled`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    play: async ({ args, canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('group', { name: 'Código de 6 dígitos' })).toBeVisible();
        await userEvent.click(canvas.getByLabelText('Dígito 1 de 6'));
        await userEvent.keyboard('482913');
        await expect(args.onComplete).toHaveBeenCalledWith('482913');
        await expect(canvasElement.querySelector('input[name="code"]')).toHaveValue('482913');
        // Deleting with the Backspace key goes back to the previous box.
        await userEvent.keyboard('{Backspace}{Backspace}');
        await expect(canvas.getByLabelText('Dígito 5 de 6')).toHaveFocus();
    },
}`,...f.parameters?.docs?.source},description:{story:"Six boxes that advance on their own; the full code goes in a hidden field with the `name`.",...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    play: async ({ args, canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByLabelText('Dígito 1 de 6'));
        await userEvent.paste('Tu código es 120 934');
        await expect(args.onComplete).toHaveBeenCalledWith('120934');
        await expect(canvas.getByLabelText('Dígito 6 de 6')).toHaveValue('4');
    },
}`,...p.parameters?.docs?.source},description:{story:`Pasting the whole code spreads it across the boxes.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    args: { error: 'El código no es correcto. Te quedan 4 intentos.' },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('alert')).toHaveTextContent('Te quedan 4 intentos.');

        await expect(canvas.getByLabelText('Dígito 1 de 6')).toHaveAttribute(
            'aria-invalid',
            'true',
        );
    },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ args: { hint: 'Vence en 10 minutos.' } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { disabled: true } }`,...g.parameters?.docs?.source}}}})))()}v();export{f as Default,g as Disabled,p as Paste,m as WithError,h as WithHint,_ as __namedExportsOrder,d as default};