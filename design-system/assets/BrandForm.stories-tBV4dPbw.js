import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./react-Cdudld29.js";import{t as o}from"./jsx-runtime-mpJRzLmx.js";import{r as s}from"./dist-C6EDL9hm.js";import{t as c}from"./Badge-CStOsaAN.js";import{t as l}from"./Button-CLDUPR7k.js";import{t as u}from"./Badge-C7gOdhok.js";import{n as d,t as f}from"./GridItem-DqidU6MG.js";import{t as p}from"./Grid-CE-i5Ir8.js";import{n as ee,t as te}from"./ValidatedForm-Dmv8lO0U.js";import{t as m}from"./Input-Dw9XoIRX.js";import{t as h}from"./Link-B7j71XgX.js";import{t as g}from"./Radio-C26731PF.js";import{t as _}from"./Select-Dn7onvY6.js";import{t as v}from"./Stack-BzsPddKl.js";import{t as ne}from"./Text-z5p241Lp.js";import{t as re}from"./Textarea-mD5PAWsd.js";import{t as ie}from"./Button-Wgnj0NJk.js";import{t as y}from"./Alert-C0eSjBtX.js";import{t as ae}from"./Select-CD-svbMI.js";import{t as oe}from"./Text-BwZFn6zg.js";import{t as se}from"./FileUpload-BZDxdcEu.js";import{t as ce}from"./Textarea-rBgV1O2y.js";import{t as b}from"./FormField-Bv20T82Y.js";import{t as le}from"./FormFooter-DxpVl8dP.js";import{t as x}from"./Panel-DALVJ1Od.js";import{t as ue}from"./Input-JClwF-Bv.js";import{a as de,r as et,u as tt}from"./demo-CiShVsz7.js";import{t as nt}from"./Alert-D4xV_WbG.js";import{t as rt}from"./Stack-B5fdNxjQ.js";import{n as it,t as at}from"./link-DbOSYULC.js";import{t as ot}from"./FormField-BMZkMdu5.js";import{t as S}from"./Grid-CbUQeUXL.js";import{t as C}from"./Panel-bQKxXHTp.js";import{t as st}from"./Link-DnSIXV8M.js";import{t as ct}from"./FormFooter-YJ-a1ZoR.js";import{t as lt}from"./FileUpload-B_eq75b5.js";import{n as ut,t as dt}from"./api-client-CUAGOj-Z.js";import{a as w,i as en}from"./brands-CvZSKspe.js";import"./brands-COn75z_k.js";import{a as T,n as tn,r as nn,t as rn}from"./brand-form-tQDrDn_M.js";import{t as an}from"./Radio-5AXbtPgc.js";var E,D,O,k;function A(){return(A=e((()=>{E=o(),D=s(),an(),oe(),C(),O=e=>({"--brand-accent":(0,D.brandAccentVar)(e)}),k=({accent:e,error:t,onChange:n})=>(0,E.jsxs)(x,{title:`Color de acento`,description:`Se usa en la cabecera de su página y en sus eventos.`,children:[(0,E.jsxs)(`fieldset`,{className:`brand-accents`,"aria-describedby":t?`brand-accent-error`:void 0,children:[(0,E.jsx)(`legend`,{className:`ds-sr-only`,children:`Color de acento`}),D.BRAND_ACCENTS.map(t=>(0,E.jsxs)(`span`,{className:`brand-accent-option`,style:O(t),children:[(0,E.jsx)(`span`,{className:`brand-swatch`,"aria-hidden":`true`}),(0,E.jsx)(g,{name:`accent`,value:t,label:D.brandAccentLabels[t],checked:e===t,onChange:n})]},t))]}),!!t&&(0,E.jsx)(ne,{id:`brand-accent-error`,size:`caption`,tone:`danger`,children:D.brandMessages.accent})]})})))()}var j,M,on;function N(){return(N=e((()=>{j=o(),M=s(),S(),f(),ue(),ae(),ce(),ot(),C(),t(),on=({organizers:e,editing:t,values:r,fields:i,onChange:a})=>(0,j.jsx)(x,{title:`Identidad`,description:`Cómo se presenta la marca en su página y en sus eventos.`,children:(0,j.jsxs)(p,{layout:`fields`,gap:4,children:[!!e&&(0,j.jsx)(d,{span:`full`,children:(0,j.jsx)(b,{label:`Organización dueña`,helper:`Solo puede usar la marca en sus propios eventos y circuitos.`,children:(0,j.jsx)(_,{id:`brand-organizer`,name:`organizerId`,required:!0,placeholder:`Elige una organización`,options:e.map(e=>({value:e.id,label:e.name}))})})}),(0,j.jsx)(d,{span:`full`,children:(0,j.jsx)(m,{id:`brand-name`,name:`name`,label:`Nombre`,required:!0,maxLength:M.BRAND_NAME_MAX,value:r.name,onChange:a(`name`),error:i.name})}),(0,j.jsx)(d,{span:`full`,children:(0,j.jsx)(m,{id:`brand-slug`,name:`slug`,label:`Dirección de la página`,maxLength:M.BRAND_SLUG_MAX,placeholder:`se-crea-con-el-nombre`,leading:n.brand(``),hint:t?`Letras minúsculas, números y guiones. Si la cambias, la dirección anterior deja de funcionar.`:`Letras minúsculas, números y guiones. Si la dejas vacía, se crea con el nombre.`,required:t,value:r.slug,onChange:a(`slug`),error:i.slug})}),(0,j.jsx)(d,{span:`full`,children:(0,j.jsx)(b,{label:`Descripción`,optional:!0,error:i.description,children:(0,j.jsx)(re,{name:`description`,rows:4,maxLength:M.BRAND_DESCRIPTION_MAX,showCount:!0,value:r.description,onChange:a(`description`)})})})]})})})))()}var sn,cn,ln;function un(){return(un=e((()=>{sn=o(),ut(),lt(),cn={logo:{label:`Logo de la marca`,help:`PNG o JPG · Hasta 512 KB · Cuadrado`,choose:`Subir logo`,change:`Cambiar logo`,remove:`Quitar logo`},cover:{label:`Portada de la marca`,help:`PNG o JPG · Hasta 512 KB · Horizontal, 4 a 1`,choose:`Subir portada`,change:`Cambiar portada`,remove:`Quitar portada`}},ln=({kind:e,chosen:t,savedUrl:n,error:r,inputRef:i,onChoose:a,onRemove:o})=>{let s=cn[e],c=t===void 0?dt(n??void 0):t?.url;return(0,sn.jsx)(se,{id:`brand-${e}`,name:e,label:s.label,help:s.help,accept:`image/png,image/jpeg`,chooseLabel:s.choose,changeLabel:s.change,removeLabel:s.remove,preview:c,filename:t?.file.name,error:r,inputRef:i,onChoose:a,onRemove:o})}})))()}var P,F,dn;function er(){return(er=e((()=>{P=o(),S(),ue(),C(),T(),F=300,dn=({values:e,fields:t,onChange:n})=>(0,P.jsx)(x,{title:`Enlaces`,description:`Su sitio web y sus redes; deja vacíos los que no uses.`,children:(0,P.jsxs)(p,{layout:`fields`,gap:4,children:[(0,P.jsx)(m,{id:`brand-website`,name:`website`,label:`Sitio web`,type:`url`,maxLength:F,placeholder:`https://`,value:e.website,onChange:n(`website`),error:t.website}),nn.map(({key:r,label:i,placeholder:a})=>(0,P.jsx)(m,{id:`brand-${r}`,name:r,label:i,placeholder:a,maxLength:F,hint:`Usuario o enlace`,value:e[r],onChange:n(r),error:t[r]},r))]})})})))()}var I,L,tr,nr;function rr(){return(rr=e((()=>{I=o(),at(),L=a(),tr=s(),u(),ie(),st(),rt(),nt(),C(),t(),nr=({brand:e,setStatus:t,onChange:r})=>{let[i,a]=(0,L.useState)({}),[o,s]=(0,L.useTransition)(),u=e.status,d=u===`hidden`,f=e=>{s(async()=>{let n=await t(e);n.brand&&r(n.brand),a(n)})};return(0,I.jsx)(x,{title:`Visibilidad`,description:d?`Oculta: su página no es pública y sus eventos no la muestran. Puedes volver a mostrarla cuando quieras.`:`Visible: su página es pública y sus eventos muestran su cabecera.`,children:(0,I.jsxs)(v,{gap:3,children:[(0,I.jsxs)(`div`,{className:`brand-status`,children:[(0,I.jsxs)(v,{gap:1,children:[(0,I.jsx)(c,{tone:u===`active`?`success`:`neutral`,children:tr.brandStatusLabels[u]}),u===`active`&&(0,I.jsx)(h,{href:n.brand(e.slug),linkAs:it,children:`Ver su página`})]}),(0,I.jsx)(l,{label:d?`Mostrar marca`:`Ocultar marca`,variant:`secondary`,leadingIcon:d?`eye`:`eye-off`,loading:o,onClick:()=>{f(d?`active`:`hidden`)}})]}),!!i.error&&(0,I.jsx)(y,{tone:`danger`,children:i.error}),!!i.message&&(0,I.jsx)(y,{tone:`success`,children:i.message})]})})}})))()}var R,ir,ar,or;function sr(){return(sr=e((()=>{R=a(),T(),ir=[`logo`,`cover`],ar=()=>{let[e,t]=(0,R.useState)({logo:void 0,cover:void 0}),[n,r]=(0,R.useState)({logo:``,cover:``}),i={logo:(0,R.useRef)(null),cover:(0,R.useRef)(null)};return(0,R.useEffect)(()=>{let t=[e.logo?.url,e.cover?.url];return()=>{for(let e of t)e&&URL.revokeObjectURL(e)}},[e]),{chosen:e,errors:n,pickers:i,choose:(e,n)=>{if(!n)return;let i=tn(n);r(t=>({...t,[e]:i})),i||t(t=>({...t,[e]:{file:n,url:URL.createObjectURL(n)}}))},remove:e=>{let n=i[e].current;n&&(n.value=``),t(t=>({...t,[e]:null})),r(t=>({...t,[e]:``}))},forget:()=>{t({logo:void 0,cover:void 0})}}},or=(e,t)=>{for(let n of ir){e.delete(n);let r=t[n];r&&e.set(n,r.file),r===null&&e.set(`remove-${n}`,`1`)}}})))()}var z,B,V,cr,lr;function ur(){return(ur=e((()=>{z=o(),B=a(),ie(),S(),rt(),nt(),ct(),C(),te(),T(),A(),N(),un(),er(),rr(),sr(),V=e=>e?{name:e.name,slug:e.slug,description:e.description??``,website:e.website??``,instagram:e.instagram??``,facebook:e.facebook??``,tiktok:e.tiktok??``,strava:e.strava??``,accent:e.accent}:rn,cr=({state:e,editing:t,pending:n})=>(0,z.jsxs)(z.Fragment,{children:[!!e.error&&(0,z.jsx)(y,{tone:`danger`,children:e.error}),!!e.message&&(0,z.jsx)(y,{tone:`success`,children:e.message}),(0,z.jsx)(le,{note:`Los cambios se ven en su página pública al guardar.`,actions:(0,z.jsx)(l,{label:t?`Guardar cambios`:`Crear marca`,type:`submit`,variant:`brand`,loading:n})})]}),lr=({brand:e,organizers:t,save:n,setStatus:r,notice:i})=>{let[a,o,s]=(0,B.useActionState)(n,{brand:e}),[c,l]=(0,B.useState)(e),[u,d]=(0,B.useState)(()=>a.values??V(e)),f=ar(),[te,m]=(0,B.useState)(a);te!==a&&(m(a),a.values?d(a.values):a.brand&&(l(a.brand),d(V(a.brand)),f.forget()));let h=e=>t=>{let{value:n}=t.currentTarget;d(t=>({...t,[e]:n}))},g=a.fields??{},_=e=>(0,z.jsx)(ln,{kind:e,chosen:f.chosen[e],savedUrl:e===`logo`?c?.logoUrl:c?.coverUrl,error:f.errors[e]||g[e],inputRef:f.pickers[e],onChoose:t=>{f.choose(e,t)},onRemove:()=>{f.remove(e)}});return(0,z.jsxs)(`div`,{className:`brand-editor`,children:[!!i&&(0,z.jsx)(y,{tone:`success`,children:i}),(0,z.jsx)(ee,{onSubmit:e=>{e.preventDefault();let t=new FormData(e.currentTarget);or(t,f.chosen),(0,B.startTransition)(()=>{o(t)})},children:(0,z.jsxs)(v,{gap:5,children:[(0,z.jsx)(`fieldset`,{disabled:s,className:`form-fieldset`,children:(0,z.jsxs)(p,{layout:`main-aside`,align:`start`,gap:5,children:[(0,z.jsxs)(v,{gap:5,children:[(0,z.jsx)(on,{organizers:t,editing:!!e,values:u,fields:g,onChange:h}),(0,z.jsx)(dn,{values:u,fields:g,onChange:h})]}),(0,z.jsxs)(v,{gap:5,children:[(0,z.jsx)(k,{accent:u.accent,error:g.accent,onChange:h(`accent`)}),(0,z.jsx)(x,{title:`Imágenes`,description:`El logo va en su página, en sus eventos y al compartirlos; la portada, arriba de su página.`,children:(0,z.jsxs)(v,{gap:4,children:[_(`logo`),_(`cover`)]})})]})]})}),(0,z.jsx)(cr,{state:a,editing:!!e,pending:s})]})}),!!c&&!!r&&(0,z.jsx)(nr,{brand:c,setStatus:r,onChange:l})]})}})))()}var H,U,W,G,dr,ei,K,q,J,Y,X,Z,Q,ti;function $(){return($=e((()=>{i(),H=s(),en(),tt(),ur(),r(),{expect:U,userEvent:W,within:G}=__STORYBOOK_MODULE_TEST__,dr=async()=>(await et(),{brand:w,message:`Cambios guardados.`}),ei={title:`Product/BrandForm`,component:lr,args:{save:dr},parameters:{docs:{description:{component:`«Nueva marca» and «Editar marca»: identity, links, accent, logo, cover and visibility.`}},nextjs:{appDirectory:!0}}},K={play:async({canvasElement:e})=>{let t=G(e);await U(t.getByRole(`button`,{name:`Crear marca`})).toBeVisible(),await U(t.getByRole(`radio`,{name:`Verde Runkay`})).toBeChecked(),await U(t.queryByRole(`button`,{name:`Ocultar marca`})).toBeNull()}},q={args:{brand:w,setStatus:async e=>(await et(),{brand:{...w,status:e},message:e===`hidden`?`Marca oculta: su página ya no es pública.`:`Marca visible otra vez.`})},play:async({canvasElement:e})=>{let t=G(e);await U(t.getByRole(`radio`,{name:`Sol`})).toBeChecked(),await U(t.getByRole(`button`,{name:`Ocultar marca`})).toBeVisible(),await U(t.getByRole(`link`,{name:`Ver su página`})).toHaveAttribute(`href`,`/marcas/trail-del-misti`)}},J={args:{brand:{...w,status:`hidden`},setStatus:()=>Promise.resolve({})}},Y={args:{organizers:[{id:de.id,name:de.name}]}},X={args:{save:()=>Promise.resolve({fields:{slug:H.brandMessages.slugReserved,website:H.brandMessages.website},values:{name:`Admin`,slug:`admin`,description:``,website:`ftp://x`,instagram:``,facebook:``,tiktok:``,strava:``,accent:`coral`}})}},Z={args:{brand:w,setStatus:()=>Promise.resolve({})},globals:{viewport:{value:`compact`,isRotated:!1}}},Q={args:{brand:w,setStatus:e=>Promise.resolve({brand:{...w,status:e},message:e===`hidden`?`Marca oculta: su página ya no es pública.`:`Marca visible otra vez.`}),save:(e,t)=>{let n=t.get(`slug`);return Promise.resolve({brand:{...w,slug:typeof n==`string`?n:``},message:`Cambios guardados.`})}},play:async({canvasElement:e})=>{let t=G(e);await W.click(t.getByRole(`button`,{name:`Ocultar marca`})),await W.click(await t.findByRole(`button`,{name:`Mostrar marca`})),await t.findByText(`Marca visible otra vez.`);let n=t.getByLabelText(`Dirección de la página`);await W.clear(n),await W.type(n,`trail-misti-2027`),await W.click(t.getByRole(`button`,{name:`Guardar cambios`})),await t.findByText(`Cambios guardados.`),await U(t.getByRole(`link`,{name:`Ver su página`})).toHaveAttribute(`href`,`/marcas/trail-misti-2027`),await U(t.getByText(`Visible`)).toBeVisible()}},ti=[`New`,`Edit`,`Hidden`,`SuperAdminChoosesOwner`,`WithErrors`,`Mobile`,`HideShowThenNewAddress`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('button', { name: 'Crear marca' })).toBeVisible();
        await expect(canvas.getByRole('radio', { name: 'Verde Runkay' })).toBeChecked();
        await expect(canvas.queryByRole('button', { name: 'Ocultar marca' })).toBeNull();
    },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
    args: {
        brand: managedBrand,
        setStatus: async (status) => {
            await delay();

            return {
                brand: { ...managedBrand, status },
                message:
                    status === 'hidden'
                        ? 'Marca oculta: su página ya no es pública.'
                        : 'Marca visible otra vez.',
            };
        },
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('radio', { name: 'Sol' })).toBeChecked();
        await expect(canvas.getByRole('button', { name: 'Ocultar marca' })).toBeVisible();

        await expect(canvas.getByRole('link', { name: 'Ver su página' })).toHaveAttribute(
            'href',
            '/marcas/trail-del-misti',
        );
    },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
    args: { brand: { ...managedBrand, status: 'hidden' }, setStatus: () => Promise.resolve({}) },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
    args: { organizers: [{ id: demoOrganizer.id, name: demoOrganizer.name }] },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
    args: {
        save: () =>
            Promise.resolve({
                fields: { slug: brandMessages.slugReserved, website: brandMessages.website },
                values: {
                    name: 'Admin',
                    slug: 'admin',
                    description: '',
                    website: 'ftp://x',
                    instagram: '',
                    facebook: '',
                    tiktok: '',
                    strava: '',
                    accent: 'coral',
                },
            }),
    },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    args: { brand: managedBrand, setStatus: () => Promise.resolve({}) },
    globals: { viewport: { value: 'compact', isRotated: false } },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
    args: {
        brand: managedBrand,
        setStatus: (status) =>
            Promise.resolve({
                brand: { ...managedBrand, status },
                message:
                    status === 'hidden'
                        ? 'Marca oculta: su página ya no es pública.'
                        : 'Marca visible otra vez.',
            }),
        save: (_state, form) => {
            // The form always sends the address as text.
            const slug = form.get('slug');

            return Promise.resolve({
                brand: { ...managedBrand, slug: typeof slug === 'string' ? slug : '' },
                message: 'Cambios guardados.',
            });
        },
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Ocultar marca' }));
        await userEvent.click(await canvas.findByRole('button', { name: 'Mostrar marca' }));
        await canvas.findByText('Marca visible otra vez.');
        const address = canvas.getByLabelText('Dirección de la página');

        await userEvent.clear(address);
        await userEvent.type(address, 'trail-misti-2027');
        await userEvent.click(canvas.getByRole('button', { name: 'Guardar cambios' }));
        await canvas.findByText('Cambios guardados.');

        await expect(canvas.getByRole('link', { name: 'Ver su página' })).toHaveAttribute(
            'href',
            '/marcas/trail-misti-2027',
        );

        await expect(canvas.getByText('Visible')).toBeVisible();
    },
}`,...Q.parameters?.docs?.source},description:{story:`Regression: after hiding and showing again, saving a new address updates «Ver su página».`,...Q.parameters?.docs?.description}}}})))()}$();export{q as Edit,J as Hidden,Q as HideShowThenNewAddress,Z as Mobile,K as New,Y as SuperAdminChoosesOwner,X as WithErrors,ti as __namedExportsOrder,ei as default};