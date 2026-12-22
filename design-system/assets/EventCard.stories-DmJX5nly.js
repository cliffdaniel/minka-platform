import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{h as i,u as a}from"./demo-CiShVsz7.js";import{n as o,t as s}from"./EventCard-UsB9TNAL.js";var c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),c=r(),a(),o(),t(),{expect:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Organisms/EventCard`,component:s,tags:[`autodocs`],args:{event:i[0]},parameters:{docs:{description:{component:"Design System v1: event card for lists and grids. `EventCover` cover with the date and the\ndiscipline, name, city and time, distances and organizer. A single link: the title."}},layout:`padded`,nextjs:{appDirectory:!0}},decorators:[e=>(0,c.jsx)(`ul`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(17rem, 20rem))`,gap:`var(--runkay-space-6)`,margin:0,padding:`var(--runkay-space-6)`,background:`var(--runkay-color-canvas)`},children:(0,c.jsx)(e,{})})]},f={play:async({canvasElement:e})=>{let t=u(e),n=t.getAllByRole(`link`);await l(n).toHaveLength(1),await l(n[0]).toHaveAccessibleName(i[0].title),await l(n[0].getAttribute(`href`)).toMatch(/^\/eventos\/[^/?#]+$/),await l(t.getByRole(`list`,{name:`Distancias`})).toBeVisible(),await l(t.queryByText(/S\/|precio/i)).toBeNull()}},p={render:()=>(0,c.jsx)(c.Fragment,{children:i.slice(0,4).map(e=>(0,c.jsx)(s,{event:e},e.id))})},m={args:{event:{...i[1],organizer:void 0,modalities:[]}}},h=[`Default`,`Grid`,`WithoutOrganizer`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const links = canvas.getAllByRole('link');

        await expect(links).toHaveLength(1);
        await expect(links[0]).toHaveAccessibleName(publicEvents[0].title);
        await expect(links[0].getAttribute('href')).toMatch(/^\\/eventos\\/[^/?#]+$/);
        await expect(canvas.getByRole('list', { name: 'Distancias' })).toBeVisible();
        await expect(canvas.queryByText(/S\\/|precio/i)).toBeNull();
    },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    render: () => (
        <>
            {publicEvents.slice(0, 4).map((event) => (
                <EventCard key={event.id} event={event} />
            ))}
        </>
    ),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    args: { event: { ...publicEvents[1], organizer: undefined, modalities: [] } },
}`,...m.parameters?.docs?.source}}}})))()}g();export{f as Default,p as Grid,m as WithoutOrganizer,h as __namedExportsOrder,d as default};