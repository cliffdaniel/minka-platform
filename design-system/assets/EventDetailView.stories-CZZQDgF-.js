import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./jsx-runtime-mpJRzLmx.js";import{r as o}from"./dist-C6EDL9hm.js";import{t as s}from"./Avatar-Bq14wvh9.js";import{t as c}from"./Button-CLDUPR7k.js";import{n as l,t as u}from"./disciplines-EbUrTzP7.js";import{t as d}from"./Link-B7j71XgX.js";import{t as ee}from"./Avatar-DaonLiMX.js";import{t as f}from"./Button-Wgnj0NJk.js";import{t as p}from"./EmptyState-DyJtKaPr.js";import{t as m}from"./EmptyState-Ci7gMs23.js";import{n as h,t as te}from"./Photo-ZSObJeZw.js";import{h as ne,u as re}from"./demo-CiShVsz7.js";import{n as g,t as _}from"./link-DbOSYULC.js";import{_ as ie,a as ae,c as oe,d as se,f as ce,g as v,m as le,n as ue,p as y,u as de}from"./public-events-V46iwDgF.js";import{a as et,i as tt,t as nt}from"./EventCard-UsB9TNAL.js";import{a as rt,i as it,n as at,t as ot}from"./SharedElement-l1Y_Op_1.js";import{t as st}from"./Link-DnSIXV8M.js";import{t as ct}from"./EventCard-DkBZfu66.js";import{n as b,t as x}from"./site-links-BETIXcbh.js";import{n as lt,t as ut}from"./PublicShell-CSVazH9n.js";import"./public-pages-I2DsCjB-.js";import{p as dt,y as en}from"./podiums-CmH5enKL.js";import{i as tn,r as nn}from"./brands-CvZSKspe.js";import{n as rn,t as an}from"./BrandCompactHeader-WgAd-1dl.js";import{n as on,t as sn}from"./SponsorShowcase-1s3WHru5.js";import{r as cn,t as ln}from"./sponsors-DiSdYtG3.js";import{n as un,t as dn}from"./SiteBreadcrumbs-Bxp1IOZc.js";import{n as er,t as tr}from"./organizer-links-CcF2rtGi.js";import{n as nr,t as rr}from"./EventPodiumsCard-CwmMQkPJ.js";var S,C,ir,ar;function or(){return(or=e((()=>{S=o(),t(),C=(e,t)=>n.eventRegistration(e,{modality:t}),ir=e=>e===void 0?``:e===0?`Sin cupos`:e===1?`Último cupo`:`Quedan ${e} cupos`,ar=(e,t,n=[])=>(e.modalities??[]).map(r=>{let i=r.capacity,a=i===void 0||r.spotsLeft===void 0?0:i-r.spotsLeft,o=(0,S.registrationClosedReason)({event:e,modality:r,taken:a,now:t})??void 0,s=n.find(e=>e.modalityId===r.id&&e.status!==`cancelled`);return{modality:r,price:(0,S.formatSoles)(r.price),spots:ir(r.spotsLeft),closed:o,closedText:o?S.registrationClosedMessages[o]:void 0,mine:s?S.registrationStatusLabels[s.status]:void 0,href:C(e.id,r.id)}})})))()}var w,T,sr,cr,lr,ur,dr,ei;function ti(){return(ti=e((()=>{w=a(),_(),T=o(),f(),y(),or(),sr=({href:e,variant:t})=>(0,w.jsx)(c,{href:e,target:`_blank`,rel:`noopener noreferrer`,label:`Ver en la web oficial`,variant:t,fullWidth:!0,"aria-label":`Ver en la web oficial (se abre en una pestaña nueva)`}),cr=({event:e,finished:t})=>(0,w.jsxs)(`section`,{className:`pub-card pub-register`,"aria-labelledby":`registration-title`,children:[(0,w.jsx)(`p`,{className:`pub-kicker`,children:`Inscripciones`}),(0,w.jsx)(`h2`,{id:`registration-title`,className:`pub-h3`,children:t?`Este evento ya terminó`:`Inscripciones en la web oficial`}),!t&&(0,w.jsxs)(`p`,{className:`pub-meta`,children:[`Este evento recibe inscripciones solo en la web oficial del organizador.`,` `,T.BRAND_NAME,` no cobra ni inscribe para este evento.`]}),e.registrationUrl?(0,w.jsx)(sr,{href:e.registrationUrl,variant:t?`secondary`:`brand`}):!t&&(0,w.jsx)(`p`,{className:`pub-meta`,children:`El organizador no tiene una web oficial: consulta sus canales para inscribirte.`})]}),lr=({offer:e,canRegister:t})=>e.mine?(0,w.jsx)(`p`,{className:`pub-meta`,children:(0,w.jsxs)(`strong`,{children:[`Ya estás inscrito · `,e.mine]})}):e.closed?e.closed===`no_price`?null:(0,w.jsx)(`p`,{className:`pub-meta`,children:e.closedText}):t?(0,w.jsx)(c,{href:e.href,linkAs:g,label:`Inscribirme`,size:`sm`,variant:`brand`,"aria-label":`Inscribirme en ${e.modality.name}`}):null,ur=({eventId:e,offers:t,open:n,mine:r,signedIn:i,canRegister:a,organizerHref:o})=>(0,w.jsxs)(w.Fragment,{children:[t.length>0&&(0,w.jsx)(`ul`,{className:`pub-offers`,"aria-label":`Precio y cupos por modalidad`,children:t.map(e=>(0,w.jsxs)(`li`,{className:`pub-offer`,children:[(0,w.jsxs)(`div`,{className:`pub-offer-head`,children:[(0,w.jsx)(`span`,{className:`pub-offer-name`,children:e.modality.name}),(0,w.jsx)(`span`,{className:`pub-offer-price`,children:e.price})]}),!!e.spots&&(0,w.jsx)(`p`,{className:`pub-meta`,children:e.spots}),(0,w.jsx)(lr,{offer:e,canRegister:a})]},e.modality.id))}),r.some(e=>e.status===`pending`)&&(0,w.jsx)(c,{href:C(e),linkAs:g,label:`Ver cómo pagar`,variant:`secondary`,fullWidth:!0}),!i&&n.length>0&&(0,w.jsx)(`p`,{className:`pub-meta`,children:`Para inscribirte entra o crea tu cuenta gratis; volverás aquí.`}),!a&&n.length>0&&(0,w.jsx)(`p`,{className:`pub-meta`,children:`Las inscripciones son para cuentas de deportista.`}),(t.length===0||t.some(e=>e.closed===`no_price`))&&!!o&&(0,w.jsx)(c,{href:o,linkAs:g,label:`Contactar al organizador`,variant:`secondary`,fullWidth:!0})]}),dr=(e,t)=>e?`Este evento ya terminó`:t?`Inscríbete en línea`:`Inscripciones`,ei=({event:e,signedIn:t,finished:n,now:r,mine:i=[],organizerHref:a,canRegister:o=!0})=>{if((0,T.registersExternally)(e))return(0,w.jsx)(cr,{event:e,finished:n});let s=ar(e,r,i),l=s.filter(e=>!e.closed&&!e.mine);return(0,w.jsxs)(`section`,{className:`pub-card pub-register`,"aria-labelledby":`registration-title`,children:[(0,w.jsx)(`p`,{className:`pub-kicker`,children:`Inscripciones`}),(0,w.jsx)(`h2`,{id:`registration-title`,className:`pub-h3`,children:dr(n,l.length)}),n?(0,w.jsx)(c,{href:de,linkAs:g,label:`Ver próximos eventos`,fullWidth:!0}):(0,w.jsx)(ur,{eventId:e.id,offers:s,open:l,mine:i,signedIn:t,canRegister:o,organizerHref:a})]})}})))()}var E,ni,ri,ii,ai;function oi(){return(oi=e((()=>{E=a(),_(),ee(),f(),tr(),nr(),x(),t(),ti(),ni=({eventId:e})=>(0,E.jsxs)(`div`,{className:`pub-card pub-organizer`,children:[(0,E.jsx)(`p`,{className:`pub-kicker`,children:`Resultados`}),(0,E.jsx)(`p`,{className:`pub-meta`,children:`Tiempos y posiciones por modalidad, oficiales y de la comunidad.`}),(0,E.jsx)(c,{href:n.eventResults(e),linkAs:g,label:`Ver resultados`,variant:`secondary`,size:`sm`,trailingIcon:`arrow-right`})]}),ri=({eventId:e,albums:t,rootUrl:r})=>(0,E.jsxs)(`div`,{className:`pub-card pub-organizer`,children:[(0,E.jsx)(`p`,{className:`pub-kicker`,children:`Fotos`}),(0,E.jsxs)(`p`,{className:`pub-meta`,children:[t===1?`Hay un álbum de fotos de este evento.`:`Hay ${t} álbumes de fotos de este evento.`,` `,`Búscate por tu número de dorsal.`]}),(0,E.jsx)(c,{href:b(r,n.eventPhotos(e)),linkAs:g,label:`Ver fotos`,variant:`secondary`,size:`sm`,trailingIcon:`arrow-right`})]}),ii=({organizer:e,city:t,rootUrl:n})=>(0,E.jsxs)(`div`,{className:`pub-card pub-organizer`,children:[(0,E.jsx)(`p`,{className:`pub-kicker`,children:`Organiza`}),(0,E.jsxs)(`div`,{className:`pub-organizer-row`,children:[(0,E.jsx)(s,{name:e.name,src:e.logoUrl,size:56,decorative:!0}),(0,E.jsxs)(`div`,{children:[(0,E.jsx)(`p`,{className:`pub-organizer-name`,children:e.name}),!!t&&(0,E.jsx)(`p`,{className:`pub-meta`,children:t})]})]}),(0,E.jsx)(c,{href:b(n,e.href),linkAs:g,label:`Ver su página`,variant:`secondary`,size:`sm`,trailingIcon:`arrow-right`})]}),ai=({event:e,signedIn:t,finished:n,now:r,mine:i,canRegister:a,photoAlbums:o=0,hasResults:s=!1,podiums:c=[],rootUrl:l})=>{let u=er(e.organizer);return(0,E.jsxs)(`aside`,{className:`pub-event-aside`,"aria-label":`Inscripción y organizador`,children:[(0,E.jsx)(ei,{event:e,signedIn:t,finished:n,now:r,mine:i,organizerHref:u?.href,canRegister:a}),s?(0,E.jsx)(ni,{eventId:e.id}):null,n?(0,E.jsx)(rr,{eventId:e.id,modalities:c}):null,o>0&&(0,E.jsx)(ri,{eventId:e.id,albums:o,rootUrl:l}),!!u&&(0,E.jsx)(ii,{organizer:u,city:e.organizer?.city,rootUrl:l})]})}})))()}var D,si,ci,li,ui,di,ea;function ta(){return(ta=e((()=>{D=a(),_(),si=o(),rn(),un(),et(),h(),y(),x(),l(),at(),rt(),t(),ci=({event:e,now:t,finished:n})=>n?`Este evento ya terminó`:e.timeUnknown?le(e.date,t):`${le(e.date,t)} · hora de Perú`,li=({event:e,now:t,finished:n})=>(0,D.jsxs)(`div`,{className:`pub-when`,role:`group`,"aria-label":`Fecha`,children:[(0,D.jsx)(tt,{date:e.date,size:`lg`}),(0,D.jsxs)(`div`,{children:[(0,D.jsx)(`p`,{className:`pub-kicker`,children:`Fecha`}),(0,D.jsx)(`p`,{className:`pub-when-day`,children:(0,D.jsx)(`time`,{dateTime:e.date,children:v(e.date,!e.timeUnknown)})}),(0,D.jsx)(`p`,{className:`pub-meta`,children:ci({event:e,now:t,finished:n})})]})]}),ui=({event:e})=>{let{shown:t,more:n}=oe(e,4);return(0,D.jsxs)(`ul`,{className:`pub-tags`,"aria-label":`Datos del evento`,children:[(0,D.jsx)(`li`,{children:u[e.sport]}),!!e.city&&(0,D.jsx)(`li`,{children:e.city}),t.length>0&&(0,D.jsx)(`li`,{children:[...t,...n?[`+${n}`]:[]].join(` · `)})]})},di=({event:e,lead:t,circuits:r=[],rootUrl:i})=>(0,D.jsxs)(`div`,{className:`pub-event-copy`,children:[!!e.brand&&(0,D.jsx)(an,{brand:e.brand,href:i?n.home():void 0}),(0,D.jsx)(ui,{event:e}),(0,D.jsx)(ot,{name:it(e.id,`title`),children:(0,D.jsx)(`h1`,{id:`event-title`,className:`pub-h1`,children:e.title})}),r.map(e=>(0,D.jsx)(`p`,{className:`pub-meta`,children:(0,D.jsxs)(g,{href:b(i,n.circuit(e.circuitId)),className:`pub-link`,children:[(0,si.circuitStageLabel)(e.number,e.name),e.final?` · Final`:``]})},e.circuitId)),!!t&&(0,D.jsx)(`p`,{className:`pub-lead`,children:t})]}),ea=({event:e,now:t,finished:r,lead:i,photo:a,circuits:o,rootUrl:s})=>(0,D.jsx)(`section`,{className:`pub-head`,"aria-labelledby":`event-title`,children:(0,D.jsxs)(`div`,{className:`pub-container`,children:[(0,D.jsx)(dn,{items:[{label:`Inicio`,href:b(s,n.home())},{label:`Eventos`,href:b(s,n.events())},{label:e.title}]}),(0,D.jsxs)(`div`,{className:`pub-event-head`,children:[(0,D.jsx)(di,{event:e,lead:i,circuits:o,rootUrl:s}),(0,D.jsx)(li,{event:e,now:t,finished:r})]}),(0,D.jsx)(ot,{name:it(e.id,`photo`),kind:`photo`,children:(0,D.jsx)(`div`,{className:`pub-cover`,children:(0,D.jsx)(te,{src:a?.src,alt:a?.alt??``,credit:a?.credit,asset:a?.asset,referential:a?.referential,sizes:`(min-width: 1280px) 1232px, 100vw`,priority:!0,discipline:e.sport})})})]})})})))()}var O,na;function ra(){return(ra=e((()=>{O=a(),st(),y(),na=({event:e})=>{let t=[e.location,e.city].filter(Boolean).join(`, `),n=(e.modalities??[]).flatMap(({id:e,name:t,garminUrl:n})=>n?[{id:e,name:t,url:n}]:[]);return!t&&!e.finishLocation&&n.length===0?null:(0,O.jsxs)(`section`,{className:`pub-section`,"aria-labelledby":`course-title`,children:[(0,O.jsx)(`h2`,{id:`course-title`,className:`pub-h2`,children:`Recorrido y lugar`}),(0,O.jsxs)(`div`,{className:`pub-card pub-place`,children:[(0,O.jsxs)(`dl`,{children:[!!t&&(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`dt`,{children:`Salida`}),(0,O.jsx)(`dd`,{children:t})]}),!!e.finishLocation&&(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`dt`,{children:`Llegada`}),(0,O.jsx)(`dd`,{children:e.finishLocation})]}),!!e.endDate&&(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`dt`,{children:`Fin`}),(0,O.jsx)(`dd`,{children:(0,O.jsx)(`time`,{dateTime:e.endDate,children:v(e.endDate,!e.timeUnknown)})})]})]}),n.length>0&&(0,O.jsx)(`ul`,{className:`pub-routes`,children:n.map(e=>(0,O.jsx)(`li`,{children:(0,O.jsxs)(d,{href:e.url,external:!0,children:[`Ver el recorrido de `,e.name,` en Garmin Connect`]})},e.id))})]})]})}})))()}var k,ia,aa;function oa(){return(oa=e((()=>{k=a(),y(),ia=e=>(e.modalities??[]).flatMap(t=>[{key:`${t.id}-start`,at:t.date??e.date,timed:!!t.date||!e.timeUnknown,label:`Salida ${t.name}`,place:t.location??e.location},...t.endDate?[{key:`${t.id}-closing`,at:t.endDate,timed:!0,label:`Cierre ${t.name}`,place:t.finishLocation??e.finishLocation}]:[]]).sort((e,t)=>Date.parse(e.at)-Date.parse(t.at)),aa=({event:e})=>{let t=ia(e);return t.length===0?null:(0,k.jsxs)(`section`,{className:`pub-section`,"aria-labelledby":`program-title`,children:[(0,k.jsx)(`h2`,{id:`program-title`,className:`pub-h2`,children:`Programa`}),(0,k.jsx)(`ol`,{className:`pub-program`,children:t.map(e=>(0,k.jsxs)(`li`,{children:[(0,k.jsx)(`span`,{className:`pub-program-time`,children:(0,k.jsx)(`time`,{dateTime:e.at,children:v(e.at,e.timed)})}),(0,k.jsx)(`span`,{className:`pub-program-label`,children:e.label}),!!e.place&&(0,k.jsx)(`span`,{className:`pub-meta`,children:e.place})]},e.key))})]})}})))()}var A,j,sa,ca,la,ua,da,eo;function to(){return(to=e((()=>{A=a(),j=o(),st(),m(),y(),ra(),oa(),sa=({text:e})=>(0,A.jsx)(A.Fragment,{children:ie(e).map((e,t)=>`href`in e?(0,A.jsx)(d,{href:e.href,external:!0,children:e.href.replace(/^https:\/\/(www\.)?/,``)},`${t}-${e.href}`):(0,A.jsx)(`span`,{children:e.text},`${t}-text`))}),ca=({modality:e,event:t})=>{let n=e.location&&e.location!==t.location?e.location:void 0;return(0,A.jsxs)(`li`,{className:`pub-card`,children:[(0,A.jsx)(`h3`,{className:`pub-h3`,children:e.name}),(0,A.jsx)(`p`,{className:`pub-meta`,children:(0,A.jsx)(`time`,{dateTime:e.date??t.date,children:v(e.date??t.date,!!e.date||!t.timeUnknown)})}),!!n&&(0,A.jsxs)(`p`,{className:`pub-meta`,children:[`Salida: `,n]}),(0,A.jsx)(`p`,{className:`pub-meta`,children:ue(e.categories.length,`categoría`,`categorías`)}),!(0,j.registersExternally)(t)&&(0,A.jsxs)(`p`,{className:`pub-meta`,children:[(0,A.jsx)(`strong`,{children:(0,j.formatSoles)(e.price)}),e.capacity!==void 0&&` · Cupo de ${e.capacity}`]})]})},la=({paragraphs:e})=>e.length===0?null:(0,A.jsxs)(`section`,{className:`pub-section`,"aria-labelledby":`about-title`,children:[(0,A.jsx)(`h2`,{id:`about-title`,className:`pub-h2`,children:`Sobre el evento`}),(0,A.jsx)(`div`,{className:`pub-about`,children:e.map(e=>(0,A.jsx)(`p`,{children:(0,A.jsx)(sa,{text:e})},e))})]}),ua=({event:e})=>{let t=e.modalities??[];return(0,A.jsxs)(`section`,{className:`pub-section`,"aria-labelledby":`modalities-title`,children:[(0,A.jsx)(`h2`,{id:`modalities-title`,className:`pub-h2`,children:`Modalidades`}),t.length?(0,A.jsx)(`ul`,{className:`pub-cards`,children:t.map(t=>(0,A.jsx)(ca,{modality:t,event:e},t.id))}):(0,A.jsx)(p,{icon:`flag`,title:`El organizador todavía no publicó las modalidades`})]})},da=({event:e})=>{let t=e.modalities??[];return t.some(e=>e.categories.length)?(0,A.jsxs)(`section`,{className:`pub-section`,"aria-labelledby":`categories-title`,children:[(0,A.jsx)(`h2`,{id:`categories-title`,className:`pub-h2`,children:`Categorías`}),(0,A.jsx)(`ul`,{className:`pub-program`,children:t.filter(e=>e.categories.length).map(e=>{let{levels:t,ages:n}=se(e.categories);return(0,A.jsxs)(`li`,{children:[(0,A.jsx)(`span`,{className:`pub-program-time`,children:e.name}),(0,A.jsx)(`ul`,{className:`pub-category-lines`,"aria-label":`Categorías de ${e.name}`,children:[...t,...n].map(e=>(0,A.jsx)(`li`,{children:e},e))})]},e.id)})})]}):null},eo=({event:e,about:t})=>(0,A.jsxs)(`div`,{className:`pub-event-main`,children:[(0,A.jsx)(la,{paragraphs:t}),(0,A.jsx)(ua,{event:e}),(0,A.jsx)(aa,{event:e}),(0,A.jsx)(da,{event:e}),(0,A.jsx)(na,{event:e})]})})))()}var M,no;function ro(){return(ro=e((()=>{M=a(),_(),f(),ct(),x(),l(),t(),no=({event:e,related:t=[],relatedPhotos:r={},rootUrl:i})=>{if(t.length===0)return null;let a=t=>i&&t.brand?.slug!==e.brand?.slug?b(i,n.event(t.id)):void 0;return(0,M.jsxs)(`section`,{className:`pub-section`,"aria-labelledby":`related-title`,children:[(0,M.jsxs)(`div`,{className:`pub-row`,children:[(0,M.jsxs)(`h2`,{id:`related-title`,className:`pub-h2`,children:[`Más eventos de `,u[e.sport]]}),(0,M.jsx)(c,{href:b(i,n.events({discipline:e.sport})),linkAs:g,label:`Ver todos`,variant:`secondary`,size:`sm`,trailingIcon:`arrow-right`})]}),(0,M.jsx)(`ul`,{className:`pub-grid`,"aria-label":`Más eventos de ${u[e.sport]}`,children:t.map(e=>(0,M.jsx)(nt,{event:e,photo:r[e.id],href:a(e)},e.id))})]})}})))()}var N,io;function ao(){return(ao=e((()=>{N=a(),y(),lt(),on(),oi(),ta(),to(),ro(),io=({event:e,signedIn:t=!1,related:n,now:r,photo:i,relatedPhotos:a,year:o,mine:s,canRegister:c,photoAlbums:l,hasResults:u,circuits:d,sponsors:ee=[],podiums:f,rootUrl:p})=>{let m=ce(e,r),h=ae(e.description);return(0,N.jsxs)(ut,{current:`events`,signedIn:t,year:o,rootUrl:p,children:[(0,N.jsx)(ea,{event:e,now:r,finished:m,lead:h.lead,photo:i,circuits:d,rootUrl:p}),(0,N.jsxs)(`div`,{className:`pub-container pub-body`,children:[(0,N.jsxs)(`div`,{className:`pub-event-layout`,children:[(0,N.jsx)(eo,{event:e,about:h.rest}),(0,N.jsx)(ai,{event:e,signedIn:t,finished:m,now:r,mine:s,canRegister:c,photoAlbums:l,hasResults:u,podiums:f,rootUrl:p})]}),(0,N.jsx)(sn,{sponsors:ee,title:`Auspiciadores`,headingId:`sponsors-title`}),(0,N.jsx)(no,{event:e,related:n,relatedPhotos:a,rootUrl:p})]})]})}})))()}var P,F,I,oo,L,so,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,co;function lo(){return(lo=e((()=>{i(),tn(),re(),dt(),ln(),ao(),r(),{expect:P,within:F}=__STORYBOOK_MODULE_TEST__,[I,,,,,oo]=ne,L={...I,modalities:I.modalities?.map((e,t)=>[{...e,price:120,capacity:300,spotsLeft:12},{...e,price:0},e][t]??e)},so={title:`Product/EventDetailView`,component:io,args:{event:L,related:[oo],now:Date.parse(`2027-01-15T12:00:00-05:00`),year:2026},parameters:{docs:{description:{component:"`/eventos/:eventId` with Design System v1: date, cover, modalities, schedule, categories, route\nand registration."}},layout:`fullscreen`,nextjs:{appDirectory:!0}}},R={play:async({canvasElement:e})=>{let t=F(e);await P(t.getByRole(`heading`,{level:1,name:`Maratón de Trujillo`})).toBeVisible(),await P(F(t.getByRole(`group`,{name:`Fecha`})).getByText(/En 17 días/)).toBeVisible(),await P(t.getAllByRole(`heading`,{level:3,name:`42K`}).length).toBeGreaterThan(0),await P(F(t.getByRole(`list`,{name:`Categorías de 21K`})).getAllByRole(`listitem`)).toHaveLength(4),await P(t.getByRole(`heading`,{level:2,name:`Programa`})).toBeVisible(),await P(t.getAllByText(/^Salida 42K$/)).toHaveLength(1),await P(t.getAllByText(/Avenida España/)).toHaveLength(2);let n=t.getByRole(`region`,{name:`Inscríbete en línea`});await P(F(n).getByText(`S/ 120.00`)).toBeVisible(),await P(F(n).getByText(`Quedan 12 cupos`)).toBeVisible(),await P(F(n).getByText(`Consultar con el organizador`)).toBeVisible();let[r]=I.modalities??[];await P(F(n).getByRole(`link`,{name:`Inscribirme en ${r.name}`})).toHaveAttribute(`href`,`/eventos/${I.id}/inscripcion?modalidad=${r.id}`),await P(F(n).getByText(/volverás aquí/)).toBeVisible(),await P(t.getByRole(`link`,{name:/^Ver su página/})).toHaveAttribute(`href`,`/organizadores/2f0c6f3e-8d0b-4a37-9a51-3c1f2b7d9e10`),await P(t.getByRole(`heading`,{name:`Más eventos de Running`})).toBeVisible()}},z={args:{signedIn:!0,mine:[{id:`r1`,eventId:I.id,modalityId:I.modalities?.[0]?.id??``,modalityName:`42K`,status:`pending`,amount:120,fullName:`Ana (demo)`,documentType:`dni`,documentNumber:`12345678`,phone:`+51987654321`,birthDate:`1990-05-14`,emergencyContactName:`Luis`,emergencyContactPhone:`+51987111222`,createdAt:`2027-01-10T15:00:00Z`,statusChangedAt:null}]},play:async({canvasElement:e})=>{let t=F(e).getByRole(`region`,{name:`Inscríbete en línea`});await P(F(t).getByText(/Ya estás inscrito · Pendiente de pago/)).toBeVisible(),await P(F(t).getByRole(`link`,{name:`Ver cómo pagar`})).toHaveAttribute(`href`,`/eventos/${I.id}/inscripcion`),await P(F(t).getByRole(`link`,{name:`Contactar al organizador`})).toBeVisible()}},B={args:{signedIn:!0,canRegister:!1},play:async({canvasElement:e})=>{let t=F(e).getByRole(`region`,{name:`Inscríbete en línea`});await P(F(t).queryByRole(`link`,{name:/^Inscribirme en/})).not.toBeInTheDocument(),await P(F(t).getByText(`Las inscripciones son para cuentas de deportista.`)).toBeVisible()}},V={args:{now:Date.parse(`2027-02-02T12:00:00-05:00`)},play:async({canvasElement:e})=>{let t=F(e);await P(F(t.getByRole(`group`,{name:`Fecha`})).getByText(`Este evento ya terminó`)).toBeVisible(),await P(t.getByRole(`region`,{name:`Este evento ya terminó`})).toBeVisible(),await P(t.queryByRole(`link`,{name:`Crear cuenta para inscribirme`})).toBeNull()}},H={args:{now:Date.parse(`2027-02-02T12:00:00-05:00`),podiums:en.modalities},play:async({canvasElement:e})=>{await P(F(e).getByRole(`link`,{name:/Ver podios/})).toBeVisible()}},U={args:{event:ne[6],related:[]},play:async({canvasElement:e})=>{let t=F(e);await P(t.getByText(`El organizador todavía no publicó las modalidades`)).toBeVisible(),await P(t.queryByRole(`heading`,{name:`Categorías`})).toBeNull()}},W={globals:{viewport:{value:`compact`,isRotated:!1}},play:async({canvasElement:e})=>{await P(e.scrollWidth).toBeLessThanOrEqual(e.clientWidth+1)}},G={args:{circuits:[{circuitId:`c-1`,name:`Circuito de demostración`,season:`2026-2027`,number:3,final:!0}]},play:async({canvasElement:e})=>{let t=F(e);await P(t.getByRole(`link`,{name:`Fecha 3 de Circuito de demostración · Final`})).toHaveAttribute(`href`,`/circuitos/c-1`)}},K={args:{event:{...L,brand:nn}},play:async({canvasElement:e})=>{await P(F(e).getByRole(`link`,{name:`Una fecha de Trail del Misti`})).toHaveAttribute(`href`,`/marcas/trail-del-misti`)}},q={args:{sponsors:cn},play:async({canvasElement:e})=>{let t=F(e);await P(t.getByRole(`heading`,{level:2,name:`Auspiciadores`})).toBeVisible(),await P(t.getByRole(`link`,{name:/Agua Andina/})).toHaveAttribute(`rel`,`sponsored noopener`)}},J={args:{sponsors:cn},globals:{viewport:{value:`compact`,isRotated:!1}},play:async({canvasElement:e})=>{await P(e.scrollWidth).toBeLessThanOrEqual(e.clientWidth+1)}},Y={...L,externalRegistration:!0,registrationUrl:`https://carrera.example.test/inscripciones`,description:`Próxima edición: el 31 de enero de 2027, salida 06:00 (hora de Perú).

Modalidades publicadas:
• 42K: 42.195 km. Precio publicado: S/ 120.00.`},X={args:{event:Y},play:async({canvasElement:e})=>{let t=F(e),n=t.getByRole(`region`,{name:`Inscripciones en la web oficial`}),r=F(n).getByRole(`link`,{name:`Ver en la web oficial (se abre en una pestaña nueva)`});await P(r).toHaveAttribute(`href`,`https://carrera.example.test/inscripciones`),await P(r).toHaveAttribute(`target`,`_blank`),await P(t.queryByRole(`link`,{name:/^Inscribirme/})).toBeNull(),await P(t.queryByText(`Consultar con el organizador`)).toBeNull(),await P(t.queryByText(`S/ 120.00`,{selector:`strong`})).toBeNull()}},Z={args:{event:{...Y,description:`Evento realizado el 31 de enero de 2027. La próxima edición aún no tiene fecha oficial. Revisa la web del organizador.`},now:Date.parse(`2027-02-02T12:00:00-05:00`)},play:async({canvasElement:e})=>{let t=F(e);await P(t.getByText(/^Evento realizado el 31 de enero de 2027\. La próxima edición aún no tiene fecha oficial\./)).toBeVisible();let n=t.getByRole(`region`,{name:`Este evento ya terminó`});await P(F(n).getByRole(`link`,{name:/^Ver en la web oficial/})).toBeVisible(),await P(F(n).queryByRole(`link`,{name:`Ver próximos eventos`})).toBeNull(),await P(t.queryByRole(`link`,{name:/^Inscribirme/})).toBeNull()}},Q={args:{event:{...Y,date:`2027-01-31T05:00:00.000Z`,endDate:void 0,timeUnknown:!0,modalities:Y.modalities?.map(e=>({...e,date:void 0,endDate:void 0}))},now:Date.parse(`2027-01-31T08:00:00-05:00`)},play:async({canvasElement:e})=>{let t=F(e);await P(t.getByRole(`region`,{name:`Inscripciones en la web oficial`})).toBeVisible(),await P(t.queryByText(`Este evento ya terminó`)).toBeNull(),await P(t.getAllByText(`Dom 31 ene`,{selector:`time`}).length).toBeGreaterThan(0),await P(t.queryByText(/31 ene · /)).toBeNull()}},$={args:{event:Y},globals:{viewport:{value:`compact`,isRotated:!1}},play:async({canvasElement:e})=>{await P(e.scrollWidth).toBeLessThanOrEqual(e.clientWidth+1)}},co=[`Default`,`SignedIn`,`SignedInAsOrganizer`,`Finished`,`FinishedWithPodiums`,`WithoutModalities`,`Mobile`,`CircuitStage`,`WithBrand`,`WithSponsors`,`WithSponsorsMobile`,`OfficialSiteRegistration`,`OfficialSitePast`,`OfficialSiteRaceDayWithoutTime`,`OfficialSiteRegistrationMobile`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByRole('heading', { level: 1, name: 'Maratón de Trujillo' }),
        ).toBeVisible();

        await expect(
            within(canvas.getByRole('group', { name: 'Fecha' })).getByText(/En 17 días/),
        ).toBeVisible();

        // One card per modality, and the categories split by level and by age.
        await expect(
            canvas.getAllByRole('heading', { level: 3, name: '42K' }).length,
        ).toBeGreaterThan(0);

        await expect(
            within(canvas.getByRole('list', { name: 'Categorías de 21K' })).getAllByRole(
                'listitem',
            ),
        ).toHaveLength(4);

        // The schedule only uses the times that were entered.
        await expect(canvas.getByRole('heading', { level: 2, name: 'Programa' })).toBeVisible();
        await expect(canvas.getAllByText(/^Salida 42K$/)).toHaveLength(1);
        // The 10K's own start appears on its card and in the schedule.
        await expect(canvas.getAllByText(/Avenida España/)).toHaveLength(2);
        // Price and spots per modality; «Inscribirme» leads to the form, which asks to sign in
        // if needed.
        const panel = canvas.getByRole('region', { name: 'Inscríbete en línea' });

        await expect(within(panel).getByText('S/ 120.00')).toBeVisible();
        await expect(within(panel).getByText('Quedan 12 cupos')).toBeVisible();
        await expect(within(panel).getByText('Consultar con el organizador')).toBeVisible();
        const [first] = base.modalities ?? [];

        await expect(
            within(panel).getByRole('link', { name: \`Inscribirme en \${first.name}\` }),
        ).toHaveAttribute('href', \`/eventos/\${base.id}/inscripcion?modalidad=\${first.id}\`);

        await expect(within(panel).getByText(/volverás aquí/)).toBeVisible();

        await expect(canvas.getByRole('link', { name: /^Ver su página/ })).toHaveAttribute(
            'href',
            '/organizadores/2f0c6f3e-8d0b-4a37-9a51-3c1f2b7d9e10',
        );

        await expect(canvas.getByRole('heading', { name: 'Más eventos de Running' })).toBeVisible();
    },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
    args: {
        signedIn: true,
        mine: [
            {
                id: 'r1',
                eventId: base.id,
                modalityId: base.modalities?.[0]?.id ?? '',
                modalityName: '42K',
                status: 'pending',
                amount: 120,
                fullName: 'Ana (demo)',
                documentType: 'dni',
                documentNumber: '12345678',
                phone: '+51987654321',
                birthDate: '1990-05-14',
                emergencyContactName: 'Luis',
                emergencyContactPhone: '+51987111222',
                createdAt: '2027-01-10T15:00:00Z',
                statusChangedAt: null,
            },
        ],
    },
    play: async ({ canvasElement }) => {
        const panel = within(canvasElement).getByRole('region', { name: 'Inscríbete en línea' });

        await expect(
            within(panel).getByText(/Ya estás inscrito · Pendiente de pago/),
        ).toBeVisible();

        await expect(within(panel).getByRole('link', { name: 'Ver cómo pagar' })).toHaveAttribute(
            'href',
            \`/eventos/\${base.id}/inscripcion\`,
        );

        await expect(
            within(panel).getByRole('link', { name: 'Contactar al organizador' }),
        ).toBeVisible();
    },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
    args: { signedIn: true, canRegister: false },
    play: async ({ canvasElement }) => {
        const panel = within(canvasElement).getByRole('region', { name: 'Inscríbete en línea' });

        await expect(
            within(panel).queryByRole('link', { name: /^Inscribirme en/ }),
        ).not.toBeInTheDocument();

        await expect(
            within(panel).getByText('Las inscripciones son para cuentas de deportista.'),
        ).toBeVisible();
    },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
    args: { now: Date.parse('2027-02-02T12:00:00-05:00') },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            within(canvas.getByRole('group', { name: 'Fecha' })).getByText(
                'Este evento ya terminó',
            ),
        ).toBeVisible();

        await expect(canvas.getByRole('region', { name: 'Este evento ya terminó' })).toBeVisible();

        await expect(
            canvas.queryByRole('link', { name: 'Crear cuenta para inscribirme' }),
        ).toBeNull();
    },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
    args: { now: Date.parse('2027-02-02T12:00:00-05:00'), podiums: publicPodiums.modalities },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByRole('link', { name: /Ver podios/ })).toBeVisible();
    },
}`,...H.parameters?.docs?.source},description:{story:`After the race, the «Podios» card with the winners (fictional people).`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
    args: { event: publicEvents[6], related: [] },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByText('El organizador todavía no publicó las modalidades'),
        ).toBeVisible();

        await expect(canvas.queryByRole('heading', { name: 'Categorías' })).toBeNull();
    },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
    globals: { viewport: { value: 'compact', isRotated: false } },
    play: async ({ canvasElement }) => {
        await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(canvasElement.clientWidth + 1);
    },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
    args: {
        circuits: [
            {
                circuitId: 'c-1',
                name: 'Circuito de demostración',
                season: '2026-2027',
                number: 3,
                final: true,
            },
        ],
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByRole('link', { name: 'Fecha 3 de Circuito de demostración · Final' }),
        ).toHaveAttribute('href', '/circuitos/c-1');
    },
}`,...G.parameters?.docs?.source},description:{story:`A stage of a published circuit: «Fecha N de <circuito>» under the title.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
    args: { event: { ...marathon, brand: eventBrand } },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('link', { name: 'Una fecha de Trail del Misti' }),
        ).toHaveAttribute('href', '/marcas/trail-del-misti');
    },
}`,...K.parameters?.docs?.source},description:{story:`An event of an active brand: the compact brand header above the title, linking to the brand page.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
    args: { sponsors: publicSponsors },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByRole('heading', { level: 2, name: 'Auspiciadores' }),
        ).toBeVisible();

        await expect(canvas.getByRole('link', { name: /Agua Andina/ })).toHaveAttribute(
            'rel',
            'sponsored noopener',
        );
    },
}`,...q.parameters?.docs?.source},description:{story:`Its sponsors by tier, principal larger, after the details (fictional logos).`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
    args: { sponsors: publicSponsors },
    globals: { viewport: { value: 'compact', isRotated: false } },
    play: async ({ canvasElement }) => {
        await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(canvasElement.clientWidth + 1);
    },
}`,...J.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
    args: { event: official },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const panel = canvas.getByRole('region', { name: 'Inscripciones en la web oficial' });

        const link = within(panel).getByRole('link', {
            name: 'Ver en la web oficial (se abre en una pestaña nueva)',
        });

        await expect(link).toHaveAttribute('href', 'https://carrera.example.test/inscripciones');
        await expect(link).toHaveAttribute('target', '_blank');
        // No Runkay registration button and no «Consultar» price anywhere on the page.
        await expect(canvas.queryByRole('link', { name: /^Inscribirme/ })).toBeNull();
        await expect(canvas.queryByText('Consultar con el organizador')).toBeNull();
        await expect(canvas.queryByText('S/ 120.00', { selector: 'strong' })).toBeNull();
    },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    args: {
        event: {
            ...official,
            description:
                'Evento realizado el 31 de enero de 2027. La próxima edición aún no tiene fecha oficial. Revisa la web del organizador.',
        },
        now: Date.parse('2027-02-02T12:00:00-05:00'),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByText(
                /^Evento realizado el 31 de enero de 2027\\. La próxima edición aún no tiene fecha oficial\\./,
            ),
        ).toBeVisible();

        const panel = canvas.getByRole('region', { name: 'Este evento ya terminó' });

        await expect(
            within(panel).getByRole('link', { name: /^Ver en la web oficial/ }),
        ).toBeVisible();

        await expect(
            within(panel).queryByRole('link', { name: 'Ver próximos eventos' }),
        ).toBeNull();

        await expect(canvas.queryByRole('link', { name: /^Inscribirme/ })).toBeNull();
    },
}`,...Z.parameters?.docs?.source},description:{story:`The same event once held: «Evento realizado el …», the next-edition line and only the link.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
    args: {
        event: {
            ...official,
            date: '2027-01-31T05:00:00.000Z',
            endDate: undefined,
            timeUnknown: true,
            modalities: official.modalities?.map((modality) => ({
                ...modality,
                date: undefined,
                endDate: undefined,
            })),
        },
        now: Date.parse('2027-01-31T08:00:00-05:00'),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByRole('region', { name: 'Inscripciones en la web oficial' }),
        ).toBeVisible();

        await expect(canvas.queryByText('Este evento ya terminó')).toBeNull();

        await expect(
            canvas.getAllByText('Dom 31 ene', { selector: 'time' }).length,
        ).toBeGreaterThan(0);

        await expect(canvas.queryByText(/31 ene · /)).toBeNull();
    },
}`,...Q.parameters?.docs?.source},description:{story:"Imported without published times (`timeUnknown`): days only, and still on during race day.",...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
    args: { event: official },
    globals: { viewport: { value: 'compact', isRotated: false } },
    play: async ({ canvasElement }) => {
        await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(canvasElement.clientWidth + 1);
    },
}`,...$.parameters?.docs?.source}}}})))()}lo();export{G as CircuitStage,R as Default,V as Finished,H as FinishedWithPodiums,W as Mobile,Z as OfficialSitePast,Q as OfficialSiteRaceDayWithoutTime,X as OfficialSiteRegistration,$ as OfficialSiteRegistrationMobile,z as SignedIn,B as SignedInAsOrganizer,K as WithBrand,q as WithSponsors,J as WithSponsorsMobile,U as WithoutModalities,co as __namedExportsOrder,so as default};