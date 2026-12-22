import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./react-Cdudld29.js";import{t as o}from"./jsx-runtime-mpJRzLmx.js";import{r as s}from"./dist-C6EDL9hm.js";import{n as c,r as l}from"./public-query-DedLJX33.js";import{t as u}from"./Button-CLDUPR7k.js";import{t as d}from"./Heading-yahlkJiU.js";import{t as f}from"./Input-Dw9XoIRX.js";import{t as p}from"./Stack-BzsPddKl.js";import{t as m}from"./Text-z5p241Lp.js";import{t as h}from"./Logo-DR598Wzo.js";import{t as g}from"./Logo-uwYdJIq9.js";import{n as _,t as v}from"./Wiku-hngI2qic.js";import{n as y}from"./WikuRunAcross-DQmlQLby.js";import{t as b}from"./Button-Wgnj0NJk.js";import{t as x}from"./Heading-CnyAJ5xz.js";import{t as S}from"./Text-BwZFn6zg.js";import{t as C}from"./Input-JClwF-Bv.js";import{r as w,u as T}from"./demo-CiShVsz7.js";import{t as E}from"./Stack-B5fdNxjQ.js";import"./beta-CcnWreio.js";function D(){return(D=e((()=>{_(),y()})))()}async function O(e,t){await w();let n=(0,k.normalizeBetaAccessCode)(t.get(`code`));return n?n===`muchos-intentos`?{error:k.betaMessages.tooManyAttempts}:n===`trail-2026-demo`?{}:{error:k.betaMessages.wrongCode}:{error:k.betaMessages.emptyCode}}var k;function A(){return(A=e((()=>{k=s(),T()})))()}var j,M,N,P;function F(){return(F=e((()=>{j=o(),M=a(),N=s(),A(),b(),C(),E(),c(),P=({returnTo:e})=>{let[t,n,r]=(0,M.useActionState)(O,{});return(0,j.jsx)(`form`,{action:n,noValidate:!0,children:(0,j.jsxs)(p,{gap:4,children:[(0,j.jsx)(`input`,{type:`hidden`,name:l.returnTo,value:e}),(0,j.jsx)(f,{label:N.betaMessages.codeLabel,id:`beta-code`,name:`code`,type:`password`,autoComplete:`off`,autoCapitalize:`none`,spellCheck:!1,maxLength:64,required:!0,fieldSize:`lg`,error:t.error}),(0,j.jsx)(u,{label:N.betaMessages.submit,type:`submit`,size:`lg`,variant:`brand`,fullWidth:!0,loading:r})]})})}})))()}var I,L,R;function z(){return(z=e((()=>{I=o(),L=s(),x(),E(),S(),g(),D(),F(),R=({returnTo:e})=>(0,I.jsx)(`main`,{className:`beta-gate`,children:(0,I.jsx)(`div`,{className:`beta-gate__card`,children:(0,I.jsxs)(p,{gap:5,children:[(0,I.jsxs)(`div`,{className:`beta-gate__brand`,children:[(0,I.jsx)(h,{size:36}),(0,I.jsx)(v,{size:72,decorative:!0})]}),(0,I.jsxs)(p,{gap:2,children:[(0,I.jsx)(d,{level:1,children:L.betaMessages.gateHeading}),(0,I.jsx)(m,{tone:`muted`,children:L.betaMessages.gateHint})]}),(0,I.jsx)(P,{returnTo:e})]})})})})))()}var B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{i(),t(),z(),r(),{expect:B,userEvent:V,within:H}=__STORYBOOK_MODULE_TEST__,U={title:`Product/BetaGateView`,component:R,tags:[`autodocs`],args:{returnTo:n.events()},parameters:{docs:{description:{component:`Private beta gate: the access code, asked once per browser.`}},nextjs:{appDirectory:!0},layout:`fullscreen`}},W={play:async({canvasElement:e})=>{let t=H(e);await B(t.getByRole(`heading`,{name:/^Beta privada$/})).toBeVisible(),await B(t.getByText(`Ingresa el código que te compartimos.`)).toBeVisible(),await B(e.querySelector(`svg.wiku[data-loop="idle"][aria-hidden="true"]`)).not.toBeNull(),await B(t.queryByRole(`img`,{name:`Wiku`})).toBeNull()}},G={play:async({canvasElement:e})=>{let t=H(e);await V.type(t.getByLabelText(`Código de acceso`),`otro-codigo`),await V.click(t.getByRole(`button`,{name:`Ingresar`})),await B(await t.findByText(`Ese código no es correcto. Revísalo e inténtalo de nuevo.`)).toBeVisible()}},K={play:async({canvasElement:e})=>{let t=H(e);await V.type(t.getByLabelText(`Código de acceso`),`muchos-intentos`),await V.click(t.getByRole(`button`,{name:`Ingresar`})),await B(await t.findByText(`Hiciste demasiados intentos. Espera 10 minutos y vuelve a intentarlo.`)).toBeVisible()}},q=[`Default`,`WrongCode`,`TooManyAttempts`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('heading', { name: /^Beta privada$/ })).toBeVisible();
        await expect(canvas.getByText('Ingresa el código que te compartimos.')).toBeVisible();

        // Wiku stands next to the logo, in his idle loop, as a decoration: hidden from screen readers.
        await expect(
            canvasElement.querySelector('svg.wiku[data-loop="idle"][aria-hidden="true"]'),
        ).not.toBeNull();

        await expect(canvas.queryByRole('img', { name: 'Wiku' })).toBeNull();
    },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByLabelText('Código de acceso'), 'otro-codigo');
        await userEvent.click(canvas.getByRole('button', { name: 'Ingresar' }));

        await expect(
            await canvas.findByText('Ese código no es correcto. Revísalo e inténtalo de nuevo.'),
        ).toBeVisible();
    },
}`,...G.parameters?.docs?.source},description:{story:`A wrong code says so next to the field.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByLabelText('Código de acceso'), 'muchos-intentos');
        await userEvent.click(canvas.getByRole('button', { name: 'Ingresar' }));

        await expect(
            await canvas.findByText(
                'Hiciste demasiados intentos. Espera 10 minutos y vuelve a intentarlo.',
            ),
        ).toBeVisible();
    },
}`,...K.parameters?.docs?.source},description:{story:`Too many tries from this IP.`,...K.parameters?.docs?.description}}}})))()}J();export{W as Default,K as TooManyAttempts,G as WrongCode,q as __namedExportsOrder,U as default};