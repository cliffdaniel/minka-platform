import{n as e,r as t}from"./rolldown-runtime-ltQkTZr0.js";import{a as n,i as r}from"./iframe-DAaGlq5u.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{i as a,n as o,o as s,r as c,s as l,t as u}from"./Logo-DR598Wzo.js";var d;function f(){return(f=e((()=>{r(),d={brand:n.color.green,canvas:n.color.cream,surface:n.color.paper,ink:n.color.ink,muted:n.color.muted,surfaceSubtle:n.color.surfaceSubtle,border:n.color.sand,lime:n.color.lime}})))()}var p;function m(){return(m=e((()=>{l(),f(),p={background:d.lime,color:d.ink,radius:s}})))()}var h=t({AppIcon:()=>E,ClearSpace:()=>D,Full:()=>x,Large:()=>C,Mark:()=>S,MinimumSizes:()=>O,OnBrand:()=>T,OnDark:()=>w,__namedExportsOrder:()=>k,default:()=>_}),g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{g=i(),c(),m(),o(),_={parameters:{docs:{description:{component:"The stories of `Logo` and `BrandMark`, under the Logo page (`foundations/Logo.mdx`), which\nreplaces their autodocs page."}}},title:`Foundations/Logo`,component:u,tags:[`!autodocs`],argTypes:{variant:{control:`inline-radio`,options:[`full`,`mark`]},surface:{control:`inline-radio`,options:[`light`,`dark`,`brand`]},size:{control:{type:`number`,min:16,max:96,step:4}}}},v={light:`var(--runkay-color-cream)`,dark:`var(--runkay-color-ink)`,brand:`var(--runkay-color-green)`},y=e=>[t=>(0,g.jsx)(`div`,{style:{display:`inline-flex`,padding:`var(--runkay-space-6)`,borderRadius:`var(--runkay-radius-24)`,background:v[e]},children:(0,g.jsx)(t,{})})],b=.25,x={},S={args:{variant:`mark`}},C={args:{size:56}},w={args:{surface:`dark`,size:40},decorators:y(`dark`)},T={args:{surface:`brand`,size:40},decorators:y(`brand`)},E={render:()=>(0,g.jsx)(`div`,{style:{display:`flex`,alignItems:`end`,gap:`var(--runkay-space-4)`},children:[32,64,128].map(e=>(0,g.jsx)(a,{size:e,paint:p},e))})},D={args:{size:48},render:({size:e=48,...t})=>(0,g.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--runkay-space-8)`},children:[`full`,`mark`].map(n=>(0,g.jsx)(`span`,{style:{display:`inline-flex`,padding:e*b,outline:`var(--runkay-border-hairline) dashed var(--runkay-color-green)`,background:`var(--runkay-color-brand-soft)`},children:(0,g.jsx)(u,{...t,size:e,variant:n})},n))})},O={render:()=>(0,g.jsxs)(`div`,{style:{display:`flex`,alignItems:`end`,gap:`var(--runkay-space-8)`},children:[(0,g.jsx)(u,{variant:`mark`,size:16}),(0,g.jsx)(u,{size:24})]})},k=[`Full`,`Mark`,`Large`,`OnDark`,`OnBrand`,`AppIcon`,`ClearSpace`,`MinimumSizes`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ args: { variant: 'mark' } }`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{ args: { size: 56 } }`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ args: { surface: 'dark', size: 40 }, decorators: onSurface('dark') }`,...w.parameters?.docs?.source},description:{story:`Cream R and wordmark on the ink background.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
    args: { surface: 'brand', size: 40 },
    decorators: onSurface('brand'),
}`,...T.parameters?.docs?.source},description:{story:`Lime R and cream wordmark on the brand green.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div style={{ display: 'flex', alignItems: 'end', gap: 'var(--runkay-space-4)' }}>
            {[32, 64, 128].map((size) => (
                <BrandMark key={size} size={size} paint={brandIconPaint} />
            ))}
        </div>
    ),
}`,...E.parameters?.docs?.source},description:{story:`The app icon as the favicon, PWA and launcher icons draw it: ink R on a lime tile.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
    args: { size: 48 },
    render: ({ size = 48, ...args }) => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--runkay-space-8)' }}>
            {(['full', 'mark'] as const).map((variant) => (
                <span
                    key={variant}
                    style={{
                        display: 'inline-flex',
                        padding: size * CLEAR_SPACE,
                        outline: 'var(--runkay-border-hairline) dashed var(--runkay-color-green)',
                        background: 'var(--runkay-color-brand-soft)',
                    }}
                >
                    <Logo {...args} size={size} variant={variant} />
                </span>
            ))}
        </div>
    ),
}`,...D.parameters?.docs?.source},description:{story:`The clear space (dashed): a quarter of the mark's side free on every side; nothing enters it.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div style={{ display: 'flex', alignItems: 'end', gap: 'var(--runkay-space-8)' }}>
            <Logo variant="mark" size={16} />
            <Logo size={24} />
        </div>
    ),
}`,...O.parameters?.docs?.source},description:{story:`The smallest sizes: 16 for the mark alone (the favicon), 24 with the wordmark.`,...O.parameters?.docs?.description}}}})))()}export{O as a,A as c,h as i,D as n,T as o,x as r,w as s,E as t};