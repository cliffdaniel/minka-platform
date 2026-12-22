import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./react-Cdudld29.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";var a,o,s,c;function l(){return(l=e((()=>{a=i(),o=r(),s=new Map([[`ArrowRight`,1],[`ArrowLeft`,-1]]),c=({label:e,tabs:t,value:n,onChange:r})=>{let i=(0,o.useId)(),c=(e,n)=>{let a=s.get(e.key)??0;if(!a)return;e.preventDefault();let o=t[(n+a+t.length)%t.length];r(o.id),document.getElementById(`${i}-tab-${o.id}`)?.focus()};return(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`div`,{role:`tablist`,"aria-label":e,className:`ds-tablist`,children:t.map((e,t)=>(0,a.jsx)(`button`,{id:`${i}-tab-${e.id}`,type:`button`,role:`tab`,"aria-selected":e.id===n,"aria-controls":`${i}-panel-${e.id}`,tabIndex:e.id===n?0:-1,className:`ds-tab`,onClick:()=>{r(e.id)},onKeyDown:e=>{c(e,t)},children:e.label},e.id))}),t.map(e=>(0,a.jsx)(`div`,{role:`tabpanel`,id:`${i}-panel-${e.id}`,"aria-labelledby":`${i}-tab-${e.id}`,hidden:e.id!==n,className:`ds-tabpanel`,children:e.panel},e.id))]})}})))()}var u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),u=i(),d=r(),l(),t(),{expect:f,userEvent:p,within:m}=__STORYBOOK_MODULE_TEST__,h={title:`Molecules/Tabs`,component:c,tags:[`autodocs`],args:{label:`Eventos`,value:`next`,onChange:()=>void 0,tabs:[{id:`next`,label:`Próximos`,panel:`Eventos que aún no empiezan.`},{id:`past`,label:`Pasados`,panel:`Eventos que ya terminaron.`},{id:`draft`,label:`Borradores`,panel:`Eventos sin publicar.`}]}},g=({value:e,...t})=>{let[n,r]=(0,d.useState)(e);return(0,u.jsx)(c,{...t,value:n,onChange:r})},_={render:e=>(0,u.jsx)(g,{...e})},v={args:{value:`past`},render:e=>(0,u.jsx)(g,{...e})},y={render:e=>(0,u.jsx)(g,{...e}),play:async({canvasElement:e})=>{let t=m(e);t.getByRole(`tab`,{name:`Próximos`}).focus(),await p.keyboard(`{ArrowRight}`),await f(t.getByRole(`tab`,{name:`Pasados`})).toHaveAttribute(`aria-selected`,`true`),await f(t.getByRole(`tabpanel`)).toHaveTextContent(`Eventos que ya terminaron.`)}},b=[`Default`,`SecondSelected`,`Keyboard`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ render: (args) => <Demo {...args} /> }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    args: { value: 'past' },
    render: (args) => <Demo {...args} />,
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    render: (args) => <Demo {...args} />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        canvas.getByRole('tab', { name: 'Próximos' }).focus();
        await userEvent.keyboard('{ArrowRight}');

        await expect(canvas.getByRole('tab', { name: 'Pasados' })).toHaveAttribute(
            'aria-selected',
            'true',
        );

        await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Eventos que ya terminaron.');
    },
}`,...y.parameters?.docs?.source}}}})))()}x();export{_ as Default,y as Keyboard,v as SecondSelected,b as __namedExportsOrder,h as default};