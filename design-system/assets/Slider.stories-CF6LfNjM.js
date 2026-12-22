import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";var i,a;function o(){return(o=e((()=>{i=r(),a=({className:e=``,...t})=>(0,i.jsx)(`input`,{type:`range`,className:`ds-slider ${e}`.trim(),...t})})))()}var s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),o(),t(),{expect:s,fireEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u={title:`Atoms/Slider`,component:a,tags:[`autodocs`]},d={args:{"aria-label":`Distancia`,min:0,max:42,defaultValue:10}},f={args:{"aria-label":`Cupos`,min:0,max:100,step:10,defaultValue:50}},p={args:{"aria-label":`Distancia`,disabled:!0,defaultValue:20}},m={args:{"aria-label":`Distancia`,min:0,max:42,defaultValue:10},play:async({canvasElement:e})=>{let t=l(e).getByRole(`slider`,{name:`Distancia`});c.change(t,{target:{value:`12`}}),await s(t).toHaveValue(`12`)}},h=[`Default`,`Stepped`,`Disabled`,`Change`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    args: { 'aria-label': 'Distancia', min: 0, max: 42, defaultValue: 10 },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    args: { 'aria-label': 'Cupos', min: 0, max: 100, step: 10, defaultValue: 50 },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    args: { 'aria-label': 'Distancia', disabled: true, defaultValue: 20 },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    args: { 'aria-label': 'Distancia', min: 0, max: 42, defaultValue: 10 },
    play: async ({ canvasElement }) => {
        const slider = within(canvasElement).getByRole('slider', { name: 'Distancia' });

        void fireEvent.change(slider, { target: { value: '12' } });
        await expect(slider).toHaveValue('12');
    },
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as Change,d as Default,p as Disabled,f as Stepped,h as __namedExportsOrder,u as default};