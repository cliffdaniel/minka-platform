import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{n as r,t as i}from"./athlete-orders-rZOP6Oow.js";import{n as a,t as o}from"./OrderReviewWatch-BbsV_BkL.js";var s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),r(),a(),t(),{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,[l]=i,u=e=>({"orders.registration":()=>Promise.resolve({...l,status:e})}),d={title:`Product/OrderReviewWatch`,component:o,args:{orderId:l.id},parameters:{docs:{description:{component:"The notice of a Yape payment in review on «Mis inscripciones». It polls the order every 5 seconds\n(`orderQueries.registration`) and refreshes the page once the organizer decides."}},nextjs:{appDirectory:!0},data:u(`in_review`)}},f={play:async({canvasElement:e})=>{await s(await c(e).findByText(/^Recibimos tu captura/)).toBeVisible()}},p={parameters:{data:u(`confirmed`)},play:async({canvasElement:e})=>{await s(await c(e).findByText(`El organizador confirmó tu pago. Actualizando…`)).toBeVisible()}},m={parameters:{data:u(`rejected`)},play:async({canvasElement:e})=>{await s(await c(e).findByText(`El organizador revisó tu pago. Actualizando…`)).toBeVisible()}},h=[`InReview`,`Confirmed`,`Rejected`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        await expect(await within(canvasElement).findByText(/^Recibimos tu captura/)).toBeVisible();
    },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    parameters: { data: orderIn('confirmed') },
    play: async ({ canvasElement }) => {
        await expect(
            await within(canvasElement).findByText(
                'El organizador confirmó tu pago. Actualizando…',
            ),
        ).toBeVisible();
    },
}`,...p.parameters?.docs?.source},description:{story:`The organizer confirmed it: the notice says so while the page refreshes.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    parameters: { data: orderIn('rejected') },
    play: async ({ canvasElement }) => {
        await expect(
            await within(canvasElement).findByText('El organizador revisó tu pago. Actualizando…'),
        ).toBeVisible();
    },
}`,...m.parameters?.docs?.source},description:{story:`The organizer rejected it: the card will show the reason after the refresh.`,...m.parameters?.docs?.description}}}})))()}g();export{p as Confirmed,f as InReview,m as Rejected,h as __namedExportsOrder,d as default};