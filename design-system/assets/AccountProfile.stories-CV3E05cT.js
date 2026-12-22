import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{t as i}from"./Avatar-Bq14wvh9.js";import{t as a}from"./Avatar-DaonLiMX.js";import{r as o}from"./RoleBadge-DDJHstSK.js";import{t as s}from"./RoleBadge-DjUfRNmR.js";var c,l,u;function d(){return(d=e((()=>{c=r(),a(),s(),l=({hasPassword:e,phone:t})=>e===!1?t?`Con tu celular`:`Con una red social`:t?`Con correo y contraseña, o con tu celular`:`Con correo y contraseña`,u=({user:e})=>(0,c.jsxs)(`section`,{className:`account-profile`,"aria-labelledby":`your-details`,children:[(0,c.jsxs)(`div`,{className:`account-profile-head`,children:[(0,c.jsx)(i,{name:e.name,src:e.avatarUrl,size:64,decorative:!0}),(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`h2`,{id:`your-details`,className:`account-profile-name`,children:e.name}),(0,c.jsx)(`p`,{className:`account-profile-role`,children:o[e.role].label})]})]}),(0,c.jsxs)(`dl`,{className:`account-profile-data`,children:[(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`dt`,{children:`Correo`}),(0,c.jsx)(`dd`,{children:e.email??`Sin correo`})]}),(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`dt`,{children:`Acceso`}),(0,c.jsx)(`dd`,{children:l(e)})]})]})]})})))()}var f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),f=r(),d(),t(),{expect:p,within:m}=__STORYBOOK_MODULE_TEST__,h={parameters:{docs:{description:{component:`«Tus datos» in «Mi cuenta» (Design System v1): it only shows what the account stores.`}}},title:`Product/AccountProfile`,component:u,args:{user:{name:`Ana Quispe`,email:`ana@correo.test`,role:`athlete`,hasPassword:!0}},decorators:[e=>(0,f.jsx)(`div`,{style:{maxWidth:448,padding:`var(--runkay-space-6)`,background:`var(--runkay-color-canvas)`},children:(0,f.jsx)(e,{})})]},g={play:async({canvasElement:e})=>{let t=m(e);await p(t.getByRole(`heading`,{level:2,name:`Ana Quispe`})).toBeVisible(),await p(t.getByText(`Deportista`)).toBeVisible(),await p(t.getByText(`ana@correo.test`)).toBeVisible(),await p(t.getByText(`Con correo y contraseña`)).toBeVisible()}},_={args:{user:{name:`Luis Rojas`,email:`luis@correo.test`,role:`athlete`,hasPassword:!1}},play:async({canvasElement:e})=>{await p(m(e).getByText(`Con una red social`)).toBeVisible()}},v={args:{user:{name:`Club Misti Runners`,email:`contacto@mistirunners.test`,role:`organizer`}}},y=[`Athlete`,`WithSocialAccount`,`Organizer`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('heading', { level: 2, name: 'Ana Quispe' })).toBeVisible();
        await expect(canvas.getByText('Deportista')).toBeVisible();
        await expect(canvas.getByText('ana@correo.test')).toBeVisible();
        await expect(canvas.getByText('Con correo y contraseña')).toBeVisible();
    },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: {
        user: {
            name: 'Luis Rojas',
            email: 'luis@correo.test',
            role: 'athlete',
            hasPassword: false,
        },
    },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByText('Con una red social')).toBeVisible();
    },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    args: {
        user: {
            name: 'Club Misti Runners',
            email: 'contacto@mistirunners.test',
            role: 'organizer',
        },
    },
}`,...v.parameters?.docs?.source}}}})))()}b();export{g as Athlete,v as Organizer,_ as WithSocialAccount,y as __namedExportsOrder,h as default};