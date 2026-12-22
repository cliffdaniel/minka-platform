import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./react-Cdudld29.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{n as a,t as o}from"./Select-Dn7onvY6.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),s=i(),c=r(),a(),t(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Atoms/Select`,component:o,tags:[`autodocs`]},p=[{value:`running`,label:`Running`},{value:`trail`,label:`Trail`},{value:`cycling`,label:`Ciclismo`},{value:`swimming`,label:`Natación`,disabled:!0}],m={args:{"aria-label":`Disciplina`,options:p,defaultValue:`running`}},h={args:{"aria-label":`Disciplina`,options:p,placeholder:`Elige una disciplina`,defaultValue:``}},g={args:{"aria-label":`Disciplina`,options:p,invalid:!0,placeholder:`Elige una disciplina`,defaultValue:``}},_={args:{"aria-label":`Disciplina`,options:p,disabled:!0,defaultValue:`trail`}},v={args:{"aria-label":`Disciplina`,options:p,defaultValue:`running`},play:async({canvasElement:e})=>{let t=d(e),n=t.getByRole(`combobox`,{name:`Disciplina`});await u.click(n),await l(t.getByRole(`listbox`)).toBeVisible(),await u.click(t.getByRole(`option`,{name:`Trail`})),await l(n).toHaveTextContent(`Trail`),await l(n).toHaveAttribute(`aria-expanded`,`false`)}},y={args:{"aria-label":`Disciplina`,options:p,defaultValue:`running`},play:async({canvasElement:e})=>{let t=d(e).getByRole(`combobox`,{name:`Disciplina`});t.focus(),await u.keyboard(`{ArrowDown}`),await l(t).toHaveAttribute(`aria-expanded`,`true`),await u.keyboard(`{ArrowDown}{ArrowDown}{ArrowDown}{Enter}`),await l(t).toHaveTextContent(`Ciclismo`),await u.keyboard(`{ArrowDown}{ArrowUp}{Escape}`),await l(t).toHaveTextContent(`Ciclismo`),await l(t).toHaveAttribute(`aria-expanded`,`false`)}},b=()=>{let[e,t]=(0,c.useState)(`running`);return(0,s.jsxs)(`form`,{children:[(0,s.jsx)(o,{"aria-label":`Disciplina`,name:`discipline`,options:p,defaultValue:e}),(0,s.jsx)(`button`,{type:`button`,onClick:()=>{t(`cycling`)},children:`Cambiar a ciclismo`})]})},x={args:{options:p},render:()=>(0,s.jsx)(b,{}),play:async({canvasElement:e})=>{let t=d(e);await u.click(t.getByRole(`button`,{name:`Cambiar a ciclismo`})),await l(t.getByRole(`combobox`,{name:`Disciplina`})).toHaveTextContent(`Ciclismo`),await l(e.querySelector(`select[name="discipline"]`)).toHaveValue(`cycling`)}},S=[`Default`,`WithPlaceholder`,`Invalid`,`Disabled`,`Choose`,`ChooseWithKeyboard`,`FollowsDefaultValue`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    args: { 'aria-label': 'Disciplina', options, defaultValue: 'running' },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: {
        'aria-label': 'Disciplina',
        options,
        placeholder: 'Elige una disciplina',
        defaultValue: '',
    },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: {
        'aria-label': 'Disciplina',
        options,
        invalid: true,
        placeholder: 'Elige una disciplina',
        defaultValue: '',
    },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: { 'aria-label': 'Disciplina', options, disabled: true, defaultValue: 'trail' },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    args: { 'aria-label': 'Disciplina', options, defaultValue: 'running' },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const select = canvas.getByRole('combobox', { name: 'Disciplina' });

        await userEvent.click(select);
        await expect(canvas.getByRole('listbox')).toBeVisible();
        await userEvent.click(canvas.getByRole('option', { name: 'Trail' }));
        await expect(select).toHaveTextContent('Trail');
        await expect(select).toHaveAttribute('aria-expanded', 'false');
    },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    args: { 'aria-label': 'Disciplina', options, defaultValue: 'running' },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const select = canvas.getByRole('combobox', { name: 'Disciplina' });

        select.focus();
        await userEvent.keyboard('{ArrowDown}');
        await expect(select).toHaveAttribute('aria-expanded', 'true');
        await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}{Enter}');
        await expect(select).toHaveTextContent('Ciclismo');
        await userEvent.keyboard('{ArrowDown}{ArrowUp}{Escape}');
        await expect(select).toHaveTextContent('Ciclismo');
        await expect(select).toHaveAttribute('aria-expanded', 'false');
    },
}`,...y.parameters?.docs?.source},description:{story:`With the keyboard: ↓ opens on the chosen option, skips the disabled one, Enter chooses and
Escape closes without changing.`,...y.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
    args: { options },
    render: () => <FollowsDefault />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Cambiar a ciclismo' }));

        await expect(canvas.getByRole('combobox', { name: 'Disciplina' })).toHaveTextContent(
            'Ciclismo',
        );

        await expect(canvasElement.querySelector('select[name="discipline"]')).toHaveValue(
            'cycling',
        );
    },
}`,...x.parameters?.docs?.source},description:{story:"With no external control: when another `defaultValue` arrives while the component is mounted,\nthe button and the submitted value follow it.",...x.parameters?.docs?.description}}}})))()}C();export{v as Choose,y as ChooseWithKeyboard,m as Default,_ as Disabled,x as FollowsDefaultValue,g as Invalid,h as WithPlaceholder,S as __namedExportsOrder,f as default};