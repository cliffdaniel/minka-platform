import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./react-Cdudld29.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{n as a,r as o}from"./public-query-DedLJX33.js";import{n as s,t as c}from"./Pagination-B7MAGR6a.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),l=i(),u=r(),a(),s(),t(),{expect:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Molecules/Pagination`,component:c,tags:[`autodocs`],args:{page:5,pageCount:12,onChange:()=>void 0}},h=({page:e,...t})=>{let[n,r]=(0,u.useState)(e);return(0,l.jsx)(c,{...t,page:n,onChange:r})},g={render:e=>(0,l.jsx)(h,{...e})},_={args:{page:1},render:e=>(0,l.jsx)(h,{...e})},v={args:{page:12},render:e=>(0,l.jsx)(h,{...e})},y={args:{page:1,pageCount:3},render:e=>(0,l.jsx)(h,{...e})},b={args:{page:5},render:e=>(0,l.jsx)(h,{...e}),play:async({canvasElement:e})=>{let t=p(e);await f.click(t.getByRole(`button`,{name:`Página siguiente`})),await d(t.getByRole(`button`,{name:`Página 6`})).toHaveAttribute(`aria-current`,`page`)}},x=({total:e})=>{let[t,n]=(0,u.useState)(1),[r,i]=(0,u.useState)(10);return(0,l.jsx)(c,{page:t,pageCount:Math.max(1,Math.ceil(e/r)),onChange:n,pageSize:r,onPageSizeChange:e=>{i(e),n(1)},total:e})},S={render:()=>(0,l.jsx)(x,{total:47}),play:async({canvasElement:e})=>{let t=p(e);await d(t.getByText(`1–10 de 47`)).toBeVisible(),await f.click(t.getByRole(`combobox`,{name:`Filas por página`})),await f.click(t.getByRole(`option`,{name:`25`})),await d(t.getByText(`1–25 de 47`)).toBeVisible(),await f.click(t.getByRole(`button`,{name:`Página siguiente`})),await d(t.getByText(`26–47 de 47`)).toBeVisible()}},C={render:()=>(0,l.jsx)(x,{total:47}),globals:{viewport:{value:`compact`,isRotated:!1}}},w={render:()=>(0,l.jsx)(x,{total:4})},T={args:{page:2,pageCount:4,hrefTemplate:`?${o.page}={page}`},render:e=>(0,l.jsx)(c,{...e}),play:async({canvasElement:e})=>{let t=p(e);await d(t.getByRole(`link`,{name:`Página 2`})).toHaveAttribute(`aria-current`,`page`),await d(t.getByRole(`link`,{name:`Página siguiente`})).toHaveAttribute(`href`,`?pagina=3`),await d(t.getByRole(`link`,{name:`Página anterior`})).toHaveAttribute(`href`,`?pagina=1`)}},E=[`Default`,`FirstPage`,`LastPage`,`FewPages`,`Navigate`,`WithPageSize`,`WithPageSizeOnMobile`,`SinglePage`,`AsLinks`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ render: (args) => <Demo {...args} /> }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ args: { page: 1 }, render: (args) => <Demo {...args} /> }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ args: { page: 12 }, render: (args) => <Demo {...args} /> }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    args: { page: 1, pageCount: 3 },
    render: (args) => <Demo {...args} />,
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    args: { page: 5 },
    render: (args) => <Demo {...args} />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Página siguiente' }));

        await expect(canvas.getByRole('button', { name: 'Página 6' })).toHaveAttribute(
            'aria-current',
            'page',
        );
    },
}`,...b.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    render: () => <SizedDemo total={47} />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('1–10 de 47')).toBeVisible();
        await userEvent.click(canvas.getByRole('combobox', { name: 'Filas por página' }));
        await userEvent.click(canvas.getByRole('option', { name: '25' }));
        await expect(canvas.getByText('1–25 de 47')).toBeVisible();
        await userEvent.click(canvas.getByRole('button', { name: 'Página siguiente' }));
        await expect(canvas.getByText('26–47 de 47')).toBeVisible();
    },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
    render: () => <SizedDemo total={47} />,
    globals: { viewport: { value: 'compact', isRotated: false } },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ render: () => <SizedDemo total={4} /> }`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
    args: { page: 2, pageCount: 4, hrefTemplate: \`?\${publicQuery.page}={page}\` },
    render: (args) => <Pagination {...args} />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('link', { name: 'Página 2' })).toHaveAttribute(
            'aria-current',
            'page',
        );

        await expect(canvas.getByRole('link', { name: 'Página siguiente' })).toHaveAttribute(
            'href',
            '?pagina=3',
        );

        await expect(canvas.getByRole('link', { name: 'Página anterior' })).toHaveAttribute(
            'href',
            '?pagina=1',
        );
    },
}`,...T.parameters?.docs?.source},description:{story:`With links: works without JavaScript. The first page has no «anterior» and the last page has no
«siguiente».`,...T.parameters?.docs?.description}}}})))()}D();export{T as AsLinks,g as Default,y as FewPages,_ as FirstPage,v as LastPage,b as Navigate,w as SinglePage,S as WithPageSize,C as WithPageSizeOnMobile,E as __namedExportsOrder,m as default};