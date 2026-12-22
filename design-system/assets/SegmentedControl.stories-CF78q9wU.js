import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./react-Cdudld29.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{n as a,t as o}from"./SegmentedControl-DUi7TW4L.js";var s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),s=i(),c=r(),a(),t(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Molecules/SegmentedControl`,component:o,tags:[`autodocs`],args:{label:`Vista`,value:`month`,onChange:()=>void 0,options:[{value:`day`,label:`Día`},{value:`week`,label:`Semana`},{value:`month`,label:`Mes`}]}},p=({value:e,...t})=>{let[n,r]=(0,c.useState)(e);return(0,s.jsx)(o,{...t,value:n,onChange:r})},m={render:e=>(0,s.jsx)(p,{...e})},h={args:{options:[{value:`list`,label:`Lista`},{value:`calendar`,label:`Calendario`}],value:`list`},render:e=>(0,s.jsx)(p,{...e})},g={render:e=>(0,s.jsx)(p,{...e}),play:async({canvasElement:e})=>{let t=d(e);await u.click(t.getByRole(`radio`,{name:`Semana`})),await l(t.getByRole(`radio`,{name:`Semana`})).toBeChecked()}},_=[`Default`,`TwoOptions`,`Choose`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ render: (args) => <Demo {...args} /> }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: {
        options: [
            { value: 'list', label: 'Lista' },
            { value: 'calendar', label: 'Calendario' },
        ],
        value: 'list',
    },
    render: (args) => <Demo {...args} />,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    render: (args) => <Demo {...args} />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('radio', { name: 'Semana' }));
        await expect(canvas.getByRole('radio', { name: 'Semana' })).toBeChecked();
    },
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as Choose,m as Default,h as TwoOptions,_ as __namedExportsOrder,f as default};