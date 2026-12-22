import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./disciplines-EbUrTzP7.js";import{a as o,n as s,o as c,t as l}from"./Photo-ZSObJeZw.js";var u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),u=r(),s(),i(),c(),t(),{expect:d,within:f}=__STORYBOOK_MODULE_TEST__,p={position:`relative`,height:160,borderRadius:22,overflow:`hidden`},m={title:`Molecules/EventCover`,component:o,args:{discipline:`running`},parameters:{docs:{description:{component:`Design System v1: landscape covers (Andes, sea and dunes) in SVG, tinted only with tokens, one
variant per discipline. No people or cartoon figures.`}},layout:`padded`}},h=e=>(0,u.jsx)(`div`,{style:{...p,maxWidth:400},children:(0,u.jsx)(e,{})}),g=e=>(0,u.jsx)(`div`,{style:{...p,height:320,maxWidth:720},children:(0,u.jsx)(e,{})}),_={decorators:[h],play:async({canvasElement:e})=>{await d(e.querySelector(`.site-cover`)).toHaveAttribute(`aria-hidden`,`true`)}},v={decorators:[()=>(0,u.jsx)(`ul`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(14rem, 1fr))`,gap:16,margin:0,padding:0,listStyle:`none`},children:Object.keys(a).map(e=>(0,u.jsxs)(`li`,{children:[(0,u.jsx)(`div`,{style:p,children:(0,u.jsx)(o,{discipline:e})}),(0,u.jsx)(`p`,{style:{margin:`var(--runkay-space-2) 0 0`,fontWeight:600},children:a[e]})]},e))})],play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.site-cover`)].map(e=>e.getAttribute(`data-scene`));await d(new Set(t)).toEqual(new Set([`andes`,`mar`,`dunas`]))}},y={args:{palette:`andes`,route:!0},decorators:[g]},b={decorators:[h],render:()=>(0,u.jsx)(l,{src:`https://example.com/foto.jpg`,alt:`Largada de la maratón`,credit:`Foto: sin permiso`,discipline:`swimming`}),play:async({canvasElement:e})=>{await d(f(e).queryByRole(`img`)).toBeNull(),await d(e.querySelector(`.site-cover`)).toHaveAttribute(`data-scene`,`mar`)}},x=[`Default`,`AllDisciplines`,`HeroWithRoute`,`PhotoFallback`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    decorators: [cardFrame],
    play: async ({ canvasElement }) => {
        // It is decorative: screen readers do not see it.
        await expect(canvasElement.querySelector('.site-cover')).toHaveAttribute(
            'aria-hidden',
            'true',
        );
    },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    decorators: [
        (): ReactElement => (
            <ul
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(14rem, 1fr))',
                    gap: 16,
                    margin: 0,
                    padding: 0,
                    listStyle: 'none',
                }}
            >
                {(Object.keys(disciplines) as Discipline[]).map((discipline) => (
                    <li key={discipline}>
                        <div style={frame}>
                            <EventCover discipline={discipline} />
                        </div>
                        <p style={{ margin: 'var(--runkay-space-2) 0 0', fontWeight: 600 }}>
                            {disciplines[discipline]}
                        </p>
                    </li>
                ))}
            </ul>
        ),
    ],
    play: async ({ canvasElement }) => {
        const scenes = [...canvasElement.querySelectorAll('.site-cover')].map((cover) =>
            cover.getAttribute('data-scene'),
        );

        await expect(new Set(scenes)).toEqual(new Set(['andes', 'mar', 'dunas']));
    },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    args: { palette: 'andes', route: true },
    decorators: [heroFrame],
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    decorators: [cardFrame],
    render: () => (
        <Photo
            src="https://example.com/foto.jpg"
            alt="Largada de la maratón"
            credit="Foto: sin permiso"
            discipline="swimming"
        />
    ),
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).queryByRole('img')).toBeNull();

        await expect(canvasElement.querySelector('.site-cover')).toHaveAttribute(
            'data-scene',
            'mar',
        );
    },
}`,...b.parameters?.docs?.source},description:{story:"`Photo` without an allowed path (or without a credit) shows the landscape instead.",...b.parameters?.docs?.description}}}})))()}S();export{v as AllDisciplines,_ as Default,y as HeroWithRoute,b as PhotoFallback,x as __namedExportsOrder,m as default};