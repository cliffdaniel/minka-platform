import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{t}from"./jsx-runtime-mpJRzLmx.js";var n,r;function i(){return(i=e((()=>{n=t(),r=({selected:e,className:t=``,...r})=>(0,n.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":e,tabIndex:e?0:-1,className:`ds-tab ${t}`.trim(),...r})})))()}var a,o,s,c,l,u,d;function f(){return(f=e((()=>{a=t(),i(),o={title:`Atoms/Tab`,component:r,tags:[`autodocs`],decorators:[e=>(0,a.jsx)(`div`,{role:`tablist`,"aria-label":`Eventos`,className:`ds-tablist`,children:(0,a.jsx)(e,{})})],args:{selected:!0,children:`Próximos`}},s={args:{selected:!0,children:`Próximos`}},c={args:{selected:!1,children:`Pasados`}},l={args:{selected:!1,disabled:!0,children:`Borradores`}},u={render:()=>(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{selected:!0,children:`Próximos`}),(0,a.jsx)(r,{selected:!1,children:`Pasados`}),(0,a.jsx)(r,{selected:!1,disabled:!0,children:`Borradores`})]})},d=[`Selected`,`Unselected`,`Disabled`,`List`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ args: { selected: true, children: 'Próximos' } }`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{ args: { selected: false, children: 'Pasados' } }`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    args: { selected: false, disabled: true, children: 'Borradores' },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
    render: () => (
        <>
            <Tab selected>Próximos</Tab>
            <Tab selected={false}>Pasados</Tab>
            <Tab selected={false} disabled>
                Borradores
            </Tab>
        </>
    ),
}`,...u.parameters?.docs?.source}}}})))()}f();export{l as Disabled,u as List,s as Selected,c as Unselected,d as __namedExportsOrder,o as default};