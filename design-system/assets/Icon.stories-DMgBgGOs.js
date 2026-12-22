import{n as e,r as t}from"./rolldown-runtime-ltQkTZr0.js";import{t as n}from"./jsx-runtime-mpJRzLmx.js";import{n as r,r as i,t as a}from"./Icon-DxzxxILM.js";var o=t({Default:()=>l,Labeled:()=>d,Sizes:()=>f,Tones:()=>u,__namedExportsOrder:()=>p,default:()=>c}),s,c,l,u,d,f,p;function m(){return(m=e((()=>{s=n(),i(),c={parameters:{docs:{description:{component:"The stories of `Icon`, under the Icons page (`foundations/Icons.mdx`), which replaces their\nautodocs page."}}},title:`Foundations/Icons`,component:a,tags:[`!autodocs`],args:{name:`calendar`},argTypes:{name:{control:`select`,options:r,table:{type:{summary:`IconName`}}},tone:{control:`inline-radio`,options:[`current`,`brand`,`muted`,`success`,`warning`,`danger`,`info`]},size:{control:{type:`number`,min:12,max:64,step:4}},label:{control:`text`}}},l={args:{name:`calendar`,size:24}},u={render:()=>(0,s.jsx)(`div`,{className:`flex gap-4`,children:[`current`,`brand`,`muted`,`success`,`warning`,`danger`,`info`].map(e=>(0,s.jsx)(a,{name:`info`,tone:e,size:28},e))})},d={args:{name:`check-circle`,tone:`success`,label:`Completado`,size:28}},f={render:()=>(0,s.jsx)(`div`,{className:`flex items-end gap-4`,children:[16,20,24,32,48].map(e=>(0,s.jsx)(a,{name:`map-pin`,size:e,tone:`brand`},e))})},p=[`Default`,`Tones`,`Labeled`,`Sizes`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ args: { name: 'calendar', size: 24 } }`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex gap-4">
            {(['current', 'brand', 'muted', 'success', 'warning', 'danger', 'info'] as const).map(
                (tone) => (
                    <Icon key={tone} name="info" tone={tone} size={28} />
                ),
            )}
        </div>
    ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    args: { name: 'check-circle', tone: 'success', label: 'Completado', size: 28 },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex items-end gap-4">
            {[16, 20, 24, 32, 48].map((size) => (
                <Icon key={size} name="map-pin" size={size} tone="brand" />
            ))}
        </div>
    ),
}`,...f.parameters?.docs?.source}}}})))()}export{u as a,f as i,o as n,m as o,d as r,l as t};