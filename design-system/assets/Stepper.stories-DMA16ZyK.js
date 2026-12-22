import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{n as r,t as i}from"./Stepper-Bq7P138P.js";var a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),r(),t(),{expect:a,within:o}=__STORYBOOK_MODULE_TEST__,s={title:`Molecules/Stepper`,component:i,tags:[`autodocs`],args:{steps:[`Datos`,`Programa`,`Revisión`],current:1}},c={args:{current:0}},l={args:{current:1}},u={args:{current:3}},d={args:{current:1},play:async({canvasElement:e})=>{await a(o(e).getByText(`Programa`).closest(`li`)).toHaveAttribute(`aria-current`,`step`)}},f=[`First`,`Middle`,`Done`,`MarksCurrentStep`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{ args: { current: 0 } }`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ args: { current: 1 } }`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{ args: { current: 3 } }`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    args: { current: 1 },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByText('Programa').closest('li')).toHaveAttribute(
            'aria-current',
            'step',
        );
    },
}`,...d.parameters?.docs?.source}}}})))()}p();export{u as Done,c as First,d as MarksCurrentStep,l as Middle,f as __namedExportsOrder,s as default};