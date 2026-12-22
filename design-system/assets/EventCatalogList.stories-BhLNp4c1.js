import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{o as t,s as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{a,c as o,i as s,l as c,n as l,o as u,r as d,t as f}from"./EventCatalogList-DbulHyzi.js";import{h as p,u as m}from"./demo-CiShVsz7.js";import"./public-pages-I2DsCjB-.js";var h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{i(),n(),c(),m(),a(),l(),r(),{expect:h,userEvent:g,within:_}=__STORYBOOK_MODULE_TEST__,v=e=>{let n=e;return{"events.catalog":e=>n>0?(--n,Promise.reject(new t(502,`No pudimos cargar los eventos.`))):Promise.resolve(o(p,e,{now:s}))}},y={"events.catalog":e=>e.page>1?Promise.reject(new t(502,`No pudimos cargar los eventos.`)):Promise.resolve(o(u,e,{now:s}))},b={title:`Product/EventCatalogList`,component:f,args:{filters:{},filtering:!1},parameters:{docs:{description:{component:"The catalog's infinite list (`eventQueries.catalog`): the `EventCard` grid, the progress line and\n«Cargar más eventos». On `/eventos` the server prefetches it; here `parameters.data` answers it."}},nextjs:{appDirectory:!0},data:d(p)}},x={play:async({canvasElement:e})=>{let t=_(e);await h(_(await t.findByRole(`list`,{name:`Eventos`})).getAllByRole(`heading`,{level:3})).toHaveLength(p.length),await h(t.getByRole(`heading`,{name:`Todos los eventos`})).toBeVisible()}},S={args:{savedIds:[p[0].id]},play:async({canvasElement:e})=>{let t=_(e);await h(await t.findByRole(`list`,{name:`Eventos`})).toBeVisible()}},C={args:{filters:{discipline:`running`},filtering:!0},parameters:{data:v(1)},play:async({canvasElement:e})=>{let t=_(e);await h(await t.findByText(`No pudimos cargar los eventos`)).toBeVisible(),await g.click(t.getByRole(`button`,{name:`Reintentar`})),await h(await t.findByRole(`list`,{name:`Eventos`})).toBeVisible(),await h(t.queryByText(`No pudimos cargar los eventos`)).toBeNull()}},w={parameters:{data:y},play:async({canvasElement:e})=>{let t=_(e);await g.click(await t.findByRole(`link`,{name:`Cargar más eventos`})),await h(await t.findByText(`No pudimos cargar más eventos. Vuelve a intentarlo.`)).toBeVisible(),await h(_(t.getByRole(`list`,{name:`Eventos`})).getAllByRole(`heading`,{level:3})).toHaveLength(12),await h(t.getByRole(`link`,{name:`Cargar más eventos`})).toBeVisible()}},T=[`Default`,`WithSavedEvents`,`LoadFailed`,`NextPageFailed`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            within(await canvas.findByRole('list', { name: 'Eventos' })).getAllByRole('heading', {
                level: 3,
            }),
        ).toHaveLength(publicEvents.length);

        await expect(canvas.getByRole('heading', { name: 'Todos los eventos' })).toBeVisible();
    },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    args: { savedIds: [publicEvents[0].id] },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(await canvas.findByRole('list', { name: 'Eventos' })).toBeVisible();
    },
}`,...S.parameters?.docs?.source},description:{story:`With a session: each card offers to save the event.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
    args: { filters: { discipline: 'running' }, filtering: true },
    parameters: { data: flakyCatalog(1) },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(await canvas.findByText('No pudimos cargar los eventos')).toBeVisible();
        await userEvent.click(canvas.getByRole('button', { name: 'Reintentar' }));

        await expect(await canvas.findByRole('list', { name: 'Eventos' })).toBeVisible();
        await expect(canvas.queryByText('No pudimos cargar los eventos')).toBeNull();
    },
}`,...C.parameters?.docs?.source},description:{story:`The first page failed: a notice with a retry that loads the list.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
    parameters: { data: failsAfterFirstPage },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(await canvas.findByRole('link', { name: 'Cargar más eventos' }));

        await expect(
            await canvas.findByText('No pudimos cargar más eventos. Vuelve a intentarlo.'),
        ).toBeVisible();

        await expect(
            within(canvas.getByRole('list', { name: 'Eventos' })).getAllByRole('heading', {
                level: 3,
            }),
        ).toHaveLength(12);

        await expect(canvas.getByRole('link', { name: 'Cargar más eventos' })).toBeVisible();
    },
}`,...w.parameters?.docs?.source},description:{story:`The next page failed: the loaded cards stay and the button can try again.`,...w.parameters?.docs?.description}}}})))()}E();export{x as Default,C as LoadFailed,w as NextPageFailed,S as WithSavedEvents,T as __namedExportsOrder,b as default};