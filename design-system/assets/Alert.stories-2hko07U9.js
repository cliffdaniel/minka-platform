import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{t as i}from"./Button-CLDUPR7k.js";import{t as a}from"./Button-Wgnj0NJk.js";import{n as o,t as s}from"./Alert-C0eSjBtX.js";var c,l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),c=r(),a(),o(),t(),{expect:l,fn:u,userEvent:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Molecules/Alert`,component:s,tags:[`autodocs`],parameters:{docs:{usage:{when:[`To tell the user about the result of an action or a condition of the page: saved, few places left, a payment failed.`,`Inside the content, next to what it is about.`],whenNot:["For a passing confirmation that needs no action: use `Toast`.","For a notice about the whole site: use `Banner`.","To ask for a decision before going on: use `Dialog`."],do:[`Start with what happened in the title and add what to do in the text.`,"Pick the tone by meaning: `danger` failed, `warning` needs attention, `success` done, `info` context.","Offer the fix as an `action` when there is one («Reintentar»)."],dont:[`Don’t stack several alerts: combine them into one.`,"Don’t use `danger` for something that is not an error."],accessibility:['`danger` and `warning` use `role="alert"`, so screen readers read them at once; `info` and `success` use `role="status"`.',`Each tone has its own icon as well as its color.`,`The dismiss button has a visible focus ring and an accessible name.`]}}},args:{children:`Todas las horas se muestran en UTC−5.`}},m={args:{tone:`info`,title:`Horario de Perú`,children:`Todas las horas se muestran en UTC−5.`}},h={args:{tone:`success`,title:`Evento publicado`,children:`Ya aparece en el listado de eventos.`}},g={args:{tone:`warning`,title:`Pocos cupos`,children:`Quedan menos de 10 inscripciones.`}},_={args:{tone:`danger`,title:`No se pudo guardar`,children:`Revisa los datos e inténtalo de nuevo.`}},v={args:{tone:`danger`,title:`Sin conexión`,children:`No pudimos cargar los eventos.`,action:(0,c.jsx)(i,{label:`Reintentar`,size:`sm`,variant:`outline`})}},y={args:{onDismiss:u()},play:async({canvasElement:e,args:t})=>{await d.click(f(e).getByRole(`button`,{name:`Cerrar aviso`})),await l(t.onDismiss).toHaveBeenCalled()}},b=[`Info`,`Success`,`Warning`,`Danger`,`WithAction`,`Dismissible`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    args: {
        tone: 'info',
        title: 'Horario de Perú',
        children: 'Todas las horas se muestran en UTC−5.',
    },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: {
        tone: 'success',
        title: 'Evento publicado',
        children: 'Ya aparece en el listado de eventos.',
    },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: { tone: 'warning', title: 'Pocos cupos', children: 'Quedan menos de 10 inscripciones.' },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: {
        tone: 'danger',
        title: 'No se pudo guardar',
        children: 'Revisa los datos e inténtalo de nuevo.',
    },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    args: {
        tone: 'danger',
        title: 'Sin conexión',
        children: 'No pudimos cargar los eventos.',
        action: <Button label="Reintentar" size="sm" variant="outline" />,
    },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    args: { onDismiss: fn() },
    play: async ({ canvasElement, args }) => {
        await userEvent.click(within(canvasElement).getByRole('button', { name: 'Cerrar aviso' }));
        await expect(args.onDismiss).toHaveBeenCalled();
    },
}`,...y.parameters?.docs?.source}}}})))()}x();export{_ as Danger,y as Dismissible,m as Info,h as Success,g as Warning,v as WithAction,b as __namedExportsOrder,p as default};