import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{i,n as a,r as o,t as s}from"./SearchSelect-R-w2jjA3.js";import{r as c,u as l}from"./demo-CiShVsz7.js";var u,d,f,p;function m(){return(m=e((()=>{o(),l(),u=[`Arequipa`,`Cayma`,`Cerro Colorado`,`Chiguata`,`Jacobo Hunter`,`José Luis Bustamante y Rivero`,`Mariano Melgar`,`Miraflores`,`Paucarpata`,`Sachaca`,`Sabandía`,`Socabaya`,`Tiabaya`,`Yanahuara`].map(e=>({label:e,value:i(e).replaceAll(` `,`-`)})),d=4,f=async({query:e,cursor:t,signal:n})=>{if(await c(),n.aborted)throw Error(`Búsqueda cancelada`);let r=u.filter(({label:t})=>i(t).includes(i(e))),a=Number(t??0),o=a+d;return{options:r.slice(a,o),nextCursor:o<r.length?String(o):void 0}},p=e=>e.query===``&&!e.cursor?Promise.reject(Error(`Red de demostración`)):f(e)})))()}var h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{n(),h=r(),m(),a(),t(),{expect:g,userEvent:_,within:v}=__STORYBOOK_MODULE_TEST__,y={title:`Molecules/SearchSelect`,component:s,args:{label:`Distrito`,options:u},decorators:[e=>(0,h.jsx)(`div`,{className:`min-h-96 max-w-md`,children:(0,h.jsx)(e,{})})]},b={play:async({canvasElement:e})=>{let t=v(e),n=t.getByRole(`combobox`,{name:`Distrito`});await _.type(n,`sabandia`),await g(t.getByRole(`option`,{name:`Sabandía`})).toBeVisible(),await _.keyboard(`{ArrowDown}{Enter}`),await g(n).toHaveValue(`Sabandía`)}},x={args:{options:[],loadOptions:f},play:async({canvasElement:e})=>{let t=v(e),n=t.getByRole(`combobox`,{name:`Distrito`});await _.click(n),await _.click(await t.findByRole(`button`,{name:`Cargar más resultados`})),await g(await t.findByRole(`option`,{name:`Miraflores`})).toBeVisible(),await _.type(n,`bustamante`),await _.click(await t.findByRole(`option`,{name:`José Luis Bustamante y Rivero`})),await g(n).toHaveValue(`José Luis Bustamante y Rivero`)}},S={play:async({canvasElement:e})=>{let t=v(e);await _.type(t.getByRole(`combobox`,{name:`Distrito`}),`sin coincidencia`),await g(t.getByRole(`status`)).toHaveTextContent(`Sin resultados.`)}},C={args:{options:[],loadOptions:p},play:async({canvasElement:e})=>{let t=v(e);await _.click(t.getByRole(`combobox`,{name:`Distrito`})),await g(await t.findByRole(`alert`)).toHaveTextContent(`No pudimos cargar los resultados.`)}},w={args:{disabled:!0,initial:u[0]}},T=[`Local`,`RemotePaginated`,`NoResults`,`RemoteError`,`Disabled`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const field = canvas.getByRole('combobox', { name: 'Distrito' });

        await userEvent.type(field, 'sabandia');
        await expect(canvas.getByRole('option', { name: 'Sabandía' })).toBeVisible();
        await userEvent.keyboard('{ArrowDown}{Enter}');
        await expect(field).toHaveValue('Sabandía');
    },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
    args: { options: [], loadOptions: loadLocations },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const field = canvas.getByRole('combobox', { name: 'Distrito' });

        await userEvent.click(field);
        await userEvent.click(await canvas.findByRole('button', { name: 'Cargar más resultados' }));
        await expect(await canvas.findByRole('option', { name: 'Miraflores' })).toBeVisible();
        await userEvent.type(field, 'bustamante');

        await userEvent.click(
            await canvas.findByRole('option', { name: 'José Luis Bustamante y Rivero' }),
        );

        await expect(field).toHaveValue('José Luis Bustamante y Rivero');
    },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(
            canvas.getByRole('combobox', { name: 'Distrito' }),
            'sin coincidencia',
        );

        await expect(canvas.getByRole('status')).toHaveTextContent('Sin resultados.');
    },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
    args: { options: [], loadOptions: loadWithError },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('combobox', { name: 'Distrito' }));

        await expect(await canvas.findByRole('alert')).toHaveTextContent(
            'No pudimos cargar los resultados.',
        );
    },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ args: { disabled: true, initial: locations[0] } }`,...w.parameters?.docs?.source}}}})))()}E();export{w as Disabled,b as Local,S as NoResults,C as RemoteError,x as RemotePaginated,T as __namedExportsOrder,y as default};