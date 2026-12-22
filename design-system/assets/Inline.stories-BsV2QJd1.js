import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{t}from"./jsx-runtime-mpJRzLmx.js";import{t as n}from"./Surface-B5tAAr2b.js";import{t as r}from"./Surface-Bz3PYjQq.js";import{n as i,t as a}from"./Inline-DaD_dinF.js";var o,s,c,l,u;function d(){return(d=e((()=>{o=t(),r(),i(),s={title:`Atoms/Inline`,component:a,tags:[`autodocs`]},c={render:e=>(0,o.jsxs)(a,{...e,children:[(0,o.jsx)(n,{padding:3,children:`Uno`}),(0,o.jsx)(n,{padding:3,children:`Dos`}),(0,o.jsx)(n,{padding:3,children:`Tres`})]})},l={args:{wrap:!0},render:e=>(0,o.jsx)(`div`,{style:{width:220},children:(0,o.jsx)(a,{...e,children:Array.from({length:6},(e,t)=>(0,o.jsx)(n,{padding:2,children:t+1},t))})})},u=[`Default`,`Wrapping`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
    render: (args) => (
        <Inline {...args}>
            <Surface padding={3}>Uno</Surface>
            <Surface padding={3}>Dos</Surface>
            <Surface padding={3}>Tres</Surface>
        </Inline>
    ),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    args: { wrap: true },
    render: (args) => (
        <div style={{ width: 220 }}>
            <Inline {...args}>
                {Array.from({ length: 6 }, (_, index) => (
                    <Surface key={index} padding={2}>
                        {index + 1}
                    </Surface>
                ))}
            </Inline>
        </div>
    ),
}`,...l.parameters?.docs?.source}}}})))()}d();export{c as Default,l as Wrapping,u as __namedExportsOrder,s as default};