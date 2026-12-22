import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{t}from"./jsx-runtime-mpJRzLmx.js";import{n,t as r}from"./disciplines-EbUrTzP7.js";import{n as i,t as a}from"./DisciplineIcon-BZ4Z4QhD.js";var o,s,c,l,u,d;function f(){return(f=e((()=>{o=t(),n(),i(),s={title:`Atoms/DisciplineIcon`,component:a,tags:[`autodocs`],args:{discipline:`running`}},c={args:{discipline:`running`,size:32}},l={render:()=>(0,o.jsx)(`div`,{className:`flex flex-wrap gap-4`,children:Object.keys(r).map(e=>(0,o.jsxs)(`span`,{className:`grid justify-items-center gap-1`,children:[(0,o.jsx)(a,{discipline:e,size:32}),(0,o.jsx)(`span`,{className:`ds-caption`,children:r[e]})]},e))})},u={args:{discipline:`trail`,decorative:!1,size:32}},d=[`Default`,`All`,`Named`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{ args: { discipline: 'running', size: 32 } }`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex flex-wrap gap-4">
            {(Object.keys(disciplines) as Discipline[]).map((discipline) => (
                <span key={discipline} className="grid justify-items-center gap-1">
                    <DisciplineIcon discipline={discipline} size={32} />
                    <span className="ds-caption">{disciplines[discipline]}</span>
                </span>
            ))}
        </div>
    ),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{ args: { discipline: 'trail', decorative: false, size: 32 } }`,...u.parameters?.docs?.source}}}})))()}f();export{l as All,c as Default,u as Named,d as __namedExportsOrder,s as default};