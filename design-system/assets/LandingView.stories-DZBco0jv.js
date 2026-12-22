import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./react-Cdudld29.js";import{t as o}from"./jsx-runtime-mpJRzLmx.js";import{r as s}from"./dist-C6EDL9hm.js";import{t as c}from"./Button-CLDUPR7k.js";import{t as l}from"./Chip-CvTk_cw1.js";import{n as u,t as d}from"./disciplines-EbUrTzP7.js";import{n as f,r as p,t as m}from"./public-anchors-CqX4U4-d.js";import{r as ee,u as h}from"./CreditedPhoto-V-4N_uFk.js";import{t as g}from"./Button-Wgnj0NJk.js";import{a as _,i as te,n as v,t as y}from"./Photo-ZSObJeZw.js";import{t as ne}from"./SearchBar-SvmQz8oJ.js";import{h as b,u as re}from"./demo-CiShVsz7.js";import{n as x,t as S}from"./link-DbOSYULC.js";import{c as ie,l as ae,m as oe,n as C,o as se,p as w,r as ce,s as le,t as ue,u as T}from"./public-events-V46iwDgF.js";import{a as de,i as et,r as tt,t as nt}from"./EventCard-UsB9TNAL.js";import{n as rt,r as it}from"./landing-content-DXqThA8h.js";import{t as at}from"./Chip-ziXCLzvc.js";import{t as ot}from"./EventCard-DkBZfu66.js";import{n as st,t as ct}from"./PublicFooter-D5djBDI3.js";import{n as lt,t as ut}from"./PublicHeader-DiBJIhJd.js";import{t as dt}from"./SearchBar-8QTGZJF4.js";import{i as en,n as tn,r as nn,t as rn}from"./event-photos-Cu_IljOf.js";import{a as an,i as on,n as sn,o as cn,t as ln}from"./event-filters-CyZSiyP7.js";import{a as un,i as dn,n as er,o as tr,r as nr,t as rr}from"./CoverBlock-O0dQvdTz.js";var ir,ar,or,sr,cr;function E(){return(E=e((()=>{cn(),f(),t(),ir=(e,t,n)=>ln(e,t,n),ar=e=>on(n.home(),e,m(`events`)),or=(e,{pageSize:t=3,gridSize:n=8,hasPhoto:r=()=>!1}={})=>{let i=e.length>=t*2+n?t*2:Math.min(t,e.length),a=e.filter(e=>e.featured===!0),o=[...a.filter(r),...a,...e.filter(r),...e],s=new Set([...new Set(o)].slice(0,i)),c=e.filter(e=>!s.has(e)),l=c.filter(r),u=l.length>=4?l.slice(0,Math.floor(Math.min(l.length,n)/4)*4):c.slice(0,n);return{featured:e.filter(e=>s.has(e)),more:u}},sr=e=>e.find(e=>e.featured===!0)??e[0],cr=(e,{past:t,split:n,target:r=6})=>{if(e.length>=r||!t.length)return{...n,done:[]};let i=new Set(e.map(({id:e})=>e)),a=t.filter(({id:e})=>!i.has(e)).slice(0,r-e.length);return{featured:[...e,...a],more:[],done:a.map(({id:e})=>e)}}})))()}var lr,ur,dr;function D(){return(D=e((()=>{ee(),nn(),lr=(e,t)=>!!(tn(e)??(e.organizer&&t?.byOrganizer[h(e.organizer.name)]?.length)),ur=(e,t,n)=>{let[r,i,a]=en(e,t);return{hero:n?.hero??r,organizers:n?.blocks?.organizers??i,athletes:n?.blocks?.athletes??a}},dr=(e,t,{shownPhotos:n,byOrganizer:r})=>{let i={...rn(t,r),...n},a=new Set(Object.values(n).map(({src:e})=>e)),o=e=>{let n=t.filter(t=>t.sport===e).map(e=>i[e.id]).filter(Boolean);return n.find(e=>!a.has(e.src))??n[0]};return Object.fromEntries(e.map(e=>[e,o(e)]))}})))()}var O,ei,ti;function ni(){return(ni=e((()=>{O=o(),S(),at(),E(),w(),ei=13,ti=({events:e})=>{let t=ue(e,ei);return t.length===0?null:(0,O.jsx)(`section`,{className:`home-section`,"aria-labelledby":`home-cities-title`,children:(0,O.jsx)(`div`,{className:`home-container`,children:(0,O.jsxs)(`div`,{className:`home-cities`,children:[(0,O.jsxs)(`div`,{className:`home-cities-copy`,children:[(0,O.jsx)(`h2`,{id:`home-cities-title`,className:`home-h2`,children:`Del mar a los Andes y la selva`}),(0,O.jsx)(`p`,{children:`Toca tu ciudad y mira qué se viene.`})]}),(0,O.jsx)(`ul`,{className:`home-city-list`,children:t.map(({city:e,count:t})=>(0,O.jsx)(`li`,{children:(0,O.jsxs)(l,{href:ar({city:e}),linkAs:x,children:[e,` `,(0,O.jsxs)(`span`,{className:`home-city-count`,children:[(0,O.jsx)(`span`,{"aria-hidden":`true`,children:t}),(0,O.jsxs)(`span`,{className:`ds-sr-only`,children:[`, `,C(t,`evento`,`eventos`)]})]})]})},e))})]})})})}})))()}var k,ri,ii,ai;function oi(){return(oi=e((()=>{k=o(),S(),ri=s(),v(),w(),u(),f(),D(),ii=[`running`,`cycling`,`triathlon`,`swimming`],ai=({events:e,shownPhotos:t,byOrganizer:n})=>{let r=se(e).sort((e,t)=>t.count-e.count),i=r.length?r:ii.map(e=>({discipline:e,count:0})),a=dr(i.map(({discipline:e})=>e),e,{shownPhotos:t,byOrganizer:n});return(0,k.jsx)(`section`,{id:p.disciplines,className:`home-section`,"aria-labelledby":`home-disciplines-title`,children:(0,k.jsxs)(`div`,{className:`home-container`,children:[(0,k.jsx)(`h2`,{id:`home-disciplines-title`,className:`home-h2`,children:`Elige tu disciplina`}),(0,k.jsx)(`ul`,{className:`home-sports`,children:i.map(({discipline:e,count:t})=>(0,k.jsx)(`li`,{children:(0,k.jsxs)(x,{href:le(e),className:`home-sport`,children:[(0,k.jsx)(`span`,{className:`home-media`,children:(0,k.jsx)(y,{src:a[e]?.src,alt:a[e]?.alt??``,credit:a[e]?.credit,discipline:e})}),(0,k.jsxs)(`span`,{className:`home-sport-label`,children:[(0,k.jsx)(`span`,{className:`home-sport-name`,children:d[e]}),t>0&&(0,k.jsx)(`span`,{className:`home-sport-count`,children:C(t,`evento`,`eventos`)})]})]})},e))}),(0,k.jsxs)(`p`,{className:`home-note`,children:[`¿Tu deporte no está todavía? Igual puedes crear tu cuenta: `,ri.BRAND_NAME,` es para todo deporte y todo deportista.`]})]})})}})))()}var A,si,ci;function li(){return(li=e((()=>{A=o(),S(),te(),dt(),rt(),v(),w(),dn(),si=({event:e,now:t})=>{let{day:n,month:r}=ce(e.date),i=ie(e,2).shown.join(` y `);return(0,A.jsxs)(x,{href:ae(e.id),className:`home-next`,children:[(0,A.jsxs)(`span`,{className:`home-next-kicker`,children:[`Próximo · `,oe(e.date,t)]}),(0,A.jsx)(`span`,{className:`home-next-title`,children:e.title}),(0,A.jsx)(`span`,{className:`home-next-meta`,children:[e.city,`${n} ${r}`,i].filter(Boolean).join(` · `)})]})},ci=({events:e,cities:t,hero:n,next:r,now:i})=>(0,A.jsxs)(`section`,{className:`home-hero`,"aria-labelledby":`home-title`,children:[n?(0,A.jsx)(`div`,{className:`home-hero-art home-hero-photo`,children:(0,A.jsx)(y,{src:n.src,alt:n.alt,credit:n.credit,palette:`andes`})}):(0,A.jsx)(_,{palette:`andes`,route:!0,className:`home-hero-art`}),(0,A.jsxs)(`div`,{className:`home-container home-hero-inner`,children:[e.length>0&&(0,A.jsxs)(`p`,{className:`home-badge`,children:[C(e.length,`evento`,`eventos`),` ·`,` `,C(t.length,`ciudad`,`ciudades`)]}),(0,A.jsxs)(`h1`,{id:`home-title`,className:`home-title`,children:[it.title,`.`]}),(0,A.jsx)(`p`,{className:`home-lead`,children:it.lead}),(0,A.jsx)(`div`,{className:`home-search`,children:(0,A.jsx)(ne,{action:T,label:`Buscar eventos`,placeholder:`Evento, ciudad o deporte`,suggestions:nr(e)})})]}),!!r&&(0,A.jsx)(`div`,{className:`home-container home-next-wrap`,children:(0,A.jsx)(si,{event:r,now:i})})]})})))()}var j,M;function ui(){return(ui=e((()=>{j=o(),S(),ot(),de(),v(),w(),u(),M=({event:e,size:t,photo:n,done:r=!1})=>{let{shown:i}=ie(e,3);return(0,j.jsxs)(`article`,{className:`home-feature`,"data-size":t,children:[(0,j.jsx)(`span`,{className:`home-media`,children:(0,j.jsx)(y,{src:n?.src,alt:n?.alt??``,credit:n?.credit,discipline:e.sport})}),(0,j.jsx)(et,{date:e.date,size:t===`lg`?`lg`:`md`}),(0,j.jsxs)(`div`,{className:`home-feature-sheet`,children:[(0,j.jsx)(`p`,{className:`home-kicker`,children:r?`Realizado · ${d[e.sport]}`:d[e.sport]}),(0,j.jsx)(`h3`,{className:`home-feature-title`,children:(0,j.jsx)(x,{href:ae(e.id),className:`site-stretched`,children:e.title})}),(0,j.jsxs)(`p`,{className:`home-meta`,children:[(0,j.jsx)(`time`,{dateTime:e.date,children:tt(e)}),t===`lg`&&i.length>0&&(0,j.jsxs)(j.Fragment,{children:[` · `,i.join(` y `)]})]})]})]})}})))()}var N,di,P,ea;function ta(){return(ta=e((()=>{N=o(),di=a(),ui(),P=3,ea=({events:e,title:t,titleId:n,photos:r={},done:i=[]})=>{let a=Math.ceil(e.length/P),[o,s]=(0,di.useState)(0),c=e.slice(o*P,o*P+P),l=c.at(0),u=c.slice(1);return l?(0,N.jsxs)(`div`,{className:`home-featured`,children:[(0,N.jsxs)(`div`,{className:`home-row`,children:[(0,N.jsx)(`h2`,{id:n,className:`home-h2`,children:t}),a>1&&(0,N.jsxs)(`div`,{className:`home-arrows`,children:[(0,N.jsx)(`button`,{type:`button`,className:`home-arrow`,"aria-label":`Destacados anteriores`,"aria-controls":`home-destacados`,disabled:o===0,onClick:()=>{s(o-1)},children:(0,N.jsx)(`span`,{"aria-hidden":`true`,children:`←`})}),(0,N.jsx)(`button`,{type:`button`,className:`home-arrow`,"data-tone":`ink`,"aria-label":`Siguientes destacados`,"aria-controls":`home-destacados`,disabled:o===a-1,onClick:()=>{s(o+1)},children:(0,N.jsx)(`span`,{"aria-hidden":`true`,children:`→`})}),(0,N.jsx)(`p`,{className:`ds-sr-only`,"aria-live":`polite`,children:`Página ${o+1} de ${a}`})]})]}),(0,N.jsxs)(`div`,{id:`home-destacados`,className:`home-featured-grid`,"aria-labelledby":n,role:`group`,"data-count":c.length,children:[(0,N.jsx)(M,{event:l,size:`lg`,photo:r[l.id],done:i.includes(l.id)}),u.length>0&&(0,N.jsx)(`div`,{className:`home-featured-side`,children:u.map(e=>(0,N.jsx)(M,{event:e,size:`sm`,photo:r[e.id],done:i.includes(e.id)},e.id))})]})]}):null}})))()}var F,na;function ra(){return(ra=e((()=>{F=o(),S(),g(),w(),f(),t(),ta(),na=({featured:e,photos:t,done:r,filtering:i,matches:a})=>(0,F.jsx)(`section`,{className:`home-section`,"aria-labelledby":`home-highlights-title`,children:(0,F.jsxs)(`div`,{className:`home-container`,children:[i?(0,F.jsx)(`p`,{className:`home-results`,role:`status`,children:a?`${C(a,`evento`,`eventos`)} con estos filtros.`:`No hay eventos con estos filtros.`}):null,e.length>0?(0,F.jsx)(ea,{events:e,photos:t,done:r,title:`Lo más destacado`,titleId:`home-highlights-title`}):(0,F.jsxs)(`div`,{className:`home-empty`,children:[(0,F.jsx)(`h2`,{id:`home-highlights-title`,className:`home-h2`,children:`Lo más destacado`}),(0,F.jsx)(`p`,{children:i?`Prueba con otra disciplina, ciudad o fecha.`:`Aún no hay eventos publicados. Los organizadores publican eventos nuevos cada semana.`}),i?(0,F.jsx)(c,{href:`${n.home()}${m(`events`)}`,linkAs:x,label:`Ver todos los eventos`}):null]})]})})})))()}var I,L,ia;function aa(){return(aa=e((()=>{I=o(),S(),L=s(),g(),er(),f(),t(),ia=({contactEmail:e,signedIn:t,organizersPhoto:r,athletesPhoto:i})=>(0,I.jsx)(`section`,{id:p.organizers,className:`home-section home-section-last`,"aria-label":`Para organizadores y deportistas`,children:(0,I.jsxs)(`div`,{className:`home-container home-blocks`,children:[(0,I.jsx)(rr,{tag:`Para organizadores`,title:`Publica tus eventos y llega a todo el país`,palette:`mar-violeta`,photo:r,children:e?(0,I.jsx)(c,{href:`mailto:${e}?subject=${encodeURIComponent(`Quiero publicar eventos en ${L.BRAND_NAME}`)}`,label:`Hablar con el equipo`,variant:`secondary`}):(0,I.jsxs)(`p`,{className:`site-cover-block-note`,children:[`Pide tu cuenta de organizador al equipo de `,L.BRAND_NAME,`.`]})}),(0,I.jsx)(rr,{tag:`Para deportistas`,title:`Una cuenta gratis, para cualquier deporte`,palette:`dunas`,photo:i,children:t?(0,I.jsx)(c,{href:n.panel.home(),linkAs:x,label:`Ir a mi panel`}):(0,I.jsx)(c,{href:n.login({signUp:!0}),linkAs:x,label:`Crear cuenta`})})]})})})))()}var R,oa;function sa(){return(sa=e((()=>{R=o(),S(),g(),ot(),w(),oa=({events:e,photos:t,total:n})=>e.length===0?null:(0,R.jsx)(`section`,{className:`home-section`,"aria-labelledby":`home-more-title`,children:(0,R.jsxs)(`div`,{className:`home-container`,children:[(0,R.jsxs)(`div`,{className:`home-row`,children:[(0,R.jsx)(`h2`,{id:`home-more-title`,className:`home-h2`,children:`Descubre más eventos`}),(0,R.jsxs)(x,{href:T,className:`home-link-underline`,children:[`Ver los `,n,` eventos `,(0,R.jsx)(`span`,{"aria-hidden":`true`,children:`→`})]})]}),(0,R.jsx)(`ul`,{className:`home-grid`,children:e.map(e=>(0,R.jsx)(nt,{event:e,photo:t[e.id]},e.id))}),(0,R.jsx)(`div`,{className:`home-center`,children:(0,R.jsx)(c,{href:T,linkAs:x,label:`Ver más eventos`,variant:`secondary`,size:`lg`})})]})})})))()}var z,ca;function la(){return(la=e((()=>{z=o(),E(),nn(),tr(),w(),st(),lt(),f(),D(),ni(),oi(),li(),ra(),aa(),sa(),ca=({events:e=[],pastEvents:t=[],now:n,filters:r={},contactEmail:i,signedIn:a=!1,photos:o})=>{let s=sn(e),c=ir(e,r,n),l=e=>lr(e,o),u=r.window?[]:t,{featured:d,more:f,done:ee}=cr(c,{past:u,split:or(c,{hasPhoto:l})}),h=rn([...d,...f],o?.byOrganizer),g=sr(e),_=ur(g,e,o),te=an(r),v=Number(ce(new Date(n).toISOString()).year);return(0,z.jsxs)(`div`,{className:`home`,lang:`es-PE`,children:[(0,z.jsx)(ut,{variant:`floating`,onHome:!0,signedIn:a}),(0,z.jsxs)(`main`,{id:p.content,children:[(0,z.jsx)(ci,{events:e,cities:s,hero:_.hero,next:g,now:n}),(0,z.jsx)(`section`,{id:p.events,className:`home-section home-filters`,"aria-labelledby":`home-filters`,children:(0,z.jsxs)(`div`,{className:`home-container`,children:[(0,z.jsx)(`h2`,{id:`home-filters`,className:`ds-sr-only`,children:`Filtrar eventos`}),(0,z.jsx)(un,{filters:r,cities:s,basePath:`/`,hash:m(`events`)})]})}),(0,z.jsx)(na,{featured:d,photos:h,done:ee,filtering:te,matches:c.length}),(0,z.jsx)(oa,{events:f,photos:h,total:e.length}),(0,z.jsx)(ai,{events:e,shownPhotos:h,byOrganizer:o?.byOrganizer}),(0,z.jsx)(ti,{events:e}),(0,z.jsx)(ia,{contactEmail:i,signedIn:a,organizersPhoto:_.organizers,athletesPhoto:_.athletes})]}),(0,z.jsx)(ct,{year:v,signedIn:a})]})}})))()}var B,ua,V,da,eo,to,H,U,W,G,K,q,J,Y,X,Z,Q,$;function no(){return(no=e((()=>{i(),re(),la(),r(),{expect:B,userEvent:ua,within:V}=__STORYBOOK_MODULE_TEST__,da=Date.parse(`2027-01-15T12:00:00-05:00`),eo=Array.from({length:16},(e,t)=>{let n=b[t%b.length],r=new Date(Date.parse(`2027-01-20T06:00:00-05:00`)+t*3*864e5).toISOString();return{...n,id:`${n.id.slice(0,-2)}${String(t).padStart(2,`0`)}`,title:`${n.title} ${t+1}`,date:r,endDate:void 0}}),to={title:`Product/LandingView`,component:ca,args:{events:b,now:da,contactEmail:`hola@runkay.test`},parameters:{docs:{description:{component:"Home v4 (`docs/design/home-v4.html`): cream, SVG landscapes and real data."}},layout:`fullscreen`,nextjs:{appDirectory:!0}}},H={play:async({canvasElement:e})=>{let t=V(e);await B(t.getAllByRole(`heading`,{level:1})).toHaveLength(1),await B(t.getByRole(`search`,{name:`Buscar eventos`})).toHaveAttribute(`action`,`/eventos`),await B(t.getByText(RegExp(`^${b.length} eventos · \\d+ ciudades$`))).toBeVisible();let n=t.getByRole(`group`,{name:`Lo más destacado`}),r=V(n).getAllByRole(`link`);await B(r).toHaveLength(3),await B(r[0].getAttribute(`href`)).toMatch(/^\/eventos\/[^/?#]+$/),await B(t.queryByRole(`button`,{name:`Siguientes destacados`})).toBeNull(),await B(t.getByRole(`heading`,{name:`Descubre más eventos`})).toBeVisible(),await B(t.getByRole(`link`,{name:`Ciclismo`})).toHaveAttribute(`href`,`/?disciplina=cycling#eventos`),await B(t.getByRole(`combobox`,{name:/^Ciudad/})).toBeVisible(),await B(t.queryByText(/gratis/i,{selector:`label, button`})).toBeNull();let i=t.getByRole(`heading`,{name:`Elige tu disciplina`}).parentElement;if(!i)throw Error(`The «Elige tu disciplina» heading has no section around it.`);await B(V(i).getByRole(`link`,{name:/^Natación/})).toHaveAttribute(`href`,`/eventos?disciplina=swimming`),await B(t.getByRole(`link`,{name:/^Trujillo/})).toHaveAttribute(`href`,`/?ciudad=Trujillo#eventos`);let a=t.getByRole(`link`,{name:`Hablar con el equipo`});await B(a.getAttribute(`href`)).toMatch(/^mailto:hola@runkay\.test\?subject=/),await B(t.getByRole(`link`,{name:`Créditos de las fotos`})).toHaveAttribute(`href`,`/creditos`)}},U={args:{events:eo},play:async({canvasElement:e})=>{let t=V(e),n=t.getByRole(`group`,{name:`Lo más destacado`}),r=V(n).getAllByRole(`link`)[0].textContent,i=t.getByRole(`button`,{name:`Destacados anteriores`});await B(i).toBeDisabled(),await ua.click(t.getByRole(`button`,{name:`Siguientes destacados`})),await B(V(n).getAllByRole(`link`)[0].textContent).not.toBe(r),await B(i).toBeEnabled(),await B(t.getByRole(`button`,{name:`Siguientes destacados`})).toBeDisabled(),await B(t.getByText(`Página 2 de 2`)).toBeInTheDocument()}},W={args:{filters:{discipline:`running`}},play:async({canvasElement:e})=>{let t=V(e);await B(t.getByRole(`link`,{name:`Running`})).toHaveAttribute(`aria-current`,`true`),await B(t.getByRole(`status`)).toHaveTextContent(/con estos filtros/),await B(t.getByRole(`link`,{name:`Quitar filtros`})).toHaveAttribute(`href`,`/#eventos`)}},G={args:{filters:{discipline:`swimming`,city:`Trujillo`}},play:async({canvasElement:e})=>{let t=V(e);await B(t.getByRole(`status`)).toHaveTextContent(`No hay eventos con estos filtros.`),await B(t.getByRole(`link`,{name:`Ver todos los eventos`})).toBeVisible()}},K={args:{contactEmail:void 0},play:async({canvasElement:e})=>{let t=V(e);await B(t.getByText(`Pide tu cuenta de organizador al equipo de Runkay.`)).toBeVisible(),await B(t.queryByRole(`link`,{name:`Hablar con el equipo`})).toBeNull()}},q={args:{events:[]},play:async({canvasElement:e})=>{let t=V(e);await B(t.getByText(/Aún no hay eventos publicados/)).toBeVisible(),await B(t.queryByText(/\d+ eventos/)).toBeNull(),await B(t.queryByRole(`heading`,{name:`Del mar a los Andes y la selva`})).toBeNull()}},J={args:{signedIn:!0},play:async({canvasElement:e})=>{let t=V(e);await B(t.getAllByRole(`link`,{name:`Ir a mi panel`})).toHaveLength(3),await B(t.queryByRole(`link`,{name:`Crear cuenta`})).toBeNull()}},Y={globals:{viewport:{value:`compact`,isRotated:!1}},play:async({canvasElement:e})=>{await B(e.scrollWidth).toBeLessThanOrEqual(e.clientWidth+1)}},X=b.slice(1,6).map((e,t)=>({...e,id:`${e.id.slice(0,-2)}9${t}`,title:`${e.title} (realizado)`,date:new Date(Date.parse(`2026-12-20T06:00:00-05:00`)-t*20*864e5).toISOString(),endDate:void 0})),Z={args:{events:b.slice(0,1),pastEvents:X},play:async({canvasElement:e})=>{let t=V(e),n=t.getByRole(`group`,{name:`Lo más destacado`}),r=V(n).getAllByRole(`link`);await B(r[0]).toHaveTextContent(b[0].title),await B(V(n).getAllByText(/^Realizado · /)).toHaveLength(2),await B(t.getByRole(`button`,{name:`Siguientes destacados`})).toBeEnabled(),await B(t.queryByText(/Aún no hay eventos publicados/)).toBeNull()}},Q={args:{events:[],pastEvents:X},play:async({canvasElement:e})=>{let t=V(e),n=t.getByRole(`group`,{name:`Lo más destacado`});await B(V(n).getAllByText(/^Realizado · /)).toHaveLength(3),await B(t.queryByText(/Aún no hay eventos publicados/)).toBeNull()}},$=[`Default`,`ManyEvents`,`FilteredByDiscipline`,`FilteredWithoutResults`,`WithoutContactEmail`,`WithoutEvents`,`SignedIn`,`Mobile`,`FilledWithPastEvents`,`OnlyPastEvents`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getAllByRole('heading', { level: 1 })).toHaveLength(1);

        await expect(canvas.getByRole('search', { name: 'Buscar eventos' })).toHaveAttribute(
            'action',
            '/eventos',
        );

        await expect(
            canvas.getByText(new RegExp(\`^\${publicEvents.length} eventos · \\\\d+ ciudades$\`)),
        ).toBeVisible();

        // Featured: one large and two small, each one links to its event.
        const featured = canvas.getByRole('group', { name: 'Lo más destacado' });
        const links = within(featured).getAllByRole('link');

        await expect(links).toHaveLength(3);
        await expect(links[0].getAttribute('href')).toMatch(/^\\/eventos\\/[^/?#]+$/);
        // No arrows when there is only one page.
        await expect(canvas.queryByRole('button', { name: 'Siguientes destacados' })).toBeNull();
        await expect(canvas.getByRole('heading', { name: 'Descubre más eventos' })).toBeVisible();

        // Real filters: discipline by link; city and date by form. No «Solo gratis»: there are
        // no prices.
        await expect(canvas.getByRole('link', { name: 'Ciclismo' })).toHaveAttribute(
            'href',
            '/?disciplina=cycling#eventos',
        );

        await expect(canvas.getByRole('combobox', { name: /^Ciudad/ })).toBeVisible();
        await expect(canvas.queryByText(/gratis/i, { selector: 'label, button' })).toBeNull();

        const sports = canvas.getByRole('heading', { name: 'Elige tu disciplina' }).parentElement;

        if (!sports) {
            throw new Error('The «Elige tu disciplina» heading has no section around it.');
        }

        await expect(within(sports).getByRole('link', { name: /^Natación/ })).toHaveAttribute(
            'href',
            '/eventos?disciplina=swimming',
        );

        await expect(canvas.getByRole('link', { name: /^Trujillo/ })).toHaveAttribute(
            'href',
            '/?ciudad=Trujillo#eventos',
        );

        const mail = canvas.getByRole('link', { name: 'Hablar con el equipo' });

        await expect(mail.getAttribute('href')).toMatch(/^mailto:hola@runkay\\.test\\?subject=/);

        await expect(canvas.getByRole('link', { name: 'Créditos de las fotos' })).toHaveAttribute(
            'href',
            '/creditos',
        );
    },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
    args: { events: manyEvents },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const featured = canvas.getByRole('group', { name: 'Lo más destacado' });
        const firstTitle = within(featured).getAllByRole('link')[0].textContent;
        const previous = canvas.getByRole('button', { name: 'Destacados anteriores' });

        await expect(previous).toBeDisabled();
        await userEvent.click(canvas.getByRole('button', { name: 'Siguientes destacados' }));
        await expect(within(featured).getAllByRole('link')[0].textContent).not.toBe(firstTitle);
        await expect(previous).toBeEnabled();
        await expect(canvas.getByRole('button', { name: 'Siguientes destacados' })).toBeDisabled();
        await expect(canvas.getByText('Página 2 de 2')).toBeInTheDocument();
    },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
    args: { filters: { discipline: 'running' } },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('link', { name: 'Running' })).toHaveAttribute(
            'aria-current',
            'true',
        );

        await expect(canvas.getByRole('status')).toHaveTextContent(/con estos filtros/);

        await expect(canvas.getByRole('link', { name: 'Quitar filtros' })).toHaveAttribute(
            'href',
            '/#eventos',
        );
    },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
    args: { filters: { discipline: 'swimming', city: 'Trujillo' } },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('status')).toHaveTextContent(
            'No hay eventos con estos filtros.',
        );

        await expect(canvas.getByRole('link', { name: 'Ver todos los eventos' })).toBeVisible();
    },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
    args: { contactEmail: undefined },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByText('Pide tu cuenta de organizador al equipo de Runkay.'),
        ).toBeVisible();

        await expect(canvas.queryByRole('link', { name: 'Hablar con el equipo' })).toBeNull();
    },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
    args: { events: [] },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText(/Aún no hay eventos publicados/)).toBeVisible();
        // Without data there are no made-up figures or cities.
        await expect(canvas.queryByText(/\\d+ eventos/)).toBeNull();

        await expect(
            canvas.queryByRole('heading', { name: 'Del mar a los Andes y la selva' }),
        ).toBeNull();
    },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
    args: { signedIn: true },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getAllByRole('link', { name: 'Ir a mi panel' })).toHaveLength(3);
        await expect(canvas.queryByRole('link', { name: 'Crear cuenta' })).toBeNull();
    },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
    globals: { viewport: { value: 'compact', isRotated: false } },
    play: async ({ canvasElement }) => {
        await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(canvasElement.clientWidth + 1);
    },
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    args: { events: publicEvents.slice(0, 1), pastEvents },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const featured = canvas.getByRole('group', { name: 'Lo más destacado' });
        const links = within(featured).getAllByRole('link');

        // The upcoming event first, then past ones labeled «Realizado».
        await expect(links[0]).toHaveTextContent(publicEvents[0].title);
        await expect(within(featured).getAllByText(/^Realizado · /)).toHaveLength(2);
        await expect(canvas.getByRole('button', { name: 'Siguientes destacados' })).toBeEnabled();
        await expect(canvas.queryByText(/Aún no hay eventos publicados/)).toBeNull();
    },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
    args: { events: [], pastEvents },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const featured = canvas.getByRole('group', { name: 'Lo más destacado' });

        await expect(within(featured).getAllByText(/^Realizado · /)).toHaveLength(3);
        await expect(canvas.queryByText(/Aún no hay eventos publicados/)).toBeNull();
    },
}`,...Q.parameters?.docs?.source}}}})))()}no();export{H as Default,Z as FilledWithPastEvents,W as FilteredByDiscipline,G as FilteredWithoutResults,U as ManyEvents,Y as Mobile,Q as OnlyPastEvents,J as SignedIn,K as WithoutContactEmail,q as WithoutEvents,$ as __namedExportsOrder,to as default};