import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{o as t,s as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./jsx-runtime-mpJRzLmx.js";import{n as o,t as s}from"./useQuery-BFwsVatH.js";import{t as c}from"./Button-CLDUPR7k.js";import{t as l}from"./Skeleton-b5Ev0R1o.js";import{t as u}from"./Stack-BzsPddKl.js";import{t as d}from"./Button-Wgnj0NJk.js";import{t as f}from"./Alert-C0eSjBtX.js";import{t as p}from"./Skeleton-Bv0VhS4U.js";import{t as m}from"./Alert-D4xV_WbG.js";import{t as h}from"./Stack-B5fdNxjQ.js";import{a as g,i as _,n as v,o as y,r as b,s as x,t as S}from"./RegistrationsTable-qK3WC8ie.js";var C,w;function T(){return(T=e((()=>{C=a(),s(),b(),d(),p(),h(),m(),v(),w=({eventId:e,eventTitle:t,modalities:n})=>{let{data:r,isPending:i,isRefetching:a,refetch:s}=o(_.event(e));return r?(0,C.jsx)(S,{eventId:e,eventTitle:t,modalities:n,summary:r.summary,registrations:r.registrations}):i?(0,C.jsxs)(u,{"aria-busy":`true`,children:[(0,C.jsx)(`p`,{className:`ds-sr-only`,role:`status`,children:`Cargando inscritos…`}),(0,C.jsx)(l,{shape:`block`,height:72}),(0,C.jsx)(l,{shape:`block`,height:320})]}):(0,C.jsx)(f,{tone:`danger`,action:(0,C.jsx)(c,{label:`Reintentar`,variant:`outline`,size:`sm`,loading:a,onClick:()=>void s()}),children:`No pudimos cargar los inscritos.`})}})))()}var E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{i(),n(),x(),T(),r(),{expect:E,userEvent:D,within:O}=__STORYBOOK_MODULE_TEST__,k={summary:g,registrations:y},A={summary:{registered:3,confirmed:3,pending:0,confirmedIncome:160},registrations:y.map(e=>e.id===`r1`?{...e,status:`confirmed`}:e)},j=(...e)=>{let t=0;return{"registrations.event":()=>{let n=e[Math.min(t,e.length-1)];return t+=1,n instanceof Error?Promise.reject(n):Promise.resolve(n)}}},M={title:`Product/LiveRegistrationsTable`,component:w,args:{eventId:`e-demo`,eventTitle:`Trail de demostración`,modalities:[{id:`m-21k`,name:`21K`},{id:`m-5k`,name:`5K`}]},parameters:{docs:{description:{component:"The registrants table on `/panel/eventos/:id/inscritos`, fed by `registrationQueries.event`: the\npage prefetches it on the server and the table polls every 30 seconds. Here `parameters.data`\nanswers it."}},nextjs:{appDirectory:!0},data:j(k)}},N={play:async({canvasElement:e})=>{let t=O(e);await E(await t.findByText(`Ana Quispe (demo)`)).toBeVisible(),await E(t.getByText(`Ingreso confirmado`)).toBeVisible()}},P={parameters:{data:j(k,A)},play:async({canvasElement:e})=>{let t=O(e);await D.click(await t.findByRole(`button`,{name:`Confirmar pago de Ana Quispe (demo)`})),await E(await t.findByText(`S/ 160.00`)).toBeVisible(),await E(t.queryByRole(`button`,{name:/^Confirmar pago de/})).not.toBeInTheDocument()}},F={parameters:{data:j(new t(502,`No pudimos conectar con el servidor.`),k)},play:async({canvasElement:e})=>{let t=O(e);await E(await t.findByText(`No pudimos cargar los inscritos.`)).toBeVisible(),await D.click(t.getByRole(`button`,{name:`Reintentar`})),await E(await t.findByText(`Ana Quispe (demo)`)).toBeVisible()}},I=[`Default`,`RefetchesAfterConfirming`,`LoadFailed`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(await canvas.findByText('Ana Quispe (demo)')).toBeVisible();
        await expect(canvas.getByText('Ingreso confirmado')).toBeVisible();
    },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
    parameters: { data: answers(loaded, afterConfirming) },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(
            await canvas.findByRole('button', { name: 'Confirmar pago de Ana Quispe (demo)' }),
        );

        await expect(await canvas.findByText('S/ 160.00')).toBeVisible();

        await expect(
            canvas.queryByRole('button', { name: /^Confirmar pago de/ }),
        ).not.toBeInTheDocument();
    },
}`,...P.parameters?.docs?.source},description:{story:`Confirming a payment refetches the registrations: the row and the figures update in place.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
    parameters: {
        data: answers(new DataError(502, 'No pudimos conectar con el servidor.'), loaded),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(await canvas.findByText('No pudimos cargar los inscritos.')).toBeVisible();
        await userEvent.click(canvas.getByRole('button', { name: 'Reintentar' }));
        await expect(await canvas.findByText('Ana Quispe (demo)')).toBeVisible();
    },
}`,...F.parameters?.docs?.source},description:{story:`The registrations did not load: a notice with a retry.`,...F.parameters?.docs?.description}}}})))()}L();export{N as Default,F as LoadFailed,P as RefetchesAfterConfirming,I as __namedExportsOrder,M as default};