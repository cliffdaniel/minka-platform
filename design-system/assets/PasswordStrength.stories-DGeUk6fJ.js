import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./react-Cdudld29.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{t as a}from"./PasswordInput-DDFGDbdE.js";import{t as o}from"./PasswordInput-B6jfMjPz.js";import{n as s,t as c}from"./PasswordStrength-BWYDgSZk.js";var l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),l=i(),u=r(),o(),s(),t(),{expect:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Molecules/PasswordStrength`,component:c,tags:[`autodocs`],args:{id:`password-strength`,value:``},decorators:[e=>(0,l.jsx)(`div`,{style:{maxWidth:420},children:(0,l.jsx)(e,{})})]},h={},g={args:{value:`abc`}},_={args:{value:`montaña1`}},v={args:{value:`subo-el-misti-2027`}},y=()=>{let[e,t]=(0,u.useState)(``);return(0,l.jsxs)(`div`,{children:[(0,l.jsx)(a,{label:`Contraseña`,fieldSize:`lg`,autoComplete:`new-password`,value:e,onChange:e=>{t(e.target.value)},"aria-describedby":`password-strength`}),(0,l.jsx)(c,{id:`password-strength`,value:e})]})},b={render:()=>(0,l.jsx)(y,{}),play:async({canvasElement:e})=>{let t=p(e);await f.type(t.getByLabelText(`Contraseña`,{selector:`input`}),`subo-el-misti`),await d(t.getByText(`Lista: tiene 12 caracteres o más.`)).toBeVisible(),await d(e.querySelector(`.runkay-strength`)).toHaveAttribute(`data-level`,`3`)}},x=[`Empty`,`TooShort`,`AlmostThere`,`Ready`,`UnderPasswordField`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { value: 'abc' } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ args: { value: 'montaña1' } }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ args: { value: 'subo-el-misti-2027' } }`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    render: () => <WithField />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(
            canvas.getByLabelText('Contraseña', { selector: 'input' }),
            'subo-el-misti',
        );

        await expect(canvas.getByText('Lista: tiene 12 caracteres o más.')).toBeVisible();

        await expect(canvasElement.querySelector('.runkay-strength')).toHaveAttribute(
            'data-level',
            '3',
        );
    },
}`,...b.parameters?.docs?.source},description:{story:`Below the new password: the hint changes while typing and the screen reader reads it.`,...b.parameters?.docs?.description}}}})))()}S();export{_ as AlmostThere,h as Empty,v as Ready,g as TooShort,b as UnderPasswordField,x as __namedExportsOrder,m as default};