import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{g as i,n as a,u as o}from"./demo-CiShVsz7.js";import{n as s,t as c}from"./EventProgramDetails-Ds_BLzaL.js";var l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),l=r(),o(),s(),t(),{expect:u,userEvent:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Product/EventProgramDetails`,component:c,args:{event:i},decorators:[e=>(0,l.jsx)(`div`,{style:{maxWidth:512},children:(0,l.jsx)(e,{})})]},m={},h={args:{event:a}},g={...h,play:async({canvasElement:e})=>{let t=f(e),n=t.getByText(`Ver modalidades (2)`);await d.click(n),await u(t.getByText(`Trail 10K`)).toBeVisible(),await u(t.getAllByRole(`link`,{name:`Ver ruta en Garmin Connect`})).toHaveLength(2)}},_=[`SingleDay`,`MultiDay`,`ExpandModalities`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ args: { event: backyard } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    ...MultiDay,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const trigger = canvas.getByText('Ver modalidades (2)');

        await userEvent.click(trigger);
        await expect(canvas.getByText('Trail 10K')).toBeVisible();

        await expect(
            canvas.getAllByRole('link', { name: 'Ver ruta en Garmin Connect' }),
        ).toHaveLength(2);
    },
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as ExpandModalities,h as MultiDay,m as SingleDay,_ as __namedExportsOrder,p as default};