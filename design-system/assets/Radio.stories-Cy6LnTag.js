import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./Radio-C26731PF.js";var o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),o=r(),i(),t(),{expect:s,userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u={title:`Atoms/Radio`,component:a,tags:[`autodocs`]},d={args:{label:`Distancia 10K`,name:`distance`}},f={args:{label:`Distancia 21K`,name:`distance`,defaultChecked:!0}},p={args:{label:`Agotado`,name:`distance`,disabled:!0}},m={render:()=>(0,o.jsxs)(`fieldset`,{className:`grid gap-2`,style:{border:0,padding:0},children:[(0,o.jsx)(`legend`,{className:`ds-label`,children:`Distancia`}),(0,o.jsx)(a,{name:`group`,label:`5K`,defaultChecked:!0}),(0,o.jsx)(a,{name:`group`,label:`10K`}),(0,o.jsx)(a,{name:`group`,label:`21K`})]}),play:async({canvasElement:e})=>{let t=l(e);await c.click(t.getByRole(`radio`,{name:`10K`})),await s(t.getByRole(`radio`,{name:`10K`})).toBeChecked(),await s(t.getByRole(`radio`,{name:`5K`})).not.toBeChecked()}},h=[`Default`,`Checked`,`Disabled`,`Group`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{ args: { label: 'Distancia 10K', name: 'distance' } }`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    args: { label: 'Distancia 21K', name: 'distance', defaultChecked: true },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ args: { label: 'Agotado', name: 'distance', disabled: true } }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    render: () => (
        <fieldset className="grid gap-2" style={{ border: 0, padding: 0 }}>
            <legend className="ds-label">Distancia</legend>
            <Radio name="group" label="5K" defaultChecked />
            <Radio name="group" label="10K" />
            <Radio name="group" label="21K" />
        </fieldset>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('radio', { name: '10K' }));
        await expect(canvas.getByRole('radio', { name: '10K' })).toBeChecked();
        await expect(canvas.getByRole('radio', { name: '5K' })).not.toBeChecked();
    },
}`,...m.parameters?.docs?.source}}}})))()}g();export{f as Checked,d as Default,p as Disabled,m as Group,h as __namedExportsOrder,u as default};