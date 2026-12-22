import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{r as i}from"./dist-C6EDL9hm.js";import{t as a}from"./Button-CLDUPR7k.js";import{t as o}from"./Caption-DZavU1IP.js";import{t as s}from"./Grid-CE-i5Ir8.js";import{t as c}from"./Stack-BzsPddKl.js";import{t as l}from"./Text-z5p241Lp.js";import{t as u}from"./Button-Wgnj0NJk.js";import{t as d}from"./Alert-C0eSjBtX.js";import{t as f}from"./Caption-nBj8RyZp.js";import{t as p}from"./Text-BwZFn6zg.js";import{t as m}from"./Panel-DALVJ1Od.js";import{t as h}from"./StatCard-CXP067oZ.js";import{t as g}from"./Alert-D4xV_WbG.js";import{t as _}from"./Stack-B5fdNxjQ.js";import{t as v}from"./DataTable-CpSlFMGr.js";import{t as y}from"./Grid-CbUQeUXL.js";import{t as b}from"./StatCard-BvXfN6Kb.js";import{t as x}from"./Panel-bQKxXHTp.js";import{t as S}from"./DataTable-DoFqoEcd.js";import{i as C,o as w}from"./photo-format-DQgT2ejd.js";import{f as T,i as E,l as D,n as O,r as k,s as A,t as j}from"./photo-sales-format-C1Ptut1P.js";var M,N,P,F,I,L;function R(){return(R=e((()=>{M=r(),N=i(),u(),f(),y(),_(),p(),g(),x(),b(),S(),w(),O(),P=[{key:`album`,header:`Álbum`,render:e=>(0,M.jsxs)(c,{gap:1,children:[(0,M.jsx)(l,{size:`label`,children:e.albumTitle??e.eventTitle}),(0,M.jsxs)(o,{children:[e.albumTitle?`${e.eventTitle} · `:``,C(e.eventDate)]})]})},{key:`orders`,header:`Pedidos`,align:`end`,render:e=>e.orders},{key:`gross`,header:`Venta bruta`,align:`end`,render:e=>E(e.gross)},{key:`commission`,header:`Comisión de ${N.BRAND_NAME}`,align:`end`,render:e=>E(e.commission)},{key:`net`,header:`Neto`,align:`end`,render:e=>E(e.net)}],F=[{key:`month`,header:`Mes`,render:e=>(0,j.monthLabel)(e.month)},{key:`orders`,header:`Pedidos`,align:`end`,render:e=>e.orders},{key:`gross`,header:`Venta bruta`,align:`end`,render:e=>E(e.gross)},{key:`commission`,header:`Comisión de ${N.BRAND_NAME}`,align:`end`,render:e=>E(e.commission)},{key:`net`,header:`Neto`,align:`end`,render:e=>E(e.net)},{key:`paidOut`,header:`Liquidado`,align:`end`,render:e=>E(e.paidOut)}],I=e=>[{key:`date`,header:`Día de la transferencia`,render:e=>A(e.occurredAt)},{key:`amount`,header:`Monto`,align:`end`,render:e=>E(-e.net)},{key:`reference`,header:`Referencia`,render:e=>e.reference??`—`},...e?[{key:`recordedBy`,header:`Registró`,render:e=>e.recordedByName??`Cuenta eliminada`}]:[]],L=({earnings:e,admin:t=!1})=>{let{totals:n}=e,r=(0,M.jsx)(a,{label:`Descargar movimientos (CSV)`,variant:`outline`,size:`sm`,leadingIcon:`download`,href:k(t?e.photographer.id:void 0)});return(0,M.jsxs)(c,{gap:4,children:[(0,M.jsxs)(s,{layout:`quarters`,gap:4,children:[(0,M.jsx)(h,{label:`Saldo por liquidar`,icon:`check-circle`,tone:`sun`,value:E(n.balance),detail:`Liquidado: ${E(n.paidOut)}${n.paidDirect?` · Cobrado por Yape: ${E(n.paidDirect)}`:``}`}),(0,M.jsx)(h,{label:`Venta bruta`,icon:`download`,tone:`mint`,value:E(n.gross),detail:`${n.orders} ${n.orders===1?`pedido pagado`:`pedidos pagados`}`}),(0,M.jsx)(h,{label:`Comisión de ${N.BRAND_NAME}`,icon:`info`,tone:`violet`,value:E(n.commission),detail:`Con el porcentaje de cada pedido`}),(0,M.jsx)(h,{label:t?`Neto del fotógrafo`:`Tu neto`,icon:`star`,tone:`sky`,value:E(n.net),detail:`Venta bruta menos comisión`})]}),(0,M.jsxs)(d,{tone:`info`,children:[t?``:`${(0,N.photoCommissionNotice)(e.commissionPercent)} `,N.BRAND_NAME,` no paga de forma automática: cada liquidación la hace el equipo de`,` `,N.BRAND_NAME,` por fuera de la plataforma y la anota aquí. Al anotarla, el saldo baja.`]}),(0,M.jsx)(m,{title:`Ventas por álbum`,action:r,children:(0,M.jsx)(v,{caption:`Ventas por álbum`,rowKey:e=>e.albumId,rows:e.albums,columns:P,stackOn:`mobile`,emptyTitle:`Todavía no hay álbumes`})}),(0,M.jsx)(m,{title:`Por mes`,description:`Según el día del pago de cada pedido y de cada liquidación, en hora de Perú.`,children:(0,M.jsx)(v,{caption:`Ventas y liquidaciones por mes`,rowKey:e=>e.month,rows:e.months,columns:F,stackOn:`mobile`,emptyTitle:`Todavía no hay ventas`})}),(0,M.jsx)(m,{title:`Liquidaciones`,children:(0,M.jsx)(v,{caption:`Liquidaciones`,rowKey:e=>e.id,rows:e.payouts,columns:I(t),stackOn:`mobile`,emptyTitle:`Todavía no hay liquidaciones`,emptyDescription:t?`Las liquidaciones que registres aparecerán aquí.`:`Cuando el equipo de ${N.BRAND_NAME} te transfiera tu saldo, la verás aquí con su referencia.`})})]})}})))()}var z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{n(),D(),R(),t(),{expect:z,within:B}=__STORYBOOK_MODULE_TEST__,V={title:`Product/EarningsView`,component:L,tags:[`autodocs`],parameters:{nextjs:{appDirectory:!0}},args:{earnings:T}},H={play:async({canvasElement:e})=>{let t=B(e);await z(t.getByText(`Tu neto`)).toBeInTheDocument(),await z(t.getByText(/Runkay no cobra comisión: recibes el 100 % de cada venta\./)).toBeInTheDocument(),await z(t.getByRole(`link`,{name:`Descargar movimientos (CSV)`})).toHaveAttribute(`href`,`/dashboard/reportes/ganancias-fotos`),await z(t.queryByText(`Registró`)).not.toBeInTheDocument()}},U={args:{admin:!0},play:async({canvasElement:e})=>{let t=B(e);await z(t.getByRole(`link`,{name:`Descargar movimientos (CSV)`})).toHaveAttribute(`href`,`/dashboard/reportes/ganancias-fotos?fotografo=p-1`),await z(t.getAllByText(`Equipo Runkay`).length).toBe(2),await z(t.queryByText(/recibes el 100 %/)).not.toBeInTheDocument()}},W={args:{earnings:{...T,totals:{orders:0,gross:0,commission:0,net:0,paidOut:0,paidDirect:0,balance:0},albums:[],months:[],payouts:[]}},play:async({canvasElement:e})=>{await z(B(e).getByText(`Todavía no hay liquidaciones`)).toBeInTheDocument()}},G={args:{earnings:{...T,totals:{...T.totals,net:542.4,paidDirect:60,balance:182.4}}},play:async({canvasElement:e})=>{await z(B(e).getByText(/Cobrado por Yape: S\/ 60\.00/)).toBeInTheDocument()}},K=[`Photographer`,`ForSuperAdmin`,`NoSalesYet`,`PaidByYape`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('Tu neto')).toBeInTheDocument();

        await expect(
            canvas.getByText(/Runkay no cobra comisión: recibes el 100 % de cada venta\\./),
        ).toBeInTheDocument();

        await expect(
            canvas.getByRole('link', { name: 'Descargar movimientos (CSV)' }),
        ).toHaveAttribute('href', '/dashboard/reportes/ganancias-fotos');

        // The photographer does not see who recorded each payout.
        await expect(canvas.queryByText('Registró')).not.toBeInTheDocument();
    },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
    args: { admin: true },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByRole('link', { name: 'Descargar movimientos (CSV)' }),
        ).toHaveAttribute('href', '/dashboard/reportes/ganancias-fotos?fotografo=p-1');

        await expect(canvas.getAllByText('Equipo Runkay').length).toBe(2);
        await expect(canvas.queryByText(/recibes el 100 %/)).not.toBeInTheDocument();
    },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
    args: {
        earnings: {
            ...photographerEarnings,
            totals: {
                orders: 0,
                gross: 0,
                commission: 0,
                net: 0,
                paidOut: 0,
                paidDirect: 0,
                balance: 0,
            },
            albums: [],
            months: [],
            payouts: [],
        },
    },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText('Todavía no hay liquidaciones'),
        ).toBeInTheDocument();
    },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
    args: {
        earnings: {
            ...photographerEarnings,
            totals: { ...photographerEarnings.totals, net: 542.4, paidDirect: 60, balance: 182.4 },
        },
    },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText(/Cobrado por Yape: S\\/ 60\\.00/),
        ).toBeInTheDocument();
    },
}`,...G.parameters?.docs?.source},description:{story:`Sales paid directly through Yape: they count in the net, but the photographer already collected
them and they are not left to pay out.`,...G.parameters?.docs?.description}}}})))()}q();export{U as ForSuperAdmin,W as NoSalesYet,G as PaidByYape,H as Photographer,K as __namedExportsOrder,V as default};