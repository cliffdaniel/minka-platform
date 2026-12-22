import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{i,n as a,r as o,t as s}from"./AccountPreview-D5mTJQ_e.js";var c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),c=r(),a(),i(),t(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Product/AccountMenu`,component:s,args:{role:`organizer`},parameters:{nextjs:{appDirectory:!0}},decorators:[e=>(0,c.jsx)(`div`,{style:{display:`flex`,minHeight:260,justifyContent:`flex-end`},children:(0,c.jsx)(e,{})})]},p={},m={args:{role:`athlete`}},h={args:{role:`super_admin`}},g={render:()=>(0,c.jsx)(o,{name:`Lucía Rivera`,role:`Organizador`,onSignOut:()=>void 0,error:`No pudimos cerrar la sesión. Intenta otra vez.`})},_={play:async({canvasElement:e})=>{let t=d(e),n=t.getByLabelText(`Menú de la cuenta`);await u.click(n),await l(await t.findByRole(`menuitem`,{name:`Perfil del organizador`})).toBeVisible(),await u.keyboard(`{Escape}`),await l(n).toHaveFocus(),await l(t.queryByRole(`menuitem`,{name:`Perfil del organizador`})).toBeNull()}},v={args:{role:`athlete`},play:async({canvasElement:e})=>{let t=d(e);await u.click(t.getByLabelText(`Menú de la cuenta`)),await u.click(await t.findByRole(`menuitem`,{name:`Cerrar sesión`})),await l(await t.findByRole(`status`)).toHaveTextContent(`Sesión de demostración cerrada.`)}},y=[`Organizer`,`Athlete`,`Administrator`,`SignOutError`,`KeyboardDismissal`,`SignsOut`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ args: { role: 'athlete' } }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ args: { role: 'super_admin' } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    render: () => (
        <AccountMenu
            name="Lucía Rivera"
            // eslint-disable-next-line jsx-a11y/aria-role -- \`role\` is AccountMenu's account role label, not an ARIA role.
            role="Organizador"
            onSignOut={() => undefined}
            error="No pudimos cerrar la sesión. Intenta otra vez."
        />
    ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const trigger = canvas.getByLabelText('Menú de la cuenta');

        await userEvent.click(trigger);

        await expect(
            await canvas.findByRole('menuitem', { name: 'Perfil del organizador' }),
        ).toBeVisible();

        await userEvent.keyboard('{Escape}');
        await expect(trigger).toHaveFocus();
        await expect(canvas.queryByRole('menuitem', { name: 'Perfil del organizador' })).toBeNull();
    },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    args: { role: 'athlete' },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByLabelText('Menú de la cuenta'));
        await userEvent.click(await canvas.findByRole('menuitem', { name: 'Cerrar sesión' }));

        await expect(await canvas.findByRole('status')).toHaveTextContent(
            'Sesión de demostración cerrada.',
        );
    },
}`,...v.parameters?.docs?.source}}}})))()}b();export{h as Administrator,m as Athlete,_ as KeyboardDismissal,p as Organizer,g as SignOutError,v as SignsOut,y as __namedExportsOrder,f as default};