import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./SponsorShowcase-1s3WHru5.js";import{r as o,t as s}from"./sponsors-DiSdYtG3.js";var c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),c=r(),s(),i(),t(),{expect:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Product/SponsorShowcase`,component:a,args:{sponsors:o,title:`Auspiciadores`,headingId:`sponsors-title`},parameters:{docs:{description:{component:`Sponsors by tier on the event page and the brand page: principal first and larger. Fictional logos.`}},layout:`fullscreen`,nextjs:{appDirectory:!0}},decorators:[e=>(0,c.jsx)(`div`,{className:`pub-container`,style:{background:`var(--runkay-color-canvas)`,paddingBlock:24},children:(0,c.jsx)(e,{})})]},f={globals:{viewport:{value:`desktop`,isRotated:!1}},play:async({canvasElement:e})=>{let t=u(e),n=t.getAllByRole(`heading`,{level:3}).map(e=>e.textContent);await l(n).toEqual([`Auspiciadores principales`,`Auspiciadores oficiales`,`Colaboradores`]);let r=t.getByRole(`link`,{name:`Agua Andina (auspiciador, se abre en una pestaña nueva)`});await l(r).toHaveAttribute(`href`,`https://aguaandina.test`),await l(r).toHaveAttribute(`target`,`_blank`),await l(r).toHaveAttribute(`rel`,`sponsored noopener`);let i=r.getBoundingClientRect(),a=t.getByRole(`link`,{name:/Pan del Valle/}).getBoundingClientRect();await l(i.height).toBeGreaterThan(a.height),await l(i.width).toBeGreaterThan(a.width),await l(t.queryByRole(`link`,{name:/Kinesia/})).toBeNull(),await l(t.getByText(`Municipalidad Distrital`)).toBeVisible()}},p={globals:{viewport:{value:`compact`,isRotated:!1}},play:async({canvasElement:e})=>{let t=u(e),n=t.getByRole(`link`,{name:/Agua Andina/}).getBoundingClientRect(),r=t.getByRole(`link`,{name:/Pan del Valle/}).getBoundingClientRect();await l(n.height).toBeGreaterThan(r.height),await l(n.right).toBeLessThanOrEqual(390)}},m={args:{sponsors:o.filter(e=>e.tier===`collaborator`)},play:async({canvasElement:e})=>{let t=u(e);await l(t.queryByRole(`heading`,{name:`Auspiciadores principales`})).toBeNull(),await l(t.getByRole(`heading`,{name:`Colaboradores`})).toBeVisible()}},h=[`ByTier`,`Mobile`,`OnlyCollaborators`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    globals: { viewport: { value: 'desktop', isRotated: false } },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        const headings = canvas
            .getAllByRole('heading', { level: 3 })
            .map((heading) => heading.textContent);

        await expect(headings).toEqual([
            'Auspiciadores principales',
            'Auspiciadores oficiales',
            'Colaboradores',
        ]);

        const link = canvas.getByRole('link', {
            name: 'Agua Andina (auspiciador, se abre en una pestaña nueva)',
        });

        await expect(link).toHaveAttribute('href', 'https://aguaandina.test');
        await expect(link).toHaveAttribute('target', '_blank');
        await expect(link).toHaveAttribute('rel', 'sponsored noopener');
        // Principal tiles are larger than official ones.
        const principal = link.getBoundingClientRect();

        const official = canvas
            .getByRole('link', { name: /Pan del Valle/ })
            .getBoundingClientRect();

        await expect(principal.height).toBeGreaterThan(official.height);
        await expect(principal.width).toBeGreaterThan(official.width);
        // Without a link it is not a link; without a logo it shows the name.
        await expect(canvas.queryByRole('link', { name: /Kinesia/ })).toBeNull();
        await expect(canvas.getByText('Municipalidad Distrital')).toBeVisible();
    },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    globals: { viewport: { value: 'compact', isRotated: false } },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const principal = canvas.getByRole('link', { name: /Agua Andina/ }).getBoundingClientRect();

        const official = canvas
            .getByRole('link', { name: /Pan del Valle/ })
            .getBoundingClientRect();

        await expect(principal.height).toBeGreaterThan(official.height);
        await expect(principal.right).toBeLessThanOrEqual(390);
    },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    args: { sponsors: publicSponsors.filter((sponsor) => sponsor.tier === 'collaborator') },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.queryByRole('heading', { name: 'Auspiciadores principales' }),
        ).toBeNull();

        await expect(canvas.getByRole('heading', { name: 'Colaboradores' })).toBeVisible();
    },
}`,...m.parameters?.docs?.source},description:{story:`Only collaborators: no empty principal or official headings.`,...m.parameters?.docs?.description}}}})))()}g();export{f as ByTier,p as Mobile,m as OnlyCollaborators,h as __namedExportsOrder,d as default};