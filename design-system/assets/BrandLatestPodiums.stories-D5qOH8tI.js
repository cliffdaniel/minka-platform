import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{f as r,p as i}from"./podiums-CmH5enKL.js";import{n as a,t as o}from"./BrandLatestPodiums-M3tPHxMd.js";var s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i(),a(),t(),{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,l={title:`Product/BrandLatestPodiums`,component:o,args:{brandName:`Serie Ficticia`,events:r},parameters:{docs:{description:{component:`«Últimos podios» on the brand page: the general podiums of its latest events, without photos.`}},nextjs:{appDirectory:!0}}},u={play:async({canvasElement:e})=>{let t=c(e);await s(t.getByRole(`heading`,{name:`Últimos podios`})).toBeVisible(),await s(t.queryByRole(`img`,{name:/con marca de agua/})).toBeNull()}},d={args:{events:[]},play:async({canvasElement:e})=>{await s(c(e).queryByRole(`heading`,{name:`Últimos podios`})).toBeNull()}},f={globals:{viewport:{value:`compact`,isRotated:!1}}},p=[`Default`,`Empty`,`Mobile`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('heading', { name: 'Últimos podios' })).toBeVisible();
        await expect(canvas.queryByRole('img', { name: /con marca de agua/ })).toBeNull();
    },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    args: { events: [] },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).queryByRole('heading', { name: 'Últimos podios' }),
        ).toBeNull();
    },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{ globals: { viewport: { value: 'compact', isRotated: false } } }`,...f.parameters?.docs?.source}}}})))()}m();export{u as Default,d as Empty,f as Mobile,p as __namedExportsOrder,l as default};