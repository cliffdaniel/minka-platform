import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./jsx-runtime-mpJRzLmx.js";import{r as o}from"./dist-C6EDL9hm.js";import{t as s}from"./Avatar-Bq14wvh9.js";import{t as c}from"./Button-CLDUPR7k.js";import{t as l}from"./Link-B7j71XgX.js";import{t as u}from"./Avatar-DaonLiMX.js";import{t as d}from"./Button-Wgnj0NJk.js";import{t as f}from"./EmptyState-DyJtKaPr.js";import{t as ee}from"./EmptyState-Ci7gMs23.js";import{n as p,t as m}from"./link-DbOSYULC.js";import{n as h,p as g}from"./public-events-V46iwDgF.js";import{t as _}from"./EventCard-UsB9TNAL.js";import{t as v}from"./Link-DnSIXV8M.js";import{t as te}from"./EventCard-DkBZfu66.js";import{n as y,t as ne}from"./site-links-BETIXcbh.js";import"./public-pages-I2DsCjB-.js";import{f as re,p as ie}from"./podiums-CmH5enKL.js";import{n as b,t as x}from"./api-client-CUAGOj-Z.js";import{i as S,o as C}from"./photo-format-DQgT2ejd.js";import{i as w,n as T}from"./brands-CvZSKspe.js";import"./brands-COn75z_k.js";import{n as E,t as D}from"./BrandLatestPodiums-M3tPHxMd.js";import{n as O,t as ae}from"./SponsorShowcase-1s3WHru5.js";import{r as oe,t as k}from"./sponsors-DiSdYtG3.js";import{n as A,t as j}from"./SiteBreadcrumbs-Bxp1IOZc.js";import{i as M,t as N}from"./organizer-links-CcF2rtGi.js";import{r as P,t as F}from"./event-photos-Cu_IljOf.js";var I,L,R,z,B,V;function H(){return(H=e((()=>{I=a(),m(),L=o(),b(),u(),d(),v(),ee(),te(),A(),N(),C(),P(),g(),ne(),t(),R=({page:e,upcomingCount:t,rootUrl:r})=>{let i=M(e.website),a=[[`Instagram`,e.instagram],[`Facebook`,e.facebook],[`TikTok`,e.tiktok],[`Strava`,e.strava]].filter(e=>!!e[1]),o=x(e.coverUrl),c=[h(t,`próximo evento`,`próximos eventos`),e.circuits.length?h(e.circuits.length,`circuito`,`circuitos`):null].filter(Boolean).join(` · `);return(0,I.jsx)(`section`,{className:`pub-head`,"aria-labelledby":`brand-title`,children:(0,I.jsxs)(`div`,{className:`pub-container`,children:[(0,I.jsx)(j,{items:[{label:`Inicio`,href:y(r,n.home())},{label:e.name}]}),!!o&&(0,I.jsx)(`div`,{className:`brand-cover`,children:(0,I.jsx)(`img`,{src:o,alt:``})}),(0,I.jsxs)(`div`,{className:`pub-org-band brand-band`,children:[(0,I.jsx)(s,{name:e.name,src:x(e.logoUrl),size:96,decorative:!0}),(0,I.jsxs)(`div`,{className:`pub-org-copy`,children:[(0,I.jsx)(`p`,{className:`pub-kicker`,children:`Marca`}),(0,I.jsx)(`h1`,{id:`brand-title`,className:`pub-h1`,children:e.name}),(0,I.jsx)(`p`,{className:`pub-meta`,children:c}),(0,I.jsxs)(`p`,{className:`brand-organized`,children:[`Organizado por`,` `,(0,I.jsx)(p,{href:y(r,n.organizer(e.organizer.id)),className:`pub-link`,children:e.organizer.name})]}),!!e.description&&(0,I.jsx)(`p`,{className:`pub-org-description`,children:e.description}),!!i&&(0,I.jsx)(`div`,{className:`pub-org-contact`,children:(0,I.jsx)(l,{href:i.href,external:!0,children:i.label})}),a.length>0&&(0,I.jsx)(`ul`,{className:`pub-org-socials`,"aria-label":`Redes sociales`,children:a.map(([t,n])=>(0,I.jsx)(`li`,{children:(0,I.jsx)(l,{href:n,external:!0,"aria-label":`${t} de ${e.name} (se abre en una pestaña nueva)`,children:t})},t))})]})]})]})})},z=({events:e,brandName:t})=>(0,I.jsxs)(`section`,{className:`pub-section`,"aria-labelledby":`brand-results`,children:[(0,I.jsx)(`h2`,{id:`brand-results`,className:`pub-h2`,children:`Resultados oficiales`}),(0,I.jsx)(`ul`,{className:`pub-cards`,"aria-label":`Resultados oficiales de ${t}`,children:e.map(e=>(0,I.jsxs)(`li`,{className:`pub-card`,children:[(0,I.jsx)(`p`,{className:`pub-kicker`,children:S(e.date)}),(0,I.jsx)(`h3`,{className:`pub-h3`,children:e.title}),(0,I.jsx)(`p`,{className:`pub-meta`,children:[e.city,`tiempos y posiciones por categoría`].filter(Boolean).join(` · `)}),(0,I.jsx)(c,{href:n.eventResults(e.id),linkAs:p,label:`Ver resultados`,variant:`secondary`,size:`sm`,trailingIcon:`arrow-right`})]},e.id))})]}),B=({circuits:e,brandName:t,rootUrl:r})=>(0,I.jsxs)(`section`,{className:`pub-section`,"aria-labelledby":`brand-circuits`,children:[(0,I.jsx)(`h2`,{id:`brand-circuits`,className:`pub-h2`,children:`Circuitos`}),(0,I.jsx)(`ul`,{className:`pub-cards`,"aria-label":`Circuitos de ${t}`,children:e.map(e=>(0,I.jsxs)(`li`,{className:`pub-card`,children:[(0,I.jsxs)(`p`,{className:`pub-kicker`,children:[`Temporada `,e.season]}),(0,I.jsx)(`h3`,{className:`pub-h3`,children:e.name}),(0,I.jsxs)(`p`,{className:`pub-meta`,children:[h(e.stageCount,`fecha`,`fechas`),` · clasificación común`]}),(0,I.jsx)(c,{href:y(r,n.circuit(e.id)),linkAs:p,label:`Ver clasificación`,variant:`secondary`,size:`sm`,trailingIcon:`arrow-right`})]},e.id))})]}),V=({page:e,photos:t,podiums:n,sponsors:r,rootUrl:i})=>{let a=t=>t.map(t=>({...t,organizer:t.organizer??e.organizer})),o=a(e.upcomingEvents),s=a(e.pastEvents),c=new Set(e.pastEventsWithResults??[]),l=s.filter(e=>c.has(e.id)),u=F([...o,...s],t?.byOrganizer);return(0,I.jsxs)(`div`,{style:{"--brand-accent":(0,L.brandAccentVar)(e.accent)},children:[(0,I.jsx)(R,{page:e,upcomingCount:o.length,rootUrl:i}),(0,I.jsxs)(`div`,{className:`pub-container pub-body`,children:[(0,I.jsxs)(`section`,{className:`pub-section`,"aria-labelledby":`brand-upcoming`,children:[(0,I.jsx)(`h2`,{id:`brand-upcoming`,className:`pub-h2`,children:`Próximos eventos`}),o.length?(0,I.jsx)(`ul`,{className:`pub-grid`,"aria-label":`Próximos eventos de ${e.name}`,children:o.map(e=>(0,I.jsx)(_,{event:e,photo:u[e.id]},e.id))}):(0,I.jsx)(f,{icon:`calendar`,title:`Esta marca no tiene eventos próximos`,description:`Cuando publique uno, aparecerá aquí.`})]}),n,s.length>0&&(0,I.jsxs)(`section`,{className:`pub-section`,"aria-labelledby":`brand-past`,children:[(0,I.jsx)(`h2`,{id:`brand-past`,className:`pub-h2`,children:`Eventos anteriores`}),(0,I.jsx)(`ul`,{className:`pub-grid`,"aria-label":`Eventos anteriores de ${e.name}`,children:s.map(e=>(0,I.jsx)(_,{event:e,photo:u[e.id]},e.id))})]}),l.length>0&&(0,I.jsx)(z,{events:l,brandName:e.name}),e.circuits.length>0&&(0,I.jsx)(B,{circuits:e.circuits,brandName:e.name,rootUrl:i}),r]})]})}})))()}var U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{i(),U=a(),E(),O(),w(),ie(),k(),H(),r(),{expect:W,within:G}=__STORYBOOK_MODULE_TEST__,K={title:`Product/BrandPublicView`,component:V,args:{page:T},parameters:{docs:{description:{component:"`/marcas/{slug}`: the brand header, its upcoming and past events, their official results and its circuits."}},layout:`fullscreen`,nextjs:{appDirectory:!0}},decorators:[e=>(0,U.jsx)(`div`,{style:{background:`var(--runkay-color-canvas)`},children:(0,U.jsx)(e,{})})]},q={play:async({canvasElement:e})=>{let t=G(e);await W(t.getByRole(`heading`,{level:1,name:`Trail del Misti`})).toBeVisible(),await W(t.getByRole(`link`,{name:`Club Misti Runners`})).toHaveAttribute(`href`,`/organizadores/2f0c6f3e-8d0b-4a37-9a51-3c1f2b7d9e10`),await W(t.getByRole(`heading`,{name:`Próximos eventos`})).toBeVisible(),await W(t.getByRole(`heading`,{name:`Eventos anteriores`})).toBeVisible(),await W(t.getByRole(`heading`,{name:`Resultados oficiales`})).toBeVisible(),await W(t.getByRole(`link`,{name:/Ver resultados/})).toHaveAttribute(`href`,`/eventos/${T.pastEvents[0].id}/resultados`),await W(t.getByRole(`heading`,{name:`Circuitos`})).toBeVisible()}},J={args:{page:{...T,description:void 0,website:void 0,instagram:void 0,strava:void 0,logoUrl:void 0,upcomingEvents:[],pastEvents:[],circuits:[],accent:`violet`}},play:async({canvasElement:e})=>{let t=G(e);await W(t.getByText(`Esta marca no tiene eventos próximos`)).toBeVisible(),await W(t.queryByRole(`heading`,{name:`Eventos anteriores`})).toBeNull(),await W(t.queryByRole(`heading`,{name:`Resultados oficiales`})).toBeNull(),await W(t.queryByRole(`heading`,{name:`Circuitos`})).toBeNull()}},Y={args:{podiums:(0,U.jsx)(D,{brandName:T.name,events:re})},play:async({canvasElement:e})=>{await W(G(e).getByRole(`heading`,{name:`Últimos podios`})).toBeVisible()}},X={globals:{viewport:{value:`compact`,isRotated:!1}}},Z={args:{sponsors:(0,U.jsx)(ae,{sponsors:oe,title:`Auspiciadores`,headingId:`brand-sponsors`,description:`Marcas que acompañan los eventos de Trail del Misti.`})},play:async({canvasElement:e})=>{await W(G(e).getByRole(`heading`,{level:2,name:`Auspiciadores`})).toBeVisible()}},Q=[`Complete`,`OnlyName`,`WithLatestPodiums`,`Mobile`,`WithSponsors`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByRole('heading', { level: 1, name: 'Trail del Misti' }),
        ).toBeVisible();

        await expect(canvas.getByRole('link', { name: 'Club Misti Runners' })).toHaveAttribute(
            'href',
            '/organizadores/2f0c6f3e-8d0b-4a37-9a51-3c1f2b7d9e10',
        );

        await expect(canvas.getByRole('heading', { name: 'Próximos eventos' })).toBeVisible();
        await expect(canvas.getByRole('heading', { name: 'Eventos anteriores' })).toBeVisible();
        await expect(canvas.getByRole('heading', { name: 'Resultados oficiales' })).toBeVisible();

        await expect(canvas.getByRole('link', { name: /Ver resultados/ })).toHaveAttribute(
            'href',
            \`/eventos/\${brandPage.pastEvents[0].id}/resultados\`,
        );

        await expect(canvas.getByRole('heading', { name: 'Circuitos' })).toBeVisible();
    },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
    args: {
        page: {
            ...brandPage,
            description: undefined,
            website: undefined,
            instagram: undefined,
            strava: undefined,
            logoUrl: undefined,
            upcomingEvents: [],
            pastEvents: [],
            circuits: [],
            accent: 'violet',
        },
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('Esta marca no tiene eventos próximos')).toBeVisible();
        await expect(canvas.queryByRole('heading', { name: 'Eventos anteriores' })).toBeNull();
        await expect(canvas.queryByRole('heading', { name: 'Resultados oficiales' })).toBeNull();
        await expect(canvas.queryByRole('heading', { name: 'Circuitos' })).toBeNull();
    },
}`,...J.parameters?.docs?.source},description:{story:`Without past events or circuits those sections are left out: no empty headings.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
    args: { podiums: <BrandLatestPodiums brandName={brandPage.name} events={brandPodiumEvents} /> },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('heading', { name: 'Últimos podios' }),
        ).toBeVisible();
    },
}`,...Y.parameters?.docs?.source},description:{story:`«Últimos podios» of its latest events (fictional people, no photos).`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{ globals: { viewport: { value: 'compact', isRotated: false } } }`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    args: {
        sponsors: (
            <SponsorShowcase
                sponsors={publicSponsors}
                title="Auspiciadores"
                headingId="brand-sponsors"
                description="Marcas que acompañan los eventos de Trail del Misti."
            />
        ),
    },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('heading', { level: 2, name: 'Auspiciadores' }),
        ).toBeVisible();
    },
}`,...Z.parameters?.docs?.source},description:{story:`The sponsors of its recent events, without repeats, in the sponsors slot (fictional logos).`,...Z.parameters?.docs?.description}}}})))()}$();export{q as Complete,X as Mobile,J as OnlyName,Y as WithLatestPodiums,Z as WithSponsors,Q as __namedExportsOrder,K as default};