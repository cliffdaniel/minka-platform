import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./jsx-runtime-mpJRzLmx.js";import{r as o}from"./dist-C6EDL9hm.js";import{t as s}from"./Badge-CStOsaAN.js";import{t as c}from"./Button-CLDUPR7k.js";import{t as l}from"./Badge-C7gOdhok.js";import{t as u}from"./Text-z5p241Lp.js";import{t as d}from"./Button-Wgnj0NJk.js";import{t as f}from"./Text-BwZFn6zg.js";import{t as p}from"./Panel-DALVJ1Od.js";import{n as m,t as h}from"./link-DbOSYULC.js";import{g}from"./athlete-actions-1-BWhMyQ.js";import{a as _,n as v,o as y}from"./athletes-C049rByk.js";import{t as b}from"./Panel-DU80WgyL.js";import"./athletes-CRWhWaYr.js";import{i as x,n as S,t as C}from"./athlete-orders-rZOP6Oow.js";import{t as w}from"./registration-order-actions-CNEYZaXd.js";import{n as T,t as E}from"./PaymentProofReview-BFDkGVb5.js";var D,O,k,A;function j(){return(j=e((()=>{D=a(),h(),O=o(),w(),l(),d(),f(),T(),b(),t(),k={pending_payment:`warning`,in_review:`info`,confirmed:`success`,rejected:`danger`,cancelled:`neutral`},A=({eventId:e,orders:t,proofSrc:r})=>{let i=t.filter(e=>e.status===`in_review`),a=[...i,...t.filter(e=>e.status!==`in_review`)];return(0,D.jsx)(p,{title:`Órdenes y pagos por Yape`,description:i.length?`${i.length} ${i.length===1?`captura espera`:`capturas esperan`} tu revisión.`:`No hay capturas por revisar.`,children:a.length?(0,D.jsx)(`ul`,{className:`athlete-list`,children:a.map(t=>(0,D.jsxs)(`li`,{className:`athlete-participant`,children:[(0,D.jsxs)(`div`,{className:`athlete-row`,children:[(0,D.jsxs)(`div`,{children:[(0,D.jsx)(`strong`,{children:t.registeredByName??`Orden`}),(0,D.jsxs)(`p`,{className:`athlete-meta`,children:[(0,O.formatSoles)(t.total),` · `,t.registrations.length,` `,t.registrations.length===1?`participante`:`participantes`]})]}),(0,D.jsx)(s,{tone:k[t.status],children:O.registrationOrderStatusLabels[t.status]})]}),(0,D.jsx)(`ul`,{className:`athlete-list`,children:t.registrations.map(t=>(0,D.jsxs)(`li`,{className:`athlete-row`,children:[(0,D.jsxs)(`span`,{children:[t.fullName,(0,D.jsxs)(`span`,{className:`athlete-meta`,children:[` `,`· `,t.modalityName,t.category?` · ${t.category}`:``,t.minor?` · menor`:``]})]}),(0,D.jsx)(c,{label:`Emergencia`,href:n.panel.registrantEmergency(e,t.id),linkAs:m,variant:`ghost`,size:`sm`,leadingIcon:`alert`})]},t.id))}),t.status===`rejected`&&!!t.rejectionReason&&(0,D.jsxs)(u,{tone:`muted`,children:[`Motivo: `,t.rejectionReason]}),t.status===`in_review`&&(0,D.jsx)(E,{id:t.id,total:t.total,payerName:t.registeredByName,operationNumber:t.operationNumber,reading:t.proofReading,proofSrc:r??n.panel.registrationPaymentProof(t.id),action:g.bind(null,{eventId:e,orderId:t.id})})]},t.id))}):(0,D.jsx)(u,{tone:`muted`,children:`Todavía no hay órdenes de inscripción.`})})}})))()}var M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{i(),M=a(),S(),y(),j(),r(),{expect:N,userEvent:P,within:F}=__STORYBOOK_MODULE_TEST__,I={title:`Product/OrderReviewPanel`,component:A,tags:[`autodocs`],args:{eventId:_.id,orders:C,proofSrc:v},decorators:[e=>(0,M.jsx)(`div`,{style:{maxWidth:900},children:(0,M.jsx)(e,{})})],parameters:{nextjs:{appDirectory:!0}}},L={play:async({canvasElement:e})=>{let t=F(e);await N(t.getByText(`Coincide`)).toBeVisible(),await N(t.getByLabelText(`Código de seguridad 4 8 2`)).toHaveTextContent(`482`),await N(t.getByRole(`button`,{name:`Confirmar pago`})).toBeEnabled()}},R={args:{orders:x},play:async({canvasElement:e})=>{let t=F(e);await N(t.getByText(`Revisar`)).toBeVisible(),await N(t.getByText(`El número de operación ya se usó en otra orden.`)).toBeVisible(),await N(t.getByText(`No se pudo leer`)).toBeVisible(),await N(t.getByText(`Revisar a mano`)).toBeVisible();let[n]=t.getAllByRole(`button`,{name:`Confirmar pago`});await N(n).toBeDisabled(),await P.click(t.getAllByRole(`checkbox`,{name:`Ya lo comprobé en mi Yape`})[0]),await N(n).toBeEnabled()}},z={args:{orders:[]}},B=[`ToReview`,`NeedsCheck`,`NothingToReview`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('Coincide')).toBeVisible();
        await expect(canvas.getByLabelText('Código de seguridad 4 8 2')).toHaveTextContent('482');
        await expect(canvas.getByRole('button', { name: 'Confirmar pago' })).toBeEnabled();
    },
}`,...L.parameters?.docs?.source},description:{story:`The reading matches: the security code in large type and one-tap confirmation.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
    args: { orders: ordersToCheck },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('Revisar')).toBeVisible();

        await expect(
            canvas.getByText('El número de operación ya se usó en otra orden.'),
        ).toBeVisible();

        await expect(canvas.getByText('No se pudo leer')).toBeVisible();
        await expect(canvas.getByText('Revisar a mano')).toBeVisible();
        const [first] = canvas.getAllByRole('button', { name: 'Confirmar pago' });

        await expect(first).toBeDisabled();

        await userEvent.click(
            canvas.getAllByRole('checkbox', { name: 'Ya lo comprobé en mi Yape' })[0],
        );

        await expect(first).toBeEnabled();
    },
}`,...R.parameters?.docs?.source},description:{story:`Something does not match, could not be read or is reviewed by hand: confirming asks for
«Ya lo comprobé en mi Yape».`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{ args: { orders: [] } }`,...z.parameters?.docs?.source}}}})))()}V();export{R as NeedsCheck,z as NothingToReview,L as ToReview,B as __namedExportsOrder,I as default};