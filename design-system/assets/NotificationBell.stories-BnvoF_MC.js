import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./jsx-runtime-mpJRzLmx.js";import{n as o,t as s}from"./NotificationBell-BekfCGEh.js";var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{i(),c=a(),t(),o(),r(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={unread:2,items:[{id:`n1`,kind:`event_reminder`,title:`Corre en Familia Lima es en 4 días`,body:`Miércoles, 23 de diciembre, 7:00 a. m. en Parque de la Exposición, Lima. Inscritos: Carlos, Mateo y Valeria.`,link:n.panel.registrations(),createdAt:`2026-12-19T15:00:00.000Z`,readAt:null},{id:`n2`,kind:`payment_confirmed`,title:`Pago confirmado: Corre en Familia Lima`,body:`Tus inscripciones están confirmadas. El QR para recoger el kit está en «Mis inscripciones».`,link:n.panel.registrations(),createdAt:`2026-12-19T14:40:00.000Z`,readAt:null},{id:`n3`,kind:`event_reminder`,title:`Rodada Familiar Costa Verde es mañana`,body:`Domingo, 6 de diciembre, 7:00 a. m. en Costa Verde, Lima. Inscritos: Carlos y Valeria.`,link:n.panel.registrations(),createdAt:`2026-12-05T15:00:00.000Z`,readAt:`2026-12-05T16:00:00.000Z`}]},p={title:`Product/NotificationBell`,component:s,args:{inbox:f},parameters:{nextjs:{appDirectory:!0}},decorators:[e=>(0,c.jsx)(`div`,{style:{display:`flex`,justifyContent:`flex-end`,minHeight:360},children:(0,c.jsx)(e,{})})]},m={play:async({canvasElement:e})=>{let t=d(e);await u.click(t.getByRole(`button`,{name:`Avisos, 2 sin leer`})),await l(t.getByRole(`menuitem`,{name:/^Corre en Familia Lima es en 4 días\. Miércoles/})).toBeVisible(),await u.click(t.getByRole(`menuitem`,{name:`Marcar todo como leído`})),await l(t.getByRole(`button`,{name:`Avisos, todo leído`})).toBeVisible()}},h={args:{inbox:{unread:0,items:f.items.map(e=>({...e,readAt:e.readAt??`2026-12-19T16:00:00.000Z`}))}}},g={args:{inbox:{unread:0,items:[]}}},_={globals:{viewport:{value:`compact`,isRotated:!1}}},v=[`Unread`,`AllRead`,`Empty`,`Mobile`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Avisos, 2 sin leer' }));

        await expect(
            canvas.getByRole('menuitem', {
                name: /^Corre en Familia Lima es en 4 días\\. Miércoles/,
            }),
        ).toBeVisible();

        await userEvent.click(canvas.getByRole('menuitem', { name: 'Marcar todo como leído' }));
        await expect(canvas.getByRole('button', { name: 'Avisos, todo leído' })).toBeVisible();
    },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: {
        inbox: {
            unread: 0,
            items: inbox.items.map((item) => ({
                ...item,
                readAt: item.readAt ?? '2026-12-19T16:00:00.000Z',
            })),
        },
    },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { inbox: { unread: 0, items: [] } } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ globals: { viewport: { value: 'compact', isRotated: false } } }`,..._.parameters?.docs?.source}}}})))()}y();export{h as AllRead,g as Empty,_ as Mobile,m as Unread,v as __namedExportsOrder,p as default};