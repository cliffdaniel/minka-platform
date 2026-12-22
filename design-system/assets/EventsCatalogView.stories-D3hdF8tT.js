import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./jsx-runtime-mpJRzLmx.js";import{a as o,d as s,i as c,n as l,o as u,r as d,s as f,t as p,u as m}from"./EventCatalogList-DbulHyzi.js";import{n as ee,r as te}from"./public-query-DedLJX33.js";import{t as h}from"./Button-CLDUPR7k.js";import{n as ne,t as re}from"./disciplines-EbUrTzP7.js";import{t as ie}from"./Button-Wgnj0NJk.js";import{t as ae}from"./Alert-C0eSjBtX.js";import{t as g}from"./EmptyState-DyJtKaPr.js";import{t as oe}from"./EmptyState-Ci7gMs23.js";import{t as _}from"./SearchBar-SvmQz8oJ.js";import{h as v,u as se}from"./demo-CiShVsz7.js";import{t as ce}from"./Alert-D4xV_WbG.js";import{n as y,t as b}from"./link-DbOSYULC.js";import{n as le,o as ue,p as de}from"./public-events-V46iwDgF.js";import{n as et,t as tt}from"./PublicShell-CSVazH9n.js";import"./public-pages-I2DsCjB-.js";import{t as nt}from"./SearchBar-8QTGZJF4.js";import{n as rt,t as it}from"./SiteBreadcrumbs-Bxp1IOZc.js";import{a as at,c as ot,l as st,n as x,o as S,t as ct,u as lt}from"./event-filters-CyZSiyP7.js";import{a as ut,i as dt,n as en,o as tn,r as C,t as nn}from"./CoverBlock-O0dQvdTz.js";var w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{w=a(),b(),s(),ie(),ce(),oe(),nt(),rt(),en(),S(),l(),tn(),lt(),de(),et(),dt(),ne(),ee(),t(),T=(e,t)=>m({...e,region:t}),E=e=>({name:e.discipline?re[e.discipline]:void 0,query:e.query?.trim()}),D=(e,t)=>[e?`Eventos de ${e}`:`Próximos eventos`,t?`en ${t}`:``].filter(Boolean).join(` `),O=({loadFailed:e,count:t,query:n})=>e?`Los eventos publicados en todo el país, ordenados por fecha.`:t===0?`Por ahora no hay eventos publicados que coincidan.`:`${le(t,`evento`,`eventos`)}${n?` para «${n}»`:``}, ordenados por fecha. Entra a cada uno para ver sus distancias y categorías.`,k=(e,t)=>e?`No encontramos eventos para «${e}»`:t?`No hay eventos próximos de ${t}`:`Aún no hay eventos próximos`,A=({events:e,filters:t,region:r,shownCount:i,loadFailed:a})=>{let{name:o,query:s}=E(t);return(0,w.jsx)(`section`,{className:`pub-head`,"aria-labelledby":`events-title`,children:(0,w.jsxs)(`div`,{className:`pub-container`,children:[(0,w.jsx)(it,{items:[{label:`Inicio`,href:n.home()},{label:`Eventos`}]}),(0,w.jsx)(`h1`,{id:`events-title`,className:`pub-h1`,children:D(o,st(r)?.name)}),(0,w.jsx)(`p`,{className:`pub-lead`,children:O({loadFailed:a,count:i,query:s})}),(0,w.jsx)(`div`,{className:`pub-search`,children:(0,w.jsx)(_,{action:n.events(),label:`Buscar eventos`,placeholder:`Evento, ciudad o deporte`,defaultValue:s,elevation:`flat`,suggestions:C(e),children:!!t.discipline&&(0,w.jsx)(`input`,{type:`hidden`,name:te.discipline,value:t.discipline})})})]})})},j=({filters:e,filtering:t})=>{let{name:r,query:i}=E(e);return(0,w.jsx)(g,{icon:`search`,title:k(i,r),description:t?`Prueba con otra disciplina, ciudad o fecha.`:`Los organizadores publican eventos nuevos cada semana.`,action:t?(0,w.jsx)(h,{href:n.events(),linkAs:y,label:`Ver todos los eventos`,variant:`secondary`}):void 0})},M=({loadFailed:e,...t})=>e?(0,w.jsx)(ae,{tone:`danger`,title:`No pudimos cargar los eventos`,children:`Vuelve a intentarlo en unos minutos.`}):t.count===0?(0,w.jsx)(j,{filters:t.filters,filtering:t.filtering}):(0,w.jsx)(p,{filters:t.catalog,filtering:t.filtering,savedIds:t.savedIds}),N=({events:e,filters:t={},cities:r=[],region:i,signedIn:a=!1,loadFailed:o=!1,now:s,year:c,personal:l,savedIds:u})=>{let d=i??t.region,f=ot(ct(e,t,s),d),p={total:e.length,byDiscipline:Object.fromEntries(ue(e).map(({discipline:e,count:t})=>[e,t]))},m=at(t)||!!i;return(0,w.jsxs)(tt,{current:`events`,signedIn:a,year:c,children:[(0,w.jsx)(A,{events:e,filters:t,region:d,shownCount:f.length,loadFailed:o}),(0,w.jsxs)(`div`,{className:`pub-container pub-body`,children:[e.length>0&&(0,w.jsx)(ut,{filters:t,cities:r,basePath:n.events(),counts:p,personal:l}),(0,w.jsx)(M,{loadFailed:o,filters:t,filtering:m,catalog:T(t,d),count:f.length,savedIds:u}),!a&&(0,w.jsx)(`div`,{className:`pub-section`,children:(0,w.jsx)(nn,{tag:`Para deportistas`,title:`¿Ya encontraste tu evento? Crea tu cuenta gratis`,palette:`dunas`,children:(0,w.jsx)(h,{href:n.login({signUp:!0}),linkAs:y,label:`Crear cuenta`})})})]})]})}})))()}var F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{i(),S(),se(),o(),P(),r(),{expect:F,userEvent:I,waitFor:L,within:R}=__STORYBOOK_MODULE_TEST__,z={title:`Product/EventsCatalogView`,component:N,args:{events:v,cities:x(v),year:2026,now:c},parameters:{docs:{description:{component:"`/eventos` with Design System v1: search, chips, filters and the `EventCard` grid as an infinite\nlist. The page prefetches the list on the server; here `parameters.data` answers it."}},layout:`fullscreen`,nextjs:{appDirectory:!0},data:d(v)}},B={play:async({canvasElement:e})=>{let t=R(e);await F(t.getByRole(`heading`,{level:1,name:`Próximos eventos`})).toBeVisible(),await F(t.getByRole(`search`,{name:`Buscar eventos`})).toHaveAttribute(`action`,`/eventos`);let n=t.getByRole(`navigation`,{name:`Disciplinas`});await F(R(n).getByRole(`link`,{name:`Todos 7`})).toHaveAttribute(`aria-current`,`true`),await F(R(n).getByRole(`link`,{name:`Running 3`})).toHaveAttribute(`href`,`/eventos?disciplina=running`),await F(R(n).queryByRole(`link`,{name:/^Fitness/})).toBeNull(),await F(R(await t.findByRole(`list`,{name:`Eventos`})).getAllByRole(`heading`,{level:3})).toHaveLength(v.length),await F(t.queryByRole(`link`,{name:`Cargar más eventos`})).toBeNull(),await F(t.getByRole(`heading`,{name:`¿Ya encontraste tu evento? Crea tu cuenta gratis`})).toBeVisible()}},V={args:{events:u,cities:x(u)},parameters:{data:d(u)},play:async({canvasElement:e})=>{let t=R(e),n=async()=>R(await t.findByRole(`list`,{name:`Eventos`})).getAllByRole(`heading`,{level:3});await F(await n()).toHaveLength(12),await F(t.getByText(`Mostrando 12 de 30 eventos`)).toBeVisible();let r=t.getByRole(`link`,{name:`Cargar más eventos`});await F(r).toHaveAttribute(`href`,`/eventos?pagina=2`),await I.click(r),await F(await t.findByText(`Mostrando 24 de 30 eventos`)).toBeVisible(),await F(await n()).toHaveLength(24),await F(t.getByRole(`link`,{name:`Cargar más eventos`})).toHaveAttribute(`href`,`/eventos?pagina=3`),await I.click(t.getByRole(`link`,{name:`Cargar más eventos`})),await F(await t.findByText(`Mostrando 30 de 30 eventos`)).toBeVisible(),await F(t.queryByRole(`link`,{name:`Cargar más eventos`})).toBeNull(),await L(async()=>{let t=[...e.querySelectorAll(`.pub-grid-item`)];await F(t.every(e=>getComputedStyle(e).opacity===`1`)).toBe(!0)})}},H={args:{events:f,cities:x(f),filters:{discipline:`running`,query:`maratón`}},parameters:{data:d(f)},play:async({canvasElement:e})=>{let t=R(e);await F(await t.findByRole(`link`,{name:`Cargar más eventos`})).toHaveAttribute(`href`,`/eventos?q=marat%C3%B3n&disciplina=running&pagina=2`)}},U={args:{filters:{query:`titicaca`}},play:async({canvasElement:e})=>{let t=R(e);await F(t.getByText(/1 evento para «titicaca»/)).toBeVisible(),await F(await t.findByRole(`link`,{name:`Media Maratón del Titicaca`})).toBeVisible(),await F(t.getByRole(`combobox`,{name:`Buscar eventos`})).toHaveValue(`titicaca`),await F(e.querySelector(`form[aria-label="Ciudad y fecha"] input[name="q"]`)).toHaveValue(`titicaca`)}},W={args:{filters:{query:`kayak`}},play:async({canvasElement:e})=>{let t=R(e);await F(t.getByText(`No encontramos eventos para «kayak»`)).toBeVisible(),await F(t.getByRole(`link`,{name:`Ver todos los eventos`})).toHaveAttribute(`href`,`/eventos`)}},G={args:{filters:{discipline:`running`}},play:async({canvasElement:e})=>{let t=R(e);await F(t.getByRole(`heading`,{level:1,name:`Eventos de Running`})).toBeVisible(),await F(t.getByRole(`link`,{name:`Running 3`})).toHaveAttribute(`aria-current`,`true`),await F(R(await t.findByRole(`list`,{name:`Eventos`})).getAllByRole(`heading`,{level:3})).toHaveLength(3),await F(t.queryByText(`Gran Fondo Colca`)).toBeNull(),await F(t.getByRole(`link`,{name:`Quitar filtros`})).toHaveAttribute(`href`,`/eventos`),await F(t.queryByRole(`link`,{name:/^Ciclismo/})).toBeNull()}},K={args:{filters:{city:`Lima`}},play:async({canvasElement:e})=>{let t=R(e);await F(t.getByRole(`combobox`,{name:/^Ciudad/})).toHaveTextContent(`Lima`),await F(e.querySelector(`select[name="ciudad"]`)).toHaveValue(`Lima`),await F(t.getByRole(`heading`,{name:`Resultados`})).toBeVisible()}},q={args:{filters:{discipline:`fitness`}},play:async({canvasElement:e})=>{let t=R(e);await F(t.getByText(`No hay eventos próximos de Fitness competitivo`)).toBeVisible(),await F(t.getByRole(`link`,{name:`Ver todos los eventos`})).toHaveAttribute(`href`,`/eventos`)}},J={args:{events:[],cities:[]},play:async({canvasElement:e})=>{let t=R(e);await F(t.getByText(`Aún no hay eventos próximos`)).toBeVisible(),await F(t.queryByRole(`navigation`,{name:`Disciplinas`})).toBeNull()}},Y={args:{events:[],cities:[],loadFailed:!0},play:async({canvasElement:e})=>{let t=R(e);await F(t.getByText(`No pudimos cargar los eventos`)).toBeVisible(),await F(t.queryByText(`Aún no hay eventos próximos`)).toBeNull()}},X={args:{signedIn:!0},play:async({canvasElement:e})=>{await F(R(e).queryByRole(`heading`,{name:/Ya encontraste tu evento/})).toBeNull()}},Z={globals:{viewport:{value:`compact`,isRotated:!1}},play:async({canvasElement:e})=>{await F(e.scrollWidth).toBeLessThanOrEqual(e.clientWidth+1)}},Q=[`Default`,`LoadMore`,`LoadMoreWithFilters`,`Searched`,`NoResults`,`FilteredByDiscipline`,`FilteredByCity`,`NoEventsForDiscipline`,`Empty`,`LoadFailed`,`SignedIn`,`Mobile`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByRole('heading', { level: 1, name: 'Próximos eventos' }),
        ).toBeVisible();

        await expect(canvas.getByRole('search', { name: 'Buscar eventos' })).toHaveAttribute(
            'action',
            '/eventos',
        );

        const chips = canvas.getByRole('navigation', { name: 'Disciplinas' });

        await expect(within(chips).getByRole('link', { name: 'Todos 7' })).toHaveAttribute(
            'aria-current',
            'true',
        );

        await expect(within(chips).getByRole('link', { name: 'Running 3' })).toHaveAttribute(
            'href',
            '/eventos?disciplina=running',
        );

        // Only disciplines with events.
        await expect(within(chips).queryByRole('link', { name: /^Fitness/ })).toBeNull();

        await expect(
            within(await canvas.findByRole('list', { name: 'Eventos' })).getAllByRole('heading', {
                level: 3,
            }),
        ).toHaveLength(publicEvents.length);

        // One page only: nothing more to load.
        await expect(canvas.queryByRole('link', { name: 'Cargar más eventos' })).toBeNull();

        await expect(
            canvas.getByRole('heading', {
                name: '¿Ya encontraste tu evento? Crea tu cuenta gratis',
            }),
        ).toBeVisible();
    },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
    args: { events: manyEvents, cities: citiesOf(manyEvents) },
    parameters: { data: catalogData(manyEvents) },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        const cards = async () =>
            within(await canvas.findByRole('list', { name: 'Eventos' })).getAllByRole('heading', {
                level: 3,
            });

        await expect(await cards()).toHaveLength(12);
        await expect(canvas.getByText('Mostrando 12 de 30 eventos')).toBeVisible();

        const more = canvas.getByRole('link', { name: 'Cargar más eventos' });

        // Without JavaScript the link opens the address with two pages.
        await expect(more).toHaveAttribute('href', '/eventos?pagina=2');
        await userEvent.click(more);

        await expect(await canvas.findByText('Mostrando 24 de 30 eventos')).toBeVisible();
        await expect(await cards()).toHaveLength(24);

        await expect(canvas.getByRole('link', { name: 'Cargar más eventos' })).toHaveAttribute(
            'href',
            '/eventos?pagina=3',
        );

        await userEvent.click(canvas.getByRole('link', { name: 'Cargar más eventos' }));

        await expect(await canvas.findByText('Mostrando 30 de 30 eventos')).toBeVisible();
        await expect(canvas.queryByRole('link', { name: 'Cargar más eventos' })).toBeNull();

        // The new cards fade in: the accessibility check measures their contrast once they settle.
        await waitFor(async () => {
            const items = [...canvasElement.querySelectorAll('.pub-grid-item')];

            await expect(items.every((item) => getComputedStyle(item).opacity === '1')).toBe(true);
        });
    },
}`,...V.parameters?.docs?.source},description:{story:`«Cargar más eventos» brings the next 12 in place, until every event is on screen.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
    args: {
        events: manyMarathons,
        cities: citiesOf(manyMarathons),
        filters: { discipline: 'running', query: 'maratón' },
    },
    parameters: { data: catalogData(manyMarathons) },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            await canvas.findByRole('link', { name: 'Cargar más eventos' }),
        ).toHaveAttribute('href', '/eventos?q=marat%C3%B3n&disciplina=running&pagina=2');
    },
}`,...H.parameters?.docs?.source},description:{story:`The next page's address keeps the search and the discipline.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
    args: { filters: { query: 'titicaca' } },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText(/1 evento para «titicaca»/)).toBeVisible();

        await expect(
            await canvas.findByRole('link', { name: 'Media Maratón del Titicaca' }),
        ).toBeVisible();

        await expect(canvas.getByRole('combobox', { name: 'Buscar eventos' })).toHaveValue(
            'titicaca',
        );

        // The city and date filter keeps the search text.
        await expect(
            canvasElement.querySelector('form[aria-label="Ciudad y fecha"] input[name="q"]'),
        ).toHaveValue('titicaca');
    },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
    args: { filters: { query: 'kayak' } },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('No encontramos eventos para «kayak»')).toBeVisible();

        await expect(canvas.getByRole('link', { name: 'Ver todos los eventos' })).toHaveAttribute(
            'href',
            '/eventos',
        );
    },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
    args: { filters: { discipline: 'running' } },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByRole('heading', { level: 1, name: 'Eventos de Running' }),
        ).toBeVisible();

        await expect(canvas.getByRole('link', { name: 'Running 3' })).toHaveAttribute(
            'aria-current',
            'true',
        );

        await expect(
            within(await canvas.findByRole('list', { name: 'Eventos' })).getAllByRole('heading', {
                level: 3,
            }),
        ).toHaveLength(3);

        await expect(canvas.queryByText('Gran Fondo Colca')).toBeNull();

        await expect(canvas.getByRole('link', { name: 'Quitar filtros' })).toHaveAttribute(
            'href',
            '/eventos',
        );

        // Inside one discipline the others are not offered.
        await expect(canvas.queryByRole('link', { name: /^Ciclismo/ })).toBeNull();
    },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
    args: { filters: { city: 'Lima' } },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('combobox', { name: /^Ciudad/ })).toHaveTextContent('Lima');
        await expect(canvasElement.querySelector('select[name="ciudad"]')).toHaveValue('Lima');
        await expect(canvas.getByRole('heading', { name: 'Resultados' })).toBeVisible();
    },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
    args: { filters: { discipline: 'fitness' } },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByText('No hay eventos próximos de Fitness competitivo'),
        ).toBeVisible();

        await expect(canvas.getByRole('link', { name: 'Ver todos los eventos' })).toHaveAttribute(
            'href',
            '/eventos',
        );
    },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
    args: { events: [], cities: [] },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('Aún no hay eventos próximos')).toBeVisible();
        await expect(canvas.queryByRole('navigation', { name: 'Disciplinas' })).toBeNull();
    },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
    args: { events: [], cities: [], loadFailed: true },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('No pudimos cargar los eventos')).toBeVisible();
        await expect(canvas.queryByText('Aún no hay eventos próximos')).toBeNull();
    },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
    args: { signedIn: true },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).queryByRole('heading', { name: /Ya encontraste tu evento/ }),
        ).toBeNull();
    },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    globals: { viewport: { value: 'compact', isRotated: false } },
    play: async ({ canvasElement }) => {
        await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(canvasElement.clientWidth + 1);
    },
}`,...Z.parameters?.docs?.source}}}})))()}$();export{B as Default,J as Empty,K as FilteredByCity,G as FilteredByDiscipline,Y as LoadFailed,V as LoadMore,H as LoadMoreWithFilters,Z as Mobile,q as NoEventsForDiscipline,W as NoResults,U as Searched,X as SignedIn,Q as __namedExportsOrder,z as default};