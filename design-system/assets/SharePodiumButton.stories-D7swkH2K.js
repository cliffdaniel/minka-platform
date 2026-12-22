import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{n as a,t as o}from"./SharePodiumButton-CHgnQ1c2.js";var s,c,l,u,d,f;function p(){return(p=e((()=>{i(),t(),a(),r(),{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,l=n.eventPodiums(`demo`,{modality:1,podium:`general-damas`}),u={parameters:{docs:{description:{component:`Shares the podium link with the phone's share sheet, or copies it.`}}},title:`Product/SharePodiumButton`,component:o,args:{path:`${l}#general-damas`,title:`General Damas · 21K`,text:`Podio de Trail Ficticio del Valle 2026`}},d={play:async({canvasElement:e})=>{await s(c(e).getByRole(`button`,{name:`Compartir podio`})).toBeVisible()}},f=[`Default`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('button', { name: 'Compartir podio' }),
        ).toBeVisible();
    },
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as Default,f as __namedExportsOrder,u as default};