import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./react-Cdudld29.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{n as a,t as o}from"./ClockPicker-C6AIkpYP.js";var s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),s=i(),c=r(),a(),t(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f=({initial:e})=>{let[t,n]=(0,c.useState)(e);return(0,s.jsxs)(`div`,{className:`grid gap-3`,style:{maxWidth:360},children:[(0,s.jsx)(o,{value:t,onSelect:n}),(0,s.jsxs)(`p`,{className:`ds-caption`,role:`status`,children:[`Elegido: `,t||`nada`]})]})},p={title:`Molecules/TimePicker`,component:f,tags:[`autodocs`],args:{initial:`07:30`}},m={},h={args:{initial:``}},g={play:async({canvasElement:e})=>{let t=d(e);await u.click(d(t.getByRole(`group`,{name:`Hora`})).getByRole(`button`,{name:`09`})),await u.click(d(t.getByRole(`group`,{name:`Minutos`})).getByRole(`button`,{name:`35`})),await u.click(t.getByRole(`button`,{name:`Aplicar hora`})),await l(t.getByRole(`status`)).toHaveTextContent(`09:35`)}},_=[`Default`,`Empty`,`PickHour`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ args: { initial: '' } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(
            within(canvas.getByRole('group', { name: 'Hora' })).getByRole('button', { name: '09' }),
        );

        await userEvent.click(
            within(canvas.getByRole('group', { name: 'Minutos' })).getByRole('button', {
                name: '35',
            }),
        );

        await userEvent.click(canvas.getByRole('button', { name: 'Aplicar hora' }));
        await expect(canvas.getByRole('status')).toHaveTextContent('09:35');
    },
}`,...g.parameters?.docs?.source}}}})))()}v();export{m as Default,h as Empty,g as PickHour,_ as __namedExportsOrder,p as default};