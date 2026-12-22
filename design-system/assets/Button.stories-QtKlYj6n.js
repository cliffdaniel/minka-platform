import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./Button-CLDUPR7k.js";var o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{n(),o=r(),i(),t(),{expect:s,fn:c,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Atoms/Button`,component:a,tags:[`autodocs`],parameters:{docs:{usage:{when:[`To start an action on the page: submit a form, open a dialog, save or publish.`,"With `href`, for a call to action that navigates and must look like a button (the home's «Ver eventos»)."],whenNot:["To go to another page inside a paragraph or a list: use `Link`.","To filter or toggle a value: use `Chip` or a segmented control.","For an icon with no visible text: use `IconButton`, which requires an accessible name."],do:[`Write the label as a verb with its object: «Publicar evento», «Guardar cambios».`,"Keep one `primary` (or `brand`) button per view; the rest are `secondary`, `outline` or `ghost`.","Use `danger` for actions that delete or cannot be undone, and confirm them in a `Dialog`.","Set `loading` while the action runs: it shows a spinner and blocks a second press."],dont:[`Don’t put two primary buttons side by side.`,`Don’t disable a submit button to signal invalid fields: let it submit and show the errors.`,`Don’t write generic labels such as «Aceptar» or «Clic aquí».`],accessibility:["It renders a native `<button>` (or `<a>` with `href`), so Enter and Space work and it is announced as a button or link.","The visible label is its accessible name; an `aria-label` must start with that same text (WCAG 2.5.3).","`loading` disables the button, sets `aria-busy` and keeps the label for screen readers.","`md` and `lg` are at least 48 px high (`layout.target-size`); `sm` is 40 px, still above the 24 px minimum of WCAG 2.5.8."]}}},args:{label:`Publicar evento`,onClick:c()},argTypes:{variant:{control:`select`,options:[`primary`,`brand`,`secondary`,`outline`,`ghost`,`danger`]},size:{control:`select`,options:[`sm`,`md`,`lg`]}}},f={},p={args:{variant:`brand`,label:`Buscar`}},m={args:{variant:`secondary`}},h={args:{variant:`outline`}},g={args:{variant:`ghost`}},_={args:{variant:`danger`,label:`Eliminar evento`}},v={args:{leadingIcon:`plus`,label:`Nuevo evento`}},y={args:{loading:!0,label:`Guardando`}},b={args:{disabled:!0}},x={args:{fullWidth:!0},parameters:{layout:`padded`}},S={render:e=>(0,o.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,o.jsx)(a,{...e,size:`sm`,label:`Pequeño`}),(0,o.jsx)(a,{...e,size:`md`,label:`Mediano`}),(0,o.jsx)(a,{...e,size:`lg`,label:`Grande`})]})},C={render:e=>(0,o.jsx)(`div`,{className:`grid gap-3`,children:[`primary`,`brand`,`secondary`,`outline`,`ghost`,`danger`].map(t=>(0,o.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,o.jsx)(a,{...e,variant:t,label:t}),(0,o.jsx)(a,{...e,variant:t,label:`Con ícono`,leadingIcon:`check`}),(0,o.jsx)(a,{...e,variant:t,label:`Cargando`,loading:!0}),(0,o.jsx)(a,{...e,variant:t,label:`Deshabilitado`,disabled:!0})]},t))})},w={play:async({canvasElement:e,args:t})=>{await l.click(u(e).getByRole(`button`,{name:`Publicar evento`})),await s(t.onClick).toHaveBeenCalledTimes(1)}},T={args:{label:`Ver detalle`,href:`#detalle`,variant:`outline`},play:async({canvasElement:e})=>{await s(u(e).getByRole(`link`,{name:`Ver detalle`})).toHaveAttribute(`href`,`#detalle`)}},E={args:{label:`Nuevo`,leadingIcon:`plus`,compact:`mobile`},globals:{viewport:{value:`compact`,isRotated:!1}},play:async({canvasElement:e})=>{await s(u(e).getByRole(`button`,{name:`Nuevo`})).toBeVisible()}},D={args:{trailingIcon:`arrow-right`,label:`Ingresar`,size:`lg`,fullWidth:!0},parameters:{layout:`padded`}},O=[`Primary`,`Brand`,`Secondary`,`Outline`,`Ghost`,`Danger`,`WithIcon`,`Loading`,`Disabled`,`FullWidth`,`Sizes`,`AllVariants`,`Click`,`AsLink`,`CompactOnMobile`,`WithTrailingIcon`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source},description:{story:`Design System v1: ink for the main action of an area.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ args: { variant: 'brand', label: 'Buscar' } }`,...p.parameters?.docs?.source},description:{story:`Runkay green for the action of a search bar or a form.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ args: { variant: 'secondary' } }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ args: { variant: 'outline' } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { variant: 'ghost' } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ args: { variant: 'danger', label: 'Eliminar evento' } }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ args: { leadingIcon: 'plus', label: 'Nuevo evento' } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ args: { loading: true, label: 'Guardando' } }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ args: { disabled: true } }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ args: { fullWidth: true }, parameters: { layout: 'padded' } }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    render: (args) => (
        <div className="flex flex-wrap items-center gap-3">
            <Button {...args} size="sm" label="Pequeño" />
            <Button {...args} size="md" label="Mediano" />
            <Button {...args} size="lg" label="Grande" />
        </div>
    ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
    render: (args) => (
        <div className="grid gap-3">
            {(['primary', 'brand', 'secondary', 'outline', 'ghost', 'danger'] as const).map(
                (variant) => (
                    <div key={variant} className="flex flex-wrap items-center gap-3">
                        <Button {...args} variant={variant} label={variant} />
                        <Button {...args} variant={variant} label="Con ícono" leadingIcon="check" />
                        <Button {...args} variant={variant} label="Cargando" loading />
                        <Button {...args} variant={variant} label="Deshabilitado" disabled />
                    </div>
                ),
            )}
        </div>
    ),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement, args }) => {
        await userEvent.click(
            within(canvasElement).getByRole('button', { name: 'Publicar evento' }),
        );

        await expect(args.onClick).toHaveBeenCalledTimes(1);
    },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
    args: { label: 'Ver detalle', href: '#detalle', variant: 'outline' },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('link', { name: 'Ver detalle' }),
        ).toHaveAttribute('href', '#detalle');
    },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
    args: { label: 'Nuevo', leadingIcon: 'plus', compact: 'mobile' },
    globals: { viewport: { value: 'compact', isRotated: false } },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByRole('button', { name: 'Nuevo' })).toBeVisible();
    },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
    args: { trailingIcon: 'arrow-right', label: 'Ingresar', size: 'lg', fullWidth: true },
    parameters: { layout: 'padded' },
}`,...D.parameters?.docs?.source},description:{story:`With a trailing arrow, like «Ingresar» and «Crear cuenta» on the sign-in screen.`,...D.parameters?.docs?.description}}}})))()}k();export{C as AllVariants,T as AsLink,p as Brand,w as Click,E as CompactOnMobile,_ as Danger,b as Disabled,x as FullWidth,g as Ghost,y as Loading,h as Outline,f as Primary,m as Secondary,S as Sizes,v as WithIcon,D as WithTrailingIcon,O as __namedExportsOrder,d as default};