import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{n as r,t as i}from"./SaveEventButton-KEBbha-0.js";var a,o,s,c,l,u,d;function f(){return(f=e((()=>{n(),r(),t(),{expect:a,userEvent:o,within:s}=__STORYBOOK_MODULE_TEST__,c={title:`Product/SaveEventButton`,component:i,tags:[`autodocs`],args:{eventId:`e-familia`,title:`Corre en Familia Lima`,saved:!1},parameters:{nextjs:{appDirectory:!0}}},l={play:async({canvasElement:e})=>{let t=s(e).getByRole(`button`);await o.click(t),await a(t).toHaveAttribute(`aria-pressed`,`true`)}},u={args:{saved:!0}},d=[`NotSaved`,`Saved`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const button = canvas.getByRole('button');

        await userEvent.click(button);
        await expect(button).toHaveAttribute('aria-pressed', 'true');
    },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{ args: { saved: true } }`,...u.parameters?.docs?.source}}}})))()}f();export{l as NotSaved,u as Saved,d as __namedExportsOrder,c as default};