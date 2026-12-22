import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./Accordion-Bya4sD1c.js";var o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),o=r(),i(),t(),{expect:s,userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u={title:`Organisms/Accordion`,component:a,tags:[`autodocs`],args:{items:[{id:`a`,title:`Primera pregunta`,content:`La respuesta a la primera pregunta, con algo de texto.`},{id:`b`,title:`Segunda pregunta`,content:`La respuesta a la segunda pregunta.`},{id:`c`,title:`Tercera pregunta`,content:`La respuesta a la tercera pregunta.`}]},decorators:[e=>(0,o.jsx)(`div`,{style:{maxWidth:560},children:(0,o.jsx)(e,{})})]},d={},f={args:{defaultOpen:[`b`]}},p={args:{multiple:!0,defaultOpen:[`a`,`c`]}},m={play:async({canvasElement:e})=>{let t=l(e);await c.click(t.getByRole(`button`,{name:/Primera pregunta/})),await s(t.getByRole(`button`,{name:/Primera pregunta/})).toHaveAttribute(`aria-expanded`,`true`),await c.click(t.getByRole(`button`,{name:/Segunda pregunta/})),await s(t.getByRole(`button`,{name:/Primera pregunta/})).toHaveAttribute(`aria-expanded`,`false`),await s(t.getByRole(`button`,{name:/Segunda pregunta/})).toHaveAttribute(`aria-expanded`,`true`)}},h={args:{multiple:!0},play:async({canvasElement:e})=>{let t=l(e);await c.click(t.getByRole(`button`,{name:/Primera pregunta/})),await c.click(t.getByRole(`button`,{name:/Segunda pregunta/})),await s(t.getAllByRole(`button`,{expanded:!0})).toHaveLength(2)}},g=[`Default`,`OpenByDefault`,`Multiple`,`SingleMode`,`MultipleMode`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{ args: { defaultOpen: ['b'] } }`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ args: { multiple: true, defaultOpen: ['a', 'c'] } }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: /Primera pregunta/ }));

        await expect(canvas.getByRole('button', { name: /Primera pregunta/ })).toHaveAttribute(
            'aria-expanded',
            'true',
        );

        await userEvent.click(canvas.getByRole('button', { name: /Segunda pregunta/ }));

        await expect(canvas.getByRole('button', { name: /Primera pregunta/ })).toHaveAttribute(
            'aria-expanded',
            'false',
        );

        await expect(canvas.getByRole('button', { name: /Segunda pregunta/ })).toHaveAttribute(
            'aria-expanded',
            'true',
        );
    },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: { multiple: true },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: /Primera pregunta/ }));
        await userEvent.click(canvas.getByRole('button', { name: /Segunda pregunta/ }));
        await expect(canvas.getAllByRole('button', { expanded: true })).toHaveLength(2);
    },
}`,...h.parameters?.docs?.source}}}})))()}_();export{d as Default,p as Multiple,h as MultipleMode,f as OpenByDefault,m as SingleMode,g as __namedExportsOrder,u as default};