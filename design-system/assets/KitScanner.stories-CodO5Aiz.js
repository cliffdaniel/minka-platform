import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./KitScanner-C2nJ8DeU.js";var o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),o=r(),i(),t(),{expect:s,fn:c,within:l}=__STORYBOOK_MODULE_TEST__,u={title:`Product/KitScanner`,component:a,tags:[`autodocs`],args:{onCode:c()},decorators:[e=>(0,o.jsx)(`div`,{style:{maxWidth:390},children:(0,o.jsx)(e,{})})]},d={play:async({canvasElement:e})=>{await s(l(e).getByRole(`button`,{name:`Escanear QR con la cámara`})).toBeEnabled()}},f=[`Closed`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('button', { name: 'Escanear QR con la cámara' }),
        ).toBeEnabled();
    },
}`,...d.parameters?.docs?.source},description:{story:`Closed: one big button for one hand. The camera opens only when tapped.`,...d.parameters?.docs?.description}}}})))()}p();export{d as Closed,f as __namedExportsOrder,u as default};