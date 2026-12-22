import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{t as i}from"./Stack-BzsPddKl.js";import{d as a,s as o,u as s}from"./demo-CiShVsz7.js";import{t as c}from"./Stack-B5fdNxjQ.js";import{a as l,i as u,r as d,t as f}from"./EventForm-Bd9i6UOJ.js";import{i as p,t as m}from"./brands-CvZSKspe.js";var h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{n(),h=r(),c(),d(),p(),s(),l(),t(),{expect:g,userEvent:_,within:v}=__STORYBOOK_MODULE_TEST__,y={title:`Product/EventForm`,component:u,decorators:[(e,{parameters:t})=>t.fullForm?(0,h.jsx)(e,{}):(0,h.jsx)(`div`,{style:{maxWidth:880},children:(0,h.jsx)(`form`,{onSubmit:e=>{e.preventDefault()},children:(0,h.jsx)(i,{gap:4,children:(0,h.jsx)(e,{})})})})],args:{}},b={},x={args:{pending:!0}},S={args:{error:`Revisa los datos del evento y elige una fecha futura.`}},C={args:{values:{title:`Backyard del Misti`,city:`Arequipa`,location:`Parque Selva Alegre`,finishLocation:`Mirador de Carmen Alto`,sport:`trail`,times:o,modalities:a}}},w={args:{message:`Evento publicado.`}},T=()=>(0,h.jsx)(`div`,{style:{maxWidth:880},children:(0,h.jsx)(f,{discardHref:`#eventos`})}),E={parameters:{fullForm:!0,nextjs:{appDirectory:!0}},render:()=>(0,h.jsx)(T,{}),play:async({canvasElement:e})=>{let t=v(e);await _.click(t.getByRole(`button`,{name:`Añadir modalidad`})),await _.type(t.getByLabelText(`Nombre de la modalidad`),`Trail 10K`),await _.click(t.getByRole(`button`,{name:`Añadir modalidad`})),await _.click(t.getByRole(`button`,{name:`Quitar modalidad 2`})),await g(t.getByLabelText(`Nombre de la modalidad`)).toHaveValue(`Trail 10K`)}},D={parameters:{fullForm:!0,nextjs:{appDirectory:!0}},render:()=>(0,h.jsx)(T,{}),play:async({canvasElement:e})=>{let t=v(e);await _.type(t.getByLabelText(`Nombre del evento`),`Backyard del Misti`),await _.type(t.getByLabelText(`Ciudad`),`Arequipa`),await _.type(t.getByLabelText(`Lugar de inicio`,{exact:!0}),`Parque Selva Alegre`),await _.type(t.getByLabelText(`Fecha de inicio`),`2027-03-20`),await _.type(t.getByLabelText(`Hora de inicio`),`07:30`),await _.click(t.getByRole(`button`,{name:`Publicar evento`})),await g(await t.findByRole(`status`)).toHaveTextContent(`Evento publicado.`)}},O={parameters:{fullForm:!0,nextjs:{appDirectory:!0}},render:()=>(0,h.jsx)(T,{}),play:async({canvasElement:e})=>{let t=v(e);for(let e of[`Datos generales`,`Horarios`,`Modalidades`])await g(t.getByRole(`region`,{name:e})).toBeVisible();await g(t.getByText(`* Campos obligatorios.`)).toBeVisible(),await g(t.getByRole(`link`,{name:`Descartar`})).toHaveAttribute(`href`,`#eventos`),await g(t.getByLabelText(`Nombre del evento`,{exact:!0})).toBeRequired()}},k={args:{brands:m},play:async({canvasElement:e})=>{await g(v(e).getByRole(`combobox`,{name:`Marca`})).toHaveTextContent(`Trail del Misti`)}},A=[`Default`,`Loading`,`Error`,`Populated`,`Published`,`AddAndRemoveModality`,`PublishEvent`,`SectionsAndFooter`,`WithBrands`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ args: { pending: true } }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    args: { error: 'Revisa los datos del evento y elige una fecha futura.' },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
    args: {
        values: {
            title: 'Backyard del Misti',
            city: 'Arequipa',
            location: 'Parque Selva Alegre',
            finishLocation: 'Mirador de Carmen Alto',
            sport: 'trail',
            times: eventTimes,
            modalities: modalityDrafts,
        },
    },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ args: { message: 'Evento publicado.' } }`,...w.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
    parameters: { fullForm: true, nextjs: { appDirectory: true } },
    render: () => <FullForm />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Añadir modalidad' }));
        await userEvent.type(canvas.getByLabelText('Nombre de la modalidad'), 'Trail 10K');
        await userEvent.click(canvas.getByRole('button', { name: 'Añadir modalidad' }));
        await userEvent.click(canvas.getByRole('button', { name: 'Quitar modalidad 2' }));
        await expect(canvas.getByLabelText('Nombre de la modalidad')).toHaveValue('Trail 10K');
    },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
    parameters: { fullForm: true, nextjs: { appDirectory: true } },
    render: () => <FullForm />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByLabelText('Nombre del evento'), 'Backyard del Misti');
        await userEvent.type(canvas.getByLabelText('Ciudad'), 'Arequipa');

        await userEvent.type(
            canvas.getByLabelText('Lugar de inicio', { exact: true }),
            'Parque Selva Alegre',
        );

        await userEvent.type(canvas.getByLabelText('Fecha de inicio'), '2027-03-20');
        await userEvent.type(canvas.getByLabelText('Hora de inicio'), '07:30');
        await userEvent.click(canvas.getByRole('button', { name: 'Publicar evento' }));
        await expect(await canvas.findByRole('status')).toHaveTextContent('Evento publicado.');
    },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
    parameters: { fullForm: true, nextjs: { appDirectory: true } },
    render: () => <FullForm />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        for (const title of ['Datos generales', 'Horarios', 'Modalidades']) {
            await expect(canvas.getByRole('region', { name: title })).toBeVisible();
        }

        await expect(canvas.getByText('* Campos obligatorios.')).toBeVisible();

        await expect(canvas.getByRole('link', { name: 'Descartar' })).toHaveAttribute(
            'href',
            '#eventos',
        );

        // The asterisk does not change the field's accessible name.
        await expect(canvas.getByLabelText('Nombre del evento', { exact: true })).toBeRequired();
    },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
    args: { brands: brandOptions },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('combobox', { name: 'Marca' }),
        ).toHaveTextContent('Trail del Misti');
    },
}`,...k.parameters?.docs?.source},description:{story:`An organizer with brands chooses the brand of the event; a hidden brand says so.`,...k.parameters?.docs?.description}}}})))()}j();export{E as AddAndRemoveModality,b as Default,S as Error,x as Loading,C as Populated,D as PublishEvent,w as Published,O as SectionsAndFooter,k as WithBrands,A as __namedExportsOrder,y as default};