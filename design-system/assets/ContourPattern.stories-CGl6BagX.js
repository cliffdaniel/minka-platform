import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./ContourPattern-Dj0ABjT7.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),o=r(),i(),t(),{expect:s}=__STORYBOOK_MODULE_TEST__,c={title:`Atoms/ContourPattern`,component:a,tags:[`autodocs`],parameters:{layout:`fullscreen`},decorators:[e=>(0,o.jsx)(`div`,{style:{position:`relative`,height:320,background:`var(--runkay-color-ink)`,color:`var(--runkay-color-brand)`,overflow:`hidden`},children:(0,o.jsx)(e,{})})]},l={play:async({canvasElement:e})=>{let t=e.querySelector(`svg`);await s(t).toHaveAttribute(`aria-hidden`,`true`),await s(t?.querySelectorAll(`path`).length).toBeGreaterThan(6)}},u=[`Default`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const svg = canvasElement.querySelector('svg');

        await expect(svg).toHaveAttribute('aria-hidden', 'true');
        await expect(svg?.querySelectorAll('path').length).toBeGreaterThan(6);
    },
}`,...l.parameters?.docs?.source},description:{story:`Decorative contour lines for a panel's background. Always the same (no randomness) and hidden
from screen readers.`,...l.parameters?.docs?.description}}}})))()}d();export{l as Default,u as __namedExportsOrder,c as default};