import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./jsx-runtime-mpJRzLmx.js";import{r as o}from"./dist-C6EDL9hm.js";import{t as s}from"./Button-CLDUPR7k.js";import{t as c}from"./Grid-CE-i5Ir8.js";import{t as l}from"./Inline-DaD_dinF.js";import{t as u}from"./Button-Wgnj0NJk.js";import{t as d}from"./Panel-DALVJ1Od.js";import{t as f}from"./StatCard-CXP067oZ.js";import{n as p,t as m}from"./link-DbOSYULC.js";import{t as h}from"./Grid-CbUQeUXL.js";import{t as g}from"./StatCard-BvXfN6Kb.js";import{t as _}from"./Inline-Qd61iXTg.js";import{t as v}from"./Panel-bQKxXHTp.js";import{d as y,i as b,l as x,n as S}from"./photo-sales-format-C1Ptut1P.js";var C,w,T;function E(){return(E=e((()=>{C=a(),m(),w=o(),u(),h(),_(),v(),g(),S(),t(),T=({metrics:e})=>(0,C.jsx)(d,{title:`Fotos`,description:`Ventas de fotos de toda la plataforma. Solo cifras: sin datos de compradores.`,action:(0,C.jsxs)(l,{gap:2,wrap:!0,children:[(0,C.jsx)(s,{label:`Liquidaciones`,variant:`outline`,size:`sm`,href:n.panel.payouts(),linkAs:p}),(0,C.jsx)(s,{label:`Reclamos de fotos (${e.pendingRemovals})`,variant:e.pendingRemovals?`primary`:`outline`,size:`sm`,href:n.panel.photoClaims(),linkAs:p})]}),children:(0,C.jsxs)(c,{layout:`quarters`,gap:4,children:[(0,C.jsx)(f,{label:`Fotógrafos activos`,icon:`users`,tone:`sky`,value:String(e.activePhotographers),detail:`Cuentas no desactivadas`}),(0,C.jsx)(f,{label:`Álbumes publicados`,icon:`image`,tone:`brand`,value:String(e.publishedAlbums),detail:`${e.albums} en total`}),(0,C.jsx)(f,{label:`Fotos publicadas`,icon:`image`,tone:`violet`,value:String(e.publishedPhotos),detail:`${e.photos} subidas`}),(0,C.jsx)(f,{label:`Reclamos de retiro pendientes`,icon:`eye-off`,tone:`coral`,value:String(e.pendingRemovals)}),(0,C.jsx)(f,{label:`Ventas de fotos`,icon:`download`,tone:`mint`,value:b(e.gross),detail:`${e.orders} ${e.orders===1?`pedido pagado`:`pedidos pagados`}`}),(0,C.jsx)(f,{label:`Comisión de ${w.BRAND_NAME}`,icon:`check-circle`,tone:`sun`,value:b(e.commission)}),(0,C.jsx)(f,{label:`Neto de los fotógrafos`,icon:`user`,tone:`sky`,value:b(e.net),detail:`Liquidado: ${b(e.paidOut)}`}),(0,C.jsx)(f,{label:`Por liquidar`,icon:`clock`,tone:`coral`,value:b(e.balance),detail:`Saldo de todos los fotógrafos`})]})})})))()}var D,O,k,A,j,M;function N(){return(N=e((()=>{i(),x(),E(),r(),{expect:D,within:O}=__STORYBOOK_MODULE_TEST__,k={title:`Product/PhotoPlatformPanel`,component:T,tags:[`autodocs`],parameters:{nextjs:{appDirectory:!0}},args:{metrics:y}},A={play:async({canvasElement:e})=>{let t=O(e);await D(t.getByText(`S/ 623.05`)).toBeInTheDocument(),await D(t.getByText(`S/ 1507.45`)).toBeInTheDocument(),await D(t.getByRole(`link`,{name:`Reclamos de fotos (2)`})).toHaveAttribute(`href`,`/dashboard/reclamos-fotos`)}},j={args:{metrics:{activePhotographers:0,albums:0,publishedAlbums:0,photos:0,publishedPhotos:0,orders:0,gross:0,commission:0,net:0,paidOut:0,balance:0,pendingRemovals:0}}},M=[`Totals`,`Empty`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('S/ 623.05')).toBeInTheDocument();
        await expect(canvas.getByText('S/ 1507.45')).toBeInTheDocument();

        await expect(canvas.getByRole('link', { name: 'Reclamos de fotos (2)' })).toHaveAttribute(
            'href',
            '/dashboard/reclamos-fotos',
        );
    },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
    args: {
        metrics: {
            activePhotographers: 0,
            albums: 0,
            publishedAlbums: 0,
            photos: 0,
            publishedPhotos: 0,
            orders: 0,
            gross: 0,
            commission: 0,
            net: 0,
            paidOut: 0,
            balance: 0,
            pendingRemovals: 0,
        },
    },
}`,...j.parameters?.docs?.source}}}})))()}N();export{j as Empty,A as Totals,M as __namedExportsOrder,k as default};