import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./react-Cdudld29.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{t as a}from"./Button-CLDUPR7k.js";import{t as o}from"./Stack-BzsPddKl.js";import{t as s}from"./Button-Wgnj0NJk.js";import{t as c}from"./Alert-C0eSjBtX.js";import{t as l}from"./EmptyState-DyJtKaPr.js";import{t as u}from"./EmptyState-Ci7gMs23.js";import{t as d}from"./Panel-DALVJ1Od.js";import{t as f}from"./Alert-D4xV_WbG.js";import{t as p}from"./Stack-B5fdNxjQ.js";import{t as m}from"./Timeline-B67NsKxy.js";import{t as h}from"./Panel-bQKxXHTp.js";import{n as g,r as _,t as v}from"./Timeline-BVW6x3nZ.js";var y;function b(){return(b=e((()=>{y=(e,t)=>{let n=new Set(e.items.map(({id:e})=>e));return{items:[...e.items,...t.items.filter(({id:e})=>!n.has(e))],nextCursor:t.nextCursor}}})))()}var x,S,C;function w(){return(w=e((()=>{x=i(),S=r(),s(),p(),f(),u(),h(),v(),_(),b(),C=({history:e,loadOlder:t})=>{let[n,r]=(0,S.useState)(e),[i,s]=(0,S.useState)(``),[u,f]=(0,S.useTransition)();return(0,x.jsxs)(d,{title:`Historial de cambios`,description:`Quién editó el perfil y qué cambió, del más reciente al más antiguo.`,children:[!n&&(0,x.jsx)(c,{tone:`danger`,children:`No pudimos cargar el historial. Recarga la página para intentarlo de nuevo.`}),n?.items.length===0&&(0,x.jsx)(l,{icon:`clock`,title:`Todavía no hay cambios registrados`}),!!n&&n.items.length>0&&(0,x.jsxs)(o,{gap:4,children:[(0,x.jsx)(m,{items:n.items.map(g)}),!!i&&(0,x.jsx)(c,{tone:`danger`,children:i}),!!n.nextCursor&&!!t&&(0,x.jsx)(`div`,{children:(0,x.jsx)(a,{label:i?`Reintentar`:`Ver cambios anteriores`,variant:`outline`,size:`sm`,loading:u,onClick:()=>{if(!n?.nextCursor||!t)return;let e=n.nextCursor;s(``),f(async()=>{let n=await t(e);`error`in n?s(n.error):r(e=>e?y(e,n.page):n.page)})}})})]})]})}})))()}var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{n(),T=i(),w(),t(),{expect:E,userEvent:D,within:O}=__STORYBOOK_MODULE_TEST__,k=[{id:`c3`,changedAt:`2027-03-02T15:40:00Z`,editor:{id:`admin`,name:`Camila Torres`,role:`super_admin`},changes:[{field:`displayName`,before:`Club Misti`,after:`Club Misti Runners`},{field:`logo`,before:`a1`,after:`b2`}]},{id:`c2`,changedAt:`2027-03-01T22:10:00Z`,editor:{id:`org`,name:`Lucía Rivera`,role:`organizer`},changes:[{field:`city`,before:null,after:`Arequipa`},{field:`website`,before:`misti.pe`,after:null}]},{id:`c1`,changedAt:`2027-02-27T13:00:00Z`,editor:{id:null,name:`Cuenta eliminada`,role:`organizer`},changes:[{field:`displayName`,before:null,after:`Club Misti`}]}],A={title:`Product/ProfileHistory`,component:C,args:{history:{items:k,nextCursor:null}},decorators:[e=>(0,T.jsx)(`div`,{style:{maxWidth:640},children:(0,T.jsx)(e,{})})]},j={play:async({canvasElement:e})=>{let t=O(e);await E(t.getByText(`Camila Torres (Super administrador)`)).toBeVisible(),await E(t.getByText(/Nombre público: Club Misti → Club Misti Runners/)).toBeVisible(),await E(t.getByText(/Sitio web: misti\.pe → \(vacío\)/)).toBeVisible()}},M={args:{history:{items:[],nextCursor:null}},play:async({canvasElement:e})=>{await E(O(e).getByText(`Todavía no hay cambios registrados`)).toBeVisible()}},N={args:{history:void 0}},P={globals:{viewport:{value:`compact`,isRotated:!1}}},F=[{id:`c0`,changedAt:`2027-02-20T14:00:00Z`,editor:{id:`org`,name:`Lucía Rivera`,role:`organizer`},changes:[{field:`description`,before:null,after:`Carreras de montaña en Arequipa.`}]}],I={args:{history:{items:k,nextCursor:`3`},loadOlder:()=>new Promise(e=>{setTimeout(()=>{e({page:{items:F,nextCursor:null}})},200)})},play:async({canvasElement:e})=>{let t=O(e);await D.click(t.getByRole(`button`,{name:`Ver cambios anteriores`})),await E(await t.findByText(/Descripción: \(vacío\) → Carreras de montaña/)).toBeVisible(),await E(t.queryByRole(`button`,{name:`Ver cambios anteriores`})).toBeNull()}},L={args:{history:{items:k,nextCursor:`3`},loadOlder:()=>Promise.resolve({error:`No pudimos cargar los cambios anteriores. Inténtalo de nuevo.`})},play:async({canvasElement:e})=>{let t=O(e);await D.click(t.getByRole(`button`,{name:`Ver cambios anteriores`})),await E(await t.findByText(`No pudimos cargar los cambios anteriores. Inténtalo de nuevo.`)).toBeVisible(),await E(t.getByText(`Camila Torres (Super administrador)`)).toBeVisible(),await E(t.getByRole(`button`,{name:`Reintentar`})).toBeVisible()}},R={args:{history:{items:k,nextCursor:null},loadOlder:()=>Promise.resolve({page:{items:[],nextCursor:null}})},play:async({canvasElement:e})=>{await E(O(e).queryByRole(`button`,{name:`Ver cambios anteriores`})).toBeNull()}},z=[`Populated`,`Empty`,`LoadError`,`Mobile`,`MorePages`,`LoadMoreError`,`LastPage`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('Camila Torres (Super administrador)')).toBeVisible();

        await expect(
            canvas.getByText(/Nombre público: Club Misti → Club Misti Runners/),
        ).toBeVisible();

        await expect(canvas.getByText(/Sitio web: misti\\.pe → \\(vacío\\)/)).toBeVisible();
    },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
    args: { history: { items: [], nextCursor: null } },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText('Todavía no hay cambios registrados'),
        ).toBeVisible();
    },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{ args: { history: undefined } }`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{ globals: { viewport: { value: 'compact', isRotated: false } } }`,...P.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
    args: {
        history: { items: changes, nextCursor: '3' },
        loadOlder: () =>
            new Promise((resolve) => {
                setTimeout(() => {
                    resolve({ page: { items: older, nextCursor: null } });
                }, 200);
            }),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Ver cambios anteriores' }));

        await expect(
            await canvas.findByText(/Descripción: \\(vacío\\) → Carreras de montaña/),
        ).toBeVisible();

        await expect(canvas.queryByRole('button', { name: 'Ver cambios anteriores' })).toBeNull();
    },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
    args: {
        history: { items: changes, nextCursor: '3' },
        loadOlder: () =>
            Promise.resolve({
                error: 'No pudimos cargar los cambios anteriores. Inténtalo de nuevo.',
            }),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Ver cambios anteriores' }));

        await expect(
            await canvas.findByText(
                'No pudimos cargar los cambios anteriores. Inténtalo de nuevo.',
            ),
        ).toBeVisible();

        await expect(canvas.getByText('Camila Torres (Super administrador)')).toBeVisible();
        await expect(canvas.getByRole('button', { name: 'Reintentar' })).toBeVisible();
    },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
    args: {
        history: { items: changes, nextCursor: null },
        loadOlder: () => Promise.resolve({ page: { items: [], nextCursor: null } }),
    },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).queryByRole('button', { name: 'Ver cambios anteriores' }),
        ).toBeNull();
    },
}`,...R.parameters?.docs?.source}}}})))()}B();export{M as Empty,R as LastPage,N as LoadError,L as LoadMoreError,P as Mobile,I as MorePages,j as Populated,z as __namedExportsOrder,A as default};