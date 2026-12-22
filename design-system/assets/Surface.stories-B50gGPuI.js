import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{t}from"./jsx-runtime-mpJRzLmx.js";import{n,t as r}from"./Surface-B5tAAr2b.js";var i,a,o,s,c,l,u;function d(){return(d=e((()=>{i=t(),n(),a={title:`Atoms/Surface`,component:r,tags:[`autodocs`]},o={args:{children:`Contenido en una tarjeta con borde.`}},s={args:{elevation:`raised`,children:`Elemento que flota.`}},c={args:{elevation:`flat`,children:`Fondo suave sin borde.`}},l={render:()=>(0,i.jsx)(`div`,{className:`flex flex-wrap gap-3`,children:[`compact`,`sm`,`md`,`lg`].map(e=>(0,i.jsx)(r,{radius:e,children:e},e))})},u=[`Outlined`,`Raised`,`Flat`,`Radii`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: { children: 'Contenido en una tarjeta con borde.' } }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ args: { elevation: 'raised', children: 'Elemento que flota.' } }`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{ args: { elevation: 'flat', children: 'Fondo suave sin borde.' } }`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex flex-wrap gap-3">
            {(['compact', 'sm', 'md', 'lg'] as const).map((radius) => (
                <Surface key={radius} radius={radius}>
                    {radius}
                </Surface>
            ))}
        </div>
    ),
}`,...l.parameters?.docs?.source}}}})))()}d();export{c as Flat,o as Outlined,l as Radii,s as Raised,u as __namedExportsOrder,a as default};