import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./SearchBar-SvmQz8oJ.js";var o,s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),o=r(),i(),t(),{expect:s,userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u={title:`Molecules/SearchBar`,component:a,tags:[`autodocs`],args:{label:`Buscar`,action:`/buscar`,placeholder:`Escribe lo que buscas`},parameters:{docs:{description:{component:"Design System v1: pill search bar with a brand button. `float` over a hero; `flat` in bars."}},layout:`padded`},decorators:[e=>(0,o.jsx)(`div`,{style:{background:`var(--runkay-color-canvas)`,padding:`var(--runkay-space-6)`},children:(0,o.jsx)(e,{})})]},d={play:async({canvasElement:e})=>{let t=l(e),n=t.getByRole(`search`,{name:`Buscar`});await s(n).toHaveAttribute(`action`,`/buscar`),await s(n).toHaveAttribute(`method`,`get`),await s(t.getByRole(`searchbox`,{name:`Buscar`})).toHaveAttribute(`name`,`q`),await s(t.getByRole(`button`,{name:`Buscar`})).toHaveAttribute(`type`,`submit`)}},f={args:{elevation:`flat`,defaultValue:`Arequipa`}},p={args:{children:(0,o.jsx)(`input`,{type:`hidden`,name:`kind`,value:`all`})},play:async({canvasElement:e})=>{await s(e.querySelector(`input[type="hidden"][name="kind"]`)).not.toBeNull()}},m={globals:{viewport:{value:`compact`,isRotated:!1}}},h=[{id:`cancion`,label:`Canción`,detail:`Categoría · 4 resultados`,icon:`star`},{id:`arena`,label:`Arena`,detail:`Lugar · 2 resultados`,icon:`map-pin`},{id:`concierto`,label:`Concierto de verano`,detail:`Arena · 10 ene`,icon:`calendar`,keywords:[`Arena`]},{id:`canal`,label:`Paseo del canal`,detail:`Lugar · 1 resultado`,icon:`map-pin`}],g=e=>(0,o.jsx)(`div`,{style:{minHeight:360},children:(0,o.jsx)(e,{})}),_={args:{suggestions:h},decorators:[g],play:async({canvasElement:e})=>{let t=l(e),n=t.getByRole(`combobox`,{name:`Buscar`});await c.type(n,`can`),await s(n).toHaveAttribute(`aria-expanded`,`true`),await s(t.getAllByRole(`option`).map(e=>e.textContent)).toEqual([`CanciónCategoría · 4 resultados`,`Paseo del canalLugar · 1 resultado`]),await c.keyboard(`{ArrowDown}`),await s(t.getByRole(`option`,{name:/Canción/})).toHaveAttribute(`aria-selected`,`true`),await c.keyboard(`{Escape}`),await s(n).toHaveAttribute(`aria-expanded`,`false`),await c.clear(n),await c.type(n,`arena`),await s(t.getAllByRole(`option`)).toHaveLength(2)}},v=[`Float`,`Flat`,`WithHiddenFilter`,`Mobile`,`WithSuggestions`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const form = canvas.getByRole('search', { name: 'Buscar' });

        await expect(form).toHaveAttribute('action', '/buscar');
        await expect(form).toHaveAttribute('method', 'get');

        await expect(canvas.getByRole('searchbox', { name: 'Buscar' })).toHaveAttribute(
            'name',
            'q',
        );

        await expect(canvas.getByRole('button', { name: 'Buscar' })).toHaveAttribute(
            'type',
            'submit',
        );
    },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{ args: { elevation: 'flat', defaultValue: 'Arequipa' } }`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    args: { children: <input type="hidden" name="kind" value="all" /> },
    play: async ({ canvasElement }) => {
        await expect(
            canvasElement.querySelector('input[type="hidden"][name="kind"]'),
        ).not.toBeNull();
    },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ globals: { viewport: { value: 'compact', isRotated: false } } }`,...m.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: { suggestions },
    decorators: [roomForSuggestions],
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const box = canvas.getByRole('combobox', { name: 'Buscar' });

        await userEvent.type(box, 'can');
        await expect(box).toHaveAttribute('aria-expanded', 'true');

        await expect(canvas.getAllByRole('option').map((option) => option.textContent)).toEqual([
            'CanciónCategoría · 4 resultados',
            'Paseo del canalLugar · 1 resultado',
        ]);

        await userEvent.keyboard('{ArrowDown}');

        await expect(canvas.getByRole('option', { name: /Canción/ })).toHaveAttribute(
            'aria-selected',
            'true',
        );

        await userEvent.keyboard('{Escape}');
        await expect(box).toHaveAttribute('aria-expanded', 'false');
        await userEvent.clear(box);
        await userEvent.type(box, 'arena');
        await expect(canvas.getAllByRole('option')).toHaveLength(2);
    },
}`,..._.parameters?.docs?.source},description:{story:`Autocomplete: filters ignoring accents, lists first what starts the same way and is driven with
↑ ↓ and Escape.`,..._.parameters?.docs?.description}}}})))()}y();export{f as Flat,d as Float,m as Mobile,p as WithHiddenFilter,_ as WithSuggestions,v as __namedExportsOrder,u as default};