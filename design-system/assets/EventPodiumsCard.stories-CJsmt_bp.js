import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{_ as i,p as a,y as o}from"./podiums-CmH5enKL.js";import{n as s,t as c}from"./EventPodiumsCard-CwmMQkPJ.js";var l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),l=r(),a(),s(),t(),{expect:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Product/EventPodiumsCard`,component:c,args:{eventId:i,modalities:o.modalities},parameters:{docs:{description:{component:`The «Podios» card on the event page once the race is over: the winners, with a link to every podium.`}},nextjs:{appDirectory:!0}},decorators:[e=>(0,l.jsx)(`div`,{style:{maxWidth:360},children:(0,l.jsx)(e,{})})]},p={play:async({canvasElement:e})=>{await u(d(e).getByText(`Podios`)).toBeVisible()}},m={args:{modalities:[]},play:async({canvasElement:e})=>{await u(d(e).queryByText(`Podios`)).toBeNull()}},h=[`Default`,`Empty`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByText('Podios')).toBeVisible();
    },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    args: { modalities: [] },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).queryByText('Podios')).toBeNull();
    },
}`,...m.parameters?.docs?.source},description:{story:`Without podiums the card is left out.`,...m.parameters?.docs?.description}}}})))()}g();export{p as Default,m as Empty,h as __namedExportsOrder,f as default};