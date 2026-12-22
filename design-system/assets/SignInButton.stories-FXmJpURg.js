import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./jsx-runtime-mpJRzLmx.js";import{t as o}from"./Icon-DxzxxILM.js";import{t as s}from"./Icon-CD_een2U.js";import{n as c,t as l}from"./SignInButton-BE5ymgx4.js";var u,d,f,p,m,h,g;function _(){return(_=e((()=>{i(),u=a(),s(),t(),c(),r(),{expect:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Atoms/SignInButton`,component:l,tags:[`autodocs`],args:{label:`Celular`,accessibleLabel:`Continuar con tu celular`,icon:(0,u.jsx)(o,{name:`smartphone`,size:20}),href:n.login({phone:!0})},decorators:[e=>(0,u.jsx)(`div`,{style:{width:132},children:(0,u.jsx)(e,{})})]},m={play:async({canvasElement:e})=>{let t=f(e).getByRole(`link`,{name:`Continuar con tu celular`});await d(t).toHaveAttribute(`href`,`/login?celular=1`),await d(t).toHaveTextContent(`Celular`)}},h={args:{href:void 0},play:async({canvasElement:e})=>{await d(f(e).getByRole(`button`,{name:`Continuar con tu celular`})).toBeVisible()}},g=[`AsLink`,`AsButton`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const link = within(canvasElement).getByRole('link', { name: 'Continuar con tu celular' });

        await expect(link).toHaveAttribute('href', '/login?celular=1');
        await expect(link).toHaveTextContent('Celular');
    },
}`,...m.parameters?.docs?.source},description:{story:`One way to sign in: the icon on top and a short name below, in an even grid.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: { href: undefined },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('button', { name: 'Continuar con tu celular' }),
        ).toBeVisible();
    },
}`,...h.parameters?.docs?.source},description:{story:"Without `href` it is a button.",...h.parameters?.docs?.description}}}})))()}_();export{h as AsButton,m as AsLink,g as __namedExportsOrder,p as default};