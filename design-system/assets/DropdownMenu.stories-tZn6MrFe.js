import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{t as i}from"./Avatar-Bq14wvh9.js";import{t as a}from"./Caption-DZavU1IP.js";import{t as o}from"./Avatar-DaonLiMX.js";import{t as s}from"./Text-z5p241Lp.js";import{t as c}from"./Caption-nBj8RyZp.js";import{t as l}from"./Text-BwZFn6zg.js";import{n as u,t as d}from"./DropdownMenu-BERZ-w_K.js";var f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{n(),f=r(),o(),c(),l(),u(),t(),{expect:p,fn:m,userEvent:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Molecules/DropdownMenu`,component:d,tags:[`autodocs`],args:{label:`Cuenta`,onSelect:()=>void 0,items:[],trigger:(0,f.jsx)(i,{name:`Ana Pérez`})},decorators:[e=>(0,f.jsx)(`div`,{style:{minHeight:240,display:`flex`,justifyContent:`center`},children:(0,f.jsx)(e,{})})]},v=[{id:`profile`,label:`Mi perfil`,icon:`user`},{id:`settings`,label:`Ajustes`,icon:`settings`},{id:`out`,label:`Cerrar sesión`,icon:`log-out`,tone:`danger`}],y={args:{items:v}},b={args:{items:[...v.slice(0,2),{id:`x`,label:`No disponible`,disabled:!0}]}},x={args:{align:`start`,items:v}},S={args:{items:v,onSelect:m()},play:async({canvasElement:e,args:t})=>{let n=g(e);await h.click(n.getByRole(`button`,{name:`Cuenta`})),await h.click(await n.findByRole(`menuitem`,{name:`Ajustes`})),await p(t.onSelect).toHaveBeenCalledWith(`settings`),await p(n.queryByRole(`menu`)).toBeNull()}},C={args:{items:v},play:async({canvasElement:e})=>{let t=g(e);await h.click(t.getByRole(`button`,{name:`Cuenta`})),await t.findByRole(`menu`),await h.keyboard(`{Escape}`),await p(t.queryByRole(`menu`)).toBeNull(),await p(t.getByRole(`button`,{name:`Cuenta`})).toHaveFocus()}},w={args:{header:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(s,{weight:`bold`,children:`Ana Pérez`}),(0,f.jsx)(a,{children:`Administradora`})]}),items:[{id:`profile`,label:`Mi perfil`,icon:`user`,href:`#perfil`},...v.slice(1)]},play:async({canvasElement:e})=>{let t=g(e);await h.click(t.getByRole(`button`,{name:`Cuenta`})),await p(await t.findByRole(`menuitem`,{name:`Mi perfil`})).toHaveAttribute(`href`,`#perfil`),await p(t.getByText(`Ana Pérez`)).toBeVisible()}},T=[`Default`,`WithDisabled`,`AlignStart`,`OpensAndSelects`,`ClosesWithEscape`,`WithHeaderAndLink`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ args: { items } }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    args: { items: [...items.slice(0, 2), { id: 'x', label: 'No disponible', disabled: true }] },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ args: { align: 'start', items } }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    args: { items, onSelect: fn() },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Cuenta' }));
        await userEvent.click(await canvas.findByRole('menuitem', { name: 'Ajustes' }));
        await expect(args.onSelect).toHaveBeenCalledWith('settings');
        await expect(canvas.queryByRole('menu')).toBeNull();
    },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
    args: { items },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Cuenta' }));
        await canvas.findByRole('menu');
        await userEvent.keyboard('{Escape}');
        await expect(canvas.queryByRole('menu')).toBeNull();
        await expect(canvas.getByRole('button', { name: 'Cuenta' })).toHaveFocus();
    },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
    args: {
        header: (
            <>
                <Text weight="bold">Ana Pérez</Text>
                <Caption>Administradora</Caption>
            </>
        ),
        items: [
            { id: 'profile', label: 'Mi perfil', icon: 'user', href: '#perfil' },
            ...items.slice(1),
        ],
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Cuenta' }));

        await expect(await canvas.findByRole('menuitem', { name: 'Mi perfil' })).toHaveAttribute(
            'href',
            '#perfil',
        );

        await expect(canvas.getByText('Ana Pérez')).toBeVisible();
    },
}`,...w.parameters?.docs?.source}}}})))()}E();export{x as AlignStart,C as ClosesWithEscape,y as Default,S as OpensAndSelects,b as WithDisabled,w as WithHeaderAndLink,T as __namedExportsOrder,_ as default};