import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./disciplines-EbUrTzP7.js";import{n as o,t as s}from"./DisciplineBadge-B61pMW4i.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),c=r(),i(),o(),t(),{expect:l}=__STORYBOOK_MODULE_TEST__,u={title:`Atoms/DisciplineBadge`,component:s,tags:[`autodocs`],args:{discipline:`running`}},d={args:{discipline:`running`}},f={render:()=>(0,c.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:Object.keys(a).map(e=>(0,c.jsx)(s,{discipline:e},e))})},p={args:{discipline:`trail`},play:async({canvasElement:e})=>{let t=e.querySelector(`.ds-badge`);if(!t)throw Error(`The badge (.ds-badge) did not render`);let n=t.querySelector(`svg`);await l(getComputedStyle(n).color).not.toBe(getComputedStyle(t).backgroundColor)}},m=[`Running`,`All`,`IconIsVisible`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{ args: { discipline: 'running' } }`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex flex-wrap gap-2">
            {(Object.keys(disciplines) as Discipline[]).map((discipline) => (
                <DisciplineBadge key={discipline} discipline={discipline} />
            ))}
        </div>
    ),
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    args: { discipline: 'trail' },
    play: async ({ canvasElement }) => {
        // The icon cannot have the same color as the badge's background.
        const badge = canvasElement.querySelector('.ds-badge');

        if (!badge) {
            throw new Error('The badge (.ds-badge) did not render');
        }

        const icon = badge.querySelector('svg') as SVGElement;

        await expect(getComputedStyle(icon).color).not.toBe(
            getComputedStyle(badge).backgroundColor,
        );
    },
}`,...p.parameters?.docs?.source}}}})))()}h();export{f as All,p as IconIsVisible,d as Running,m as __namedExportsOrder,u as default};