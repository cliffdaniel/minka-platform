import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{h as r,u as i}from"./demo-CiShVsz7.js";import{r as a,t as o}from"./AlbumCreateForm-C4ZqclRj.js";var s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i(),a(),t(),{expect:s,userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u=r.slice(0,4),d={title:`Product/AlbumCreateForm`,component:o,tags:[`autodocs`],parameters:{nextjs:{appDirectory:!0}},args:{events:u}},f={play:async({canvasElement:e})=>{let t=l(e);await s(t.getByRole(`switch`,{name:`Permitir búsqueda por selfie`})).not.toBeChecked()}},p={play:async({canvasElement:e})=>{let t=l(e);await c.click(t.getByRole(`combobox`,{name:`Busca el evento`})),await c.click((await t.findAllByRole(`option`))[0]),await c.type(t.getByLabelText(/Precio por foto/),`0`),await c.click(t.getByRole(`button`,{name:`Crear álbum`})),await s(await t.findByRole(`alert`)).toBeInTheDocument()}},m={args:{events:[]}},h=[`Default`,`InvalidPrice`,`NoEvents`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByRole('switch', { name: 'Permitir búsqueda por selfie' }),
        ).not.toBeChecked();
    },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('combobox', { name: 'Busca el evento' }));
        await userEvent.click((await canvas.findAllByRole('option'))[0]);
        await userEvent.type(canvas.getByLabelText(/Precio por foto/), '0');
        await userEvent.click(canvas.getByRole('button', { name: 'Crear álbum' }));
        await expect(await canvas.findByRole('alert')).toBeInTheDocument();
    },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ args: { events: [] } }`,...m.parameters?.docs?.source}}}})))()}g();export{f as Default,p as InvalidPrice,m as NoEvents,h as __namedExportsOrder,d as default};