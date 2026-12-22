import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{t as i}from"./Select-Dn7onvY6.js";import{t as a}from"./Textarea-mD5PAWsd.js";import{t as o}from"./Select-CD-svbMI.js";import{t as s}from"./Textarea-rBgV1O2y.js";import{n as c,t as l}from"./FormField-Bv20T82Y.js";var u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),u=r(),o(),s(),c(),t(),{expect:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Molecules/FormField`,component:l,tags:[`autodocs`],parameters:{docs:{usage:{when:["Around every form control that needs a visible label, help text or an error: `Input`, `Textarea`, `Select` and the date and time fields.",`When the field is required or optional and the label must say so.`],whenNot:["For a group of checkboxes or radios: use a `fieldset` with its legend.","For a search box with no visible label: use `SearchField`, which has its own accessible name."],do:[`Write the label as a noun: «Nombre del evento», «Fecha de inicio».`,"Use `helper` for a format or an example («Ej.: 10 de mayo de 2027»).","Write `error` as what to fix: «Escribe un correo con @», not «Campo inválido»."],dont:[`Don’t use the placeholder as the label.`,`Don’t show the error before the user leaves the field or submits the form.`,`Don’t mark every field optional: mark the exception.`],accessibility:["It ties the label to the control with `htmlFor`, and the help text and the error with `aria-describedby`.","An error sets `aria-invalid` (or the component’s `invalid`) so screen readers announce it.","`required` sets `aria-required` and shows the mark next to the label."]}}},args:{label:`Nombre del evento`,children:(0,u.jsx)(`input`,{})},decorators:[e=>(0,u.jsx)(`div`,{style:{maxWidth:360},children:(0,u.jsx)(e,{})})]},m=[{value:`running`,label:`Running`},{value:`trail`,label:`Trail`}],h={render:e=>(0,u.jsx)(l,{...e,children:(0,u.jsx)(`input`,{className:`ds-textarea`,style:{minHeight:48}})})},g={args:{helper:`Usa el nombre con el que te conoce tu comunidad.`},render:e=>(0,u.jsx)(l,{...e,children:(0,u.jsx)(`input`,{className:`ds-textarea`,style:{minHeight:48}})})},_={args:{error:`Completa este campo.`,required:!0},render:e=>(0,u.jsx)(l,{...e,children:(0,u.jsx)(`input`,{className:`ds-textarea`,style:{minHeight:48}})})},v={args:{label:`Descripción`,optional:!0},render:e=>(0,u.jsx)(l,{...e,children:(0,u.jsx)(a,{rows:3})})},y={args:{label:`Disciplina`},render:e=>(0,u.jsx)(l,{...e,children:(0,u.jsx)(i,{options:m,defaultValue:`running`})})},b={args:{error:`Completa este campo.`},render:e=>(0,u.jsx)(l,{...e,children:(0,u.jsx)(`input`,{className:`ds-textarea`,style:{minHeight:48}})}),play:async({canvasElement:e})=>{let t=f(e).getByLabelText(`Nombre del evento`);await d(t).toHaveAccessibleDescription(`Completa este campo.`),await d(t).toBeInvalid()}},x=[`WithInput`,`WithHelper`,`WithError`,`WithTextarea`,`WithSelect`,`LinksError`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    render: (args) => (
        <FormField {...args}>
            <input className="ds-textarea" style={{ minHeight: 48 }} />
        </FormField>
    ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: { helper: 'Usa el nombre con el que te conoce tu comunidad.' },
    render: (args) => (
        <FormField {...args}>
            <input className="ds-textarea" style={{ minHeight: 48 }} />
        </FormField>
    ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: { error: 'Completa este campo.', required: true },
    render: (args) => (
        <FormField {...args}>
            <input className="ds-textarea" style={{ minHeight: 48 }} />
        </FormField>
    ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    args: { label: 'Descripción', optional: true },
    render: (args) => (
        <FormField {...args}>
            <Textarea rows={3} />
        </FormField>
    ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    args: { label: 'Disciplina' },
    render: (args) => (
        <FormField {...args}>
            <Select options={options} defaultValue="running" />
        </FormField>
    ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    args: { error: 'Completa este campo.' },
    render: (args) => (
        <FormField {...args}>
            <input className="ds-textarea" style={{ minHeight: 48 }} />
        </FormField>
    ),
    play: async ({ canvasElement }) => {
        const field = within(canvasElement).getByLabelText('Nombre del evento');

        await expect(field).toHaveAccessibleDescription('Completa este campo.');
        await expect(field).toBeInvalid();
    },
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as LinksError,_ as WithError,g as WithHelper,h as WithInput,y as WithSelect,v as WithTextarea,x as __namedExportsOrder,p as default};