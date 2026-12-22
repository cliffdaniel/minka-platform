import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{h as i,m as a,n as o,u as s}from"./demo-CiShVsz7.js";import{i as c,n as l,r as u,t as d}from"./AuthUpcomingEvent-CDK4HwBg.js";var f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),f=r(),s(),u(),t(),{expect:p,within:m}=__STORYBOOK_MODULE_TEST__,h={title:`Product/AuthUpcomingEvent`,component:d,tags:[`autodocs`],args:{event:o},parameters:{docs:{description:{component:`The next-event card over the photo of the sign-in panel (when signing in).`}},nextjs:{appDirectory:!0}},decorators:[e=>(0,f.jsx)(`div`,{style:{maxWidth:420,padding:`var(--runkay-space-6)`,background:`var(--runkay-color-surface-subtle)`},children:(0,f.jsx)(e,{})})]},g={play:async({canvasElement:e})=>{let t=m(e);await p(t.getByRole(`link`,{name:`Backyard del Misti`})).toHaveAttribute(`href`,`/eventos/runkay-backyard`),await p(t.getByText(l(o))).toBeVisible(),await p(t.getByText(/Arequipa/)).toBeVisible()}},_={args:{event:c(i,a)}},v=[`Default`,`NextOfCatalog`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('link', { name: 'Backyard del Misti' })).toHaveAttribute(
            'href',
            '/eventos/runkay-backyard',
        );

        await expect(canvas.getByText(eventKicker(backyard))).toBeVisible();
        await expect(canvas.getByText(/Arequipa/)).toBeVisible();
    },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: { event: nextUpcomingEvent(publicEvents, previewTime) },
}`,..._.parameters?.docs?.source},description:{story:`The nearest of the public events that have not started yet.`,..._.parameters?.docs?.description}}}})))()}y();export{g as Default,_ as NextOfCatalog,v as __namedExportsOrder,h as default};