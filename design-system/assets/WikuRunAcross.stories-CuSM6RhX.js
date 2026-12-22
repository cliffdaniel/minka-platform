import{n as e,r as t}from"./rolldown-runtime-ltQkTZr0.js";import{n,t as r}from"./runtime-B1GINMZG.js";import{n as i,t as a}from"./StoryDecorators-DG6jom4d.js";import{n as o,t as s}from"./WikuRunAcross-DQmlQLby.js";var c=t({Default:()=>d,ReducedMotion:()=>f,__namedExportsOrder:()=>p,default:()=>u}),l,u,d,f,p;function m(){return(m=e((()=>{r(),a(),o(),n(),{expect:l}=__STORYBOOK_MODULE_TEST__,u={title:`Foundations/Mascot/WikuRunAcross`,component:s,parameters:{layout:`padded`},args:{size:160,decorative:!0}},d={play:async({canvasElement:e})=>{await l(e.querySelector(`.wiku-track svg.wiku`)).not.toBeNull()}},f={decorators:[i],play:async({canvasElement:e})=>{await l(e.querySelector(`.wiku-track`)).toHaveAttribute(`data-still`,`true`),await l(e.querySelector(`svg.wiku`)).toHaveAttribute(`data-pose`,`canchero`)}},p=[`Default`,`ReducedMotion`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        await expect(canvasElement.querySelector('.wiku-track svg.wiku')).not.toBeNull();
    },
}`,...d.parameters?.docs?.source},description:{story:`The error pages (404, and 403 and 500 when they come): Wiku runs in along a dashed track and
stops in his idle pose.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    decorators: [reducedMotionDecorator],
    play: async ({ canvasElement }) => {
        await expect(canvasElement.querySelector('.wiku-track')).toHaveAttribute(
            'data-still',
            'true',
        );

        await expect(canvasElement.querySelector('svg.wiku')).toHaveAttribute(
            'data-pose',
            'canchero',
        );
    },
}`,...f.parameters?.docs?.source},description:{story:`With «reduce motion» on: he is already standing on the track.`,...f.parameters?.docs?.description}}}})))()}export{c as n,m as r,d as t};