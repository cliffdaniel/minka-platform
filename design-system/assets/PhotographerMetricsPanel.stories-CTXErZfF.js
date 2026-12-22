import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./jsx-runtime-mpJRzLmx.js";import{r as o}from"./dist-C6EDL9hm.js";import{t as s}from"./Badge-CStOsaAN.js";import{t as c}from"./Button-CLDUPR7k.js";import{t as l}from"./Caption-DZavU1IP.js";import{t as u}from"./Badge-C7gOdhok.js";import{t as d}from"./Grid-CE-i5Ir8.js";import{t as f}from"./Link-B7j71XgX.js";import{t as p}from"./Stack-BzsPddKl.js";import{t as m}from"./Text-z5p241Lp.js";import{t as h}from"./Button-Wgnj0NJk.js";import{t as g}from"./Caption-nBj8RyZp.js";import{t as _}from"./Text-BwZFn6zg.js";import{t as v}from"./Panel-DALVJ1Od.js";import{t as y}from"./StatCard-CXP067oZ.js";import{t as b}from"./Stack-B5fdNxjQ.js";import{t as x}from"./DataTable-CpSlFMGr.js";import{n as S,t as C}from"./link-DbOSYULC.js";import{t as w}from"./Grid-CbUQeUXL.js";import{t as T}from"./StatCard-BvXfN6Kb.js";import{t as E}from"./Panel-bQKxXHTp.js";import{t as D}from"./Link-DnSIXV8M.js";import{t as O}from"./DataTable-DoFqoEcd.js";import{i as k,n as A,o as j}from"./photo-format-DQgT2ejd.js";import{a as M,i as N,l as P,n as F,o as I,p as L}from"./photo-sales-format-C1Ptut1P.js";var R,z,B,V;function H(){return(H=e((()=>{R=a(),C(),z=o(),u(),h(),g(),w(),D(),b(),_(),E(),T(),O(),j(),F(),t(),B=[{key:`album`,header:`Álbum`,render:e=>(0,R.jsxs)(p,{gap:1,children:[(0,R.jsx)(f,{href:n.panel.album(e.albumId),linkAs:S,children:e.albumTitle??e.eventTitle}),(0,R.jsxs)(l,{children:[e.albumTitle?`${e.eventTitle} · `:``,k(e.eventDate)]})]})},{key:`state`,header:`Estado`,render:e=>(0,R.jsx)(s,{tone:A[e.state].tone,children:A[e.state].label})},{key:`photos`,header:`Fotos`,render:e=>M(e)},{key:`views`,header:`Vistas`,align:`end`,render:e=>e.views},{key:`searches`,header:`Búsquedas`,render:e=>I(e)},{key:`orders`,header:`Pedidos`,align:`end`,render:e=>e.orders},{key:`gross`,header:`Venta bruta`,align:`end`,render:e=>N(e.gross)},{key:`net`,header:`Tu neto`,align:`end`,render:e=>N(e.net)}],V=({panel:e})=>{let{totals:t}=e;return(0,R.jsxs)(p,{gap:4,children:[(0,R.jsxs)(d,{layout:`quarters`,gap:4,children:[(0,R.jsx)(y,{label:`Fotos publicadas`,icon:`image`,tone:`sky`,value:String(t.published),detail:`${t.uploaded} subidas en ${t.albums} ${t.albums===1?`álbum`:`álbumes`}`}),(0,R.jsx)(y,{label:`Vistas de tus álbumes`,icon:`eye`,tone:`violet`,value:String(t.views),detail:`Búsquedas: ${I(t)}`}),(0,R.jsx)(y,{label:`Pedidos pagados`,icon:`download`,tone:`mint`,value:String(t.orders),detail:`Venta bruta ${N(t.gross)}`}),(0,R.jsx)(y,{label:`Saldo por liquidar`,icon:`check-circle`,tone:`sun`,value:N(t.balance),detail:`Tu neto: ${N(t.net)}`})]}),(0,R.jsxs)(v,{title:`Tus álbumes`,description:`Vistas: veces que se abrió el álbum público. Las búsquedas son solo conteos.`,action:(0,R.jsx)(c,{label:`Ver ganancias`,variant:`outline`,size:`sm`,href:n.panel.earnings(),linkAs:S}),children:[(0,R.jsx)(x,{caption:`Actividad y ventas de tus álbumes`,rowKey:e=>e.albumId,rows:e.albums,columns:B,stackOn:`mobile`,emptyTitle:`Todavía no tienes álbumes`,emptyDescription:`Crea un álbum de un evento publicado y sube tus fotos.`}),(0,R.jsx)(m,{size:`caption`,tone:`muted`,children:(0,z.photoCommissionNotice)(e.commissionPercent)})]})]})}})))()}var U,W,G,K,q,J,Y;function X(){return(X=e((()=>{i(),P(),H(),r(),{expect:U,within:W}=__STORYBOOK_MODULE_TEST__,G={title:`Product/PhotographerMetricsPanel`,component:V,tags:[`autodocs`],parameters:{nextjs:{appDirectory:!0}},args:{panel:L}},K={play:async({canvasElement:e})=>{let t=W(e);await U(t.getByText(`S/ 182.40`)).toBeInTheDocument(),await U(t.getByText(`Búsquedas: 353 por dorsal · 87 por selfie`)).toBeInTheDocument(),await U(t.getByRole(`link`,{name:`Ver ganancias`})).toHaveAttribute(`href`,`/dashboard/ganancias`),await U(t.getByText(`Runkay no cobra comisión: recibes el 100 % de cada venta.`)).toBeInTheDocument()}},q={args:{panel:{...L,commissionPercent:10}},play:async({canvasElement:e})=>{await U(W(e).getByText(`Runkay cobra una comisión del 10 % de cada venta; recibes el resto.`)).toBeInTheDocument()}},J={args:{panel:{totals:{albums:0,uploaded:0,published:0,views:0,bibSearches:0,selfieSearches:0,bibsRead:0,orders:0,gross:0,commission:0,net:0,balance:0},albums:[],commissionPercent:0,autoBibReading:!1}},play:async({canvasElement:e})=>{await U(W(e).getByText(`Todavía no tienes álbumes`)).toBeInTheDocument()}},Y=[`WithSales`,`WithCommission`,`NoAlbums`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('S/ 182.40')).toBeInTheDocument();

        await expect(
            canvas.getByText('Búsquedas: 353 por dorsal · 87 por selfie'),
        ).toBeInTheDocument();

        await expect(canvas.getByRole('link', { name: 'Ver ganancias' })).toHaveAttribute(
            'href',
            '/dashboard/ganancias',
        );

        await expect(
            canvas.getByText('Runkay no cobra comisión: recibes el 100 % de cada venta.'),
        ).toBeInTheDocument();
    },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
    args: { panel: { ...photographerPanel, commissionPercent: 10 } },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText(
                'Runkay cobra una comisión del 10 % de cada venta; recibes el resto.',
            ),
        ).toBeInTheDocument();
    },
}`,...q.parameters?.docs?.source},description:{story:"If the owner charges commission again (`RUNKAY_PHOTO_COMMISSION_PERCENT`), the panel says so.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
    args: {
        panel: {
            totals: {
                albums: 0,
                uploaded: 0,
                published: 0,
                views: 0,
                bibSearches: 0,
                selfieSearches: 0,
                bibsRead: 0,
                orders: 0,
                gross: 0,
                commission: 0,
                net: 0,
                balance: 0,
            },
            albums: [],
            commissionPercent: 0,
            autoBibReading: false,
        },
    },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText('Todavía no tienes álbumes'),
        ).toBeInTheDocument();
    },
}`,...J.parameters?.docs?.source}}}})))()}X();export{J as NoAlbums,q as WithCommission,K as WithSales,Y as __namedExportsOrder,G as default};