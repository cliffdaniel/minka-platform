import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./IconButton-BuJNx6J_.js";var o,s,c,l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),o=r(),i(),t(),{expect:s,fn:c,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Atoms/IconButton`,component:a,tags:[`autodocs`],args:{icon:`menu`,label:`Abrir menú`}},f={args:{icon:`menu`,label:`Abrir menú`}},p={args:{icon:`edit`,label:`Editar`,variant:`soft`}},m={args:{icon:`plus`,label:`Agregar`,variant:`solid`}},h={args:{icon:`close`,label:`Cerrar`,size:`sm`}},g={args:{icon:`trash`,label:`Eliminar`,disabled:!0}},_={render:()=>(0,o.jsx)(`div`,{className:`flex gap-2`,children:[`menu`,`search`,`bell`,`settings`,`more`].map(e=>(0,o.jsx)(a,{icon:e,label:e,variant:`soft`},e))})},v={args:{icon:`plus`,label:`Agregar`,onClick:c()},play:async({canvasElement:e,args:t})=>{await l.click(u(e).getByRole(`button`,{name:`Agregar`})),await s(t.onClick).toHaveBeenCalled()}},y={args:{icon:`chevron-left`,label:`Volver`,variant:`soft`,href:`#`}},b=[`Ghost`,`Soft`,`Solid`,`Small`,`Disabled`,`AllIcons`,`Click`,`AsLink`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{ args: { icon: 'menu', label: 'Abrir menú' } }`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ args: { icon: 'edit', label: 'Editar', variant: 'soft' } }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ args: { icon: 'plus', label: 'Agregar', variant: 'solid' } }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ args: { icon: 'close', label: 'Cerrar', size: 'sm' } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { icon: 'trash', label: 'Eliminar', disabled: true } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex gap-2">
            {(['menu', 'search', 'bell', 'settings', 'more'] as const).map((icon) => (
                <IconButton key={icon} icon={icon} label={icon} variant="soft" />
            ))}
        </div>
    ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    args: { icon: 'plus', label: 'Agregar', onClick: fn() },
    play: async ({ canvasElement, args }) => {
        await userEvent.click(within(canvasElement).getByRole('button', { name: 'Agregar' }));
        await expect(args.onClick).toHaveBeenCalled();
    },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    args: { icon: 'chevron-left', label: 'Volver', variant: 'soft', href: '#' },
}`,...y.parameters?.docs?.source}}}})))()}x();export{_ as AllIcons,y as AsLink,v as Click,g as Disabled,f as Ghost,h as Small,p as Soft,m as Solid,b as __namedExportsOrder,d as default};