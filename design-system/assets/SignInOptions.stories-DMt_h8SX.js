import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./jsx-runtime-mpJRzLmx.js";import{n as o,t as s}from"./SocialSignIn-B1XSdGbm.js";var c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{i(),c=a(),t(),o(),r(),{expect:l,within:u}=__STORYBOOK_MODULE_TEST__,d=n.eventRegistration(`backyard`),f={title:`Product/SignInOptions`,component:s,tags:[`autodocs`],args:{phoneHref:n.login({phone:!0})},parameters:{nextjs:{appDirectory:!0}},decorators:[e=>(0,c.jsx)(`div`,{style:{maxWidth:420},children:(0,c.jsx)(e,{})})]},p={play:async({canvasElement:e})=>{let t=u(e),n=t.getByRole(`list`,{name:`Ingresar con`});await l(u(n).getAllByRole(`link`).map(e=>e.textContent)).toEqual([`Google`,`Apple`,`Facebook`,`Strava`,`Garmin`,`Celular`]),await l(t.getByRole(`link`,{name:`Continuar con Garmin Connect`})).toHaveAttribute(`href`,`/auth/garmin`),await l(t.getByRole(`link`,{name:`Continuar con tu celular`})).toHaveAttribute(`href`,`/login?celular=1`)}},m={args:{returnTo:d,registering:!0,phoneHref:n.login({signUp:!0,returnTo:d,phone:!0})},play:async({canvasElement:e})=>{let t=u(e);await l(t.getByRole(`list`,{name:`Crear tu cuenta con`})).toBeVisible(),await l(t.getByRole(`link`,{name:`Continuar con Google`})).toHaveAttribute(`href`,`/auth/google?volver=%2Feventos%2Fbackyard%2Finscripcion`)}},h=e=>(0,c.jsx)(`div`,{style:{maxWidth:300},children:(0,c.jsx)(e,{})}),g={decorators:[h],globals:{viewport:{value:`compact`,isRotated:!1}}},_=[`AllOptions`,`WithReturnPath`,`Narrow`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const list = canvas.getByRole('list', { name: 'Ingresar con' });

        await expect(
            within(list)
                .getAllByRole('link')
                .map((link) => link.textContent),
        ).toEqual(['Google', 'Apple', 'Facebook', 'Strava', 'Garmin', 'Celular']);

        await expect(
            canvas.getByRole('link', { name: 'Continuar con Garmin Connect' }),
        ).toHaveAttribute('href', '/auth/garmin');

        await expect(
            canvas.getByRole('link', { name: 'Continuar con tu celular' }),
        ).toHaveAttribute('href', '/login?celular=1');
    },
}`,...p.parameters?.docs?.source},description:{story:`3 × 2 grid in the reference order: Google, Apple, Facebook, Strava, Garmin and «Celular».`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    args: {
        returnTo: registrationPath,
        registering: true,
        phoneHref: routes.login({ signUp: true, returnTo: registrationPath, phone: true }),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('list', { name: 'Crear tu cuenta con' })).toBeVisible();

        await expect(canvas.getByRole('link', { name: 'Continuar con Google' })).toHaveAttribute(
            'href',
            '/auth/google?volver=%2Feventos%2Fbackyard%2Finscripcion',
        );
    },
}`,...m.parameters?.docs?.source},description:{story:"With a return path (for example, an event registration): each network keeps it in `volver`.",...m.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    decorators: [narrowFrame],
    globals: { viewport: { value: 'compact', isRotated: false } },
}`,...g.parameters?.docs?.source},description:{story:`On a narrow phone (under 360 px) the grid switches to two columns.`,...g.parameters?.docs?.description}}}})))()}v();export{p as AllOptions,g as Narrow,m as WithReturnPath,_ as __namedExportsOrder,f as default};