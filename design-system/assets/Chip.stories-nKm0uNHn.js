import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./react-Cdudld29.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{i as a,n as o,r as s}from"./public-query-DedLJX33.js";import{n as c,t as l}from"./Chip-CvTk_cw1.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{n(),u=i(),d=r(),o(),c(),t(),{expect:f,fn:p,userEvent:m,within:h}=__STORYBOOK_MODULE_TEST__,g={title:`Atoms/Chip`,component:l,tags:[`autodocs`],parameters:{docs:{usage:{when:['To filter a list or pick one of a few options that apply at once (`variant="filter"`).',"To show a value the user added and can remove, with `onRemove`.","As a small link to a category or tag, with `href`."],whenNot:["For a single main action: use `Button`.","For a read-only status: use `Badge`.",`For more than about eight options: use a select or a combo box.`],do:[`Keep labels short and parallel: «5K», «10K», «21K».`,"Show the selected state with `selected`; it changes both the fill and `aria-pressed`.","Give `removeLabel` a verb («Quitar») so the remove button reads «Quitar 10K»."],dont:[`Don’t mix filter chips and link chips in the same row.`,`Don’t hide the selected state behind color only.`],accessibility:["The chip is a `<button>` with `aria-pressed` when it can be selected, so screen readers announce «pulsado».","The remove button is a separate button whose name joins `removeLabel` and the chip’s text.",'Use `as="span"` only for a decorative chip that does nothing.']}}},args:{children:`Running`}},_={args:{children:`Running`}},v={args:{children:`Trail`,selected:!0}},y={args:{children:`Arequipa`,onRemove:p()}},b={args:{children:`Ciclismo`,disabled:!0}},x={args:{children:`Ciudad: Todas`,variant:`filter`}},S={render:()=>(0,u.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--runkay-space-2)`},children:[(0,u.jsx)(l,{href:`?${s.discipline}=`,selected:!0,children:`Todos`}),(0,u.jsx)(l,{href:a({discipline:`running`}),children:`Running`}),(0,u.jsx)(l,{href:a({discipline:`cycling`}),children:`Ciclismo`}),(0,u.jsx)(l,{href:a({discipline:`triathlon`}),children:`Triatlón`})]}),play:async({canvasElement:e})=>{let t=h(e);await f(t.getByRole(`link`,{name:`Todos`})).toHaveAttribute(`aria-current`,`true`),await f(t.getByRole(`link`,{name:`Running`})).not.toHaveAttribute(`aria-current`)}},C=e=>{let[t,n]=(0,d.useState)(!1);return(0,u.jsx)(l,{...e,selected:t,onClick:()=>{n(!t)}})},w={args:{children:`Running`,selected:!1},render:e=>(0,u.jsx)(C,{...e}),play:async({canvasElement:e})=>{let t=h(e).getByRole(`button`,{name:`Running`});await m.click(t),await f(t).toHaveAttribute(`aria-pressed`,`true`)}},T={args:{children:`Arequipa`,onRemove:p()},play:async({canvasElement:e,args:t})=>{await m.click(h(e).getByRole(`button`,{name:`Quitar Arequipa`})),await f(t.onRemove).toHaveBeenCalled()}},E={render:()=>(0,u.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:[`Trail`,`Running`,`Ciclismo`].map(e=>(0,u.jsx)(l,{as:`span`,children:e},e))}),play:async({canvasElement:e})=>{await f(h(e).queryByRole(`button`)).toBeNull(),await f(h(e).getByText(`Trail`)).toHaveAttribute(`data-static`,`true`)}},D=[`Default`,`Selected`,`Removable`,`Disabled`,`Filter`,`AsLinks`,`Select`,`Remove`,`Static`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ args: { children: 'Running' } }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ args: { children: 'Trail', selected: true } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ args: { children: 'Arequipa', onRemove: fn() } }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ args: { children: 'Ciclismo', disabled: true } }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ args: { children: 'Ciudad: Todas', variant: 'filter' } }`,...x.parameters?.docs?.source},description:{story:`Filter (sm radius) for city or date.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--runkay-space-2)' }}>
            <Chip href={\`?\${publicQuery.discipline}=\`} selected>
                Todos
            </Chip>
            <Chip href={queryString({ discipline: 'running' })}>Running</Chip>
            <Chip href={queryString({ discipline: 'cycling' })}>Ciclismo</Chip>
            <Chip href={queryString({ discipline: 'triathlon' })}>Triatlón</Chip>
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('link', { name: 'Todos' })).toHaveAttribute(
            'aria-current',
            'true',
        );

        await expect(canvas.getByRole('link', { name: 'Running' })).not.toHaveAttribute(
            'aria-current',
        );
    },
}`,...S.parameters?.docs?.source},description:{story:"As a link: the active one is announced with `aria-current`.",...S.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
    args: { children: 'Running', selected: false },
    render: (args) => <SelectableChip {...args} />,
    play: async ({ canvasElement }) => {
        const chip = within(canvasElement).getByRole('button', { name: 'Running' });

        await userEvent.click(chip);
        await expect(chip).toHaveAttribute('aria-pressed', 'true');
    },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
    args: { children: 'Arequipa', onRemove: fn() },
    play: async ({ canvasElement, args }) => {
        await userEvent.click(
            within(canvasElement).getByRole('button', { name: 'Quitar Arequipa' }),
        );

        await expect(args.onRemove).toHaveBeenCalled();
    },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex flex-wrap gap-2">
            {['Trail', 'Running', 'Ciclismo'].map((sport) => (
                <Chip key={sport} as="span">
                    {sport}
                </Chip>
            ))}
        </div>
    ),
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).queryByRole('button')).toBeNull();

        await expect(within(canvasElement).getByText('Trail')).toHaveAttribute(
            'data-static',
            'true',
        );
    },
}`,...E.parameters?.docs?.source},description:{story:`Static label (no action), like the sports on the sign-in panel.`,...E.parameters?.docs?.description}}}})))()}O();export{S as AsLinks,_ as Default,b as Disabled,x as Filter,y as Removable,T as Remove,w as Select,v as Selected,E as Static,D as __namedExportsOrder,g as default};