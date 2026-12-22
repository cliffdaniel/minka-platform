import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{n as r,t as i}from"./Breadcrumbs-Of46UoJf.js";var a,o,s,c,l,u,d;function f(){return(f=e((()=>{n(),r(),t(),{expect:a,within:o}=__STORYBOOK_MODULE_TEST__,s={title:`Molecules/Breadcrumbs`,component:i,tags:[`autodocs`],args:{items:[{label:`Inicio`,href:`#`},{label:`Eventos`,href:`#`},{label:`Backyard del Misti`}]}},c={},l={args:{items:[{label:`Inicio`,href:`#`},{label:`Eventos`}]},play:async({canvasElement:e})=>{await a(e.querySelector(`nav`)).toBeNull()}},u={play:async({canvasElement:e})=>{await a(o(e).getByText(`Backyard del Misti`).closest(`[aria-current]`)).toHaveAttribute(`aria-current`,`page`)}},d=[`Default`,`TwoLevelsDrawsNothing`,`MarksCurrent`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    args: { items: [{ label: 'Inicio', href: '#' }, { label: 'Eventos' }] },
    play: async ({ canvasElement }) => {
        await expect(canvasElement.querySelector('nav')).toBeNull();
    },
}`,...l.parameters?.docs?.source},description:{story:`«Inicio › Eventos» only repeats the page title below it: with two steps nothing is drawn.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText('Backyard del Misti').closest('[aria-current]'),
        ).toHaveAttribute('aria-current', 'page');
    },
}`,...u.parameters?.docs?.source}}}})))()}f();export{c as Default,u as MarksCurrent,l as TwoLevelsDrawsNothing,d as __namedExportsOrder,s as default};