import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{G as t,U as n,l as r,u as i}from"./iframe-DAaGlq5u.js";import{n as a,t as o}from"./runtime-B1GINMZG.js";import{t as s}from"./react-Cdudld29.js";import{t as c}from"./jsx-runtime-mpJRzLmx.js";import{r as l}from"./dist-C6EDL9hm.js";import{t as ee}from"./Badge-CStOsaAN.js";import{t as u}from"./Button-CLDUPR7k.js";import{t as te}from"./Caption-DZavU1IP.js";import{t as d}from"./Badge-C7gOdhok.js";import{t as f}from"./Grid-CE-i5Ir8.js";import{t as p}from"./Input-Dw9XoIRX.js";import{t as ne}from"./Link-B7j71XgX.js";import{t as m}from"./Stack-BzsPddKl.js";import{t as h}from"./Text-z5p241Lp.js";import{t as g}from"./Button-Wgnj0NJk.js";import{t as _}from"./Alert-C0eSjBtX.js";import{t as v}from"./Caption-nBj8RyZp.js";import{t as y}from"./Text-BwZFn6zg.js";import{t as b}from"./Panel-DALVJ1Od.js";import{t as re}from"./Input-JClwF-Bv.js";import{t as x}from"./StatCard-CXP067oZ.js";import{t as ie}from"./Alert-D4xV_WbG.js";import{t as S}from"./Stack-B5fdNxjQ.js";import{t as C}from"./DataTable-CpSlFMGr.js";import{t as w}from"./Dialog-Bm6IgVjM.js";import{n as T,t as E}from"./link-DbOSYULC.js";import{t as D}from"./Grid-CbUQeUXL.js";import{t as O}from"./StatCard-BvXfN6Kb.js";import{t as ae}from"./Panel-bQKxXHTp.js";import{t as oe}from"./Link-DnSIXV8M.js";import{n as se,t as ce}from"./DateInput-Bm8UW7aU.js";import{t as le}from"./Dialog-CwmByb8C.js";import{t as ue}from"./DataTable-DoFqoEcd.js";import{a as de}from"./photo-actions-0pBhAcuj.js";import{i as k,l as et,n as A,s as j,u as tt}from"./photo-sales-format-C1Ptut1P.js";import{t as M}from"./photo-admin-actions-BAstzEtH.js";var N,P,F,I,L;function R(){return(R=e((()=>{N=c(),n(),P=s(),F=l(),M(),g(),re(),S(),y(),ie(),ce(),A(),I=({photographer:e,today:n=(0,F.limaDay)(new Date)})=>{let r=t(),[i,a,o]=(0,P.useActionState)(de.bind(null,e.photographerId),{});return(0,P.useEffect)(()=>{i.message&&r.refresh()},[i.message,r]),i.message?(0,N.jsx)(_,{tone:`success`,title:`Liquidación registrada`,children:i.message}):(0,N.jsx)(`form`,{action:a,noValidate:!0,children:(0,N.jsxs)(m,{gap:4,children:[(0,N.jsxs)(h,{tone:`muted`,children:[e.name,` tiene `,k(e.balance),` por liquidar. Anota la transferencia que ya hiciste: `,F.BRAND_NAME,` no mueve el dinero. Una liquidación no se puede editar ni borrar.`]}),!!i.error&&(0,N.jsx)(_,{tone:`danger`,children:i.error}),(0,N.jsx)(L,{state:i,balance:e.balance,today:n}),(0,N.jsx)(u,{type:`submit`,label:o?`Registrando…`:`Registrar liquidación`,disabled:o,fullWidth:!0})]})})},L=({state:e,balance:t,today:n})=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(p,{name:`amount`,label:`Monto (S/)`,inputMode:`decimal`,required:!0,placeholder:t.toFixed(2),defaultValue:e.values?.amount,error:e.fieldErrors?.amount}),(0,N.jsx)(se,{name:`paidOn`,label:`Día de la transferencia`,required:!0,max:n,defaultValue:e.values?.paidOn??n,error:e.fieldErrors?.paidOn}),(0,N.jsx)(p,{name:`reference`,label:`Referencia`,hint:`Por ejemplo, el número de operación del banco.`,required:!0,maxLength:F.PAYOUT_REFERENCE_MAX_LENGTH,defaultValue:e.values?.reference,error:e.fieldErrors?.reference})]})})))()}var z,B,V,H;function U(){return(U=e((()=>{z=c(),E(),B=s(),d(),g(),v(),D(),oe(),S(),y(),ae(),O(),ue(),le(),A(),r(),R(),V=[{key:`date`,header:`Día`,render:e=>j(e.occurredAt)},{key:`photographer`,header:`Fotógrafo`,render:e=>e.photographerName},{key:`amount`,header:`Monto`,align:`end`,render:e=>k(e.amount)},{key:`reference`,header:`Referencia`,render:e=>e.reference},{key:`recordedBy`,header:`Registró`,render:e=>e.recordedByName??`Cuenta eliminada`}],H=({overview:e,today:t})=>{let[n,r]=(0,B.useState)(null);return(0,z.jsxs)(m,{gap:4,children:[(0,z.jsxs)(f,{layout:`thirds`,gap:4,children:[(0,z.jsx)(x,{label:`Por liquidar`,icon:`clock`,tone:`coral`,value:k(e.totals.balance),detail:`Saldo de todos los fotógrafos`}),(0,z.jsx)(x,{label:`Liquidado`,icon:`check-circle`,tone:`mint`,value:k(e.totals.paidOut)}),(0,z.jsx)(x,{label:`Fotógrafos con saldo`,icon:`users`,tone:`sky`,value:String(e.totals.photographersWithBalance)})]}),(0,z.jsx)(b,{title:`Saldos de los fotógrafos`,description:`Los que tienen saldo van primero. El saldo es su neto menos lo ya liquidado.`,children:(0,z.jsx)(C,{caption:`Saldos de los fotógrafos`,rowKey:e=>e.photographerId,rows:e.photographers,columns:[{key:`photographer`,header:`Fotógrafo`,render:e=>(0,z.jsxs)(m,{gap:1,children:[(0,z.jsx)(ne,{href:i.panel.photographerPayouts(e.photographerId),linkAs:T,children:e.name}),(0,z.jsx)(te,{children:e.email}),e.deactivated?(0,z.jsx)(ee,{tone:`neutral`,children:`Cuenta desactivada`}):null]})},{key:`gross`,header:`Venta bruta`,align:`end`,render:e=>k(e.gross)},{key:`net`,header:`Neto`,align:`end`,render:e=>k(e.net)},{key:`paidOut`,header:`Liquidado`,align:`end`,render:e=>k(e.paidOut)},{key:`balance`,header:`Saldo`,align:`end`,render:e=>(0,z.jsx)(h,{size:`label`,children:k(e.balance)})},{key:`last`,header:`Última liquidación`,render:e=>e.lastPayoutAt?j(e.lastPayoutAt):`—`},{key:`actions`,header:`Acciones`,kind:`actions`,render:e=>(0,z.jsx)(u,{label:`Registrar liquidación`,"aria-label":`Registrar liquidación a ${e.name}`,size:`sm`,variant:`outline`,disabled:e.balance<=0,onClick:()=>{r(e)}})}],stackOn:`mobile`,emptyTitle:`Todavía no hay fotógrafos`})}),(0,z.jsx)(b,{title:`Últimas liquidaciones`,children:(0,z.jsx)(C,{caption:`Últimas liquidaciones`,rowKey:e=>e.id,rows:e.payouts,columns:V,stackOn:`mobile`,emptyTitle:`Todavía no hay liquidaciones`})}),(0,z.jsx)(w,{open:n!==null,title:`Registrar liquidación`,onClose:()=>{r(null)},children:!!n&&(0,z.jsx)(I,{photographer:n,today:t},n.photographerId)})]})}})))()}var W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{o(),W=l(),et(),U(),a(),{expect:G,userEvent:K,within:q}=__STORYBOOK_MODULE_TEST__,J={title:`Product/PayoutsView`,component:H,tags:[`autodocs`],parameters:{nextjs:{appDirectory:!0}},args:{overview:tt,today:`2027-04-30`}},Y={play:async({canvasElement:e})=>{let t=q(e);await G(t.getByRole(`button`,{name:`Registrar liquidación a Andrés Quispe`})).toBeDisabled(),await G(t.getByRole(`link`,{name:`Foto Sur`})).toHaveAttribute(`href`,`/dashboard/liquidaciones/p-2`)}},X={play:async({canvasElement:e})=>{let t=q(e),n=q(e.ownerDocument.body);await K.click(t.getByRole(`button`,{name:`Registrar liquidación a Lucía Torres Fotografía`}));let r=await n.findByLabelText(`Monto (S/)`);await K.type(r,`500`),await K.type(n.getByLabelText(`Referencia`),`BCP op. 7781`),await K.click(n.getByRole(`button`,{name:`Registrar liquidación`})),await G(await n.findByText(W.payoutMessages.overBalance(182.25))).toBeInTheDocument();let i=n.getByLabelText(`Monto (S/)`);await K.clear(i),await K.type(i,`182,25`),await K.click(n.getByRole(`button`,{name:`Registrar liquidación`})),await G(await n.findByText(`Liquidación registrada`)).toBeInTheDocument()}},Z={args:{overview:{totals:{balance:0,paidOut:0,photographersWithBalance:0},photographers:[],payouts:[],commissionPercent:0}}},Q=[`Balances`,`RecordPayout`,`NoPhotographers`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByRole('button', { name: 'Registrar liquidación a Andrés Quispe' }),
        ).toBeDisabled();

        await expect(canvas.getByRole('link', { name: 'Foto Sur' })).toHaveAttribute(
            'href',
            '/dashboard/liquidaciones/p-2',
        );
    },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const body = within(canvasElement.ownerDocument.body);

        await userEvent.click(
            canvas.getByRole('button', {
                name: 'Registrar liquidación a Lucía Torres Fotografía',
            }),
        );

        const amount = await body.findByLabelText('Monto (S/)');

        // More than the balance: it is rejected, with the balance in view.
        await userEvent.type(amount, '500');
        await userEvent.type(body.getByLabelText('Referencia'), 'BCP op. 7781');
        await userEvent.click(body.getByRole('button', { name: 'Registrar liquidación' }));
        await expect(await body.findByText(payoutMessages.overBalance(182.25))).toBeInTheDocument();
        const retry = body.getByLabelText('Monto (S/)');

        await userEvent.clear(retry);
        await userEvent.type(retry, '182,25');
        await userEvent.click(body.getByRole('button', { name: 'Registrar liquidación' }));
        await expect(await body.findByText('Liquidación registrada')).toBeInTheDocument();
    },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    args: {
        overview: {
            totals: { balance: 0, paidOut: 0, photographersWithBalance: 0 },
            photographers: [],
            payouts: [],
            commissionPercent: 0,
        },
    },
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Y as Balances,Z as NoPhotographers,X as RecordPayout,Q as __namedExportsOrder,J as default};