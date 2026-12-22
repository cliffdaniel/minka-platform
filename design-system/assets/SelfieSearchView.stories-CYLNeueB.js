import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./react-Cdudld29.js";import{t as o}from"./jsx-runtime-mpJRzLmx.js";import{r as s}from"./dist-C6EDL9hm.js";import{t as c}from"./Button-CLDUPR7k.js";import{t as ee}from"./Checkbox-DlxTkTLj.js";import{t as l}from"./Link-B7j71XgX.js";import{t as u}from"./Stack-BzsPddKl.js";import{t as d}from"./Text-z5p241Lp.js";import{t as f}from"./Button-Wgnj0NJk.js";import{t as p}from"./Alert-C0eSjBtX.js";import{t as m}from"./Text-BwZFn6zg.js";import{t as te}from"./FileUpload-BZDxdcEu.js";import{t as ne}from"./Panel-DALVJ1Od.js";import{t as h}from"./Alert-D4xV_WbG.js";import{t as g}from"./Stack-B5fdNxjQ.js";import{n as re,t as _}from"./link-DbOSYULC.js";import{t as v}from"./Checkbox-CA7CN91g.js";import{t as y}from"./Panel-bQKxXHTp.js";import{t as b}from"./Link-DnSIXV8M.js";import"./public-pages-I2DsCjB-.js";import{t as x}from"./FileUpload-B_eq75b5.js";import{a as S,c as ie,f as ae,s as oe}from"./photos-Cmkqcp3B.js";import{a as se,i as C,m as ce,o as w}from"./photo-format-DQgT2ejd.js";import{n as le,t as ue}from"./SiteBreadcrumbs-Bxp1IOZc.js";import"./photos-r_jQslmF.js";import{n as de,t as et}from"./AlbumGallery-CyvLpfgx.js";var T,tt;function E(){return(E=e((()=>{T=o(),le(),w(),t(),tt=({album:e,galleryPath:t})=>{let r=e.title??`Fotos de ${e.photographer.name}`;return(0,T.jsx)(`section`,{className:`pub-head`,"aria-labelledby":`selfie-title`,children:(0,T.jsxs)(`div`,{className:`pub-container`,children:[(0,T.jsx)(ue,{items:[{label:`Inicio`,href:n.home()},{label:e.event.title,href:n.event(e.event.id)},{label:r,href:t},{label:`Buscar con selfie`}]}),(0,T.jsxs)(`p`,{className:`pub-kicker`,children:[e.event.title,` · `,C(e.event.date)]}),(0,T.jsx)(`h1`,{id:`selfie-title`,className:`pub-h1`,children:`Busca tus fotos con una selfie`}),(0,T.jsxs)(`p`,{className:`pub-meta`,children:[`En el álbum `,r,`, por `,e.photographer.name,`.`]})]})})}})))()}var D,O,k;function A(){return(A=e((()=>{D=o(),O=s(),b(),m(),w(),k=({selfie:e,galleryPath:t})=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(`ul`,{className:`selfie-notice`,children:[(0,D.jsxs)(`li`,{children:[`Comparamos tu rostro `,(0,D.jsx)(`strong`,{children:`solo con las fotos de este álbum`}),` para encontrar las tuyas.`]}),e.adultsOnly?(0,D.jsx)(`li`,{children:(0,O.adultSelfieNotice)(e.adultMinAge)}):null,(0,D.jsxs)(`li`,{children:[(0,D.jsx)(`strong`,{children:`Tu selfie no se guarda`}),`: la usamos para buscar y la descartamos. No queda en `,O.BRAND_NAME,` ni en el servicio de reconocimiento.`]}),(0,D.jsxs)(`li`,{children:[`Los datos de los rostros de las fotos de este álbum se borran el`,` `,(0,D.jsx)(`strong`,{children:C(e.deleteAt)}),`, `,e.retentionDays,` días después del evento.`]}),(0,D.jsx)(`li`,{children:`Si sales en una foto y quieres que la quitemos, ábrela y usa «Pedir que quiten esta foto».`}),(0,D.jsx)(`li`,{children:`Busca solo tus propias fotos. No está permitido buscar a otras personas.`})]}),(0,D.jsxs)(d,{size:`caption`,tone:`muted`,children:[(0,D.jsx)(l,{href:O.faceSearchNoticePath,external:!0,children:`Lee el aviso completo de la búsqueda por selfie`}),`. Si prefieres no usarla, `,(0,D.jsx)(l,{href:t,children:`busca por tu número de dorsal`}),`.`]})]})})))()}var j,M,N,P;function F(){return(F=e((()=>{j=a(),M=s(),N=[`image/jpeg`,`image/png`,`image/webp`],P=()=>{let[e,t]=(0,j.useState)(null),[n,r]=(0,j.useState)(null),[i,a]=(0,j.useState)();return(0,j.useEffect)(()=>()=>{n&&URL.revokeObjectURL(n)},[n]),{selfie:e,preview:n,fileError:i,choose:e=>{e&&(N.includes(e.type)?e.size>M.SELFIE_MAX_BYTES?a(M.faceSearchMessages.tooLarge):(a(void 0),t(e),r(URL.createObjectURL(e))):a(M.faceSearchMessages.invalidImage))},forget:()=>{t(null),r(null)}}}})))()}var I,L,R,z,B;function V(){return(V=e((()=>{I=o(),_(),L=a(),R=s(),f(),v(),g(),h(),x(),y(),de(),w(),E(),A(),F(),z=e=>async(t,n)=>{let r=new FormData;r.set(`consentVersion`,n),r.set(`selfie`,t);try{let t=await fetch(`${ce(e.event.id,e.id)}/buscar`,{method:`POST`,body:r}),n=await t.json().catch(()=>({}));return t.ok?n:{error:typeof n.message==`string`?n.message:`No pudimos buscar tus fotos. Inténtalo de nuevo.`}}catch{return{error:`No pudimos conectar con ${R.BRAND_NAME}. Inténtalo de nuevo.`}}},B=({album:e,search:t=z(e),photoUrl:n})=>{let[r,i]=(0,L.useState)(!1),{selfie:a,preview:o,fileError:s,choose:l,forget:d}=P(),[f,m]=(0,L.useState)(null),[h,g]=(0,L.useState)(!1),[_,v]=(0,L.useState)(null),y=se(e.event.id,e.id),b=e=>{m(null),l(e)},x=async()=>{if(!a||!r)return;g(!0),m(null);let e=await t(a,R.FACE_SEARCH_CONSENT_VERSION);g(!1),`error`in e?m(e.error):(d(),v(e))};return _?(0,I.jsx)(et,{album:e,initial:{items:_.items,total:_.total},bib:null,match:{token:_.matchToken,expiresAt:_.expiresAt,onReset:()=>{v(null)}},photoUrl:n}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(tt,{album:e,galleryPath:y}),(0,I.jsx)(`div`,{className:`pub-container pub-body selfie-body`,children:e.selfie.available?(0,I.jsx)(ne,{title:`Antes de buscar`,description:`Lee cómo funciona. Es corto.`,children:(0,I.jsxs)(u,{gap:4,children:[(0,I.jsx)(k,{selfie:e.selfie,galleryPath:y}),(0,I.jsx)(ee,{name:`consent`,checked:r,onChange:e=>{i(e.currentTarget.checked),e.currentTarget.checked||d()},label:R.faceSearchConsentLabel}),r?(0,I.jsx)(te,{label:`Tu selfie`,help:`Una foto de tu cara, de frente y con buena luz. JPEG, PNG o WebP de hasta 10 MB.`,accept:N.join(`,`),name:`selfie`,preview:o,filename:a?.name,error:s,chooseLabel:`Tomar o elegir selfie`,changeLabel:`Cambiar selfie`,removeLabel:`Quitar selfie`,onChoose:b,onRemove:d}):null,!!f&&(0,I.jsx)(p,{tone:`danger`,children:f}),(0,I.jsx)(c,{label:h?`Buscando tus fotos…`:`Buscar mis fotos`,leadingIcon:`search`,disabled:!r||!a||h,onClick:()=>{x()}})]})}):(0,I.jsxs)(u,{gap:4,children:[(0,I.jsx)(p,{tone:`info`,children:R.faceSearchMessages.unavailable}),(0,I.jsx)(c,{label:`Volver al álbum`,variant:`outline`,href:y,linkAs:re})]})})]})}})))()}var H,U,W,G,K,q,J,Y,X,Z,Q,$,nt;function rt(){return(rt=e((()=>{i(),H=s(),ie(),V(),r(),{expect:U,userEvent:W,within:G}=__STORYBOOK_MODULE_TEST__,K=()=>Promise.resolve({items:oe.slice(0,3),total:3,matchToken:`firma-de-demostracion`,expiresAt:`2027-03-15T14:00:00.000Z`}),q={title:`Product/SelfieSearchView`,component:B,tags:[`autodocs`],parameters:{layout:`fullscreen`,nextjs:{appDirectory:!0}},args:{album:S(),search:K,photoUrl:()=>ae}},J=()=>new File([`selfie`],`selfie.jpg`,{type:`image/jpeg`}),Y={play:async({canvasElement:e})=>{let t=G(e);await U(t.getByRole(`checkbox`,{name:H.faceSearchConsentLabel})).not.toBeChecked(),await U(t.queryByLabelText(`Tu selfie`)).not.toBeInTheDocument(),await U(t.getByRole(`button`,{name:`Buscar mis fotos`})).toBeDisabled(),await U(t.getByText(/Tu selfie no se guarda/)).toBeInTheDocument()}},X={play:async({canvasElement:e})=>{let t=G(e);await W.click(t.getByRole(`checkbox`,{name:H.faceSearchConsentLabel})),await W.upload(t.getByLabelText(`Tu selfie`),J()),await W.click(t.getByRole(`button`,{name:`Buscar mis fotos`})),await U(await t.findByText(`Encontramos 3 fotos con tu selfie.`)).toBeInTheDocument()}},Z={args:{search:()=>Promise.resolve({error:H.faceSearchMessages.limit})},play:async({canvasElement:e})=>{let t=G(e);await W.click(t.getByRole(`checkbox`,{name:H.faceSearchConsentLabel})),await W.upload(t.getByLabelText(`Tu selfie`),J()),await W.click(t.getByRole(`button`,{name:`Buscar mis fotos`})),await U(await t.findByText(H.faceSearchMessages.limit)).toBeInTheDocument()}},Q={args:{album:S({selfie:{available:!1,deleteAt:`2027-06-08T12:00:00.000Z`,retentionDays:90,adultsOnly:!1,adultMinAge:21}})},play:async({canvasElement:e})=>{await U(G(e).getByText(H.faceSearchMessages.unavailable)).toBeInTheDocument()}},$={args:{album:S({selfie:{available:!0,deleteAt:`2027-06-08T12:00:00.000Z`,retentionDays:90,adultsOnly:!0,adultMinAge:21}}),search:()=>Promise.resolve({error:H.faceSearchMessages.adultsOnly})},play:async({canvasElement:e})=>{let t=G(e);await U(t.getByText((0,H.adultSelfieNotice)(21))).toBeInTheDocument(),await W.click(t.getByRole(`checkbox`,{name:H.faceSearchConsentLabel})),await W.upload(t.getByLabelText(`Tu selfie`),J()),await W.click(t.getByRole(`button`,{name:`Buscar mis fotos`})),await U(await t.findByText(H.faceSearchMessages.adultsOnly)).toBeInTheDocument()}},nt=[`Consent`,`Results`,`Refused`,`Unavailable`,`AdultsOnly`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByRole('checkbox', { name: faceSearchConsentLabel }),
        ).not.toBeChecked();

        await expect(canvas.queryByLabelText('Tu selfie')).not.toBeInTheDocument();
        await expect(canvas.getByRole('button', { name: 'Buscar mis fotos' })).toBeDisabled();
        await expect(canvas.getByText(/Tu selfie no se guarda/)).toBeInTheDocument();
    },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('checkbox', { name: faceSearchConsentLabel }));
        await userEvent.upload(canvas.getByLabelText('Tu selfie'), selfie());
        await userEvent.click(canvas.getByRole('button', { name: 'Buscar mis fotos' }));

        await expect(
            await canvas.findByText('Encontramos 3 fotos con tu selfie.'),
        ).toBeInTheDocument();
    },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    args: {
        search: () => Promise.resolve({ error: faceSearchMessages.limit }),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('checkbox', { name: faceSearchConsentLabel }));
        await userEvent.upload(canvas.getByLabelText('Tu selfie'), selfie());
        await userEvent.click(canvas.getByRole('button', { name: 'Buscar mis fotos' }));
        await expect(await canvas.findByText(faceSearchMessages.limit)).toBeInTheDocument();
    },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
    args: {
        album: galleryAlbum({
            selfie: {
                available: false,
                deleteAt: '2027-06-08T12:00:00.000Z',
                retentionDays: 90,
                adultsOnly: false,
                adultMinAge: 21,
            },
        }),
    },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText(faceSearchMessages.unavailable),
        ).toBeInTheDocument();
    },
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
    args: {
        album: galleryAlbum({
            selfie: {
                available: true,
                deleteAt: '2027-06-08T12:00:00.000Z',
                retentionDays: 90,
                adultsOnly: true,
                adultMinAge: 21,
            },
        }),
        search: () => Promise.resolve({ error: faceSearchMessages.adultsOnly }),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText(adultSelfieNotice(21))).toBeInTheDocument();
        await userEvent.click(canvas.getByRole('checkbox', { name: faceSearchConsentLabel }));
        await userEvent.upload(canvas.getByLabelText('Tu selfie'), selfie());
        await userEvent.click(canvas.getByRole('button', { name: 'Buscar mis fotos' }));
        await expect(await canvas.findByText(faceSearchMessages.adultsOnly)).toBeInTheDocument();
    },
}`,...$.parameters?.docs?.source},description:{story:`An event with a kids race: the notice says the search is adults only, and a selfie that does not look adult is refused.`,...$.parameters?.docs?.description}}}})))()}rt();export{$ as AdultsOnly,Y as Consent,Z as Refused,X as Results,Q as Unavailable,nt as __namedExportsOrder,q as default};