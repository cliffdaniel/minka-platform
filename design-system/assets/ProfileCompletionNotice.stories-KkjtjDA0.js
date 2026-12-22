import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./jsx-runtime-mpJRzLmx.js";import{r as o}from"./dist-C6EDL9hm.js";import{t as s}from"./Button-CLDUPR7k.js";import{t as c}from"./Button-Wgnj0NJk.js";import{t as l}from"./Alert-C0eSjBtX.js";import{t as u}from"./Alert-D4xV_WbG.js";import{n as d,t as f}from"./link-DbOSYULC.js";var p,m,h;function g(){return(g=e((()=>{p=a(),f(),m=o(),c(),u(),t(),h=({missing:e})=>e.length===0?null:(0,p.jsxs)(l,{tone:`warning`,title:`Completa el perfil de tu organización`,action:(0,p.jsx)(s,{label:`Completar perfil`,size:`sm`,variant:`outline`,href:n.panel.organizerProfile(),linkAs:d}),children:[`Falta `,(0,m.listMissing)(e),`. Así los deportistas saben quién organiza tus eventos y cómo contactarte.`]})})))()}var _,v,y,b,x,S,C,w;function T(){return(T=e((()=>{i(),_=a(),g(),r(),{expect:v,within:y}=__STORYBOOK_MODULE_TEST__,b={title:`Product/ProfileCompletionNotice`,component:h,args:{missing:[`description`,`logo`,`contact`]},parameters:{nextjs:{appDirectory:!0}},decorators:[e=>(0,_.jsx)(`div`,{style:{maxWidth:720},children:(0,_.jsx)(e,{})})]},x={play:async({canvasElement:e})=>{let t=y(e);await v(t.getByText(`Completa el perfil de tu organización`)).toBeVisible(),await v(t.getByText(/Falta la descripción, el logo y un contacto \(correo o WhatsApp\)\./)).toBeVisible();let n=t.getByRole(`link`,{name:`Completar perfil`});await v(n).toHaveAttribute(`href`,`/dashboard/perfil-organizador`);let r=t.getByRole(`alert`);await v(n.getBoundingClientRect().width).toBeLessThan(r.getBoundingClientRect().width/2)}},S={args:{missing:[`logo`]}},C={args:{missing:[]},play:async({canvasElement:e})=>{await v(y(e).queryByText(`Completa el perfil de tu organización`)).toBeNull()}},w=[`SeveralMissing`,`OnlyLogo`,`Complete`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('Completa el perfil de tu organización')).toBeVisible();

        await expect(
            canvas.getByText(/Falta la descripción, el logo y un contacto \\(correo o WhatsApp\\)\\./),
        ).toBeVisible();

        const action = canvas.getByRole('link', { name: 'Completar perfil' });

        await expect(action).toHaveAttribute('href', '/dashboard/perfil-organizador');
        // The button keeps its natural width: it does not stretch across the whole notice.
        const alert = canvas.getByRole('alert');

        await expect(action.getBoundingClientRect().width).toBeLessThan(
            alert.getBoundingClientRect().width / 2,
        );
    },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ args: { missing: ['logo'] } }`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
    args: { missing: [] },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).queryByText('Completa el perfil de tu organización'),
        ).toBeNull();
    },
}`,...C.parameters?.docs?.source}}}})))()}T();export{C as Complete,S as OnlyLogo,x as SeveralMissing,w as __namedExportsOrder,b as default};