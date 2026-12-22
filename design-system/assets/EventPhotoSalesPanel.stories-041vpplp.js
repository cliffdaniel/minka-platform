import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{G as t,U as n,l as r,u as i}from"./iframe-DAaGlq5u.js";import{n as a,t as o}from"./runtime-B1GINMZG.js";import{t as s}from"./react-Cdudld29.js";import{t as c}from"./jsx-runtime-mpJRzLmx.js";import{t as l}from"./Badge-CStOsaAN.js";import{t as u}from"./Button-CLDUPR7k.js";import{t as d}from"./Caption-DZavU1IP.js";import{t as f}from"./Badge-C7gOdhok.js";import{t as p}from"./Link-B7j71XgX.js";import{t as m}from"./Stack-BzsPddKl.js";import{t as h}from"./Button-Wgnj0NJk.js";import{t as g}from"./Alert-C0eSjBtX.js";import{t as _}from"./Caption-nBj8RyZp.js";import{t as v}from"./Panel-DALVJ1Od.js";import{t as y}from"./Alert-D4xV_WbG.js";import{t as b}from"./Stack-B5fdNxjQ.js";import{t as x}from"./DataTable-CpSlFMGr.js";import{n as S,t as C}from"./link-DbOSYULC.js";import{t as w}from"./Panel-bQKxXHTp.js";import{t as T}from"./Link-DnSIXV8M.js";import{t as E}from"./DataTable-DoFqoEcd.js";import{n as D,o as O}from"./photo-format-DQgT2ejd.js";import{l as k,r as A}from"./photo-actions-0pBhAcuj.js";import{c as j,i as M,l as N,n as P}from"./photo-sales-format-C1Ptut1P.js";var F,I,L;function R(){return(R=e((()=>{F=c(),C(),n(),I=s(),A(),f(),h(),_(),T(),b(),y(),w(),E(),O(),P(),r(),L=({sales:e})=>{let n=t(),[r,a]=(0,I.useTransition)(),[o,s]=(0,I.useState)(null),c=e=>{a(async()=>{let t=await k(e.albumId,e.state!==`hidden`);s(t.error?{tone:`danger`,text:t.error}:{tone:`success`,text:t.message??``}),n.refresh()})};return(0,F.jsx)(v,{title:`Fotos del evento`,description:`Álbumes de los fotógrafos y sus ventas. No se muestran datos de quienes compraron.`,metrics:[{label:`Álbumes`,value:e.totals.albums},{label:`Fotos publicadas`,value:e.totals.published},{label:`Pedidos`,value:e.totals.orders},{label:`Ventas`,value:M(e.totals.gross)}],children:(0,F.jsxs)(m,{gap:3,children:[!!o&&(0,F.jsx)(g,{tone:o.tone,onDismiss:()=>{s(null)},children:o.text}),(0,F.jsx)(x,{caption:`Álbumes de fotos de ${e.event.title}`,rowKey:e=>e.albumId,rows:e.albums,columns:[{key:`album`,header:`Álbum`,render:e=>(0,F.jsxs)(m,{gap:1,children:[(0,F.jsx)(p,{href:i.panel.album(e.albumId),linkAs:S,children:e.albumTitle??`Álbum sin título`}),(0,F.jsx)(d,{children:e.photographerName})]})},{key:`state`,header:`Estado`,render:e=>(0,F.jsx)(l,{tone:D[e.state].tone,children:D[e.state].label})},{key:`published`,header:`Fotos publicadas`,align:`end`,render:e=>e.published},{key:`orders`,header:`Pedidos`,align:`end`,render:e=>e.orders},{key:`gross`,header:`Ventas`,align:`end`,render:e=>M(e.gross)},{key:`actions`,header:`Acciones`,kind:`actions`,render:e=>(0,F.jsx)(u,{label:e.state===`hidden`?`Mostrar`:`Ocultar`,"aria-label":`${e.state===`hidden`?`Mostrar`:`Ocultar`} el álbum de ${e.photographerName}`,size:`sm`,variant:e.state===`hidden`?`outline`:`ghost`,leadingIcon:e.state===`hidden`?`eye`:`eye-off`,disabled:r,onClick:()=>{c(e)}})}],stackOn:`mobile`,emptyTitle:`Todavía no hay álbumes de fotos`,emptyDescription:`Cuando un fotógrafo cree un álbum de este evento, aparecerá aquí.`})]})})}})))()}var z,B,V,H,U,W,G;function K(){return(K=e((()=>{o(),N(),R(),a(),{expect:z,userEvent:B,within:V}=__STORYBOOK_MODULE_TEST__,H={title:`Product/EventPhotoSalesPanel`,component:L,tags:[`autodocs`],parameters:{nextjs:{appDirectory:!0}},args:{sales:j}},U={play:async({canvasElement:e})=>{let t=V(e);await z(t.getByText(`S/ 710.00`)).toBeInTheDocument(),await z(t.getByRole(`button`,{name:`Mostrar el álbum de Andrés Quispe`})).toBeInTheDocument(),await B.click(t.getByRole(`button`,{name:`Ocultar el álbum de Foto Sur`})),await z(await t.findByText(`Álbum oculto: ya no se ve en público.`)).toBeInTheDocument()}},W={args:{sales:{event:j.event,totals:{albums:0,published:0,orders:0,gross:0},albums:[]}},play:async({canvasElement:e})=>{await z(V(e).getByText(`Todavía no hay álbumes de fotos`)).toBeInTheDocument()}},G=[`OrganizerView`,`NoAlbums`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('S/ 710.00')).toBeInTheDocument();

        await expect(
            canvas.getByRole('button', { name: 'Mostrar el álbum de Andrés Quispe' }),
        ).toBeInTheDocument();

        await userEvent.click(canvas.getByRole('button', { name: 'Ocultar el álbum de Foto Sur' }));

        await expect(
            await canvas.findByText('Álbum oculto: ya no se ve en público.'),
        ).toBeInTheDocument();
    },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
    args: {
        sales: {
            event: eventPhotoSales.event,
            totals: { albums: 0, published: 0, orders: 0, gross: 0 },
            albums: [],
        },
    },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText('Todavía no hay álbumes de fotos'),
        ).toBeInTheDocument();
    },
}`,...W.parameters?.docs?.source}}}})))()}K();export{W as NoAlbums,U as OrganizerView,G as __namedExportsOrder,H as default};