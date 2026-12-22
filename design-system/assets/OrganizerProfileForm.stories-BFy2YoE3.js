import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{o as i,p as a,u as o}from"./demo-CiShVsz7.js";import{i as s,o as c}from"./athletes-C049rByk.js";import{a as l,i as u,r as d,t as f}from"./OrganizerProfileForm-CMBmKGeb.js";var p,m;function h(){return(h=e((()=>{p=r(),d(),u(),m=({profile:e,yapeQrPreview:t,yapeQrEditable:n})=>(0,p.jsx)(f,{profile:e,yapeQrPreview:t,yapeQrEditable:n,saveProfile:(t,n)=>l({profile:t.profile??e},n)})})))()}var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{n(),g=r(),c(),o(),h(),t(),{expect:_,userEvent:v,within:y}=__STORYBOOK_MODULE_TEST__,b={title:`Product/OrganizerProfileForm`,parameters:{nextjs:{appDirectory:!0}},component:m,args:{profile:i},decorators:[e=>(0,g.jsx)(`div`,{style:{maxWidth:1120},children:(0,g.jsx)(e,{})})]},x={},S={args:{profile:a}},C={args:{profile:{...a,yapeQr:!0},yapeQrPreview:s}},w={args:{profile:{...a,yapeQr:!0},yapeQrEditable:!1},play:async({canvasElement:e})=>{await _(y(e).getByText(`Ya cargó su QR de Yape.`)).toBeVisible()}},T={args:{profile:{...a,logoUrl:null}},play:async({canvasElement:e})=>{let t=y(e),n=t.getByLabelText(`Nombre público`);await v.clear(n),await v.type(n,`Circuito Deportivo del Misti`),await v.click(t.getByRole(`button`,{name:`Guardar perfil`})),await _(await t.findByRole(`status`)).toHaveTextContent(`Perfil guardado.`)}},E={args:{profile:{...i,displayName:`Club Misti`}},play:async({canvasElement:e})=>{let t=y(e);await v.type(t.getByLabelText(`RUC`),`20100070971`),await v.type(t.getByLabelText(`WhatsApp`),`054 123`),await v.type(t.getByLabelText(`Instagram`),`https://evil.example/club`),await v.click(t.getByRole(`button`,{name:`Guardar perfil`})),await _(await t.findByText(`El RUC no es válido: revisa los 11 dígitos.`)).toBeVisible(),await _(t.getByText(`Ingresa un celular peruano de 9 dígitos, por ejemplo 987 654 321.`)).toBeVisible(),await _(t.getByText(`Ingresa tu usuario o un enlace de Instagram.`)).toBeVisible(),await _(t.getByLabelText(`RUC`)).toHaveFocus(),await _(t.queryByText(`Perfil guardado.`)).toBeNull()}},D={args:{profile:{...i,displayName:`Club Misti`}},play:async({canvasElement:e})=>{let t=y(e);await v.type(t.getByLabelText(`RUC`),`20100070970`),await v.type(t.getByLabelText(`WhatsApp`),`987 654 321`),await v.type(t.getByLabelText(`Strava`),`misti-runners`),await v.click(t.getByRole(`button`,{name:`Guardar perfil`})),await _(await t.findByText(`Perfil guardado.`,{},{timeout:3e3})).toBeVisible(),await _(t.getByLabelText(`WhatsApp`)).toHaveValue(`987 654 321`)}},O={args:{profile:{...i,displayName:`Club Misti`}},play:async({canvasElement:e})=>{let t=y(e);await v.type(t.getByLabelText(`Número de Yape`),`12345`),await v.click(t.getByRole(`button`,{name:`Guardar perfil`})),await _(await t.findByText(`Ingresa un celular peruano de 9 dígitos, por ejemplo 987 654 321.`)).toBeVisible(),await _(t.getByLabelText(`Número de Yape`)).toHaveFocus(),await v.clear(t.getByLabelText(`Número de Yape`)),await v.type(t.getByLabelText(`Número de Yape`),`987 654 321`),await v.type(t.getByLabelText(`Titular de la cuenta`),`Ana Quispe`),await v.click(t.getByRole(`button`,{name:`Guardar perfil`})),await _(await t.findByText(`Perfil guardado.`,{},{timeout:3e3})).toBeVisible()}},k={args:{profile:a},play:async({canvasElement:e})=>{let t=y(e),n=t.getByLabelText(`Nombre público`);await v.clear(n),await v.type(n,`Otro nombre`),await v.click(t.getByRole(`button`,{name:`Descartar`})),await _(n).toHaveValue(a.displayName);for(let e of[`Identidad`,`Contacto`,`Redes sociales`,`Presentación`,`Logo`])await _(t.getByRole(`region`,{name:e})).toBeVisible();await _(t.getByText(`* El nombre público es obligatorio.`)).toBeVisible()}},A={args:{profile:a},globals:{viewport:{value:`compact`,isRotated:!1}}},j=[`Empty`,`WithLogo`,`WithYapeQr`,`AsSuperAdmin`,`SaveChanges`,`InvalidContact`,`ValidContact`,`PaymentDetails`,`DiscardChanges`,`Mobile`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ args: { profile: organizerProfile } }`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
    args: { profile: { ...organizerProfile, yapeQr: true }, yapeQrPreview: demoYapeQr },
}`,...C.parameters?.docs?.source},description:{story:`With their Yape QR: private, only someone with a pending payment sees it.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
    args: { profile: { ...organizerProfile, yapeQr: true }, yapeQrEditable: false },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByText('Ya cargó su QR de Yape.')).toBeVisible();
    },
}`,...w.parameters?.docs?.source},description:{story:`Edited by the super administrator: the QR only shows as a status (the organizer uploads it).`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
    args: { profile: { ...organizerProfile, logoUrl: null } },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const field = canvas.getByLabelText('Nombre público');

        await userEvent.clear(field);
        await userEvent.type(field, 'Circuito Deportivo del Misti');
        await userEvent.click(canvas.getByRole('button', { name: 'Guardar perfil' }));
        await expect(await canvas.findByRole('status')).toHaveTextContent('Perfil guardado.');
    },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
    args: { profile: { ...emptyProfile, displayName: 'Club Misti' } },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByLabelText('RUC'), '20100070971');
        await userEvent.type(canvas.getByLabelText('WhatsApp'), '054 123');
        await userEvent.type(canvas.getByLabelText('Instagram'), 'https://evil.example/club');
        await userEvent.click(canvas.getByRole('button', { name: 'Guardar perfil' }));

        await expect(
            await canvas.findByText('El RUC no es válido: revisa los 11 dígitos.'),
        ).toBeVisible();

        await expect(
            canvas.getByText('Ingresa un celular peruano de 9 dígitos, por ejemplo 987 654 321.'),
        ).toBeVisible();

        await expect(
            canvas.getByText('Ingresa tu usuario o un enlace de Instagram.'),
        ).toBeVisible();

        await expect(canvas.getByLabelText('RUC')).toHaveFocus();
        await expect(canvas.queryByText('Perfil guardado.')).toBeNull();
    },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
    args: { profile: { ...emptyProfile, displayName: 'Club Misti' } },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByLabelText('RUC'), '20100070970');
        await userEvent.type(canvas.getByLabelText('WhatsApp'), '987 654 321');
        await userEvent.type(canvas.getByLabelText('Strava'), 'misti-runners');
        await userEvent.click(canvas.getByRole('button', { name: 'Guardar perfil' }));

        await expect(
            await canvas.findByText('Perfil guardado.', {}, { timeout: 3000 }),
        ).toBeVisible();

        await expect(canvas.getByLabelText('WhatsApp')).toHaveValue('987 654 321');
    },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
    args: { profile: { ...emptyProfile, displayName: 'Club Misti' } },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByLabelText('Número de Yape'), '12345');
        await userEvent.click(canvas.getByRole('button', { name: 'Guardar perfil' }));

        await expect(
            await canvas.findByText(
                'Ingresa un celular peruano de 9 dígitos, por ejemplo 987 654 321.',
            ),
        ).toBeVisible();

        await expect(canvas.getByLabelText('Número de Yape')).toHaveFocus();
        await userEvent.clear(canvas.getByLabelText('Número de Yape'));
        await userEvent.type(canvas.getByLabelText('Número de Yape'), '987 654 321');
        await userEvent.type(canvas.getByLabelText('Titular de la cuenta'), 'Ana Quispe');
        await userEvent.click(canvas.getByRole('button', { name: 'Guardar perfil' }));

        await expect(
            await canvas.findByText('Perfil guardado.', {}, { timeout: 3000 }),
        ).toBeVisible();
    },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
    args: { profile: organizerProfile },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const field = canvas.getByLabelText('Nombre público');

        await userEvent.clear(field);
        await userEvent.type(field, 'Otro nombre');
        await userEvent.click(canvas.getByRole('button', { name: 'Descartar' }));
        await expect(field).toHaveValue(organizerProfile.displayName);

        for (const title of ['Identidad', 'Contacto', 'Redes sociales', 'Presentación', 'Logo']) {
            await expect(canvas.getByRole('region', { name: title })).toBeVisible();
        }

        await expect(canvas.getByText('* El nombre público es obligatorio.')).toBeVisible();
    },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
    args: { profile: organizerProfile },
    globals: { viewport: { value: 'compact', isRotated: false } },
}`,...A.parameters?.docs?.source}}}})))()}M();export{w as AsSuperAdmin,k as DiscardChanges,x as Empty,E as InvalidContact,A as Mobile,O as PaymentDetails,T as SaveChanges,D as ValidContact,S as WithLogo,C as WithYapeQr,j as __namedExportsOrder,b as default};