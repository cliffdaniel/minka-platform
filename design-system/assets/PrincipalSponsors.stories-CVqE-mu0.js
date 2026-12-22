import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{r as i,t as a}from"./sponsors-DiSdYtG3.js";import{n as o,t as s}from"./PrincipalSponsors-DbEX4LP6.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),c=r(),a(),o(),t(),{expect:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Product/PrincipalSponsors`,component:s,args:{sponsors:i},parameters:{docs:{description:{component:`The principal sponsors of an event, under the title of its results (and later its podiums). Fictional logos.`}},nextjs:{appDirectory:!0}},decorators:[e=>(0,c.jsx)(`div`,{style:{maxWidth:960},children:(0,c.jsx)(e,{})})]},f={play:async({canvasElement:e})=>{let t=u(e);await l(t.getByText(`Con el apoyo de`)).toBeVisible(),await l(t.getAllByRole(`link`)).toHaveLength(2),await l(t.getByRole(`link`,{name:/Ruta Sur/})).toHaveAttribute(`rel`,`sponsored noopener`),await l(t.queryByRole(`link`,{name:/Pan del Valle/})).toBeNull()}},p={globals:{viewport:{value:`compact`,isRotated:!1}}},m=[`OnlyPrincipal`,`Mobile`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('Con el apoyo de')).toBeVisible();
        await expect(canvas.getAllByRole('link')).toHaveLength(2);

        await expect(canvas.getByRole('link', { name: /Ruta Sur/ })).toHaveAttribute(
            'rel',
            'sponsored noopener',
        );

        await expect(canvas.queryByRole('link', { name: /Pan del Valle/ })).toBeNull();
    },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ globals: { viewport: { value: 'compact', isRotated: false } } }`,...p.parameters?.docs?.source}}}})))()}h();export{p as Mobile,f as OnlyPrincipal,m as __namedExportsOrder,d as default};