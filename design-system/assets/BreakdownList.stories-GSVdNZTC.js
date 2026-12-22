import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{t as i}from"./Avatar-Bq14wvh9.js";import{t as a}from"./DisciplineIcon-BZ4Z4QhD.js";import{t as o}from"./DisciplineIcon-Co1px9_v.js";import{t as s}from"./Avatar-DaonLiMX.js";import{n as c,t as l}from"./BreakdownList-CP2VRdKo.js";var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),u=r(),s(),o(),c(),t(),{expect:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Molecules/BreakdownList`,component:l,tags:[`autodocs`],args:{label:`Ventas por canal`,items:[{id:`web`,label:`Sitio web`,value:`450`,percent:45},{id:`app`,label:`Aplicación`,value:`250`,percent:25},{id:`social`,label:`Redes sociales`,value:`200`,percent:20},{id:`store`,label:`Tienda`,value:`100`,percent:10}]},decorators:[e=>(0,u.jsx)(`div`,{style:{maxWidth:420},children:(0,u.jsx)(e,{})})]},m={play:async({canvasElement:e})=>{let t=f(e);await d(t.getByRole(`list`,{name:`Ventas por canal`})).toBeVisible(),await d(t.getByRole(`progressbar`,{name:`Sitio web: 45 % del total`})).toHaveAttribute(`aria-valuenow`,`45`)}},h={args:{label:`Eventos por disciplina`,items:[{id:`trail`,label:`Trail`,value:6,percent:50,leading:(0,u.jsx)(a,{discipline:`trail`,size:18})},{id:`running`,label:`Running`,value:4,percent:33.3,leading:(0,u.jsx)(a,{discipline:`running`,size:18})},{id:`cycling`,label:`Ciclismo`,value:2,percent:16.7,leading:(0,u.jsx)(a,{discipline:`cycling`,size:18})}]}},g={args:{label:`Personas con más tareas`,items:[{id:`ana`,label:`Ana Pérez`,detail:`Diseño`,value:24,percent:60,leading:(0,u.jsx)(i,{name:`Ana Pérez`,size:36,decorative:!0})},{id:`luis`,label:`Luis Rojas`,detail:`Desarrollo`,value:16,percent:40,leading:(0,u.jsx)(i,{name:`Luis Rojas`,size:36,decorative:!0})}]}},_={args:{items:[{id:`x`,label:`Una etiqueta muy larga que no entra en una sola línea de la tarjeta`,value:`1 234 567`,percent:100}]}},v=[`Default`,`WithIcons`,`Ranking`,`LongLabels`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('list', { name: 'Ventas por canal' })).toBeVisible();

        await expect(
            canvas.getByRole('progressbar', { name: 'Sitio web: 45 % del total' }),
        ).toHaveAttribute('aria-valuenow', '45');
    },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: {
        label: 'Eventos por disciplina',
        items: [
            {
                id: 'trail',
                label: 'Trail',
                value: 6,
                percent: 50,
                leading: <DisciplineIcon discipline="trail" size={18} />,
            },
            {
                id: 'running',
                label: 'Running',
                value: 4,
                percent: 33.3,
                leading: <DisciplineIcon discipline="running" size={18} />,
            },
            {
                id: 'cycling',
                label: 'Ciclismo',
                value: 2,
                percent: 16.7,
                leading: <DisciplineIcon discipline="cycling" size={18} />,
            },
        ],
    },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: {
        label: 'Personas con más tareas',
        items: [
            {
                id: 'ana',
                label: 'Ana Pérez',
                detail: 'Diseño',
                value: 24,
                percent: 60,
                leading: <Avatar name="Ana Pérez" size={36} decorative />,
            },
            {
                id: 'luis',
                label: 'Luis Rojas',
                detail: 'Desarrollo',
                value: 16,
                percent: 40,
                leading: <Avatar name="Luis Rojas" size={36} decorative />,
            },
        ],
    },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: {
        items: [
            {
                id: 'x',
                label: 'Una etiqueta muy larga que no entra en una sola línea de la tarjeta',
                value: '1 234 567',
                percent: 100,
            },
        ],
    },
}`,..._.parameters?.docs?.source}}}})))()}y();export{m as Default,_ as LongLabels,g as Ranking,h as WithIcons,v as __namedExportsOrder,p as default};