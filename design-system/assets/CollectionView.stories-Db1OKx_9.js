import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./CollectionView-CFliW8tN.js";var o,s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),o=r(),i(),t(),{expect:s,fn:c,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,d=e=>(0,o.jsx)(a,{...e}),f={title:`Organisms/CollectionView`,component:d,tags:[`autodocs`],args:{label:`Proyectos`,items:[{id:`1`,name:`Proyecto Alfa`},{id:`2`,name:`Proyecto Beta`},{id:`3`,name:`Proyecto Gamma`}],itemKey:e=>e.id,renderItem:e=>(0,o.jsx)(`div`,{className:`ds-surface`,style:{padding:16,borderRadius:`var(--runkay-radius-sm)`},children:e.name})}},p={},m={args:{layout:`grid`}},h={args:{loading:!0}},g={args:{items:[],emptyTitle:`Aún no hay proyectos`,emptyDescription:`Cuando crees uno aparecerá aquí.`}},_={args:{error:`Revisa tu conexión e inténtalo de nuevo.`,onRetry:c()},play:async({canvasElement:e,args:t})=>{await l.click(u(e).getByRole(`button`,{name:`Reintentar`})),await s(t.onRetry).toHaveBeenCalled()}},v=[`List`,`Grid`,`Loading`,`Empty`,`ErrorWithRetry`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ args: { layout: 'grid' } }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ args: { loading: true } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: {
        items: [],
        emptyTitle: 'Aún no hay proyectos',
        emptyDescription: 'Cuando crees uno aparecerá aquí.',
    },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: { error: 'Revisa tu conexión e inténtalo de nuevo.', onRetry: fn() },
    play: async ({ canvasElement, args }) => {
        await userEvent.click(within(canvasElement).getByRole('button', { name: 'Reintentar' }));
        await expect(args.onRetry).toHaveBeenCalled();
    },
}`,..._.parameters?.docs?.source}}}})))()}y();export{g as Empty,_ as ErrorWithRetry,m as Grid,p as List,h as Loading,v as __namedExportsOrder,f as default};