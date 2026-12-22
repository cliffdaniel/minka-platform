import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{t}from"./jsx-runtime-mpJRzLmx.js";import{n,t as r}from"./PaginationButton-BMXv0fSO.js";var i,a,o,s,c,l,u;function d(){return(d=e((()=>{i=t(),n(),a={title:`Atoms/PaginationButton`,component:r,tags:[`autodocs`],args:{page:2}},o={args:{page:2}},s={args:{page:3,current:!0}},c={args:{page:4,disabled:!0}},l={render:()=>(0,i.jsx)(`div`,{className:`flex gap-1`,children:[1,2,3,4].map(e=>(0,i.jsx)(r,{page:e,current:e===2},e))})},u=[`Default`,`Current`,`Disabled`,`Row`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: { page: 2 } }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ args: { page: 3, current: true } }`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{ args: { page: 4, disabled: true } }`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex gap-1">
            {[1, 2, 3, 4].map((page) => (
                <PaginationButton key={page} page={page} current={page === 2} />
            ))}
        </div>
    ),
}`,...l.parameters?.docs?.source}}}})))()}d();export{s as Current,o as Default,c as Disabled,l as Row,u as __namedExportsOrder,a as default};