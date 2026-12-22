import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{t as i}from"./Button-CLDUPR7k.js";import{t as a}from"./Select-Dn7onvY6.js";import{t as o}from"./Text-z5p241Lp.js";import{t as s}from"./Button-Wgnj0NJk.js";import{t as c}from"./Select-CD-svbMI.js";import{t as l}from"./Text-BwZFn6zg.js";import{n as u,t as d}from"./Panel-DALVJ1Od.js";var f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{n(),f=r(),s(),c(),l(),u(),t(),{expect:p,within:m}=__STORYBOOK_MODULE_TEST__,h={title:`Molecules/Panel`,component:d,args:{title:`Próximas tareas`,children:(0,f.jsx)(`p`,{children:`Revisa las fechas antes de empezar.`})},decorators:[e=>(0,f.jsx)(`div`,{className:`max-w-xl`,children:(0,f.jsx)(e,{})})]},g={},_={args:{description:`Pendientes del equipo esta semana.`}},v={args:{action:(0,f.jsx)(i,{label:`Ver todas`,size:`sm`,variant:`outline`})}},y={args:{title:`Resumen`,action:(0,f.jsx)(a,{"aria-label":`Periodo`,defaultValue:`mes`,options:[{value:`mes`,label:`Este mes`},{value:`ano`,label:`Este año`}]})}},b={args:{title:`Ingresos`,metrics:[{label:`Total`,value:`1 280`},{label:`Pendiente`,value:`96`}],children:(0,f.jsx)(o,{tone:`muted`,children:`Detalle por semana.`})}},x={args:{title:`Tareas`,footer:{label:`Ver todo`,href:`#todo`}},play:async({canvasElement:e})=>{await p(m(e).getByRole(`link`,{name:`Ver todo`})).toHaveAttribute(`href`,`#todo`)}},S={args:{title:`Proyectos activos`,action:(0,f.jsx)(i,{label:`Nuevo`,size:`sm`,variant:`outline`}),metrics:[{label:`Activos`,value:8},{label:`Atrasados`,value:2}],footer:{label:`Ver todos`,href:`#proyectos`},children:(0,f.jsx)(o,{tone:`muted`,children:`Contenido de la tarjeta.`})},play:async({canvasElement:e})=>{let t=m(e);await p(t.getByRole(`heading`,{level:2,name:`Proyectos activos`})).toBeVisible(),await p(t.getByText(`Atrasados`)).toBeVisible(),await p(t.getByRole(`link`,{name:`Ver todos`})).toBeVisible()}},C=[`Default`,`WithDescription`,`WithAction`,`WithSelector`,`WithMetrics`,`WithFooter`,`FullAnatomy`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: { description: 'Pendientes del equipo esta semana.' },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    args: { action: <Button label="Ver todas" size="sm" variant="outline" /> },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    args: {
        title: 'Resumen',
        action: (
            <Select
                aria-label="Periodo"
                defaultValue="mes"
                options={[
                    { value: 'mes', label: 'Este mes' },
                    { value: 'ano', label: 'Este año' },
                ]}
            />
        ),
    },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    args: {
        title: 'Ingresos',
        metrics: [
            { label: 'Total', value: '1 280' },
            { label: 'Pendiente', value: '96' },
        ],
        children: <Text tone="muted">Detalle por semana.</Text>,
    },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
    args: { title: 'Tareas', footer: { label: 'Ver todo', href: '#todo' } },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByRole('link', { name: 'Ver todo' })).toHaveAttribute(
            'href',
            '#todo',
        );
    },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    args: {
        title: 'Proyectos activos',
        action: <Button label="Nuevo" size="sm" variant="outline" />,
        metrics: [
            { label: 'Activos', value: 8 },
            { label: 'Atrasados', value: 2 },
        ],
        footer: { label: 'Ver todos', href: '#proyectos' },
        children: <Text tone="muted">Contenido de la tarjeta.</Text>,
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByRole('heading', { level: 2, name: 'Proyectos activos' }),
        ).toBeVisible();

        await expect(canvas.getByText('Atrasados')).toBeVisible();
        await expect(canvas.getByRole('link', { name: 'Ver todos' })).toBeVisible();
    },
}`,...S.parameters?.docs?.source}}}})))()}w();export{g as Default,S as FullAnatomy,v as WithAction,_ as WithDescription,x as WithFooter,b as WithMetrics,y as WithSelector,C as __namedExportsOrder,h as default};