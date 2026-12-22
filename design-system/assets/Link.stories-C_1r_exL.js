import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{t}from"./jsx-runtime-mpJRzLmx.js";import{n,t as r}from"./Link-B7j71XgX.js";var i,a,o,s,c,l,u;function d(){return(d=e((()=>{i=t(),n(),a={title:`Atoms/Link`,component:r,tags:[`autodocs`],parameters:{docs:{usage:{when:[`To navigate to another page or section, inside text or as a standalone link.`,"With `external`, for an address outside Runkay: it opens a new tab and says so to screen readers."],whenNot:["For an action that changes data (save, delete, sign out): use `Button`.","For the main call to action of a section: use `Button` with `href`."],do:[`Write link text that makes sense alone: «Ver el reglamento», not «aquí».`,"Use the `muted` tone only in secondary places such as footers and metadata.","Pass Next’s `Link` through `linkAs` for routes inside the app."],dont:[`Don’t open internal pages in a new tab.`,`Don’t remove the underline of links inside paragraphs: color alone does not mark them.`],accessibility:["It renders a native `<a>`: Enter follows it and screen readers list it among the page’s links.","`external` adds «(se abre en una pestaña nueva)» as visually hidden text.","The focus ring uses the shared `FocusRing` style and is never removed."]}}}},o={args:{href:`#`,children:`Ver el programa del evento`}},s={args:{href:`#`,tone:`muted`,children:`Política de privacidad`}},c={args:{href:`https://connect.garmin.com`,external:!0,children:`Ruta en Garmin Connect`}},l={render:()=>(0,i.jsxs)(`p`,{className:`ds-text`,children:[`Revisa las `,(0,i.jsx)(r,{href:`#`,children:`bases del evento`}),` antes de inscribirte.`]})},u=[`Brand`,`Muted`,`External`,`InText`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: { href: '#', children: 'Ver el programa del evento' } }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
    args: { href: '#', tone: 'muted', children: 'Política de privacidad' },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
    args: {
        href: 'https://connect.garmin.com',
        external: true,
        children: 'Ruta en Garmin Connect',
    },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    render: () => (
        <p className="ds-text">
            Revisa las <Link href="#">bases del evento</Link> antes de inscribirte.
        </p>
    ),
}`,...l.parameters?.docs?.source}}}})))()}d();export{o as Brand,c as External,l as InText,s as Muted,u as __namedExportsOrder,a as default};