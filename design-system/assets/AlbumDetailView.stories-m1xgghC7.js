import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{G as t,U as n,l as r,u as i}from"./iframe-DAaGlq5u.js";import{n as a,t as o}from"./runtime-B1GINMZG.js";import{t as s}from"./react-Cdudld29.js";import{t as c}from"./jsx-runtime-mpJRzLmx.js";import{r as l}from"./dist-C6EDL9hm.js";import{t as u}from"./Badge-CStOsaAN.js";import{t as ee}from"./Icon-DxzxxILM.js";import{t as te}from"./Icon-CD_een2U.js";import{t as ne}from"./Spinner-nXV2nT2J.js";import{r as re,t as d}from"./Button-CLDUPR7k.js";import{t as f}from"./Caption-DZavU1IP.js";import{t as ie}from"./Badge-C7gOdhok.js";import{t as ae}from"./Grid-CE-i5Ir8.js";import{t as oe}from"./IconButton-BuJNx6J_.js";import{t as se}from"./Inline-DaD_dinF.js";import{n as ce,t as le}from"./ValidatedForm-Dmv8lO0U.js";import{t as p}from"./Stack-BzsPddKl.js";import{t as m}from"./Text-z5p241Lp.js";import{t as ue}from"./IconButton-DzKwm-DL.js";import{t as h}from"./Button-Wgnj0NJk.js";import{t as g}from"./Alert-C0eSjBtX.js";import{t as de}from"./EmptyState-DyJtKaPr.js";import{t as et}from"./EmptyState-Ci7gMs23.js";import{t as _}from"./Caption-nBj8RyZp.js";import{t as tt}from"./Text-BwZFn6zg.js";import{n as nt,t as rt}from"./Dropzone-Cg0191qT.js";import{t as v}from"./Panel-DALVJ1Od.js";import{n as it,t as at}from"./UploadList-DSvtq5ZL.js";import{t as ot}from"./Alert-D4xV_WbG.js";import{t as y}from"./Stack-B5fdNxjQ.js";import{t as st}from"./Dialog-Bm6IgVjM.js";import{n as ct,t as lt}from"./link-DbOSYULC.js";import{t as ut}from"./Grid-CbUQeUXL.js";import{t as dt}from"./Inline-Qd61iXTg.js";import{t as en}from"./Panel-bQKxXHTp.js";import{t as tn}from"./Dialog-CwmByb8C.js";import{c as nn,f as rn,n as b,t as x}from"./photos-Cmkqcp3B.js";import{d as an,i as S,l as on,n as sn,o as C,p as cn,t as ln,u as un}from"./photo-format-DQgT2ejd.js";import{l as dn,n as er,r as w,s as tr,t as nr,u as rr}from"./photo-actions-0pBhAcuj.js";import{n as ir,t as ar}from"./AlbumFields-CujT2g7m.js";import"./photos-r_jQslmF.js";var T,E,or,sr,cr;function lr(){return(lr=e((()=>{T=c(),lt(),E=l(),w(),h(),_(),dt(),r(),or=({album:e,pending:t,run:n})=>e.status===`published`?(0,T.jsx)(d,{label:`Despublicar`,variant:`outline`,loading:t,onClick:()=>{n(()=>rr(e.id,!1))}}):(0,T.jsx)(d,{label:`Publicar álbum`,variant:`brand`,loading:t,disabled:e.photos.ready===0,onClick:()=>{n(()=>rr(e.id,!0))}}),sr=({album:e,pending:t,run:n})=>(0,T.jsx)(d,{label:e.state===`hidden`?`Volver a mostrar`:`Ocultar álbum`,variant:e.state===`hidden`?`brand`:`outline`,loading:t,onClick:()=>{n(()=>dn(e.id,e.state!==`hidden`))}}),cr=({album:e,pending:t,run:n})=>{let r=e.can.edit&&e.photos.ready>0,a=e.can.edit&&e.status===`draft`&&e.photos.ready===0;return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(se,{gap:2,wrap:!0,children:[e.can.edit?(0,T.jsx)(or,{album:e,pending:t,run:n}):null,e.can.moderate?(0,T.jsx)(sr,{album:e,pending:t,run:n}):null,r?(0,T.jsx)(d,{label:`Etiquetar dorsales`,variant:`outline`,leadingIcon:`edit`,href:i.panel.albumBibs(e.id),linkAs:ct}):null,r?(0,T.jsx)(d,{label:E.bibAutoconfirmMessages.action,variant:`outline`,leadingIcon:`check`,loading:t,onClick:()=>{n(()=>nr(e.id))}}):null]}),r?(0,T.jsx)(f,{children:E.bibAutoconfirmMessages.help}):null,a?(0,T.jsx)(f,{children:`Para publicar, el álbum necesita al menos una foto lista.`}):null]})}})))()}var D,O,ur,dr,ei;function ti(){return(ti=e((()=>{D=c(),O=l(),ie(),_(),dt(),y(),tt(),ot(),C(),ur={on:`success`,off:`neutral`,minors:`danger`,expired:`neutral`,unavailable:`warning`},dr=({faceSearch:e})=>(0,D.jsxs)(se,{gap:2,wrap:!0,children:[(0,D.jsx)(m,{weight:`bold`,children:`Búsqueda por selfie`}),e.paused?(0,D.jsx)(u,{tone:`warning`,children:`En pausa`}):(0,D.jsx)(u,{tone:ur[e.status],children:O.faceSearchStatusLabels[e.status]}),e.adultsOnly&&e.status===`on`?(0,D.jsx)(u,{tone:`neutral`,children:`Solo adultos`}):null]}),ei=({faceSearch:e,readyPhotos:t})=>(0,D.jsxs)(p,{gap:2,children:[(0,D.jsx)(dr,{faceSearch:e}),e.status===`minors`&&(0,D.jsx)(g,{tone:`warning`,children:O.faceSearchPanelMessages.minors}),e.adultsOnly&&e.status!==`minors`?(0,D.jsx)(g,{tone:`info`,children:(0,O.adultSelfiePanelMessage)(e.adultMinAge)}):null,e.status===`unavailable`&&(0,D.jsx)(f,{children:O.faceSearchBlockedMessages.unavailable}),!!e.paused&&(0,D.jsx)(g,{tone:`warning`,children:O.faceSearchBlockedMessages.paused}),e.status===`on`&&(0,D.jsxs)(f,{children:[an(e.indexedPhotos),` de `,t,` con rostros revisados. Los datos faciales se borran el `,S(e.deleteAt),` (`,e.retentionDays,` días después del evento).`]}),e.status===`expired`&&(0,D.jsxs)(f,{children:[`Pasó el plazo de `,e.retentionDays,` días después del evento: los datos faciales se borran y no vuelve.`]}),!!e.deletedAt&&(0,D.jsxs)(f,{children:[`Datos faciales borrados el `,S(e.deletedAt),`.`]})]})})))()}var k,ni;function ri(){return(ri=e((()=>{k=c(),ie(),_(),y(),tt(),en(),C(),lr(),ti(),ni=({album:e,pending:t,run:n})=>{let r=sn[e.state];return(0,k.jsx)(v,{title:e.title??`Álbum sin título`,description:`${e.event.title} · ${S(e.event.date)}${e.event.city?` · ${e.event.city}`:``}`,action:(0,k.jsx)(u,{tone:r.tone,children:r.label}),metrics:[{label:`Fotos listas`,value:e.photos.ready},{label:`Procesando`,value:e.photos.processing},{label:`Con error`,value:e.photos.error}],children:(0,k.jsxs)(p,{gap:3,children:[(0,k.jsx)(m,{children:ln(e)}),!e.can.edit&&(0,k.jsxs)(f,{children:[`Fotógrafo: `,e.photographer.name]}),(0,k.jsxs)(f,{children:[`Ventas: `,cn(e.sales)]}),e.photos.hidden>0&&(0,k.jsxs)(f,{children:[an(e.photos.hidden),` retirada`,e.photos.hidden===1?``:`s`,` por un pedido de retiro.`]}),!!e.faceSearch&&(0,k.jsx)(ei,{faceSearch:e.faceSearch,readyPhotos:e.photos.ready}),(0,k.jsx)(cr,{album:e,pending:t,run:n})]})})}})))()}var A,j,ii,ai,oi;function si(){return(si=e((()=>{A=c(),j=s(),ie(),h(),ue(),re(),tt(),te(),et(),tn(),C(),ii=({photo:e,thumbUrl:t})=>e.status===`ready`?(0,A.jsx)(`img`,{src:t(e.id),alt:e.fileName,loading:`lazy`,width:400,height:400}):e.status===`processing`?(0,A.jsx)(ne,{size:24,label:`Procesando ${e.fileName}`}):(0,A.jsx)(ee,{name:`alert`,size:28,tone:`danger`}),ai=({photo:e,thumbUrl:t,onAskDelete:n})=>(0,A.jsxs)(`li`,{className:`photo-tile`,children:[(0,A.jsxs)(`div`,{className:`photo-tile-media`,children:[(0,A.jsx)(ii,{photo:e,thumbUrl:t}),e.hiddenAt?(0,A.jsx)(u,{className:`photo-tile-badge`,tone:`danger`,children:`Retirada`}):(0,A.jsx)(u,{className:`photo-tile-badge`,tone:un[e.status].tone,children:un[e.status].label}),!!n&&(0,A.jsx)(oe,{className:`photo-tile-delete`,icon:`trash`,size:`sm`,label:`Borrar ${e.fileName}`,onClick:()=>{n(e)}})]}),(0,A.jsx)(`p`,{className:`photo-tile-name`,title:e.fileName,children:e.fileName}),e.status===`error`&&!!e.error&&(0,A.jsx)(`p`,{className:`photo-tile-error`,children:e.error}),!!e.hiddenAt&&(0,A.jsx)(`p`,{className:`photo-tile-error`,children:`Retirada por un pedido de retiro: no se ve, no se vende ni se descarga.`}),e.bibs.length>0&&(0,A.jsx)(`div`,{className:`photo-tile-bibs`,"aria-label":`Dorsales`,children:e.bibs.map(e=>(0,A.jsx)(u,{tone:e.source===`confirmed`?`success`:`info`,children:e.source===`confirmed`?e.bib:`${e.bib}?`},e.bib))})]}),oi=({photos:e,thumbUrl:t,onDelete:n})=>{let[r,i]=(0,j.useState)(null),[a,o]=(0,j.useState)(),[s,c]=(0,j.useTransition)();if(e.length===0)return(0,A.jsx)(de,{icon:`image`,title:`Aún no hay fotos`,description:`Arrastra tus fotos a la zona de arriba para subirlas.`});let l=()=>{r&&n&&c(async()=>{let e=await n(r);o(e.error),e.error||i(null)})},u=n?e=>{o(void 0),i(e)}:void 0;return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(`ul`,{className:`photo-grid`,"aria-label":`Fotos del álbum`,children:e.map(e=>(0,A.jsx)(ai,{photo:e,thumbUrl:t,onAskDelete:u},e.id))}),(0,A.jsxs)(st,{open:!!r,title:`¿Borrar esta foto?`,onClose:()=>{s||i(null)},actions:(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(d,{label:`Volver`,variant:`outline`,disabled:s,onClick:()=>{i(null)}}),(0,A.jsx)(d,{label:`Borrar foto`,variant:`danger`,loading:s,onClick:l})]}),children:[(0,A.jsxs)(m,{children:[`Se borra `,r?.fileName,` y sus copias. No se puede deshacer.`]}),!!a&&(0,A.jsx)(m,{tone:`danger`,children:a})]})]})}})))()}var M,ci,li,ui,di,ea;function ta(){return(ta=e((()=>{M=c(),ci=s(),li=l(),w(),h(),dt(),y(),ot(),le(),ir(),ui=e=>e===`expired`||e===`unavailable`?li.faceSearchBlockedMessages[e]:null,di=(e,t)=>{let n=e.values;return n?{...n,title:n.title||null,watermarkText:n.watermarkText||null,packagePrice:n.packagePrice||null}:t},ea=({album:e,save:t})=>{let[n,r,i]=(0,ci.useActionState)(t??tr.bind(null,e.id),{}),a=n.album??e,o=a.faceSearch?.status,s=ui(o),c=di(n,a);return(0,M.jsx)(ce,{action:r,children:(0,M.jsxs)(p,{gap:4,children:[(0,M.jsx)(`fieldset`,{disabled:i,className:`form-fieldset`,children:(0,M.jsx)(ar,{idPrefix:`album-${e.id}`,values:c,faceSearchBlocked:s,faceSearchKept:o===`unavailable`,watermark:a.watermark,minors:a.faceSearch?.minors??!1,adultMinAge:a.faceSearch?.adultMinAge})}),!!n.error&&(0,M.jsx)(g,{tone:`danger`,children:n.error}),!!n.message&&(0,M.jsx)(g,{tone:`success`,children:n.message}),(0,M.jsx)(se,{children:(0,M.jsx)(d,{label:`Guardar cambios`,type:`submit`,variant:`outline`,loading:i})})]})})}})))()}function na(){return(na=e((()=>{nt()})))()}function ra(){return(ra=e((()=>{it()})))()}var N,ia,aa,oa,P,F,sa,ca,la;function ua(){return(ua=e((()=>{N=l(),ia=e=>e<1048576?`${Math.max(1,Math.round(e/1024))} KB`:`${(e/1048576).toFixed(1).replace(`.`,`,`)} MB`,aa=(e,t)=>{let n=(0,N.photoBatchProblem)(e.length);return n?{error:n}:{items:e.map(e=>{let n=(0,N.photoFileProblem)(e),r={id:t(),name:e.name,detail:ia(e.size)};return{item:n?{...r,status:`error`,error:N.photoFileMessages[n],retryable:!1}:{...r,status:`queued`,retryable:!0},file:e}})}},oa=(e,t,n)=>e.filter(e=>e.status===`queued`).slice(0,Math.max(0,n-t)),P=(e,t,n)=>e.map(e=>e.id===t?{...e,...n}:e),F=(e,t)=>e.map(e=>e.status===`error`&&e.retryable&&(!t||t.includes(e.id))?{...e,status:`queued`,error:void 0,progress:void 0}:e),sa=(e,t=50)=>{let n={error:0,uploading:1,queued:2,done:3};return e.filter(e=>e.status!==`done`).sort((e,t)=>n[e.status]-n[t.status]).slice(0,t)},ca=e=>e===0||e===401||e===429||e>=500,la=(e,t)=>{if(e===0)return`Se cortó la conexión. Reintenta.`;if(e===401)return`Tu sesión venció. Vuelve a iniciar sesión y reintenta.`;if(e===413)return N.photoFileMessages.size;if(e===404)return`El álbum ya no existe o no es tuyo.`;try{let{message:n}=JSON.parse(t);if(typeof n==`string`&&e<500)return n}catch{}return`No se pudo subir. Reintenta.`}})))()}var I,da,eo,to,no,L,ro,io,ao,oo,so;function co(){return(co=e((()=>{I=s(),da=l(),ua(),eo=0,to=()=>`subida-${Date.now()}-${eo+=1}`,no=(e,t,n)=>new Promise(r=>{let i=new XMLHttpRequest;i.open(`POST`,e),i.upload.onprogress=e=>{e.lengthComputable&&n(Math.round(e.loaded/e.total*100))},i.onload=()=>{r({status:i.status,body:i.responseText})},i.onerror=()=>{r({status:0,body:``})},i.onabort=()=>{r({status:0,body:``})};let a=new FormData;a.append(`photo`,t,t.name),i.send(a)}),L=e=>e.status===`queued`||e.status===`uploading`,ro=e=>L(e)||e.status===`error`&&e.retryable,io=({url:e,filesRef:t,runningRef:n,setItems:r})=>(0,I.useCallback)(async i=>{let a=t.current.get(i.id);if(!a)return;n.current.add(i.id),r(e=>P(e,i.id,{status:`uploading`,progress:0}));let{status:o,body:s}=await no(e,a,e=>{r(t=>P(t,i.id,{progress:e}))});n.current.delete(i.id),o>=200&&o<300?(t.current.delete(i.id),r(e=>P(e,i.id,{status:`done`,progress:100}))):r(e=>P(e,i.id,{status:`error`,error:la(o,s),retryable:ca(o)}))},[e,t,n,r]),ao=({url:e,concurrency:t,onIdle:n,items:r,setItems:i,filesRef:a})=>{let o=(0,I.useRef)(new Set),s=(0,I.useRef)(n),c=(0,I.useRef)(!1);(0,I.useEffect)(()=>{s.current=n},[n]);let l=io({url:e,filesRef:a,runningRef:o,setItems:i});(0,I.useEffect)(()=>{for(let e of oa(r,o.current.size,t))o.current.has(e.id)||l(e);let e=r.some(L);c.current&&!e&&s.current?.(),c.current=e},[r,t,l])},oo=e=>{(0,I.useEffect)(()=>{if(!e)return;let t=e=>{e.preventDefault()};return window.addEventListener(`beforeunload`,t),()=>{window.removeEventListener(`beforeunload`,t)}},[e])},so=({url:e,concurrency:t=da.PHOTO_UPLOAD_CONCURRENCY,onIdle:n})=>{let[r,i]=(0,I.useState)([]),[a,o]=(0,I.useState)(),s=(0,I.useRef)(new Map);ao({url:e,concurrency:t,onIdle:n,items:r,setItems:i,filesRef:s});let c=r.some(L);return oo(c),{items:r,busy:c,error:a,add:e=>{let t=aa(e,to);if(`error`in t)o(t.error);else{o(void 0);for(let{item:e,file:n}of t.items)e.status===`queued`&&s.current.set(e.id,n);i(e=>[...e,...t.items.map(({item:e})=>e)])}},remove:e=>{s.current.delete(e),i(t=>t.filter(t=>t.id!==e))},retry:e=>{i(t=>F(t,[e]))},retryAll:()=>{i(e=>F(e))},clear:()=>{i(e=>e.filter(ro))}}}})))()}var R,z,lo;function uo(){return(uo=e((()=>{R=c(),z=l(),h(),y(),na(),ra(),ua(),co(),lo=({uploadUrl:e,onUploaded:t})=>{let n=so({url:e,onIdle:t}),r=n.items.filter(e=>e.status===`error`&&e.retryable).length,i=n.items.length>0&&!n.busy;return(0,R.jsxs)(p,{gap:4,children:[(0,R.jsx)(rt,{label:`Arrastra tus fotos aquí`,help:`JPEG, PNG o WebP · Hasta 25 MB por foto · Hasta ${z.PHOTO_BATCH_LIMIT} por tanda`,accept:z.photoAccept,chooseLabel:`Elegir fotos`,dropLabel:`Suelta las fotos para subirlas`,error:n.error,onFiles:n.add}),n.items.length>0&&(0,R.jsx)(at,{label:`Fotos en subida`,items:sa(n.items),total:n.items.length,counts:{done:n.items.filter(e=>e.status===`done`).length,error:n.items.filter(e=>e.status===`error`).length},statusLabels:{done:`Subida`},onRetry:n.retry,onRemove:n.remove,actions:(0,R.jsxs)(R.Fragment,{children:[r>0&&(0,R.jsx)(d,{label:`Reintentar ${r}`,size:`sm`,variant:`outline`,onClick:n.retryAll}),i?(0,R.jsx)(d,{label:`Limpiar lista`,size:`sm`,variant:`ghost`,onClick:n.clear}):null]})})]})}})))()}var B,V,es,ts,ns;function rs(){return(rs=e((()=>{B=c(),n(),V=s(),es=l(),w(),ut(),y(),ot(),en(),C(),r(),ri(),si(),ta(),uo(),ts=5e3,ns=({album:e,photos:n,totalPhotos:r,thumbUrl:a=t=>i.panel.albumThumbnail(e.id,t)})=>{let o=t(),[s,c]=(0,V.useTransition)(),[l,u]=(0,V.useState)(null);return(0,V.useEffect)(()=>{if(e.photos.processing===0)return;let t=window.setInterval(()=>{o.refresh()},ts);return()=>{window.clearInterval(t)}},[e.photos.processing,o]),(0,B.jsxs)(p,{gap:5,children:[!!l&&(0,B.jsx)(g,{tone:l.tone,onDismiss:()=>{u(null)},children:l.text}),e.state===`hidden`&&(0,B.jsx)(g,{tone:`warning`,children:e.can.edit?`El organizador del evento o el equipo de ${es.BRAND_NAME} ocultó este álbum: no se ve en público. Escríbeles si crees que es un error.`:`Este álbum está oculto: no se ve en público. El fotógrafo lo sigue viendo en su panel.`}),!e.event.visible&&(0,B.jsx)(g,{tone:`warning`,children:`El evento ya no está publicado: el álbum no se ve en público.`}),(0,B.jsx)(ni,{album:e,pending:s,run:e=>{c(async()=>{let t=await e();u(t.error?{tone:`danger`,text:t.error}:{tone:`success`,text:t.message??``}),o.refresh()})}}),e.can.edit?(0,B.jsxs)(ae,{layout:`main-aside`,align:`start`,gap:5,children:[(0,B.jsx)(v,{title:`Subir fotos`,description:`Se procesan solas: la original queda privada y sin ubicación, y la vista previa lleva marca de agua.`,children:(0,B.jsx)(lo,{uploadUrl:i.panel.albumUpload(e.id),onUploaded:()=>{o.refresh()}})}),(0,B.jsx)(v,{title:`Precios y opciones`,children:(0,B.jsx)(ea,{album:e})})]}):null,(0,B.jsx)(v,{title:`Fotos`,description:r>n.length?`Las ${n.length} más recientes de ${r}.`:on(e.photos),children:(0,B.jsx)(oi,{photos:n,thumbUrl:a,onDelete:e.can.edit?async t=>{let n=await er(e.id,t.id);return n.error||o.refresh(),n}:void 0})})]})}})))()}var H,U,W,is,G,K,q,J,Y,X,Z,Q,$,as;function os(){return(os=e((()=>{o(),H=l(),nn(),rs(),a(),{expect:U,within:W}=__STORYBOOK_MODULE_TEST__,is={title:`Product/AlbumDetailView`,component:ns,tags:[`autodocs`],parameters:{nextjs:{appDirectory:!0}},args:{album:x(),photos:b,totalPhotos:b.length,thumbUrl:()=>rn}},G={play:async({canvasElement:e})=>{let t=W(e);await U(t.getByRole(`button`,{name:`Publicar álbum`})).toBeEnabled(),await U(t.getByLabelText(`Arrastra tus fotos aquí`)).toBeInTheDocument(),await U(t.getByText(`No pudimos leer la foto: el archivo está dañado.`)).toBeInTheDocument()}},K={args:{album:x({photos:{total:2,ready:0,processing:2,error:0,hidden:0}}),photos:b.slice(4,5).concat(b.slice(4,5).map(e=>({...e,id:`p-9`})))},play:async({canvasElement:e})=>{await U(W(e).getByRole(`button`,{name:`Publicar álbum`})).toBeDisabled()}},q={args:{album:x({photos:{total:0,ready:0,processing:0,error:0,hidden:0},coverPhotoId:null}),photos:[],totalPhotos:0}},J={args:{album:x({status:`published`,state:`published`,can:{edit:!1,moderate:!0},photos:{total:4,ready:4,processing:0,error:0,hidden:0}}),photos:b.slice(0,4)},play:async({canvasElement:e})=>{let t=W(e);await U(t.getByRole(`button`,{name:`Ocultar álbum`})).toBeInTheDocument(),await U(t.queryByLabelText(`Arrastra tus fotos aquí`)).not.toBeInTheDocument(),await U(t.queryByRole(`button`,{name:/Borrar/})).not.toBeInTheDocument()}},Y={args:{album:x({status:`published`,state:`hidden`,hiddenAt:`2027-03-12T12:00:00.000Z`,photos:{total:4,ready:4,processing:0,error:0,hidden:0}}),photos:b.slice(0,4)}},X={args:{album:x({faceSearchEnabled:!0,faceSearch:{status:`on`,minors:!1,adultsOnly:!1,adultMinAge:21,indexedPhotos:3,deleteAt:`2027-06-08T12:00:00.000Z`,retentionDays:90,deletedAt:null},photos:{total:6,ready:4,processing:1,error:1,hidden:1}}),photos:b.map((e,t)=>t===3?{...e,hiddenAt:`2027-03-12T16:30:00.000Z`}:e)},play:async({canvasElement:e})=>{let t=W(e);await U(t.getByText(`Activa`)).toBeInTheDocument(),await U(t.getAllByText(`Retirada`).length).toBeGreaterThan(0)}},Z={args:{album:x({faceSearchEnabled:!0,faceSearch:{status:`on`,minors:!1,adultsOnly:!1,adultMinAge:21,indexedPhotos:3,deleteAt:`2027-06-08T12:00:00.000Z`,retentionDays:90,deletedAt:null,paused:!0}})},play:async({canvasElement:e})=>{let t=W(e);await U(t.getByText(`En pausa`)).toBeInTheDocument(),await U(t.queryByText(`Activa`)).not.toBeInTheDocument(),await U(t.getByText(H.faceSearchBlockedMessages.paused)).toBeInTheDocument()}},Q={args:{album:x({faceSearch:{status:`minors`,minors:!0,adultsOnly:!1,adultMinAge:21,indexedPhotos:0,deleteAt:`2027-06-08T12:00:00.000Z`,retentionDays:90,deletedAt:null}})},play:async({canvasElement:e})=>{let t=W(e);await U(t.getByText(`Bloqueada: evento con menores`)).toBeInTheDocument(),await U(t.getByText(H.faceSearchPanelMessages.minors)).toBeInTheDocument(),await U(t.getByRole(`switch`,{name:H.adultSelfieLabel})).not.toBeChecked()}},$={args:{album:x({faceSearchEnabled:!0,faceSearchAdultsOnly:!0,faceSearch:{status:`on`,minors:!0,adultsOnly:!0,adultMinAge:21,indexedPhotos:3,deleteAt:`2027-06-08T12:00:00.000Z`,retentionDays:90,deletedAt:null}})},play:async({canvasElement:e})=>{let t=W(e);await U(t.getByText(`Solo adultos`)).toBeInTheDocument(),await U(t.getByText((0,H.adultSelfiePanelMessage)(21))).toBeInTheDocument(),await U(t.getByRole(`switch`,{name:H.adultSelfieLabel})).toBeChecked(),await U(t.getByRole(`switch`,{name:`Permitir búsqueda por selfie`})).toBeChecked()}},as=[`PhotographerDraft`,`NoReadyPhotos`,`EmptyAlbum`,`OrganizerView`,`HiddenForPhotographer`,`SelfieOn`,`SelfiePausedAtLimit`,`SelfieBlockedByMinors`,`SelfieAdultsOnly`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('button', { name: 'Publicar álbum' })).toBeEnabled();
        await expect(canvas.getByLabelText('Arrastra tus fotos aquí')).toBeInTheDocument();

        await expect(
            canvas.getByText('No pudimos leer la foto: el archivo está dañado.'),
        ).toBeInTheDocument();
    },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
    args: {
        album: album({ photos: { total: 2, ready: 0, processing: 2, error: 0, hidden: 0 } }),
        photos: albumPhotos
            .slice(4, 5)
            .concat(albumPhotos.slice(4, 5).map((photo) => ({ ...photo, id: 'p-9' }))),
    },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('button', { name: 'Publicar álbum' }),
        ).toBeDisabled();
    },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
    args: {
        album: album({
            photos: { total: 0, ready: 0, processing: 0, error: 0, hidden: 0 },
            coverPhotoId: null,
        }),
        photos: [],
        totalPhotos: 0,
    },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
    args: {
        album: album({
            status: 'published',
            state: 'published',
            can: { edit: false, moderate: true },
            photos: { total: 4, ready: 4, processing: 0, error: 0, hidden: 0 },
        }),
        photos: albumPhotos.slice(0, 4),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('button', { name: 'Ocultar álbum' })).toBeInTheDocument();
        await expect(canvas.queryByLabelText('Arrastra tus fotos aquí')).not.toBeInTheDocument();
        await expect(canvas.queryByRole('button', { name: /Borrar/ })).not.toBeInTheDocument();
    },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
    args: {
        album: album({
            status: 'published',
            state: 'hidden',
            hiddenAt: '2027-03-12T12:00:00.000Z',
            photos: { total: 4, ready: 4, processing: 0, error: 0, hidden: 0 },
        }),
        photos: albumPhotos.slice(0, 4),
    },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
    args: {
        album: album({
            faceSearchEnabled: true,
            faceSearch: {
                status: 'on',
                minors: false,
                adultsOnly: false,
                adultMinAge: 21,
                indexedPhotos: 3,
                deleteAt: '2027-06-08T12:00:00.000Z',
                retentionDays: 90,
                deletedAt: null,
            },
            photos: { total: 6, ready: 4, processing: 1, error: 1, hidden: 1 },
        }),
        photos: albumPhotos.map((photo, index) =>
            index === 3 ? { ...photo, hiddenAt: '2027-03-12T16:30:00.000Z' } : photo,
        ),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('Activa')).toBeInTheDocument();
        await expect(canvas.getAllByText('Retirada').length).toBeGreaterThan(0);
    },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    args: {
        album: album({
            faceSearchEnabled: true,
            faceSearch: {
                status: 'on',
                minors: false,
                adultsOnly: false,
                adultMinAge: 21,
                indexedPhotos: 3,
                deleteAt: '2027-06-08T12:00:00.000Z',
                retentionDays: 90,
                deletedAt: null,
                paused: true,
            },
        }),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('En pausa')).toBeInTheDocument();
        await expect(canvas.queryByText('Activa')).not.toBeInTheDocument();
        await expect(canvas.getByText(faceSearchBlockedMessages.paused)).toBeInTheDocument();
    },
}`,...Z.parameters?.docs?.source},description:{story:`Runkay reached the monthly image cap: selfie search stays on, but paused.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
    args: {
        album: album({
            faceSearch: {
                status: 'minors',
                minors: true,
                adultsOnly: false,
                adultMinAge: 21,
                indexedPhotos: 0,
                deleteAt: '2027-06-08T12:00:00.000Z',
                retentionDays: 90,
                deletedAt: null,
            },
        }),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('Bloqueada: evento con menores')).toBeInTheDocument();
        await expect(canvas.getByText(faceSearchPanelMessages.minors)).toBeInTheDocument();
        await expect(canvas.getByRole('switch', { name: adultSelfieLabel })).not.toBeChecked();
    },
}`,...Q.parameters?.docs?.source},description:{story:`An event with minors: blocked unless the album turns on «solo para adultos», which the form offers.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
    args: {
        album: album({
            faceSearchEnabled: true,
            faceSearchAdultsOnly: true,
            faceSearch: {
                status: 'on',
                minors: true,
                adultsOnly: true,
                adultMinAge: 21,
                indexedPhotos: 3,
                deleteAt: '2027-06-08T12:00:00.000Z',
                retentionDays: 90,
                deletedAt: null,
            },
        }),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('Solo adultos')).toBeInTheDocument();
        await expect(canvas.getByText(adultSelfiePanelMessage(21))).toBeInTheDocument();
        await expect(canvas.getByRole('switch', { name: adultSelfieLabel })).toBeChecked();

        await expect(
            canvas.getByRole('switch', { name: 'Permitir búsqueda por selfie' }),
        ).toBeChecked();
    },
}`,...$.parameters?.docs?.source},description:{story:`An event with a kids race and adult-only selfie search on: only adults' faces are indexed.`,...$.parameters?.docs?.description}}}})))()}os();export{q as EmptyAlbum,Y as HiddenForPhotographer,K as NoReadyPhotos,J as OrganizerView,G as PhotographerDraft,$ as SelfieAdultsOnly,Q as SelfieBlockedByMinors,X as SelfieOn,Z as SelfiePausedAtLimit,as as __namedExportsOrder,is as default};