import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{G as t,U as n,l as r,u as i}from"./iframe-DAaGlq5u.js";import{n as a,t as o}from"./runtime-B1GINMZG.js";import{t as s}from"./react-Cdudld29.js";import{t as c}from"./jsx-runtime-mpJRzLmx.js";import{r as l}from"./dist-C6EDL9hm.js";import{t as u}from"./Badge-CStOsaAN.js";import{t as d}from"./Button-CLDUPR7k.js";import{t as f}from"./Badge-C7gOdhok.js";import{t as p}from"./Input-Dw9XoIRX.js";import{t as m}from"./Stack-BzsPddKl.js";import{t as h}from"./Text-z5p241Lp.js";import{t as g}from"./Button-Wgnj0NJk.js";import{t as _}from"./Alert-C0eSjBtX.js";import{t as ee}from"./EmptyState-DyJtKaPr.js";import{t as te}from"./EmptyState-Ci7gMs23.js";import{t as v}from"./Text-BwZFn6zg.js";import{t as ne}from"./Panel-DALVJ1Od.js";import{t as re}from"./Input-JClwF-Bv.js";import{t as y}from"./Alert-D4xV_WbG.js";import{t as ie}from"./Stack-B5fdNxjQ.js";import{t as ae}from"./Dialog-Bm6IgVjM.js";import{n as b,t as oe}from"./link-DbOSYULC.js";import{a as se}from"./athlete-actions-1-BWhMyQ.js";import{i as ce,m as le,o as ue,r as de}from"./athletes-C049rByk.js";import{t as et}from"./Panel-DU80WgyL.js";import"./athletes-CRWhWaYr.js";import{t as tt}from"./Dialog-CwmByb8C.js";import{a as x,n as nt,o as rt,r as S}from"./athlete-orders-rZOP6Oow.js";import{i as it,o as at,s as ot}from"./documents-CrpexxbY.js";import{r as st,t as ct}from"./results-CyEfp8Wi.js";import{n as lt,t as ut}from"./OrderReviewWatch-BbsV_BkL.js";import{i as dt,n as en,r as tn,t as nn}from"./YapePaymentStep-D5YstKtP.js";import{n as rn,t as an}from"./SignedDocumentsList-KQAg0UTb.js";import{t as on}from"./registration-order-actions-CNEYZaXd.js";import{n as sn,t as cn}from"./TransferSlot-b5I-Ffuc.js";import{a as ln,r as un}from"./result-actions-DRVoww4G.js";var C,w,dn,er;function tr(){return(tr=e((()=>{C=c(),n(),w=s(),dn=l(),on(),g(),ie(),v(),y(),tt(),er=({registrationId:e,eventId:n,fullName:r,modalityName:i,refundPolicy:a})=>{let o=t(),[s,c]=(0,w.useState)(!1),[l,u]=(0,w.useState)(null),[f,p]=(0,w.useTransition)();return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(d,{label:`Cancelar inscripción`,"aria-label":`Cancelar inscripción de ${r} en ${i}`,variant:`ghost`,size:`sm`,onClick:()=>{u(null),c(!0)}}),(0,C.jsx)(ae,{open:s,title:`¿Cancelar esta inscripción?`,onClose:()=>{f||c(!1)},actions:(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(d,{label:`Volver`,variant:`outline`,disabled:f,onClick:()=>{c(!1)}}),(0,C.jsx)(d,{label:`Cancelar inscripción`,variant:`danger`,loading:f,onClick:()=>{p(async()=>{let t=await se(e,n);t.error?u(t.error):(c(!1),o.refresh())})}})]}),children:(0,C.jsxs)(m,{gap:3,children:[(0,C.jsxs)(h,{children:[`La inscripción de `,r,` en `,i,` quedará cancelada y su cupo se liberará. No se puede deshacer.`]}),(0,C.jsx)(h,{weight:`bold`,children:`Devoluciones`}),(0,C.jsx)(h,{tone:`muted`,children:a??dn.cancellationMessages.noRefundPolicy}),!!l&&(0,C.jsx)(_,{tone:`danger`,children:l})]})})]})}})))()}var T,E,nr;function rr(){return(rr=e((()=>{T=c(),E=s(),un(),g(),re(),ie(),v(),y(),tt(),nr=({registrationId:e,eventId:t,fullName:n,modalityName:r,hasTime:i=!1})=>{let[a,o]=(0,E.useState)(!1),[s,c,l]=(0,E.useActionState)(async(n,r)=>{let i=await ln({registrationId:e,eventId:t},n,r);return i.message&&o(!1),i},{}),u=`tiempo-${e}`,f=i?`Cambiar mi tiempo`:`Registrar mi tiempo`;return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(d,{label:f,"aria-label":`${f}: ${n} en ${r}`,variant:`secondary`,size:`sm`,leadingIcon:`clock`,onClick:()=>{o(!0)}}),(0,T.jsx)(ae,{open:a,title:`Registrar tu tiempo`,onClose:()=>{l||o(!1)},actions:(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(d,{label:`Volver`,variant:`outline`,disabled:l,onClick:()=>{o(!1)}}),(0,T.jsx)(d,{label:`Guardar tiempo`,type:`submit`,form:u,loading:l})]}),children:(0,T.jsx)(`form`,{id:u,action:c,children:(0,T.jsxs)(m,{gap:3,children:[(0,T.jsxs)(h,{children:[n,` · `,r,`. Este evento no tiene resultados oficiales: tu tiempo aparecerá en la clasificación comunitaria, marcado como no oficial.`]}),(0,T.jsx)(p,{id:`${u}-time`,name:`time`,label:`Tiempo`,placeholder:`1:52:30`,autoComplete:`off`,maxLength:16,hint:`Horas, minutos y segundos (h:mm:ss) o mm:ss.`,error:s.fields?.time,required:!0}),(0,T.jsx)(p,{id:`${u}-evidence`,name:`evidenceUrl`,label:`Enlace de la actividad`,type:`url`,placeholder:`https://www.strava.com/activities/…`,maxLength:300,hint:`Pega el enlace público de tu actividad en Strava o Garmin Connect.`,error:s.fields?.evidenceUrl,required:!0}),!!s.error&&(0,T.jsx)(_,{tone:`danger`,children:s.error})]})})})]})}})))()}var D,O,ir,ar;function or(){return(or=e((()=>{D=c(),O=l(),f(),v(),rr(),ir=e=>[`Tiempo oficial ${(0,O.formatRaceTime)(e.timeMs)}`,e.overallPosition?`puesto ${e.overallPosition}`:null,e.category&&e.categoryPosition?`${e.categoryPosition}.º en ${e.category}`:null].filter(Boolean).join(` · `),ar=({registration:e,results:t,officialLoaded:n})=>{let r=t.find(e=>e.source===`official`),i=t.find(e=>e.source===`self_reported`);return(0,D.jsxs)(`div`,{className:`athlete-result`,children:[!!r&&(0,D.jsxs)(`div`,{className:`athlete-row`,children:[(0,D.jsx)(h,{size:`caption`,weight:`bold`,children:ir(r)}),(0,D.jsx)(u,{tone:`success`,children:O.resultSourceLabels.official})]}),!!i&&(0,D.jsxs)(`div`,{className:`athlete-row`,children:[(0,D.jsxs)(h,{size:`caption`,tone:`muted`,children:[r?`Tu tiempo registrado`:`Tu tiempo`,` `,(0,O.formatRaceTime)(i.timeMs),i.hidden?` · oculto por el organizador`:``]}),(0,D.jsx)(u,{tone:`warning`,children:O.resultSourceLabels.self_reported})]}),!r&&n?(0,D.jsx)(h,{size:`caption`,tone:`muted`,children:O.resultsMessages.officialMissing}):null,!r&&!n&&(0,D.jsx)(nr,{registrationId:e.id,eventId:e.eventId,fullName:e.fullName,modalityName:e.modalityName,hasTime:!!i})]})}})))()}var k,A,sr,cr,lr,ur,dr,ei,ti;function ni(){return(ni=e((()=>{k=c(),oe(),A=l(),f(),g(),v(),sn(),r(),tr(),or(),sr=({registration:e})=>e.kitDeliveredAt?(0,k.jsx)(u,{tone:`success`,children:`Kit entregado`}):e.status===`confirmed`?(0,k.jsx)(u,{tone:`success`,children:`Confirmada`}):null,cr=({registration:e,signaturesPending:t})=>(0,k.jsxs)(`div`,{className:`athlete-row`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`strong`,{children:e.fullName}),!!e.claimed&&(0,k.jsx)(u,{tone:`info`,children:e.transferred?`Cupo cedido`:`Tiene su cuenta`}),(0,k.jsxs)(`p`,{className:`athlete-meta`,children:[e.modalityName,e.category?` · ${e.category}`:``,e.bib?` · Dorsal ${e.bib}`:``,e.amount>0?` · ${(0,A.formatSoles)(e.amount)}`:` · Gratis`]})]}),t&&e.status!==`cancelled`?(0,k.jsx)(u,{tone:`warning`,children:A.SIGNATURES_PENDING_LABEL}):null,e.status===`cancelled`&&(0,k.jsx)(u,{tone:`neutral`,children:`Cancelada`}),(0,k.jsx)(sr,{registration:e})]}),lr=({registration:e,qr:t,past:n})=>e.status!==`confirmed`||n?null:(0,k.jsxs)(k.Fragment,{children:[!!t&&!e.kitDeliveredAt&&(0,k.jsxs)(`div`,{className:`athlete-qr`,children:[(0,k.jsx)(`div`,{role:`img`,"aria-label":`Código QR para recoger el kit de ${e.fullName}`,dangerouslySetInnerHTML:{__html:t}}),(0,k.jsx)(h,{size:`caption`,tone:`muted`,children:`Muéstralo al recoger el kit.`}),!!e.kitToken&&(0,k.jsxs)(h,{size:`caption`,tone:`muted`,children:[`Si no se puede escanear, dicta o envía este código:`,` `,(0,k.jsx)(`code`,{className:`athlete-kit-code`,children:e.kitToken})]})]}),(0,k.jsx)(d,{label:`Agregar al calendario`,href:i.panel.registrationCalendar(e.id),variant:`ghost`,size:`sm`,leadingIcon:`calendar`})]}),ur=({registration:e,cancellation:t,transferUntil:n})=>(0,k.jsxs)(k.Fragment,{children:[!!t&&!e.claimed&&e.status!==`cancelled`&&!e.kitDeliveredAt&&(0,k.jsx)(er,{registrationId:e.id,eventId:e.eventId,fullName:e.fullName,modalityName:e.modalityName,refundPolicy:t.refundPolicy}),!!n&&!e.claimed&&e.status===`confirmed`&&!e.kitDeliveredAt&&(0,k.jsx)(cn,{registrationId:e.id,fullName:e.fullName,modalityName:e.modalityName,limit:n,offer:e.transferOffer??null})]}),dr=({registration:e})=>e.claimed?(0,k.jsx)(h,{size:`caption`,tone:`muted`,children:e.transferred?`Este cupo se cedió: la inscripción y el código del kit ahora los ve la persona que lo aceptó.`:`Ya tiene la inscripción en su propia cuenta: el código del kit y su resultado los ve ahí.`}):null,ei=({registration:e,past:t,results:n,officialLoaded:r})=>!t||e.status!==`confirmed`?null:(0,k.jsxs)(k.Fragment,{children:[!e.claimed&&(0,k.jsx)(ar,{registration:e,results:n,officialLoaded:r}),!!e.bib&&(0,k.jsx)(d,{label:`Buscar mis fotos`,"aria-label":`Buscar mis fotos: ${e.fullName}, dorsal ${e.bib}`,href:i.eventPhotos(e.eventId,{bib:e.bib}),linkAs:b,variant:`secondary`,size:`sm`,leadingIcon:`image`})]}),ti=({registration:e,qr:t,past:n,cancellation:r,transferUntil:i,results:a,officialLoaded:o,signaturesPending:s})=>(0,k.jsxs)(`li`,{className:`athlete-participant`,children:[(0,k.jsx)(cr,{registration:e,signaturesPending:s}),(0,k.jsx)(lr,{registration:e,qr:t,past:n}),(0,k.jsx)(ur,{registration:e,cancellation:r,transferUntil:i}),(0,k.jsx)(dr,{registration:e}),(0,k.jsx)(ei,{registration:e,past:n,results:a,officialLoaded:o})]})})))()}var j,M,ri,N,ii,ai,oi,si,ci,P;function li(){return(li=e((()=>{j=c(),oe(),M=l(),f(),g(),ie(),v(),y(),lt(),dt(),en(),et(),rn(),r(),ni(),ri={pending_payment:`warning`,in_review:`info`,confirmed:`success`,rejected:`danger`,cancelled:`neutral`},N=e=>new Intl.DateTimeFormat(`es-PE`,{dateStyle:`full`,timeStyle:`short`,timeZone:`America/Lima`}).format(new Date(e)),ii=(e,t)=>{let n=new Set(e.registrations.map(e=>e.id)),r=t=>t.orderId===e.id||n.has(t.registrationId);return{pending:new Set((t?.pendingRegistrationIds??[]).filter(e=>n.has(e))),toSign:(t?.toSign??[]).some(e=>e.participants.some(r)),waiting:(t?.waiting??[]).filter(r),signed:(t?.signed??[]).filter(r)}},ai=(e,t)=>{let n=new Date(e.event.date).getTime()<t,r={allowsCancellation:e.event.allowsCancellation,cancellationDeadline:e.event.cancellationDeadline,eventDate:e.event.date},i=e.status!==`cancelled`&&e.status!==`in_review`&&!n&&(0,M.athleteCancellationClosed)(r,t)===null,a={allowsTransfer:!!e.event.allowsTransfer,transferDeadline:e.event.transferDeadline??null,eventDate:e.event.date},o=!n&&(0,M.transferClosed)(a,t)===null?new Date((0,M.transferLimit)(a)).toISOString():null;return{past:n,policy:r,cancellation:i?{refundPolicy:e.event.refundPolicy}:null,transferUntil:o}},oi=({order:e})=>{let t=e.registrations.some(e=>e.transferred);return(0,j.jsx)(h,{size:`caption`,tone:`muted`,children:t?`Te cedieron este cupo: el pago lo ve la cuenta de ${e.registeredByName??`quien lo pagó`}. La inscripción ya es tuya.`:`Te inscribió ${e.registeredByName??`otra persona`}: el pago lo ve esa cuenta. La inscripción ya es tuya.`})},si=({orderId:e,active:t,documents:n})=>(0,j.jsxs)(j.Fragment,{children:[t&&n.toSign?(0,j.jsx)(_,{tone:`warning`,title:M.SIGNATURES_PENDING_LABEL,action:(0,j.jsx)(d,{label:`Firmar documentos`,href:i.panel.signDocuments({order:e}),linkAs:b,variant:`brand`,size:`sm`,leadingIcon:`edit`}),children:`El evento pide firmar documentos para esta inscripción. Léelos y fírmalos antes del evento.`}):null,t&&n.waiting.length>0?(0,j.jsx)(h,{size:`caption`,tone:`muted`,children:n.waiting.map(e=>`${e.documentTitle}: ${(0,M.signsFromOwnAccount)(e.fullName)}`).join(` `)}):null,n.signed.length>0&&(0,j.jsxs)(m,{gap:2,children:[(0,j.jsx)(h,{weight:`bold`,children:`Documentos firmados`}),(0,j.jsx)(an,{copies:n.signed})]})]}),ci=({order:e,past:t,qrSrc:n})=>{let r=e.status===`pending_payment`||e.status===`rejected`;return(0,j.jsxs)(j.Fragment,{children:[e.status===`rejected`&&!!e.rejectionReason&&(0,j.jsx)(_,{tone:`danger`,title:`El organizador rechazó el pago`,children:e.rejectionReason}),e.status===`in_review`&&(0,j.jsx)(ut,{orderId:e.id}),r&&!t?(0,j.jsxs)(m,{gap:3,children:[(0,j.jsx)(h,{weight:`bold`,children:`Paga por Yape`}),e.payment&&(e.payment.yape||e.payment.yapeQr)?(0,j.jsx)(nn,{orderId:e.id,total:e.total,payment:e.payment,qrSrc:n}):(0,j.jsxs)(h,{tone:`muted`,children:[`Paga `,(0,M.formatSoles)(e.total),`. El organizador todavía no cargó su Yape: escríbele para coordinar el pago.`]}),(0,j.jsx)(tn,{orderId:e.id,retry:e.status===`rejected`})]}):null]})},P=({order:e,kitCodes:t,now:n,results:r,officialModalityIds:a,qrSrc:o,signing:s})=>{let{past:c,policy:l,cancellation:f,transferUntil:p}=ai(e,n),g=!!e.paidByOther,_=ii(e,s),ee=e.status!==`cancelled`&&!c;return(0,j.jsx)(ne,{title:e.event.title,description:[N(e.event.date),e.event.location,e.event.city].filter(Boolean).join(` · `),action:(0,j.jsx)(u,{tone:ri[e.status],children:M.registrationOrderStatusLabels[e.status]}),children:(0,j.jsxs)(m,{gap:4,children:[g?(0,j.jsx)(oi,{order:e}):null,(0,j.jsx)(`ul`,{className:`athlete-list`,children:e.registrations.map(e=>(0,j.jsx)(ti,{registration:e,qr:t[e.id],past:c,cancellation:f,transferUntil:p,results:r.filter(t=>t.registrationId===e.id),officialLoaded:a.includes(e.modalityId),signaturesPending:_.pending.has(e.id)},e.id))}),(0,j.jsx)(si,{orderId:e.id,active:ee,documents:_}),!!f&&(0,j.jsxs)(h,{size:`caption`,tone:`muted`,children:[`Puedes cancelar hasta el`,` `,N(new Date((0,M.cancellationLimit)(l)).toISOString()),`.`]}),g?null:(0,j.jsx)(ci,{order:e,past:c,qrSrc:o}),c&&e.status===`confirmed`?(0,j.jsx)(d,{label:`Ver resultados`,href:i.eventResults(e.event.id),linkAs:b,variant:`secondary`,size:`sm`,leadingIcon:`flag`}):null,(0,j.jsx)(d,{label:`Ver evento`,href:i.event(e.event.id),linkAs:b,variant:`secondary`,size:`sm`})]})})}})))()}var F,ui;function di(){return(di=e((()=>{F=c(),oe(),g(),v(),te(),r(),li(),ui=({orders:e,kitCodes:t,now:n,results:r=[],officialModalityIds:a=[],qrSrc:o,signing:s})=>{if(!e.length)return(0,F.jsx)(ee,{icon:`calendar`,title:`Todavía no tienes inscripciones`,description:`Cuando te inscribas (o inscribas a alguien a tu cargo), aquí verás el estado, cómo pagar y tu código para recoger el kit.`,action:(0,F.jsx)(d,{label:`Explorar eventos`,href:i.events(),linkAs:b,variant:`brand`})});let c=e.filter(e=>new Date(e.event.date).getTime()>=n),l=e.filter(e=>new Date(e.event.date).getTime()<n);return(0,F.jsxs)(`div`,{className:`athlete-page`,children:[c.map(e=>(0,F.jsx)(P,{order:e,kitCodes:t,now:n,results:r,officialModalityIds:a,qrSrc:o,signing:s},e.id)),l.length>0&&(0,F.jsx)(h,{weight:`bold`,children:`Eventos pasados`}),l.map(e=>(0,F.jsx)(P,{order:e,kitCodes:t,now:n,results:r,officialModalityIds:a,qrSrc:o,signing:s},e.id))]})}})))()}var I,L,ea,ta,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,na;function ra(){return(ra=e((()=>{o(),I=c(),nt(),ue(),it(),ct(),di(),a(),{expect:L,within:ea}=__STORYBOOK_MODULE_TEST__,ta={title:`Product/MyRegistrationsView`,component:ui,tags:[`autodocs`],args:{orders:S,kitCodes:{"r-4":de},now:le},decorators:[e=>(0,I.jsx)(`div`,{style:{maxWidth:760},children:(0,I.jsx)(e,{})})],parameters:{nextjs:{appDirectory:!0}}},R={},z={args:{orders:[rt],qrSrc:ce},play:async({canvasElement:e})=>{let t=ea(e);await L(t.getByText(`S/ 100.00`,{selector:`.yape-pay-total`})).toBeVisible(),await L(t.getByRole(`img`,{name:`QR de Yape de Corre Perú Eventos`})).toBeVisible(),await L(t.getByRole(`link`,{name:`Descargar QR`})).toHaveAttribute(`href`,`/dashboard/inscripciones/o-1/qr?descargar=1`),await L(t.getByRole(`button`,{name:`Copiar el número de Yape`})).toBeVisible(),await L(t.getByText(`Paga exactamente S/ 100.00.`)).toBeVisible()}},B={args:{orders:[{...S[0],status:`rejected`,rejectionReason:`El monto de la captura no coincide con el total.`}]}},V={args:{orders:[S[1],x]}},H={args:{orders:[{...S[0],event:{...S[0].event,allowsCancellation:!0,cancellationDeadline:`2026-12-20T23:59:00-05:00`,refundPolicy:`Devolvemos el 50 % hasta 3 días antes, por Yape.`},registrations:[S[0].registrations[0],{...S[0].registrations[1],status:`cancelled`}]}]}},U={args:{orders:[x],results:st}},W={args:{orders:[x],results:[{id:`res-9`,registrationId:`r-5`,source:`self_reported`,timeMs:64e5,overallPosition:null,categoryPosition:null,category:null,evidenceUrl:`https://www.strava.com/activities/1`,hidden:!1}]}},G={args:{orders:[x],results:[],officialModalityIds:x.registrations.map(e=>e.modalityId)}},K={args:{orders:[],kitCodes:{}}},q={args:{orders:[{...S[1],registrations:[S[1].registrations[0],{...S[1].registrations[0],id:`r-6`,participantProfileId:`p-lucia`,fullName:`Lucía Paredes`,bib:null,kitToken:null,claimed:!0}]}]}},J={args:{orders:[{...S[1],paidByOther:!0,registrations:[{...S[1].registrations[0],fullName:`Lucía Paredes`}]}],kitCodes:{"r-4":de}}},Y={args:{orders:[{...S[1],event:{...S[1].event,allowsTransfer:!0,transferDeadline:null},registrations:[S[1].registrations[0],{...S[1].registrations[0],id:`r-7`,fullName:`Mateo Ramos`,transferOffer:{email:`lucia.quispe@runkay.test`,expiresAt:`2026-12-23T18:00:00-05:00`}}]}]}},X={args:{orders:[{...S[1],registrations:[{...S[1].registrations[0],fullName:`Lucía Quispe`,bib:null,kitToken:null,claimed:!0,transferred:!0}]}],kitCodes:{}}},Z={args:{orders:[{...S[1],paidByOther:!0,registeredByName:`Jorge Ramos`,registrations:[{...S[1].registrations[0],fullName:`Lucía Quispe`,transferred:!0}]}],kitCodes:{"r-4":de}}},Q={args:{orders:[S[0]],signing:ot},play:async({canvasElement:e})=>{let t=ea(e);await L(t.getAllByText(`Falta firmar`).length).toBeGreaterThan(1),await L(t.getByRole(`link`,{name:`Firmar documentos`})).toHaveAttribute(`href`,`/dashboard/inscripciones/firmar?orden=o-1`)}},$={args:{orders:[S[0]],signing:at}},na=[`PendingAndConfirmed`,`PayWithQr`,`Rejected`,`PastWithBib`,`Cancellable`,`PastWithOfficialResult`,`PastWithoutOfficialResult`,`PastOfficialNotLinked`,`Empty`,`ClaimedByTheParticipant`,`PaidByAnotherPerson`,`Transferable`,`GaveAwaySlot`,`TransferredToMe`,`SignaturesPending`,`DocumentsSigned`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
    args: { orders: [yapeOrder], qrSrc: demoYapeQr },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('S/ 100.00', { selector: '.yape-pay-total' })).toBeVisible();

        await expect(
            canvas.getByRole('img', { name: 'QR de Yape de Corre Perú Eventos' }),
        ).toBeVisible();

        await expect(canvas.getByRole('link', { name: 'Descargar QR' })).toHaveAttribute(
            'href',
            '/dashboard/inscripciones/o-1/qr?descargar=1',
        );

        await expect(
            canvas.getByRole('button', { name: 'Copiar el número de Yape' }),
        ).toBeVisible();

        await expect(canvas.getByText('Paga exactamente S/ 100.00.')).toBeVisible();
    },
}`,...z.parameters?.docs?.source},description:{story:`With the organizer's QR: exact amount, QR to scan or download, number with «Copiar» and the
three steps.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
    args: {
        orders: [
            {
                ...myOrders[0],
                status: 'rejected',
                rejectionReason: 'El monto de la captura no coincide con el total.',
            },
        ],
    },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{ args: { orders: [myOrders[1], pastOrder] } }`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
    args: {
        orders: [
            {
                ...myOrders[0],
                event: {
                    ...myOrders[0].event,
                    allowsCancellation: true,
                    cancellationDeadline: '2026-12-20T23:59:00-05:00',
                    refundPolicy: 'Devolvemos el 50 % hasta 3 días antes, por Yape.',
                },
                registrations: [
                    myOrders[0].registrations[0],
                    { ...myOrders[0].registrations[1], status: 'cancelled' },
                ],
            },
        ],
    },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{ args: { orders: [pastOrder], results: myResults } }`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
    args: {
        orders: [pastOrder],
        results: [
            {
                id: 'res-9',
                registrationId: 'r-5',
                source: 'self_reported',
                timeMs: 6_400_000,
                overallPosition: null,
                categoryPosition: null,
                category: null,
                evidenceUrl: 'https://www.strava.com/activities/1',
                hidden: false,
            },
        ],
    },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
    args: {
        orders: [pastOrder],
        results: [],
        officialModalityIds: pastOrder.registrations.map((registration) => registration.modalityId),
    },
}`,...G.parameters?.docs?.source},description:{story:`The modality already has official results but the person was not linked: they are asked to
write to the organizer.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{ args: { orders: [], kitCodes: {} } }`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
    args: {
        orders: [
            {
                ...myOrders[1],
                registrations: [
                    myOrders[1].registrations[0],
                    {
                        ...myOrders[1].registrations[0],
                        id: 'r-6',
                        participantProfileId: 'p-lucia',
                        fullName: 'Lucía Paredes',
                        bib: null,
                        kitToken: null,
                        claimed: true,
                    },
                ],
            },
        ],
    },
}`,...q.parameters?.docs?.source},description:{story:`Phase 3b: Lucía now has her account; the payer sees only her name, modality and status.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
    args: {
        orders: [
            {
                ...myOrders[1],
                paidByOther: true,
                registrations: [{ ...myOrders[1].registrations[0], fullName: 'Lucía Paredes' }],
            },
        ],
        kitCodes: { 'r-4': demoQr },
    },
}`,...J.parameters?.docs?.source},description:{story:`What Lucía sees: her registration, paid by someone else, with the kit code but no payments or
cancellation.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
    args: {
        orders: [
            {
                ...myOrders[1],
                event: { ...myOrders[1].event, allowsTransfer: true, transferDeadline: null },
                registrations: [
                    myOrders[1].registrations[0],
                    {
                        ...myOrders[1].registrations[0],
                        id: 'r-7',
                        fullName: 'Mateo Ramos',
                        transferOffer: {
                            email: 'lucia.quispe@runkay.test',
                            expiresAt: '2026-12-23T18:00:00-05:00',
                        },
                    },
                ],
            },
        ],
    },
}`,...Y.parameters?.docs?.source},description:{story:`The event allows transferring the spot: «Ceder mi cupo» on each confirmed registration; one is
already offered.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
    args: {
        orders: [
            {
                ...myOrders[1],
                registrations: [
                    {
                        ...myOrders[1].registrations[0],
                        fullName: 'Lucía Quispe',
                        bib: null,
                        kitToken: null,
                        claimed: true,
                        transferred: true,
                    },
                ],
            },
        ],
        kitCodes: {},
    },
}`,...X.parameters?.docs?.source},description:{story:`Whoever transferred the spot no longer sees the details or the kit code.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    args: {
        orders: [
            {
                ...myOrders[1],
                paidByOther: true,
                registeredByName: 'Jorge Ramos',
                registrations: [
                    {
                        ...myOrders[1].registrations[0],
                        fullName: 'Lucía Quispe',
                        transferred: true,
                    },
                ],
            },
        ],
        kitCodes: { 'r-4': demoQr },
    },
}`,...Z.parameters?.docs?.source},description:{story:`What the person who accepted the spot sees: it is theirs, with their own kit code.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
    args: { orders: [myOrders[0]], signing: signingOverview },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getAllByText('Falta firmar').length).toBeGreaterThan(1);

        await expect(canvas.getByRole('link', { name: 'Firmar documentos' })).toHaveAttribute(
            'href',
            '/dashboard/inscripciones/firmar?orden=o-1',
        );
    },
}`,...Q.parameters?.docs?.source},description:{story:`The event asks for a signature: «Falta firmar» on each participant and the button to go sign
before paying.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{ args: { orders: [myOrders[0]], signing: signedOverview } }`,...$.parameters?.docs?.source},description:{story:`Already signed: the copies with «Descargar» and the code to verify them.`,...$.parameters?.docs?.description}}}})))()}ra();export{H as Cancellable,q as ClaimedByTheParticipant,$ as DocumentsSigned,K as Empty,X as GaveAwaySlot,J as PaidByAnotherPerson,G as PastOfficialNotLinked,V as PastWithBib,U as PastWithOfficialResult,W as PastWithoutOfficialResult,z as PayWithQr,R as PendingAndConfirmed,B as Rejected,Q as SignaturesPending,Y as Transferable,Z as TransferredToMe,na as __namedExportsOrder,ta as default};