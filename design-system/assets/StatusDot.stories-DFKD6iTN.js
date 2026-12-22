import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{t}from"./jsx-runtime-mpJRzLmx.js";import{n,t as r}from"./StatusDot-3c20KBxy.js";var i,a,o,s,c,l;function u(){return(u=e((()=>{i=t(),n(),a={title:`Atoms/StatusDot`,component:r,tags:[`autodocs`]},o={render:()=>(0,i.jsx)(`div`,{className:`flex items-center gap-4`,children:[`neutral`,`brand`,`success`,`warning`,`danger`,`info`].map(e=>(0,i.jsx)(r,{tone:e,label:e},e))})},s={args:{tone:`success`,pulse:!0,label:`En vivo`}},c={render:()=>(0,i.jsxs)(`p`,{className:`ds-text flex items-center gap-2`,children:[(0,i.jsx)(r,{tone:`success`,pulse:!0}),` Inscripciones abiertas`]})},l=[`Tones`,`Pulsing`,`WithText`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex items-center gap-4">
            {(['neutral', 'brand', 'success', 'warning', 'danger', 'info'] as const).map((tone) => (
                <StatusDot key={tone} tone={tone} label={tone} />
            ))}
        </div>
    ),
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ args: { tone: 'success', pulse: true, label: 'En vivo' } }`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
    render: () => (
        <p className="ds-text flex items-center gap-2">
            <StatusDot tone="success" pulse /> Inscripciones abiertas
        </p>
    ),
}`,...c.parameters?.docs?.source}}}})))()}u();export{s as Pulsing,o as Tones,c as WithText,l as __namedExportsOrder,a as default};