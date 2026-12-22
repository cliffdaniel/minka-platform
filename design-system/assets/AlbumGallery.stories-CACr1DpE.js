import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B1GINMZG.js";import{r}from"./dist-C6EDL9hm.js";import{a as i,c as a,f as o,s}from"./photos-Cmkqcp3B.js";import{n as c,t as l}from"./AlbumGallery-CyvLpfgx.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{n(),u=r(),a(),c(),t(),{expect:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Product/AlbumGallery`,component:l,tags:[`autodocs`],parameters:{layout:`fullscreen`,nextjs:{appDirectory:!0}},args:{album:i(),initial:{items:s,total:s.length},bib:null,photoUrl:()=>o}},h={play:async({canvasElement:e})=>{let t=p(e);await f.click(t.getByRole(`checkbox`,{name:`Elegir la foto 1`})),await f.click(t.getByRole(`checkbox`,{name:`Elegir la foto 2`})),await d(t.getByRole(`region`,{name:`Tu selección`})).toHaveTextContent(`2 fotos · S/ 30.00`),await f.click(t.getByRole(`button`,{name:`Comprar`})),await d(await t.findByRole(`button`,{name:`Hacer pedido de S/ 30.00`})).toBeInTheDocument()}},g={args:{initial:{items:s,total:24}},play:async({canvasElement:e})=>{await d(p(e).getByRole(`button`,{name:`Cargar más fotos`})).toBeInTheDocument()}},_={args:{bib:`1234`,initial:{items:s.slice(0,4),total:4}},play:async({canvasElement:e})=>{let t=p(e);await d(t.getByText(/Todas tus fotos del dorsal 1234 \(4 fotos\) por S\/ 40.00/)).toBeInTheDocument(),await f.click(t.getByRole(`button`,{name:`Comprar el paquete`})),await d(await t.findByRole(`button`,{name:`Hacer pedido de S/ 40.00`})).toBeInTheDocument()}},v={args:{bib:`999`,initial:{items:[],total:0}}},y={play:async({canvasElement:e})=>{let t=p(e);await f.click(t.getByRole(`button`,{name:`Ver la foto 3 en grande`})),await d(await t.findByRole(`button`,{name:`Elegir esta foto`})).toBeInTheDocument()}},b={args:{initial:{items:s.slice(0,3),total:3},match:{token:`firma-de-demostracion`,expiresAt:`2027-03-15T14:00:00.000Z`,onReset:()=>void 0}},play:async({canvasElement:e})=>{let t=p(e);await d(t.getByText(`Encontramos 3 fotos con tu selfie.`)).toBeInTheDocument(),await d(t.queryByRole(`button`,{name:`Cargar más fotos`})).not.toBeInTheDocument(),await f.click(t.getByRole(`button`,{name:`Comprar el paquete`})),await d(await t.findByText(`Paquete de tu búsqueda por selfie · 3 fotos · S/ 40.00`)).toBeInTheDocument()}},x={args:{initial:{items:[],total:0},match:{token:null,expiresAt:`2027-03-15T14:00:00.000Z`,onReset:()=>void 0}}},S={play:async({canvasElement:e})=>{let t=p(e);await f.click(t.getByRole(`button`,{name:`Ver la foto 2 en grande`})),await f.click(await t.findByRole(`button`,{name:`Pedir que quiten esta foto`})),await f.type(await t.findByLabelText(`Tu correo`),`ana@example.test`),await f.type(t.getByLabelText(`Motivo`),`Soy yo y no quiero que se publique.`),await f.click(t.getByRole(`button`,{name:`Pedir que la quiten`})),await d(await t.findByText(`Pedido enviado`)).toBeInTheDocument()}},C={args:{album:i({forSale:!1})},play:async({canvasElement:e})=>{let t=p(e);await d(t.getByText(u.PHOTO_SALES_SOON)).toBeInTheDocument(),await d(t.queryByRole(`checkbox`,{name:`Elegir la foto 1`})).not.toBeInTheDocument(),await d(t.queryByText(/por foto/)).not.toBeInTheDocument()}},w=[`Default`,`MorePages`,`BibWithPackage`,`BibWithoutPhotos`,`Preview`,`SelfieMatch`,`SelfieWithoutResults`,`RemovalRequest`,`NotForSale`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('checkbox', { name: 'Elegir la foto 1' }));
        await userEvent.click(canvas.getByRole('checkbox', { name: 'Elegir la foto 2' }));

        await expect(canvas.getByRole('region', { name: 'Tu selección' })).toHaveTextContent(
            '2 fotos · S/ 30.00',
        );

        await userEvent.click(canvas.getByRole('button', { name: 'Comprar' }));

        await expect(
            await canvas.findByRole('button', { name: 'Hacer pedido de S/ 30.00' }),
        ).toBeInTheDocument();
    },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: { initial: { items: galleryPhotos, total: 24 } },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('button', { name: 'Cargar más fotos' }),
        ).toBeInTheDocument();
    },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: { bib: '1234', initial: { items: galleryPhotos.slice(0, 4), total: 4 } },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByText(/Todas tus fotos del dorsal 1234 \\(4 fotos\\) por S\\/ 40.00/),
        ).toBeInTheDocument();

        await userEvent.click(canvas.getByRole('button', { name: 'Comprar el paquete' }));

        await expect(
            await canvas.findByRole('button', { name: 'Hacer pedido de S/ 40.00' }),
        ).toBeInTheDocument();
    },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ args: { bib: '999', initial: { items: [], total: 0 } } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Ver la foto 3 en grande' }));

        await expect(
            await canvas.findByRole('button', { name: 'Elegir esta foto' }),
        ).toBeInTheDocument();
    },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    args: {
        initial: { items: galleryPhotos.slice(0, 3), total: 3 },
        match: {
            token: 'firma-de-demostracion',
            expiresAt: '2027-03-15T14:00:00.000Z',
            onReset: () => undefined,
        },
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText('Encontramos 3 fotos con tu selfie.')).toBeInTheDocument();

        await expect(
            canvas.queryByRole('button', { name: 'Cargar más fotos' }),
        ).not.toBeInTheDocument();

        await userEvent.click(canvas.getByRole('button', { name: 'Comprar el paquete' }));

        await expect(
            await canvas.findByText('Paquete de tu búsqueda por selfie · 3 fotos · S/ 40.00'),
        ).toBeInTheDocument();
    },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
    args: {
        initial: { items: [], total: 0 },
        match: { token: null, expiresAt: '2027-03-15T14:00:00.000Z', onReset: () => undefined },
    },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole('button', { name: 'Ver la foto 2 en grande' }));

        await userEvent.click(
            await canvas.findByRole('button', { name: 'Pedir que quiten esta foto' }),
        );

        await userEvent.type(await canvas.findByLabelText('Tu correo'), 'ana@example.test');

        await userEvent.type(
            canvas.getByLabelText('Motivo'),
            'Soy yo y no quiero que se publique.',
        );

        await userEvent.click(canvas.getByRole('button', { name: 'Pedir que la quiten' }));
        await expect(await canvas.findByText('Pedido enviado')).toBeInTheDocument();
    },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
    args: { album: galleryAlbum({ forSale: false }) },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText(PHOTO_SALES_SOON)).toBeInTheDocument();

        await expect(
            canvas.queryByRole('checkbox', { name: 'Elegir la foto 1' }),
        ).not.toBeInTheDocument();

        await expect(canvas.queryByText(/por foto/)).not.toBeInTheDocument();
    },
}`,...C.parameters?.docs?.source},description:{story:`The photographer has not registered their Yape yet: the photos show, but cannot be bought.`,...C.parameters?.docs?.description}}}})))()}T();export{_ as BibWithPackage,v as BibWithoutPhotos,h as Default,g as MorePages,C as NotForSale,y as Preview,S as RemovalRequest,b as SelfieMatch,x as SelfieWithoutResults,w as __namedExportsOrder,m as default};