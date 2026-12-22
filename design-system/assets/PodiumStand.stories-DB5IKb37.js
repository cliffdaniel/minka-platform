import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./jsx-runtime-mpJRzLmx.js";import{b as o,h as s,p as c,v as l,y as u}from"./podiums-CmH5enKL.js";import{n as d,t as f}from"./PodiumStand-Ebl49POp.js";import{n as p,t as m}from"./SharePodiumButton-CHgnQ1c2.js";var h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{i(),h=a(),p(),c(),t(),d(),r(),{expect:g,within:_}=__STORYBOOK_MODULE_TEST__,v={title:`Product/PodiumStand`,component:f,args:{podium:o,heading:`General Damas · 21K`,id:`general-damas`,photoUrl:l},parameters:{docs:{description:{component:`One podium (fictional people; the photo is a drawn landscape): 2.º, 1.º, 3.º side by side, stacked on phones.`}},nextjs:{appDirectory:!0}}},y={play:async({canvasElement:e})=>{let t=_(e);await g(t.getByRole(`link`,{name:`Rosa Huamán Ccori`})).toBeVisible(),await g(t.getByAltText(`Foto de Rosa Huamán Ccori, con marca de agua`)).toBeVisible(),await g(t.queryByAltText(`Foto de M. T., con marca de agua`)).toBeNull()}},b={args:{podium:s,heading:`General Varones · 21K`,id:`general-varones`}},x={args:{action:(0,h.jsx)(m,{path:`${n.eventPodiums(`demo`,{podium:`general-damas`})}#general-damas`,title:`General Damas · 21K`,text:`Podio de la carrera`})}},S={args:{podium:u.modalities[0].podiums[2],heading:`Damas 18-29`,compact:!0}},C={globals:{viewport:{value:`compact`,isRotated:!1}}},w=[`Stand`,`Tie`,`WithShare`,`Compact`,`Mobile`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('link', { name: 'Rosa Huamán Ccori' })).toBeVisible();

        await expect(
            canvas.getByAltText('Foto de Rosa Huamán Ccori, con marca de agua'),
        ).toBeVisible();

        await expect(canvas.queryByAltText('Foto de M. T., con marca de agua')).toBeNull();
    },
}`,...y.parameters?.docs?.source},description:{story:`Adults with a photo and a link to their passport; a minor with initials, no photo and no link.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    args: { podium: menPodium, heading: 'General Varones · 21K', id: 'general-varones' },
}`,...b.parameters?.docs?.source},description:{story:`A tie for 2.º: both share the position and there is no 3.º.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
    args: {
        action: (
            <SharePodiumButton
                path={\`\${routes.eventPodiums('demo', { podium: 'general-damas' })}#general-damas\`}
                title="General Damas · 21K"
                text="Podio de la carrera"
            />
        ),
    },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    args: { podium: publicPodiums.modalities[0].podiums[2], heading: 'Damas 18-29', compact: true },
}`,...S.parameters?.docs?.source},description:{story:`A category: a short ranked list.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{ globals: { viewport: { value: 'compact', isRotated: false } } }`,...C.parameters?.docs?.source}}}})))()}T();export{S as Compact,C as Mobile,y as Stand,b as Tie,x as WithShare,w as __namedExportsOrder,v as default};