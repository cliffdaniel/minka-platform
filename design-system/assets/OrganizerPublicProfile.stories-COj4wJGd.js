import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./jsx-runtime-mpJRzLmx.js";import{r as o}from"./dist-C6EDL9hm.js";import{t as s}from"./Avatar-Bq14wvh9.js";import{t as c}from"./Button-CLDUPR7k.js";import{t as l}from"./Link-B7j71XgX.js";import{t as u}from"./Avatar-DaonLiMX.js";import{t as d}from"./Button-Wgnj0NJk.js";import{t as f}from"./EmptyState-DyJtKaPr.js";import{t as p}from"./EmptyState-Ci7gMs23.js";import{f as m,u as h}from"./demo-CiShVsz7.js";import{n as g,t as _}from"./link-DbOSYULC.js";import{n as v,p as y}from"./public-events-V46iwDgF.js";import{t as b}from"./EventCard-UsB9TNAL.js";import{t as x}from"./Link-DnSIXV8M.js";import{t as S}from"./EventCard-DkBZfu66.js";import"./public-pages-I2DsCjB-.js";import{i as C,n as w}from"./circuits-BqVZrehV.js";import{n as T,t as E}from"./api-client-CUAGOj-Z.js";import{n as D,t as O}from"./SiteBreadcrumbs-Bxp1IOZc.js";import{i as k,t as A}from"./organizer-links-CcF2rtGi.js";import{r as j,t as M}from"./event-photos-Cu_IljOf.js";var N,P;function F(){return(F=e((()=>{N=a(),_(),d(),y(),t(),P=({organizerName:e,circuits:t})=>(0,N.jsxs)(`section`,{className:`pub-section`,"aria-labelledby":`organizer-circuits`,children:[(0,N.jsx)(`h2`,{id:`organizer-circuits`,className:`pub-h2`,children:`Circuitos`}),(0,N.jsx)(`ul`,{className:`pub-cards`,"aria-label":`Circuitos de ${e}`,children:t.map(e=>(0,N.jsxs)(`li`,{className:`pub-card`,children:[(0,N.jsxs)(`p`,{className:`pub-kicker`,children:[`Temporada `,e.season]}),(0,N.jsx)(`h3`,{className:`pub-h3`,children:e.name}),(0,N.jsxs)(`p`,{className:`pub-meta`,children:[v(e.stageCount,`fecha`,`fechas`),` · clasificación común`]}),(0,N.jsx)(c,{href:n.circuit(e.id),linkAs:g,label:`Ver clasificación`,variant:`secondary`,size:`sm`,trailingIcon:`arrow-right`})]},e.id))})]})})))()}var I,L,R;function z(){return(z=e((()=>{I=a(),L=o(),d(),x(),A(),R=({page:e})=>{let t=k(e.website),n=[[`Instagram`,e.instagram],[`Facebook`,e.facebook],[`TikTok`,e.tiktok],[`Strava`,e.strava]].filter(e=>!!e[1]);return(0,I.jsxs)(I.Fragment,{children:[[e.whatsapp,e.contactEmail,t].some(Boolean)&&(0,I.jsxs)(`div`,{className:`pub-org-contact`,role:`group`,"aria-label":`Contacto`,children:[!!e.whatsapp&&(0,I.jsx)(c,{label:`WhatsApp ${(0,L.formatWhatsapp)(e.whatsapp)}`,"aria-label":`Escribir a ${e.name} por WhatsApp ${(0,L.formatWhatsapp)(e.whatsapp)}`,href:(0,L.whatsappLink)(e.whatsapp),target:`_blank`,rel:`noopener noreferrer`}),!!e.contactEmail&&(0,I.jsx)(c,{label:e.contactEmail,"aria-label":`Escribir a ${e.contactEmail}`,href:`mailto:${e.contactEmail}`,variant:`secondary`}),!!t&&(0,I.jsx)(l,{href:t.href,external:!0,children:t.label})]}),n.length>0&&(0,I.jsx)(`ul`,{className:`pub-org-socials`,"aria-label":`Redes sociales`,children:n.map(([t,n])=>(0,I.jsx)(`li`,{children:(0,I.jsx)(l,{href:n,external:!0,"aria-label":`${t} de ${e.name} (se abre en una pestaña nueva)`,children:t})},t))})]})}})))()}var B,V;function H(){return(H=e((()=>{B=a(),T(),u(),p(),S(),D(),j(),y(),t(),F(),z(),V=({page:e,photos:t,circuits:r=[]})=>{let i=[e.legalName,e.ruc&&`RUC ${e.ruc}`].filter(Boolean).join(` · `),a=e.upcomingEvents.map(t=>({...t,organizer:t.organizer??{id:e.id,name:e.name,city:e.city}})),o=M(a,t?.byOrganizer),c=[e.city,v(a.length,`próximo evento`,`próximos eventos`)].filter(Boolean).join(` · `);return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`section`,{className:`pub-head`,"aria-labelledby":`organizer-title`,children:(0,B.jsxs)(`div`,{className:`pub-container`,children:[(0,B.jsx)(O,{items:[{label:`Inicio`,href:n.home()},{label:`Organizadores`,href:n.organizers()},{label:e.name}]}),(0,B.jsxs)(`div`,{className:`pub-org-band`,children:[(0,B.jsx)(s,{name:e.name,src:E(e.logoUrl),size:96,decorative:!0}),(0,B.jsxs)(`div`,{className:`pub-org-copy`,children:[(0,B.jsx)(`p`,{className:`pub-kicker`,children:`Organizador`}),(0,B.jsx)(`h1`,{id:`organizer-title`,className:`pub-h1`,children:e.name}),(0,B.jsx)(`p`,{className:`pub-meta`,children:c}),!!i&&(0,B.jsx)(`p`,{className:`pub-meta`,children:i}),!!e.description&&(0,B.jsx)(`p`,{className:`pub-org-description`,children:e.description}),(0,B.jsx)(R,{page:e})]})]})]})}),(0,B.jsxs)(`div`,{className:`pub-container pub-body`,children:[r.length>0&&(0,B.jsx)(P,{organizerName:e.name,circuits:r}),(0,B.jsxs)(`section`,{className:`pub-section`,"aria-labelledby":`organizer-events`,children:[(0,B.jsx)(`h2`,{id:`organizer-events`,className:`pub-h2`,children:`Próximos eventos`}),a.length?(0,B.jsx)(`ul`,{className:`pub-grid`,"aria-label":`Próximos eventos de ${e.name}`,children:a.map(e=>(0,B.jsx)(b,{event:e,photo:o[e.id]},e.id))}):(0,B.jsx)(f,{icon:`calendar`,title:`Este organizador no tiene eventos próximos`,description:`Cuando publique uno, aparecerá aquí.`})]})]})]})}})))()}var U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{i(),U=a(),C(),h(),H(),r(),{expect:W,within:G}=__STORYBOOK_MODULE_TEST__,K={title:`Product/OrganizerPublicProfile`,component:V,args:{page:m},parameters:{docs:{description:{component:"The organizer's public page with Design System v1: the profile in a soft band and their events\nin `EventCard`."}},layout:`fullscreen`,nextjs:{appDirectory:!0}},decorators:[e=>(0,U.jsx)(`div`,{style:{background:`var(--runkay-color-canvas)`},children:(0,U.jsx)(e,{})})]},q={play:async({canvasElement:e})=>{let t=G(e);await W(t.getByRole(`heading`,{level:1,name:`Club Misti Runners`})).toBeVisible(),await W(t.getByRole(`link`,{name:`Escribir a contacto@mistirunners.test`})).toHaveAttribute(`href`,`mailto:contacto@mistirunners.test`),await W(t.getByRole(`link`,{name:/^mistirunners\.test/})).toHaveAttribute(`href`,`https://mistirunners.test`),await W(t.getByRole(`link`,{name:`Backyard del Misti`})).toBeVisible(),await W(t.getByText(/próximo evento/)).toBeVisible(),await W(t.getByRole(`link`,{name:`Escribir a Club Misti Runners por WhatsApp 987 654 321`})).toHaveAttribute(`href`,`https://wa.me/51987654321`),await W(t.getByRole(`link`,{name:/^Strava de Club Misti Runners/})).toHaveAttribute(`href`,`https://www.strava.com/clubs/misti-runners`),await W(t.getByText(/RUC 20100070970/)).toBeVisible()}},J={args:{page:{id:m.id,name:`Triatlón Camaná`,upcomingEvents:[]}},play:async({canvasElement:e})=>{await W(G(e).getByText(`Este organizador no tiene eventos próximos`)).toBeVisible()}},Y={globals:{viewport:{value:`compact`,isRotated:!1}}},X={args:{circuits:w.filter(e=>e.status===`published`)},play:async({canvasElement:e})=>{let t=G(e);await W(t.getByRole(`heading`,{name:`Circuitos`})).toBeVisible()}},Z=[`Complete`,`NameOnly`,`Mobile`,`WithCircuits`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByRole('heading', { level: 1, name: 'Club Misti Runners' }),
        ).toBeVisible();

        await expect(
            canvas.getByRole('link', { name: 'Escribir a contacto@mistirunners.test' }),
        ).toHaveAttribute('href', 'mailto:contacto@mistirunners.test');

        await expect(canvas.getByRole('link', { name: /^mistirunners\\.test/ })).toHaveAttribute(
            'href',
            'https://mistirunners.test',
        );

        await expect(canvas.getByRole('link', { name: 'Backyard del Misti' })).toBeVisible();
        await expect(canvas.getByText(/próximo evento/)).toBeVisible();

        await expect(
            canvas.getByRole('link', {
                name: 'Escribir a Club Misti Runners por WhatsApp 987 654 321',
            }),
        ).toHaveAttribute('href', 'https://wa.me/51987654321');

        await expect(
            canvas.getByRole('link', { name: /^Strava de Club Misti Runners/ }),
        ).toHaveAttribute('href', 'https://www.strava.com/clubs/misti-runners');

        await expect(canvas.getByText(/RUC 20100070970/)).toBeVisible();
    },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
    args: { page: { id: organizerPage.id, name: 'Triatlón Camaná', upcomingEvents: [] } },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText('Este organizador no tiene eventos próximos'),
        ).toBeVisible();
    },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{ globals: { viewport: { value: 'compact', isRotated: false } } }`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
    args: { circuits: circuitSummaries.filter((circuit) => circuit.status === 'published') },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('heading', { name: 'Circuitos' })).toBeVisible();
    },
}`,...X.parameters?.docs?.source},description:{story:`With published circuits: a «Circuitos» section before the upcoming events.`,...X.parameters?.docs?.description}}}})))()}Q();export{q as Complete,Y as Mobile,J as NameOnly,X as WithCircuits,Z as __namedExportsOrder,K as default};