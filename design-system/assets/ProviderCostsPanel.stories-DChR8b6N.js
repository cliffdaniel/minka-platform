import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{r as i}from"./dist-C6EDL9hm.js";import{t as a}from"./Grid-CE-i5Ir8.js";import{t as o}from"./Text-z5p241Lp.js";import{t as s}from"./Alert-C0eSjBtX.js";import{t as c}from"./Text-BwZFn6zg.js";import{t as l}from"./Panel-DALVJ1Od.js";import{t as u}from"./StatCard-CXP067oZ.js";import{t as d}from"./Alert-D4xV_WbG.js";import{t as f}from"./Grid-CbUQeUXL.js";import{t as p}from"./StatCard-BvXfN6Kb.js";import{t as m}from"./Panel-bQKxXHTp.js";var h,g,_;function v(){return(v=e((()=>{h=(e,t,n)=>`${e} ${e===1?t:n}`,g=e=>e.sent>=e.limit,_=e=>[`Hoy: ${e.sent} de ${e.limit} (tope diario)`,e.pending>0?h(e.pending,`pendiente`,`pendientes`):``,e.failed>0?`${e.failed} con error`:``].filter(Boolean).join(` · `)})))()}var y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{y=r(),b=i(),f(),c(),d(),m(),p(),v(),x=e=>`US$ ${e.toFixed(6).replace(/\.?0+$/,``).replace(`.`,`,`)}`,S=`En los álbumes solo para adultos cada foto y cada búsqueda cuentan 2 imágenes (estimar la edad y luego guardar o buscar).`,C=e=>e>0?`Las fotos que faltan analizar usarán ${e} ${e===1?`imagen`:`imágenes`} más.`:``,w=({usage:e})=>(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(u,{label:`Códigos por WhatsApp (${(0,b.monthLabel)(e.month)})`,icon:`smartphone`,tone:`mint`,value:String(e.sent),detail:`Hoy: ${e.today} de ${e.dailyLimit} (tope diario)`}),(0,y.jsx)(u,{label:`Costo estimado de los códigos`,icon:`info`,tone:`sun`,value:(0,b.costLabel)(e.estimatedCost,`PEN`),detail:`Estimación: ${(0,b.costLabel)(e.costPerCode,`PEN`)} por código`})]}),T=({usage:e})=>(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(u,{label:`Imágenes de la selfie (${(0,b.monthLabel)(e.month)})`,icon:`image`,tone:e.images>=e.monthlyLimit?`coral`:`sky`,value:String(e.images),detail:e.images>=e.monthlyLimit?`Llegó al tope de ${e.monthlyLimit}: la selfie vuelve el próximo mes`:`De ${e.monthlyLimit} al mes (fotos analizadas más búsquedas)`}),(0,y.jsx)(u,{label:`Costo estimado de la selfie`,icon:`info`,tone:`violet`,value:(0,b.costLabel)(e.estimatedCost,`USD`),detail:`Estimación: ${x(e.costPerImage)} por imagen`})]}),E=({usage:e})=>(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(u,{label:`Avisos por WhatsApp (hoy)`,icon:`bell`,tone:g(e)?`coral`:`mint`,value:String(e.sent),detail:_(e)}),(0,y.jsx)(u,{label:`Costo estimado de los avisos`,icon:`info`,tone:`sun`,value:(0,b.costLabel)(e.estimatedCostPen,`PEN`),detail:`Estimación: ${(0,b.costLabel)(e.costPerNoticePen,`PEN`)} por aviso`})]}),D=({phoneCodes:e,faceImages:t,whatsappNotices:n})=>!e&&!t&&!n?null:(0,y.jsxs)(a,{layout:`quarters`,gap:4,children:[!!e&&(0,y.jsx)(w,{usage:e}),!!t&&(0,y.jsx)(T,{usage:t}),!!n&&(0,y.jsx)(E,{usage:n})]}),O=({phoneCodes:e,faceImages:t,whatsappNotices:n})=>(0,y.jsxs)(l,{title:`Servicios que paga ${b.BRAND_NAME}`,description:`Estimaciones con las tarifas configuradas: no son las facturas de los proveedores.`,children:[(0,y.jsx)(D,{phoneCodes:e,faceImages:t,whatsappNotices:n}),!!t&&(0,y.jsx)(o,{tone:`muted`,size:`caption`,children:[C(t.pendingImages),S].filter(Boolean).join(` `)}),!e&&(0,y.jsx)(s,{tone:`warning`,children:`No pudimos cargar los códigos por WhatsApp del mes.`}),!t&&(0,y.jsx)(s,{tone:`warning`,children:`No pudimos cargar las imágenes de la búsqueda por selfie del mes.`}),!n&&(0,y.jsx)(s,{tone:`warning`,children:`No pudimos cargar los avisos por WhatsApp de hoy.`})]})})))()}var A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{n(),k(),t(),{expect:A,within:j}=__STORYBOOK_MODULE_TEST__,M={day:`2026-12-17`,sent:42,limit:200,pending:0,failed:0,skipped:3,costPerNoticePen:.1,estimatedCostPen:4.2,byKind:{registration_received:20,payment_confirmed:12,payment_rejected:1,documents_pending:4,event_reminder:5,photos_ready:0}},N={title:`Product/ProviderCostsPanel`,component:O,args:{phoneCodes:{month:`2026-12`,sent:123,today:8,dailyLimit:300,costPerCode:.1,estimatedCost:12.3},faceImages:{month:`2026-12`,images:1234,pendingImages:320,monthlyLimit:5e3,costPerImage:.001,estimatedCost:1.23},whatsappNotices:M},parameters:{nextjs:{appDirectory:!0}}},P={play:async({canvasElement:e})=>{let t=j(e);await A(t.getByText(`Hoy: 8 de 300 (tope diario)`)).toBeVisible(),await A(t.getByText(`S/ 12,30`)).toBeVisible(),await A(t.getByText(`Estimación: S/ 0,10 por código`)).toBeVisible(),await A(t.getByText(`De 5000 al mes (fotos analizadas más búsquedas)`)).toBeVisible(),await A(t.getByText(`US$ 1,23`)).toBeVisible(),await A(t.getByText(`Estimación: US$ 0,001 por imagen`)).toBeVisible(),await A(t.getByText(/usarán 320 imágenes más\. En los álbumes solo para adultos cada foto y cada búsqueda cuentan 2 imágenes/)).toBeVisible(),await A(t.getByText(`Avisos por WhatsApp (hoy)`)).toBeVisible(),await A(t.getByText(`Hoy: 42 de 200 (tope diario)`)).toBeVisible(),await A(t.getByText(`S/ 4,20`)).toBeVisible(),await A(t.getByText(`Estimación: S/ 0,10 por aviso`)).toBeVisible()}},F={args:{whatsappNotices:{...M,pending:3,failed:1}},play:async({canvasElement:e})=>{await A(j(e).getByText(`Hoy: 42 de 200 (tope diario) · 3 pendientes · 1 con error`)).toBeVisible()}},I={args:{whatsappNotices:{...M,sent:200,estimatedCostPen:20}},play:async({canvasElement:e})=>{let t=j(e);await A(t.getByText(`Hoy: 200 de 200 (tope diario)`)).toBeVisible(),await A(t.getByText(`S/ 20,00`)).toBeVisible()}},L={args:{faceImages:{month:`2026-12`,images:5e3,pendingImages:0,monthlyLimit:5e3,costPerImage:.001,estimatedCost:5}},play:async({canvasElement:e})=>{await A(j(e).getByText(`Llegó al tope de 5000: la selfie vuelve el próximo mes`)).toBeVisible()}},R={args:{phoneCodes:null,faceImages:null,whatsappNotices:null},play:async({canvasElement:e})=>{let t=j(e);await A(t.getByText(`No pudimos cargar los códigos por WhatsApp del mes.`)).toBeVisible(),await A(t.getByText(`No pudimos cargar las imágenes de la búsqueda por selfie del mes.`)).toBeVisible(),await A(t.getByText(`No pudimos cargar los avisos por WhatsApp de hoy.`)).toBeVisible()}},z={globals:{viewport:{value:`compact`,isRotated:!1}}},B=[`Default`,`NoticesPendingAndFailed`,`NoticeLimitReached`,`FaceLimitReached`,`NotLoaded`,`Mobile`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('Hoy: 8 de 300 (tope diario)')).toBeVisible();
        await expect(canvas.getByText('S/ 12,30')).toBeVisible();
        await expect(canvas.getByText('Estimación: S/ 0,10 por código')).toBeVisible();

        await expect(
            canvas.getByText('De 5000 al mes (fotos analizadas más búsquedas)'),
        ).toBeVisible();

        await expect(canvas.getByText('US$ 1,23')).toBeVisible();
        await expect(canvas.getByText('Estimación: US$ 0,001 por imagen')).toBeVisible();

        await expect(
            canvas.getByText(
                /usarán 320 imágenes más\\. En los álbumes solo para adultos cada foto y cada búsqueda cuentan 2 imágenes/,
            ),
        ).toBeVisible();

        await expect(canvas.getByText('Avisos por WhatsApp (hoy)')).toBeVisible();
        await expect(canvas.getByText('Hoy: 42 de 200 (tope diario)')).toBeVisible();
        await expect(canvas.getByText('S/ 4,20')).toBeVisible();
        await expect(canvas.getByText('Estimación: S/ 0,10 por aviso')).toBeVisible();
    },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
    args: { whatsappNotices: { ...notices, pending: 3, failed: 1 } },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText(
                'Hoy: 42 de 200 (tope diario) · 3 pendientes · 1 con error',
            ),
        ).toBeVisible();
    },
}`,...F.parameters?.docs?.source},description:{story:`Pending or failed notices: counted only when there are any.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
    args: { whatsappNotices: { ...notices, sent: 200, estimatedCostPen: 20 } },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('Hoy: 200 de 200 (tope diario)')).toBeVisible();
        await expect(canvas.getByText('S/ 20,00')).toBeVisible();
    },
}`,...I.parameters?.docs?.source},description:{story:`The notices reached today's limit.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
    args: {
        faceImages: {
            month: '2026-12',
            images: 5000,
            pendingImages: 0,
            monthlyLimit: 5000,
            costPerImage: 0.001,
            estimatedCost: 5,
        },
    },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText(
                'Llegó al tope de 5000: la selfie vuelve el próximo mes',
            ),
        ).toBeVisible();
    },
}`,...L.parameters?.docs?.source},description:{story:`Selfie search reached the monthly limit: it pauses until the next month.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
    args: { phoneCodes: null, faceImages: null, whatsappNotices: null },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByText('No pudimos cargar los códigos por WhatsApp del mes.'),
        ).toBeVisible();

        await expect(
            canvas.getByText('No pudimos cargar las imágenes de la búsqueda por selfie del mes.'),
        ).toBeVisible();

        await expect(
            canvas.getByText('No pudimos cargar los avisos por WhatsApp de hoy.'),
        ).toBeVisible();
    },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{ globals: { viewport: { value: 'compact', isRotated: false } } }`,...z.parameters?.docs?.source}}}})))()}V();export{P as Default,L as FaceLimitReached,z as Mobile,R as NotLoaded,I as NoticeLimitReached,F as NoticesPendingAndFailed,B as __namedExportsOrder,N as default};