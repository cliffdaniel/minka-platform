import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./react-Cdudld29.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{t as a}from"./Button-CLDUPR7k.js";import{t as o}from"./Button-Wgnj0NJk.js";import{n as s,t as c}from"./Dialog-Bm6IgVjM.js";var l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),l=i(),u=r(),o(),s(),t(),{expect:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m=({open:e,...t})=>{let[n,r]=(0,u.useState)(e);return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(a,{label:`Eliminar elemento`,variant:`danger`,size:`sm`,onClick:()=>{r(!0)}}),(0,l.jsx)(c,{...t,open:n,onClose:()=>{r(!1)},actions:(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(a,{label:`Cancelar`,variant:`ghost`,size:`sm`,onClick:()=>{r(!1)}}),(0,l.jsx)(a,{label:`Eliminar`,variant:`danger`,size:`sm`,onClick:()=>{r(!1)}})]})})]})},h={title:`Organisms/Dialog`,component:m,tags:[`autodocs`],parameters:{docs:{usage:{when:[`To confirm an action that cannot be undone, such as deleting or cancelling.`,`For a short task that must be finished or cancelled before going back to the page.`],whenNot:["For long forms or content: use a page or a `Drawer`.","To inform without asking anything: use `Alert` or `Toast`."],do:[`Write the title as the question or the task: «¿Eliminar el evento?».`,"Put the actions in `actions`, with the safe one first and the main one last.",`Name the main button after the action («Eliminar»), not «Sí».`],dont:[`Don’t open a dialog on page load.`,`Don’t stack a dialog on top of another one.`],accessibility:["It is a native modal `<dialog>`: focus moves inside, stays there and returns to the trigger when it closes.","Escape closes it and calls `onClose`.","The title names the dialog through `aria-labelledby`."]}}},args:{open:!1,title:`Eliminar elemento`,onClose:()=>void 0,children:`Se quitará de la lista. Esta acción no se puede deshacer.`}},g={},_={play:async({canvasElement:e})=>{let t=p(e);await f.click(t.getByRole(`button`,{name:`Eliminar elemento`}));let n=await t.findByRole(`dialog`,{name:`Eliminar elemento`});await d(n).toBeVisible(),await f.click(p(n).getByRole(`button`,{name:`Cancelar`})),await d(t.queryByRole(`dialog`)).toBeNull()}},v={play:async({canvasElement:e})=>{await f.click(p(e).getByRole(`button`,{name:`Eliminar elemento`}));let t=(await p(e).findByRole(`dialog`)).getBoundingClientRect();await d(Math.round(t.left+t.width/2)).toBe(Math.round(window.innerWidth/2)),await d(Math.abs(Math.round(t.top+t.height/2)-Math.round(window.innerHeight/2))).toBeLessThanOrEqual(1)}},y=[`Closed`,`OpenAndCancel`,`IsCentered`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Eliminar elemento' }));
        const dialog = await canvas.findByRole('dialog', { name: 'Eliminar elemento' });

        await expect(dialog).toBeVisible();
        await userEvent.click(within(dialog).getByRole('button', { name: 'Cancelar' }));
        await expect(canvas.queryByRole('dialog')).toBeNull();
    },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        await userEvent.click(
            within(canvasElement).getByRole('button', { name: 'Eliminar elemento' }),
        );

        const dialog = await within(canvasElement).findByRole('dialog');
        const box = dialog.getBoundingClientRect();

        await expect(Math.round(box.left + box.width / 2)).toBe(Math.round(window.innerWidth / 2));

        await expect(
            Math.abs(Math.round(box.top + box.height / 2) - Math.round(window.innerHeight / 2)),
        ).toBeLessThanOrEqual(1);
    },
}`,...v.parameters?.docs?.source}}}})))()}b();export{g as Closed,v as IsCentered,_ as OpenAndCancel,y as __namedExportsOrder,h as default};