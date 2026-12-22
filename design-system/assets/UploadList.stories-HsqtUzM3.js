import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{t as i}from"./Button-CLDUPR7k.js";import{t as a}from"./Button-Wgnj0NJk.js";import{n as o,t as s}from"./UploadList-DSvtq5ZL.js";var c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),c=r(),a(),o(),t(),{expect:l,fn:u,userEvent:d,within:f}=__STORYBOOK_MODULE_TEST__,p=[{id:`1`,name:`IMG_4811.jpg`,detail:`6,1 MB`,status:`error`,error:`Se cortó la conexión. Reintenta.`},{id:`2`,name:`IMG_4812.gif`,detail:`1,2 MB`,status:`error`,error:`Solo se aceptan fotos JPEG, PNG o WebP.`,retryable:!1},{id:`3`,name:`IMG_4813.jpg`,detail:`5,8 MB`,status:`uploading`,progress:64},{id:`4`,name:`IMG_4814.jpg`,detail:`7,0 MB`,status:`uploading`,progress:12},{id:`5`,name:`IMG_4815_con_un_nombre_de_archivo_muy_largo_desde_la_camara.jpg`,detail:`6,4 MB`,status:`queued`},{id:`6`,name:`IMG_4816.jpg`,detail:`6,2 MB`,status:`done`,progress:100}],m={title:`Molecules/UploadList`,component:s,tags:[`autodocs`],decorators:[e=>(0,c.jsx)(`div`,{style:{maxWidth:560},children:(0,c.jsx)(e,{})})],args:{label:`Archivos en subida`,items:p,total:40,onRetry:u(),onRemove:u()}},h={play:async({canvasElement:e,args:t})=>{let n=f(e);await l(n.getByRole(`status`)).toHaveTextContent(`1 de 40 subidas · 2 con error`),await l(n.queryByRole(`button`,{name:`Reintentar IMG_4812.gif`})).not.toBeInTheDocument(),await d.click(n.getByRole(`button`,{name:`Reintentar IMG_4811.jpg`})),await l(t.onRetry).toHaveBeenCalledWith(`1`)}},g={args:{actions:(0,c.jsx)(i,{label:`Reintentar 1`,size:`sm`,variant:`outline`})}},_={args:{items:p.slice(0,3),total:2e3,counts:{done:1500,error:2}},play:async({canvasElement:e})=>{await l(f(e).getByRole(`status`)).toHaveTextContent(`1500 de 2000 subidas · 2 con error`)}},v={args:{items:p.map(e=>({...e,status:`done`,error:void 0})),total:void 0}},y=[`Default`,`WithActions`,`PartialList`,`AllDone`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByRole('status')).toHaveTextContent('1 de 40 subidas · 2 con error');

        await expect(
            canvas.queryByRole('button', { name: 'Reintentar IMG_4812.gif' }),
        ).not.toBeInTheDocument();

        await userEvent.click(canvas.getByRole('button', { name: 'Reintentar IMG_4811.jpg' }));
        await expect(args.onRetry).toHaveBeenCalledWith('1');
    },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: { actions: <Button label="Reintentar 1" size="sm" variant="outline" /> },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: { items: items.slice(0, 3), total: 2000, counts: { done: 1500, error: 2 } },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByRole('status')).toHaveTextContent(
            '1500 de 2000 subidas · 2 con error',
        );
    },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    args: {
        items: items.map((item) => ({ ...item, status: 'done' as const, error: undefined })),
        total: undefined,
    },
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as AllDone,h as Default,_ as PartialList,g as WithActions,y as __namedExportsOrder,m as default};