import{n as e,r as t}from"./rolldown-runtime-ltQkTZr0.js";import{n,t as r}from"./runtime-B1GINMZG.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{n as a,t as o}from"./StoryDecorators-DG6jom4d.js";import{n as s,t as c}from"./Wiku-hngI2qic.js";var l=t({Celebrate:()=>_,Decorative:()=>y,Idle:()=>m,Jump:()=>g,ReducedMotion:()=>b,Run:()=>h,Sizes:()=>x,Wave:()=>v,__namedExportsOrder:()=>S,default:()=>p}),u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{r(),u=i(),o(),s(),n(),{expect:d}=__STORYBOOK_MODULE_TEST__,f=e=>e.querySelector(`svg.wiku`),p={title:`Foundations/Mascot/Wiku`,component:c,tags:[`!autodocs`],parameters:{layout:`centered`},args:{animation:`idle`,size:240,decorative:!1,interactive:!0,still:!1},argTypes:{animation:{control:`inline-radio`,options:[`idle`,`run`,`jump`,`celebrate`,`wave`]}}},m={play:async({canvasElement:e})=>{let t=f(e);await d(t).toHaveAttribute(`role`,`img`),await d(t).toHaveAttribute(`aria-label`,`Wiku`),await d(t).toHaveAttribute(`data-loop`,`idle`)}},h={args:{animation:`run`},play:async({canvasElement:e})=>{await d(f(e)).toHaveAttribute(`data-pose`,`run`),await d(f(e)).toHaveAttribute(`data-loop`,`run`)}},g={args:{animation:`jump`}},_={args:{animation:`celebrate`},play:async({canvasElement:e})=>{await d(f(e)).toHaveAttribute(`data-pose`,`summit`)}},v={args:{animation:`wave`},play:async({canvasElement:e})=>{await d(e.querySelector(`svg.wiku .wiku-wave-arm`)).not.toBeNull()}},y={args:{decorative:!0},play:async({canvasElement:e})=>{await d(f(e)).toHaveAttribute(`aria-hidden`,`true`),await d(f(e)).not.toHaveAttribute(`role`)}},b={args:{animation:`run`},decorators:[a],play:async({canvasElement:e})=>{await d(f(e)).toHaveAttribute(`data-still`,`true`)}},x={render:e=>(0,u.jsx)(`div`,{className:`flex flex-wrap items-end gap-8`,children:[72,160,360].map(t=>(0,u.jsx)(c,{...e,size:t,decorative:!0},t))})},S=[`Idle`,`Run`,`Jump`,`Celebrate`,`Wave`,`Decorative`,`ReducedMotion`,`Sizes`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const wiku = wikuIn(canvasElement);

        await expect(wiku).toHaveAttribute('role', 'img');
        await expect(wiku).toHaveAttribute('aria-label', 'Wiku');
        await expect(wiku).toHaveAttribute('data-loop', 'idle');
    },
}`,...m.parameters?.docs?.source},description:{story:`Idle: he breathes, nods, blinks and the light runs across his glasses. On a desktop he follows
the pointer with his head; hover or tap him and he jumps.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: { animation: 'run' },
    play: async ({ canvasElement }) => {
        await expect(wikuIn(canvasElement)).toHaveAttribute('data-pose', 'run');
        await expect(wikuIn(canvasElement)).toHaveAttribute('data-loop', 'run');
    },
}`,...h.parameters?.docs?.source},description:{story:`Run: the stride, the bobbing body, the headband's tail and the speed lines, in a loop.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: { animation: 'jump' },
}`,...g.parameters?.docs?.source},description:{story:`Jump: a crouch, a hop and a springy landing, once; then back to idle.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: { animation: 'celebrate' },
    play: async ({ canvasElement }) => {
        await expect(wikuIn(canvasElement)).toHaveAttribute('data-pose', 'summit');
    },
}`,..._.parameters?.docs?.source},description:{story:`Celebrate: the summit pose, a hop, the fist pumped up and a wink, once.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    args: { animation: 'wave' },
    play: async ({ canvasElement }) => {
        await expect(canvasElement.querySelector('svg.wiku .wiku-wave-arm')).not.toBeNull();
    },
}`,...v.parameters?.docs?.source},description:{story:`Wave: the arm swings up from the crossed arms and waves hello, once.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    args: { decorative: true },
    play: async ({ canvasElement }) => {
        await expect(wikuIn(canvasElement)).toHaveAttribute('aria-hidden', 'true');
        await expect(wikuIn(canvasElement)).not.toHaveAttribute('role');
    },
}`,...y.parameters?.docs?.source},description:{story:`Next to text that already says everything: hidden from screen readers.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    args: { animation: 'run' },
    decorators: [reducedMotionDecorator],
    play: async ({ canvasElement }) => {
        await expect(wikuIn(canvasElement)).toHaveAttribute('data-still', 'true');
    },
}`,...b.parameters?.docs?.source},description:{story:`With «reduce motion» on: the same drawing, still, with no loops and no jumps.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
    render: (args) => (
        <div className="flex flex-wrap items-end gap-8">
            {[72, 160, 360].map((size) => (
                <Wiku key={size} {...args} size={size} decorative />
            ))}
        </div>
    ),
}`,...x.parameters?.docs?.source},description:{story:"Every size keeps the drawing's proportions (340 × 460); `size` is the height.",...x.parameters?.docs?.description}}}})))()}export{C as i,x as n,l as r,m as t};