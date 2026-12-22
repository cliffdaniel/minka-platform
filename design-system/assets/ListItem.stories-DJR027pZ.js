import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{t as i}from"./Avatar-Bq14wvh9.js";import{t as a}from"./Badge-CStOsaAN.js";import{t as o}from"./Badge-C7gOdhok.js";import{t as s}from"./Avatar-DaonLiMX.js";import{n as c,t as l}from"./ListItem-0_L3J3mG.js";var u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),u=r(),s(),o(),c(),t(),{expect:d,fn:f,userEvent:p,within:m}=__STORYBOOK_MODULE_TEST__,h={title:`Atoms/ListItem`,component:l,tags:[`autodocs`],args:{children:`Backyard del Misti`}},g={args:{children:`Backyard del Misti`}},_={args:{leading:(0,u.jsx)(i,{name:`Backyard del Misti`}),trailing:(0,u.jsx)(a,{tone:`success`,children:`Publicado`}),children:`Backyard del Misti`}},v={args:{selected:!0,onClick:()=>void 0,children:`Trail de Chiguata`}},y={args:{children:`Trail de Chiguata`,onClick:f()},play:async({canvasElement:e,args:t})=>{await p.click(m(e).getByRole(`button`,{name:`Trail de Chiguata`})),await d(t.onClick).toHaveBeenCalled()}},b=[`Default`,`WithParts`,`Selected`,`Interactive`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { children: 'Backyard del Misti' } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: {
        leading: <Avatar name="Backyard del Misti" />,
        trailing: <Badge tone="success">Publicado</Badge>,
        children: 'Backyard del Misti',
    },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    args: { selected: true, onClick: () => undefined, children: 'Trail de Chiguata' },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    args: { children: 'Trail de Chiguata', onClick: fn() },
    play: async ({ canvasElement, args }) => {
        await userEvent.click(
            within(canvasElement).getByRole('button', { name: 'Trail de Chiguata' }),
        );

        await expect(args.onClick).toHaveBeenCalled();
    },
}`,...y.parameters?.docs?.source}}}})))()}x();export{g as Default,y as Interactive,v as Selected,_ as WithParts,b as __namedExportsOrder,h as default};