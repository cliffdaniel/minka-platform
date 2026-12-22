import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{r as i}from"./dist-C6EDL9hm.js";import{n as a,t as o}from"./Banner-DGsrEHTo.js";import"./beta-CcnWreio.js";function s(){return(s=e((()=>{a()})))()}var c,l,u;function d(){return(d=e((()=>{c=r(),l=i(),s(),u=({env:e={}})=>(0,l.isBetaMode)(e)?(0,c.jsx)(o,{tone:`info`,className:`beta-banner`,children:l.betaMessages.banner}):null})))()}var f,p,m,h,g,_;function v(){return(v=e((()=>{n(),d(),t(),{expect:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Product/BetaBanner`,component:u,tags:[`autodocs`],args:{env:{RUNKAY_BETA_MODE:`true`}},parameters:{docs:{description:{component:`Thin strip on every page while the private beta is on.`}},layout:`fullscreen`}},h={play:async({canvasElement:e})=>{await f(p(e).getByText(`Versión beta de demostración. Los datos pueden cambiar.`)).toBeVisible()}},g={args:{env:{}},play:async({canvasElement:e})=>{await f(p(e).queryByRole(`status`)).toBeNull()}},_=[`On`,`Off`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText(
                'Versión beta de demostración. Los datos pueden cambiar.',
            ),
        ).toBeVisible();
    },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: { env: {} },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).queryByRole('status')).toBeNull();
    },
}`,...g.parameters?.docs?.source},description:{story:`With the beta off nothing is shown.`,...g.parameters?.docs?.description}}}})))()}v();export{g as Off,h as On,_ as __namedExportsOrder,m as default};