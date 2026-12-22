import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{G as t,U as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./react-Cdudld29.js";import{t as o}from"./jsx-runtime-mpJRzLmx.js";import{r as s}from"./dist-C6EDL9hm.js";import{t as c}from"./Badge-CStOsaAN.js";import{t as l}from"./Button-CLDUPR7k.js";import{t as u}from"./Caption-DZavU1IP.js";import{t as d}from"./Badge-C7gOdhok.js";import{t as ee}from"./Grid-CE-i5Ir8.js";import{t as f}from"./IconButton-BuJNx6J_.js";import{t as p}from"./Inline-DaD_dinF.js";import{t as te}from"./Input-Dw9XoIRX.js";import{t as m}from"./Link-B7j71XgX.js";import{t as ne}from"./Select-Dn7onvY6.js";import{t as h}from"./Stack-BzsPddKl.js";import{t as g}from"./Text-z5p241Lp.js";import{t as _}from"./IconButton-DzKwm-DL.js";import{t as v}from"./Button-Wgnj0NJk.js";import{t as y}from"./Alert-C0eSjBtX.js";import{t as re}from"./Select-CD-svbMI.js";import{t as ie}from"./Caption-nBj8RyZp.js";import{t as b}from"./Text-BwZFn6zg.js";import{t as ae}from"./FileUpload-BZDxdcEu.js";import{t as oe}from"./FormField-Bv20T82Y.js";import{t as se}from"./Panel-DALVJ1Od.js";import{t as ce}from"./Input-JClwF-Bv.js";import{r as x,u as le}from"./demo-CiShVsz7.js";import{t as ue}from"./Alert-D4xV_WbG.js";import{t as de}from"./Stack-B5fdNxjQ.js";import{t as et}from"./DataTable-CpSlFMGr.js";import{t as tt}from"./Dialog-Bm6IgVjM.js";import{t as nt}from"./FormField-BMZkMdu5.js";import{t as rt}from"./Grid-CbUQeUXL.js";import{t as it}from"./Inline-Qd61iXTg.js";import{t as at}from"./Panel-bQKxXHTp.js";import{t as ot}from"./Link-DnSIXV8M.js";import{t as st}from"./Dialog-CwmByb8C.js";import{t as ct}from"./DataTable-DoFqoEcd.js";import{t as lt}from"./FileUpload-B_eq75b5.js";import{n as ut,t as dt}from"./api-client-CUAGOj-Z.js";import{n as en,r as tn}from"./sponsors-DOOJWjoZ.js";import{n as S,t as nn}from"./sponsors-DiSdYtG3.js";async function rn(e,t,n){return await x(),n?.get(`name`)===`Auspiciador 31`?{attempt:t.attempt,error:`Cada evento puede tener hasta 30 auspiciadores.`}:{sponsor:S[0],attempt:(t.attempt??0)+1,message:`Agua Andina se agregó a los auspiciadores.`}}async function an(e,t,n){return await x(),n?.get(`logo`)instanceof File?{sponsor:S[0],error:`Guardamos los datos de Agua Andina, pero su logo no se subió. No pudimos usar ese SVG. Inténtalo de nuevo.`}:{sponsor:S[0],message:`Cambios guardados.`}}async function on(e,t,n){return await x(),{message:`${n} ya no está entre los auspiciadores.`}}async function sn(){return await x(),{message:`Orden guardado.`}}var C;function w(){return(w=e((()=>{le(),nn(),C=`Auspiciador 31`})))()}var T,E,cn,D,O;function k(){return(k=e((()=>{T=s(),E={name:``,tier:`official`,url:``},cn=e=>{let t=e.type||(/\.svg$/i.test(e.name)?`image/svg+xml`:``);return!T.SPONSOR_LOGO_TYPES.includes(t)||e.size>T.SPONSOR_LOGO_MAX_BYTES?T.sponsorMessages.logo:``},D=e=>(0,T.sortSponsors)(e),O=(e,t,n)=>{let r=D(e),i=r.findIndex(e=>e.id===t),a=i+n;if(i<0||a<0||a>=r.length||r[a].tier!==r[i].tier)return null;let o=r.map(e=>e.id);return[o[i],o[a]]=[o[a],o[i]],o}})))()}var A,ln,un,dn;function er(){return(er=e((()=>{A=o(),ln=s(),d(),v(),ie(),_(),it(),ot(),b(),ct(),k(),tn(),un={principal:`success`,official:`info`,collaborator:`neutral`},dn=({eventTitle:e,sponsors:t,busy:n,onMove:r,onEdit:i,onRemove:a})=>{let o=D(t);return(0,A.jsx)(et,{caption:`Auspiciadores de ${e}`,columns:[{key:`sponsor`,header:`Auspiciador`,render:e=>(0,A.jsxs)(`div`,{className:`sponsor-row`,children:[(0,A.jsx)(`span`,{className:`sponsor-tile sponsor-tile-thumb`,children:(0,A.jsx)(en,{sponsor:e,decorative:!0})}),(0,A.jsx)(g,{size:`label`,weight:`bold`,children:e.name})]})},{key:`tier`,header:`Nivel`,render:e=>(0,A.jsx)(c,{tone:un[e.tier],children:ln.sponsorTierLabels[e.tier]})},{key:`url`,header:`Enlace`,render:e=>e.url?(0,A.jsx)(m,{href:e.url,external:!0,className:`sponsor-url`,children:e.url.replace(/^https:\/\//,``)}):(0,A.jsx)(u,{children:`Sin enlace`})},{key:`actions`,header:`Acciones`,kind:`actions`,render:e=>(0,A.jsxs)(p,{gap:1,className:`sponsor-actions`,children:[(0,A.jsx)(f,{icon:`arrow-up`,size:`sm`,label:`Subir a ${e.name}`,disabled:n||!O(t,e.id,-1),onClick:()=>{r(e,-1)}}),(0,A.jsx)(f,{icon:`arrow-down`,size:`sm`,label:`Bajar a ${e.name}`,disabled:n||!O(t,e.id,1),onClick:()=>{r(e,1)}}),(0,A.jsx)(l,{label:`Editar`,"aria-label":`Editar a ${e.name}`,size:`sm`,variant:`ghost`,leadingIcon:`edit`,disabled:n,onClick:()=>{i(e)}}),(0,A.jsx)(l,{label:`Quitar`,"aria-label":`Quitar a ${e.name}`,size:`sm`,variant:`ghost`,leadingIcon:`trash`,disabled:n,onClick:()=>{a(e)}})]})}],rows:o,rowKey:e=>e.id,stackOn:`mobile`,emptyTitle:`Aún no hay auspiciadores`,emptyDescription:`Los que agregues aparecerán aquí y en la página pública del evento.`})}})))()}var j,tr;function nr(){return(nr=e((()=>{j=o(),v(),b(),st(),tr=({sponsor:e,busy:t,onCancel:n,onConfirm:r})=>(0,j.jsx)(tt,{open:!!e,title:`¿Quitar auspiciador?`,onClose:()=>{n()},actions:(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(l,{label:`Cancelar`,variant:`ghost`,onClick:()=>{n()}}),(0,j.jsx)(l,{label:`Quitar`,variant:`danger`,loading:t,onClick:()=>{r()}})]}),children:(0,j.jsx)(g,{children:e?`${e.name} dejará de aparecer en las páginas del evento. También se borran su logo y sus clics.`:``})})})))()}var M,N,P,rr,ir,ar,or,F;function sr(){return(sr=e((()=>{M=o(),N=a(),P=s(),ut(),v(),rt(),it(),ce(),re(),de(),lt(),nt(),k(),rr=P.SPONSOR_TIERS.map(e=>({value:e,label:P.sponsorTierLabels[e]})),ir=e=>e?{name:e.name,tier:e.tier,url:e.url??``}:E,ar=(e,t)=>{let n=new FormData(e);return n.delete(`logo`),t&&n.set(`logo`,t.file),t===null&&n.set(`remove-logo`,`1`),n},or=e=>{let[t,n]=(0,N.useState)(void 0),[r,i]=(0,N.useState)(``),a=(0,N.useRef)(null);(0,N.useEffect)(()=>()=>{t?.url&&URL.revokeObjectURL(t.url)},[t]);let o=()=>{a.current&&(a.current.value=``)};return{logo:t,logoError:r,picker:a,preview:t===void 0?dt(e?.logoUrl??void 0):t?.url,choose:e=>{if(!e)return;let t=cn(e);i(t),t?(o(),n(void 0)):n({file:e,url:URL.createObjectURL(e)})},remove:()=>{o(),n(null),i(``)},discard:()=>{o(),n(void 0),i(``)}}},F=({idPrefix:e,state:t,sponsor:n,onSubmit:r,pending:i,disabled:a,submitLabel:o})=>{let[s,c]=(0,N.useState)(()=>t.values??ir(n)),{logo:u,logoError:d,picker:f,preview:m,choose:g,remove:_,discard:v}=or(n),y=t.fields??{},[re,ie]=(0,N.useState)(t);re!==t&&(ie(t),t.values&&c(t.values));let b=e=>t=>{let{value:n}=t.currentTarget;c(t=>({...t,[e]:n}))};return(0,M.jsx)(`form`,{noValidate:!0,onSubmit:e=>{e.preventDefault(),d?f.current?.focus():r(ar(e.currentTarget,u))},children:(0,M.jsx)(`fieldset`,{disabled:i||a,className:`form-fieldset`,children:(0,M.jsxs)(h,{gap:4,children:[(0,M.jsxs)(ee,{layout:`fields`,gap:4,children:[(0,M.jsx)(te,{id:`${e}-name`,name:`name`,label:`Nombre`,required:!0,maxLength:P.SPONSOR_NAME_MAX,value:s.name,onChange:b(`name`),error:y.name}),(0,M.jsx)(oe,{label:`Nivel`,error:y.tier,children:(0,M.jsx)(ne,{name:`tier`,options:rr,value:s.tier,onChange:e=>{let t=e.currentTarget.value;c(e=>({...e,tier:t}))}})}),(0,M.jsx)(te,{id:`${e}-url`,name:`url`,label:`Enlace`,type:`url`,inputMode:`url`,maxLength:P.SPONSOR_URL_MAX,placeholder:`https://`,hint:`Opcional. Solo direcciones seguras (https://). Se abre en una pestaña nueva.`,value:s.url,onChange:b(`url`),error:y.url})]}),(0,M.jsx)(ae,{id:`${e}-logo`,name:`logo`,label:`Logo`,help:`PNG, JPG o SVG · Hasta 512 KB · Fondo transparente o blanco`,accept:`image/png,image/jpeg,image/svg+xml,.svg`,chooseLabel:`Subir logo`,changeLabel:`Cambiar logo`,removeLabel:`Quitar logo`,preview:m,filename:u?.file.name,error:d||y.logo,inputRef:f,onChoose:g,onRemove:m?_:void 0}),!!d&&(0,M.jsx)(p,{gap:2,children:(0,M.jsx)(l,{label:`Seguir sin ese archivo`,size:`sm`,variant:`ghost`,onClick:v})}),(0,M.jsx)(p,{gap:2,children:(0,M.jsx)(l,{label:o,type:`submit`,variant:`brand`,loading:i})})]})})})}})))()}var I,L,R,z,cr,lr,ur;function dr(){return(dr=e((()=>{I=o(),n(),L=a(),R=s(),w(),de(),ue(),at(),st(),k(),er(),nr(),sr(),z=e=>{let t=(0,L.useRef)(e);return(0,L.useEffect)(()=>{t.current=e}),t},cr=({eventId:e,full:t,onDone:n})=>{let[r,i,a]=(0,L.useActionState)(rn.bind(null,e),{}),o=z(n);return(0,L.useEffect)(()=>{(r.message||r.sponsor)&&o.current(r)},[r,o]),(0,I.jsxs)(h,{gap:3,children:[(0,I.jsx)(F,{idPrefix:`sponsor-new`,state:r.sponsor?{}:r,onSubmit:e=>{(0,L.startTransition)(()=>{i(e)})},pending:a,disabled:t,submitLabel:`Agregar auspiciador`},r.attempt??0),t?(0,I.jsxs)(y,{tone:`warning`,children:[`El evento ya tiene `,R.SPONSOR_MAX_PER_EVENT,` auspiciadores. Quita uno para agregar otro.`]}):null,!!r.error&&!r.sponsor&&(0,I.jsx)(y,{tone:`danger`,children:r.error})]})},lr=({eventId:e,sponsor:t,onClose:n,onSaved:r})=>{let[i,a,o]=(0,L.useActionState)(an.bind(null,{eventId:e,sponsorId:t.id}),{}),s=z({onClose:n,onSaved:r});return(0,L.useEffect)(()=>{i.message?s.current.onClose(i):i.sponsor&&s.current.onSaved()},[i,s]),(0,I.jsx)(tt,{open:!0,title:`Editar ${t.name}`,onClose:()=>{n()},children:(0,I.jsxs)(h,{gap:3,children:[(0,I.jsx)(F,{idPrefix:`sponsor-edit`,state:i,sponsor:t,pending:o,submitLabel:`Guardar cambios`,onSubmit:e=>{(0,L.startTransition)(()=>{a(e)})}}),!!i.error&&(0,I.jsx)(y,{tone:`danger`,children:i.error})]})})},ur=({eventId:e,eventTitle:n,sponsors:r})=>{let i=t(),[a,o]=(0,L.useState)(null),[s,c]=(0,L.useState)(null),[l,u]=(0,L.useState)(null),[d,ee]=(0,L.useTransition)(),f=e=>{e&&o(e),i.refresh()},p=e=>{ee(async()=>{f(await e())})};return(0,I.jsxs)(h,{gap:5,children:[(0,I.jsx)(se,{title:`Agregar auspiciador`,description:`Los auspiciadores principales salen más grandes en la página del evento y también en resultados y podios.`,metrics:[{label:`Auspiciadores`,value:`${r.length} de ${R.SPONSOR_MAX_PER_EVENT}`}],children:(0,I.jsx)(cr,{eventId:e,full:r.length>=R.SPONSOR_MAX_PER_EVENT,onDone:f})}),(0,I.jsx)(se,{title:`Auspiciadores del evento`,description:`En el orden en que se muestran. Usa las flechas para cambiar el orden dentro de cada nivel.`,children:(0,I.jsxs)(h,{gap:3,children:[!!a?.message&&(0,I.jsx)(y,{tone:`success`,onDismiss:()=>{o(null)},children:a.message}),!!a?.error&&(0,I.jsx)(y,{tone:`danger`,onDismiss:()=>{o(null)},children:a.error}),(0,I.jsx)(dn,{eventTitle:n,sponsors:r,busy:d,onMove:(t,n)=>{let i=O(r,t.id,n);i&&p(()=>sn(e,i))},onEdit:c,onRemove:u})]})}),!!s&&(0,I.jsx)(lr,{eventId:e,sponsor:s,onSaved:()=>{i.refresh()},onClose:e=>{c(null),e&&f(e)}},s.id),(0,I.jsx)(tr,{sponsor:l,busy:d,onCancel:()=>{u(null)},onConfirm:()=>{let t=l;u(null),t&&p(()=>on(e,t.id,t.name))}})]})}})))()}var B,V,H,U,W,G,K,q,J,Y,ei,ti,X,Z,Q,ni;function $(){return($=e((()=>{i(),B=o(),w(),nn(),dr(),r(),{expect:V,userEvent:H,waitFor:U,within:W}=__STORYBOOK_MODULE_TEST__,G={title:`Product/EventSponsorsPanel`,component:ur,args:{eventId:S[0].eventId,eventTitle:`Trail del Valle 2027`,sponsors:S},decorators:[e=>(0,B.jsx)(`div`,{style:{maxWidth:1040},children:(0,B.jsx)(e,{})})],parameters:{docs:{description:{component:`«Auspiciadores» in the event management: add, edit, reorder within a tier and remove. Fictional sponsors.`}},nextjs:{appDirectory:!0}}},K={play:async({canvasElement:e})=>{let t=W(e);await V(t.getByText(`8 de 30`)).toBeVisible(),await V(t.getByRole(`button`,{name:`Subir a Agua Andina`})).toBeDisabled(),await V(t.getByRole(`button`,{name:`Bajar a Agua Andina`})).toBeEnabled(),await V(t.getByRole(`button`,{name:`Bajar a Ruta Sur`})).toBeDisabled()}},q={args:{sponsors:[]},play:async({canvasElement:e})=>{let t=W(e);await V(t.getByText(`Aún no hay auspiciadores`)).toBeVisible();let n=t.getByRole(`combobox`,{name:`Nivel`});await H.click(n),await H.click(t.getByRole(`option`,{name:`Colaborador`})),await V(n).toHaveTextContent(`Colaborador`),await V(e.querySelector(`select[name="tier"]`)).toHaveValue(`collaborator`)}},J={args:{sponsors:Array.from({length:30},(e,t)=>({...S[t%S.length],id:`00000000-0000-4000-8000-${String(t).padStart(12,`0`)}`,position:t}))},play:async({canvasElement:e})=>{await V(W(e).getByText(/El evento ya tiene 30 auspiciadores/)).toBeVisible()}},Y={globals:{viewport:{value:`compact`,isRotated:!1}}},ei=()=>new File([new Uint8Array(524289)],`grande.png`,{type:`image/png`}),ti=()=>new File([new Uint8Array([137,80,78,71])],`logo.png`,{type:`image/png`}),X={args:{sponsors:[]},play:async({canvasElement:e})=>{let t=W(e),n=()=>t.getByLabelText(/Nombre/);await H.type(n(),`Agua Andina`),await H.click(t.getByRole(`button`,{name:`Agregar auspiciador`})),await U(()=>V(t.getByText(`Agua Andina se agregó a los auspiciadores.`)).toBeVisible()),await V(n()).toHaveValue(``),await H.type(n(),C),await H.type(t.getByLabelText(/^Enlace/),`https://auspiciador.test`),await H.click(t.getByRole(`button`,{name:`Agregar auspiciador`})),await U(()=>V(t.getByText(`Cada evento puede tener hasta 30 auspiciadores.`)).toBeVisible()),await V(n()).toHaveValue(C),await V(t.getByLabelText(/^Enlace/)).toHaveValue(`https://auspiciador.test`)}},Z={args:{sponsors:[]},play:async({canvasElement:e})=>{let t=W(e);await H.type(t.getByLabelText(/Nombre/),`Ruta Sur`),await H.upload(t.getByLabelText(`Logo`),ei()),await V(t.getByText(`El logo debe ser PNG, JPG o SVG y pesar hasta 512 KB.`)).toBeVisible(),await H.click(t.getByRole(`button`,{name:`Agregar auspiciador`})),await new Promise(e=>{setTimeout(e,600)}),await V(t.queryByText(/se agregó a los auspiciadores/)).toBeNull(),await V(t.getByLabelText(/Nombre/)).toHaveValue(`Ruta Sur`),await H.click(t.getByRole(`button`,{name:`Seguir sin ese archivo`})),await V(t.queryByText(`El logo debe ser PNG, JPG o SVG y pesar hasta 512 KB.`)).toBeNull(),await H.click(t.getByRole(`button`,{name:`Agregar auspiciador`})),await U(()=>V(t.getByText(/se agregó a los auspiciadores/)).toBeVisible())}},Q={play:async({canvasElement:e})=>{let t=W(e);await H.click(t.getByRole(`button`,{name:`Editar a Agua Andina`}));let n=W(await W(e.ownerDocument.body).findByRole(`dialog`));await H.upload(n.getByLabelText(`Logo`),ti()),await H.click(n.getByRole(`button`,{name:`Guardar cambios`})),await U(()=>V(n.getByText(/Guardamos los datos de Agua Andina, pero su logo no se subió/)).toBeVisible()),await V(t.queryByText(`Cambios guardados.`)).toBeNull()}},ni=[`WithSponsors`,`Empty`,`Full`,`Mobile`,`AddFailureKeepsForm`,`RefusedLogoBlocksSubmit`,`EditLogoFails`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('8 de 30')).toBeVisible();
        // The first of each tier cannot go up; the last cannot go down.
        await expect(canvas.getByRole('button', { name: 'Subir a Agua Andina' })).toBeDisabled();
        await expect(canvas.getByRole('button', { name: 'Bajar a Agua Andina' })).toBeEnabled();
        await expect(canvas.getByRole('button', { name: 'Bajar a Ruta Sur' })).toBeDisabled();
    },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
    args: { sponsors: [] },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('Aún no hay auspiciadores')).toBeVisible();
        // Picking a tier keeps the form working (regression: the value was read after the event was gone).
        const tier = canvas.getByRole('combobox', { name: 'Nivel' });

        await userEvent.click(tier);
        await userEvent.click(canvas.getByRole('option', { name: 'Colaborador' }));
        await expect(tier).toHaveTextContent('Colaborador');

        await expect(canvasElement.querySelector('select[name="tier"]')).toHaveValue(
            'collaborator',
        );
    },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
    args: {
        sponsors: Array.from({ length: 30 }, (_, index) => ({
            ...managedSponsors[index % managedSponsors.length],
            id: \`00000000-0000-4000-8000-\${String(index).padStart(12, '0')}\`,
            position: index,
        })),
    },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText(/El evento ya tiene 30 auspiciadores/),
        ).toBeVisible();
    },
}`,...J.parameters?.docs?.source},description:{story:`At 30 the form is disabled and says why.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{ globals: { viewport: { value: 'compact', isRotated: false } } }`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
    args: { sponsors: [] },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const name = () => canvas.getByLabelText(/Nombre/);

        await userEvent.type(name(), 'Agua Andina');
        await userEvent.click(canvas.getByRole('button', { name: 'Agregar auspiciador' }));

        await waitFor(() =>
            expect(canvas.getByText('Agua Andina se agregó a los auspiciadores.')).toBeVisible(),
        );

        await expect(name()).toHaveValue('');
        await userEvent.type(name(), REFUSED_SPONSOR_NAME);
        await userEvent.type(canvas.getByLabelText(/^Enlace/), 'https://auspiciador.test');
        await userEvent.click(canvas.getByRole('button', { name: 'Agregar auspiciador' }));

        await waitFor(() =>
            expect(
                canvas.getByText('Cada evento puede tener hasta 30 auspiciadores.'),
            ).toBeVisible(),
        );

        await expect(name()).toHaveValue(REFUSED_SPONSOR_NAME);
        await expect(canvas.getByLabelText(/^Enlace/)).toHaveValue('https://auspiciador.test');
    },
}`,...X.parameters?.docs?.source},description:{story:`A failed add after a successful one keeps what was typed (the form only empties after an add).`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    args: { sponsors: [] },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByLabelText(/Nombre/), 'Ruta Sur');
        await userEvent.upload(canvas.getByLabelText('Logo'), bigPng());

        await expect(
            canvas.getByText('El logo debe ser PNG, JPG o SVG y pesar hasta 512 KB.'),
        ).toBeVisible();

        await userEvent.click(canvas.getByRole('button', { name: 'Agregar auspiciador' }));

        await new Promise((resolve) => {
            setTimeout(resolve, 600);
        });

        await expect(canvas.queryByText(/se agregó a los auspiciadores/)).toBeNull();
        await expect(canvas.getByLabelText(/Nombre/)).toHaveValue('Ruta Sur');
        // Going on without the refused file clears the message and lets the sponsor be added without a logo.
        await userEvent.click(canvas.getByRole('button', { name: 'Seguir sin ese archivo' }));

        await expect(
            canvas.queryByText('El logo debe ser PNG, JPG o SVG y pesar hasta 512 KB.'),
        ).toBeNull();

        await userEvent.click(canvas.getByRole('button', { name: 'Agregar auspiciador' }));

        await waitFor(() =>
            expect(canvas.getByText(/se agregó a los auspiciadores/)).toBeVisible(),
        );
    },
}`,...Z.parameters?.docs?.source},description:{story:`A logo refused in the browser (too heavy) blocks «Agregar» until it is replaced or discarded.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Editar a Agua Andina' }));
        const dialog = within(await within(canvasElement.ownerDocument.body).findByRole('dialog'));

        await userEvent.upload(dialog.getByLabelText('Logo'), smallPng());
        await userEvent.click(dialog.getByRole('button', { name: 'Guardar cambios' }));

        await waitFor(() =>
            expect(
                dialog.getByText(/Guardamos los datos de Agua Andina, pero su logo no se subió/),
            ).toBeVisible(),
        );

        await expect(canvas.queryByText('Cambios guardados.')).toBeNull();
    },
}`,...Q.parameters?.docs?.source},description:{story:`Data saved but the logo refused: the dialog stays open and says what was saved.`,...Q.parameters?.docs?.description}}}})))()}$();export{X as AddFailureKeepsForm,Q as EditLogoFails,q as Empty,J as Full,Y as Mobile,Z as RefusedLogoBlocksSubmit,K as WithSponsors,ni as __namedExportsOrder,G as default};