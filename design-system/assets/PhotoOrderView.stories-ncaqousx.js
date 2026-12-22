import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./jsx-runtime-mpJRzLmx.js";import{r as o}from"./dist-C6EDL9hm.js";import{t as s}from"./Badge-CStOsaAN.js";import{t as c}from"./Button-CLDUPR7k.js";import{t as ee}from"./Badge-C7gOdhok.js";import{t as l}from"./Text-z5p241Lp.js";import{t as te}from"./Button-Wgnj0NJk.js";import{t as u}from"./Alert-C0eSjBtX.js";import{t as ne}from"./EmptyState-DyJtKaPr.js";import{t as re}from"./EmptyState-Ci7gMs23.js";import{t as ie}from"./Text-BwZFn6zg.js";import{t as d}from"./Alert-D4xV_WbG.js";import{n as ae,t as oe}from"./link-DbOSYULC.js";import{i as f,o as se}from"./athletes-C049rByk.js";import"./public-pages-I2DsCjB-.js";import{i as p,n as m,r as h,t as g}from"./YapePaymentStep-D5YstKtP.js";import{c as ce,f as le}from"./photos-Cmkqcp3B.js";import{c as _,d as v,f as y,h as b,o as x,r as S}from"./photo-format-DQgT2ejd.js";import{n as ue,t as de}from"./SiteBreadcrumbs-Bxp1IOZc.js";import"./photos-r_jQslmF.js";import{a as C,n as w,r as T,t as E}from"./photo-orders-C3Qjhgoq.js";var D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{D=a(),oe(),O=o(),ee(),te(),ie(),d(),re(),p(),m(),ue(),x(),t(),k=({order:e,now:t,photoUrl:r=y,qrSrc:i})=>{let a=e.paymentProvider===`yape-direct`&&(0,O.canUploadPhotoPaymentProof)(e.status),o=j(e,t);return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(M,{order:e}),(0,D.jsxs)(`div`,{className:`pub-container pub-body order-body`,children:[(0,D.jsx)(N,{order:e,awaitsYape:a}),a?(0,D.jsx)(P,{order:e,qrSrc:i}):null,(0,D.jsx)(F,{order:e,expired:o}),(0,D.jsxs)(`section`,{className:`pub-section`,"aria-labelledby":`order-photos-title`,children:[(0,D.jsx)(`h2`,{id:`order-photos-title`,className:`pub-h2`,children:A(e)}),(0,D.jsx)(`ul`,{className:`order-photos`,"aria-label":`Fotos del pedido`,children:e.items.map((t,n)=>(0,D.jsx)(I,{item:t,index:n,paid:e.status===`paid`,photoUrl:r},t.photoId))})]}),(0,D.jsxs)(`section`,{className:`order-total`,"aria-label":`Total del pedido`,children:[(0,D.jsxs)(l,{children:[v(e.items.length),e.kind===`package`?` en el paquete`:``]}),(0,D.jsxs)(l,{weight:`bold`,children:[`Total: `,b(e.total)]})]}),(0,D.jsx)(c,{label:`Volver a la galería`,variant:`outline`,href:n.eventPhotos(e.album.eventId,{bib:e.bib}),linkAs:ae})]})]})},A=e=>e.kind===`package`?e.bib?`Todas tus fotos del dorsal ${e.bib}`:`Todas tus fotos de la búsqueda por selfie`:`Tus fotos`,j=(e,t)=>e.status===`paid`&&e.downloadsExpireAt!==null&&new Date(e.downloadsExpireAt).getTime()<=t,M=({order:e})=>{let t=_[e.status];return(0,D.jsx)(`section`,{className:`pub-head`,"aria-labelledby":`order-title`,children:(0,D.jsxs)(`div`,{className:`pub-container`,children:[(0,D.jsx)(de,{items:[{label:`Inicio`,href:n.home()},{label:e.album.eventTitle,href:n.event(e.album.eventId)},{label:`Pedido ${e.code}`}]}),(0,D.jsx)(`p`,{className:`pub-kicker`,children:`Pedido de fotos`}),(0,D.jsxs)(`h1`,{id:`order-title`,className:`pub-h1`,children:[`Pedido `,e.code]}),(0,D.jsxs)(`p`,{className:`pub-meta`,children:[(0,D.jsx)(s,{tone:t.tone,children:t.label}),` `,e.album.eventTitle,` · Fotos de `,e.album.photographerName,` · `,S(e.createdAt)]})]})})},N=({order:e,awaitsYape:t})=>(0,D.jsxs)(D.Fragment,{children:[e.status===`pending`&&!t&&(0,D.jsxs)(u,{tone:`warning`,title:`Pago pendiente`,children:[`Te enviamos el pedido a `,e.buyerEmail,`. Cuando se confirme el pago, aquí y en tu correo aparecerán los enlaces para descargar tus fotos.`]}),e.status===`rejected`&&(0,D.jsxs)(u,{tone:`danger`,title:`El fotógrafo no pudo confirmar tu pago`,children:[e.rejectionReason?`Motivo: ${e.rejectionReason}. `:``,`Revisa el pago y sube otra captura.`]})]}),P=({order:e,qrSrc:t})=>{let r=e.payment??null;return(0,D.jsxs)(`section`,{className:`pub-section order-pay`,"aria-labelledby":`order-payment-title`,children:[(0,D.jsxs)(`h2`,{id:`order-payment-title`,className:`pub-h2`,children:[`Paga con Yape a `,e.album.photographerName]}),(0,D.jsxs)(l,{tone:`muted`,children:[`El pago va directo al fotógrafo. Cuando lo confirme, aquí y en tu correo (`,e.buyerEmail,`) aparecerán los enlaces para descargar tus fotos.`]}),r?(0,D.jsx)(g,{orderId:e.id,total:e.total,payment:r,qrPath:n.orderYapeQr(e.id),payee:`el fotógrafo`,qrSrc:t}):(0,D.jsx)(u,{tone:`warning`,title:`El fotógrafo ya no tiene Yape registrado`,children:`Si ya le pagaste, sube la captura y él la revisará. Si todavía no pagas, espera a que lo registre otra vez o escríbenos.`}),(0,D.jsx)(h,{orderId:e.id,retry:e.status===`rejected`,uploadPath:n.orderPaymentProof(e.id)})]})},F=({order:e,expired:t})=>(0,D.jsxs)(D.Fragment,{children:[e.status===`in_review`&&(0,D.jsxs)(u,{tone:`info`,title:`Recibimos tu captura`,children:[e.album.photographerName,` la compara con su Yape y confirma el pago. Cuando lo haga, aquí y en tu correo (`,e.buyerEmail,`) aparecerán los enlaces para descargar tus fotos.`]}),e.status===`cancelled`&&(0,D.jsx)(u,{tone:`info`,title:`Pedido cancelado`,children:`Este pedido se canceló y no tiene descargas. Puedes hacer otro desde la galería.`}),e.status===`paid`&&!t&&!!e.downloadsExpireAt&&(0,D.jsxs)(u,{tone:`success`,title:`Tus fotos están listas`,children:[`Descárgalas sin marca de agua hasta el `,S(e.downloadsExpireAt),` (hora de Perú). Cada foto se puede descargar `,O.PHOTO_DOWNLOAD_LIMIT,` veces.`]}),t?(0,D.jsx)(u,{tone:`warning`,title:`Los enlaces vencieron`,children:`Las descargas de este pedido ya no están disponibles. Si necesitas ayuda, escríbenos.`}):null]}),I=({item:e,index:t,paid:n,photoUrl:r})=>(0,D.jsxs)(`li`,{className:`order-photo`,"data-removed":e.removed||void 0,children:[e.removed?(0,D.jsx)(ne,{icon:`image`,title:`Foto ${t+1} retirada`,description:O.removedPhotoLabel}):(0,D.jsx)(`img`,{src:r(e.photoId),alt:`Foto ${t+1}, con marca de agua`,loading:`lazy`}),(0,D.jsxs)(`div`,{className:`order-photo-body`,children:[(0,D.jsxs)(l,{size:`caption`,tone:`muted`,children:[e.unitPrice===null?`En el paquete`:b(e.unitPrice),n?` · ${e.downloads} de ${O.PHOTO_DOWNLOAD_LIMIT} descargas`:``]}),!!e.downloadPath&&(0,D.jsx)(c,{label:`Descargar`,"aria-label":`Descargar la foto ${t+1}`,size:`sm`,leadingIcon:`download`,href:e.downloadPath})]})]})})))()}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{i(),se(),E(),ce(),L(),r(),{expect:R,within:z}=__STORYBOOK_MODULE_TEST__,B={title:`Product/PhotoOrderView`,component:k,tags:[`autodocs`],parameters:{layout:`fullscreen`,nextjs:{appDirectory:!0}},args:{order:T(),now:new Date(`2027-03-13T12:00:00.000Z`).getTime(),photoUrl:()=>le}},V={play:async({canvasElement:e})=>{let t=z(e);await R(t.getByText(`Pago pendiente`)).toBeInTheDocument(),await R(t.queryByRole(`link`,{name:/Descargar/})).not.toBeInTheDocument()}},H={args:{order:w},play:async({canvasElement:e})=>{let t=z(e);await R(t.getByText(`Tus fotos están listas`)).toBeInTheDocument(),await R(t.getAllByRole(`link`,{name:/Descargar la foto/})).toHaveLength(3)}},U={args:{order:T({kind:`package`,bib:`1234`,total:40,items:T().items.map(e=>({...e,unitPrice:null}))})}},W={args:{order:w,now:new Date(`2027-03-25T12:00:00.000Z`).getTime()},play:async({canvasElement:e})=>{await R(z(e).getByText(`Los enlaces vencieron`)).toBeInTheDocument()}},G={args:{order:T({status:`cancelled`,cancelledAt:`2027-03-12T15:00:00.000Z`})}},K={args:{order:{...w,items:w.items.map((e,t)=>t===1?{...e,removed:!0,downloadPath:null}:e)}},play:async({canvasElement:e})=>{let t=z(e);await R(t.getByText(`Foto 2 retirada`)).toBeInTheDocument(),await R(t.queryByRole(`button`,{name:`Descargar la foto 2`})).not.toBeInTheDocument()}},q={args:{order:{...w,kind:`package`,bib:null}}},J={args:{order:C,qrSrc:f},play:async({canvasElement:e})=>{let t=z(e);await R(t.getByRole(`heading`,{name:/Paga con Yape a/})).toBeInTheDocument(),await R(t.queryByText(`Pago pendiente`)).not.toBeInTheDocument()}},Y={args:{order:{...C,status:`in_review`,proofUploadedAt:`2027-03-12T14:03:00.000Z`,operationNumber:`03456789`}},play:async({canvasElement:e})=>{let t=z(e);await R(t.getByText(`Recibimos tu captura`)).toBeInTheDocument(),await R(t.queryByRole(`heading`,{name:/Paga con Yape a/})).not.toBeInTheDocument()}},X={args:{order:{...C,status:`rejected`,rejectionReason:`El monto no coincide con el pedido.`},qrSrc:f},play:async({canvasElement:e})=>{let t=z(e);await R(t.getByText(`El fotógrafo no pudo confirmar tu pago`)).toBeInTheDocument(),await R(t.getByText(/El monto no coincide con el pedido/)).toBeInTheDocument()}},Z={args:{order:{...C,status:`rejected`,rejectionReason:`No encuentro el pago.`,payment:void 0}},play:async({canvasElement:e})=>{let t=z(e);await R(t.getByText(`El fotógrafo ya no tiene Yape registrado`)).toBeInTheDocument(),await R(t.getByRole(`button`,{name:`Enviar captura`})).toBeInTheDocument()}},Q=[`Pending`,`Paid`,`Package`,`Expired`,`Cancelled`,`RemovedPhoto`,`SelfiePackage`,`YapePending`,`InReview`,`Rejected`,`YapeRemoved`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('Pago pendiente')).toBeInTheDocument();
        await expect(canvas.queryByRole('link', { name: /Descargar/ })).not.toBeInTheDocument();
    },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
    args: { order: paidPhotoOrder },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('Tus fotos están listas')).toBeInTheDocument();
        await expect(canvas.getAllByRole('link', { name: /Descargar la foto/ })).toHaveLength(3);
    },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
    args: {
        order: photoOrder({
            kind: 'package',
            bib: '1234',
            total: 40,
            items: photoOrder().items.map((item) => ({ ...item, unitPrice: null })),
        }),
    },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
    args: { order: paidPhotoOrder, now: new Date('2027-03-25T12:00:00.000Z').getTime() },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByText('Los enlaces vencieron')).toBeInTheDocument();
    },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
    args: { order: photoOrder({ status: 'cancelled', cancelledAt: '2027-03-12T15:00:00.000Z' }) },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
    args: {
        order: {
            ...paidPhotoOrder,
            items: paidPhotoOrder.items.map((item, index) =>
                index === 1 ? { ...item, removed: true, downloadPath: null } : item,
            ),
        },
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('Foto 2 retirada')).toBeInTheDocument();

        await expect(
            canvas.queryByRole('button', { name: 'Descargar la foto 2' }),
        ).not.toBeInTheDocument();
    },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
    args: { order: { ...paidPhotoOrder, kind: 'package', bib: null } },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
    args: { order: yapePhotoOrder, qrSrc: demoYapeQr },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('heading', { name: /Paga con Yape a/ })).toBeInTheDocument();
        await expect(canvas.queryByText('Pago pendiente')).not.toBeInTheDocument();
    },
}`,...J.parameters?.docs?.source},description:{story:`Direct Yape payment: the photographer's QR and number, and the Yape screenshot upload.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
    args: {
        order: {
            ...yapePhotoOrder,
            status: 'in_review',
            proofUploadedAt: '2027-03-12T14:03:00.000Z',
            operationNumber: '03456789',
        },
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('Recibimos tu captura')).toBeInTheDocument();

        await expect(
            canvas.queryByRole('heading', { name: /Paga con Yape a/ }),
        ).not.toBeInTheDocument();
    },
}`,...Y.parameters?.docs?.source},description:{story:`The screenshot is uploaded: it waits for the photographer to confirm it.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
    args: {
        order: {
            ...yapePhotoOrder,
            status: 'rejected',
            rejectionReason: 'El monto no coincide con el pedido.',
        },
        qrSrc: demoYapeQr,
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByText('El fotógrafo no pudo confirmar tu pago'),
        ).toBeInTheDocument();

        await expect(canvas.getByText(/El monto no coincide con el pedido/)).toBeInTheDocument();
    },
}`,...X.parameters?.docs?.source},description:{story:`The photographer rejected the screenshot with a reason: another one can be uploaded.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    args: {
        order: {
            ...yapePhotoOrder,
            status: 'rejected',
            rejectionReason: 'No encuentro el pago.',
            payment: undefined,
        },
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByText('El fotógrafo ya no tiene Yape registrado'),
        ).toBeInTheDocument();

        await expect(canvas.getByRole('button', { name: 'Enviar captura' })).toBeInTheDocument();
    },
}`,...Z.parameters?.docs?.source},description:{story:`The photographer removed their Yape after the order: the screenshot of what was already paid can
still be uploaded.`,...Z.parameters?.docs?.description}}}})))()}$();export{G as Cancelled,W as Expired,Y as InReview,U as Package,H as Paid,V as Pending,X as Rejected,K as RemovedPhoto,q as SelfiePackage,J as YapePending,Z as YapeRemoved,Q as __namedExportsOrder,B as default};