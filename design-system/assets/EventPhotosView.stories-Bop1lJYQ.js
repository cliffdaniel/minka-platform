import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{l as t,u as n}from"./iframe-DAaGlq5u.js";import{n as r,t as i}from"./runtime-B1GINMZG.js";import{t as a}from"./jsx-runtime-mpJRzLmx.js";import{r as o}from"./dist-C6EDL9hm.js";import{n as s,r as c}from"./public-query-DedLJX33.js";import{t as l}from"./Button-CLDUPR7k.js";import{t as u}from"./Image-CnIm1oKJ.js";import{t as d}from"./Input-Dw9XoIRX.js";import{t as f}from"./Button-Wgnj0NJk.js";import{t as p}from"./Alert-C0eSjBtX.js";import{t as m}from"./EmptyState-DyJtKaPr.js";import{t as h}from"./EmptyState-Ci7gMs23.js";import{t as g}from"./Image-CYAHf5Ir.js";import{t as _}from"./Card-CdZhT2yd.js";import{t as v}from"./Input-JClwF-Bv.js";import{t as y}from"./Alert-D4xV_WbG.js";import{n as b,t as x}from"./link-DbOSYULC.js";import"./public-pages-I2DsCjB-.js";import{a as S,c as C,f as w,o as T}from"./photos-Cmkqcp3B.js";import{d as E,f as D,i as O,o as k,t as A}from"./photo-format-DQgT2ejd.js";import{n as j,t as M}from"./SiteBreadcrumbs-Bxp1IOZc.js";import{t as N}from"./Card-DA7EHsb6.js";import"./photos-r_jQslmF.js";var P,F,I,L,R,z;function B(){return(B=e((()=>{P=a(),x(),F=o(),f(),g(),v(),y(),N(),h(),j(),k(),s(),t(),I=({event:e,albums:t,bib:n,bibError:r,typed:i,photoUrl:a=D})=>{let o=n?t.filter(e=>(e.matches??0)>0):t,s=o.reduce((e,t)=>e+(n?t.matches??0:t.photoCount),0);return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(L,{event:e,bib:n,bibError:r,typed:i}),(0,P.jsx)(`div`,{className:`pub-container pub-body`,children:(0,P.jsxs)(`section`,{className:`pub-section`,"aria-labelledby":`event-photos-albums`,children:[(0,P.jsx)(`h2`,{id:`event-photos-albums`,className:`pub-h2`,children:n?`Fotos del dorsal ${n}`:`Álbumes`}),!!n&&(0,P.jsx)(R,{bib:n,found:o,total:s}),t.length?(0,P.jsx)(`ul`,{className:`photographer-albums`,"aria-label":`Álbumes de ${e.title}`,children:(n&&o.length?o:t).map(t=>(0,P.jsx)(`li`,{children:(0,P.jsx)(z,{eventId:e.id,album:t,bib:n,photoUrl:a})},t.id))}):(0,P.jsx)(m,{icon:`image`,title:`Aún no hay fotos de este evento`,description:`Cuando un fotógrafo publique su álbum, aparecerá aquí.`})]})})]})},L=({event:e,bib:t,bibError:r,typed:i})=>(0,P.jsx)(`section`,{className:`pub-head`,"aria-labelledby":`event-photos-title`,children:(0,P.jsxs)(`div`,{className:`pub-container`,children:[(0,P.jsx)(M,{items:[{label:`Inicio`,href:n.home()},{label:e.title,href:n.event(e.id)},{label:`Fotos`}]}),(0,P.jsx)(`p`,{className:`pub-kicker`,children:`Fotos del evento`}),(0,P.jsx)(`h1`,{id:`event-photos-title`,className:`pub-h1`,children:e.title}),(0,P.jsx)(`p`,{className:`pub-meta`,children:[O(e.date),e.city].filter(Boolean).join(` · `)}),(0,P.jsxs)(`form`,{className:`gallery-search`,action:n.eventPhotos(e.id),method:`get`,role:`search`,"aria-label":`Buscar fotos por dorsal`,children:[(0,P.jsx)(d,{name:c.bib,label:`Tu número de dorsal`,inputMode:`numeric`,allow:`any`,autoComplete:`off`,maxLength:20,defaultValue:i??t??``,error:r,hint:`Busca las fotos en las que aparece tu dorsal.`}),(0,P.jsx)(l,{type:`submit`,label:`Buscar`,leadingIcon:`search`}),!!t&&(0,P.jsx)(l,{label:`Ver todas`,variant:`ghost`,href:n.eventPhotos(e.id),linkAs:b})]})]})}),R=({bib:e,found:t,total:n})=>t.length>0?(0,P.jsxs)(`p`,{className:`pub-meta`,children:[E(n),` en `,t.length===1?`1 álbum`:`${t.length} álbumes`,`.`]}):(0,P.jsx)(p,{tone:`info`,title:`Aún no hay fotos del dorsal ${e}`,children:`Los fotógrafos etiquetan los dorsales después de subir sus fotos. Vuelve más tarde o mira los álbumes completos.`}),z=({eventId:e,album:t,bib:r,photoUrl:i})=>(0,P.jsx)(b,{className:`gallery-album-link`,href:n.album(e,t.id,{bib:r&&t.matches?r:null}),children:(0,P.jsx)(_,{title:t.title??`Fotos de ${t.photographer.name}`,media:t.coverPhotoId?(0,P.jsx)(u,{src:i(t.coverPhotoId),alt:``,ratio:`4 / 3`,loading:`lazy`}):void 0,meta:`Por ${t.photographer.name}`,children:(0,P.jsxs)(`p`,{className:`pub-meta`,children:[r&&t.matches?`${E(t.matches)} de tu dorsal`:E(t.photoCount),` · `,t.forSale?A(t):F.PHOTO_SALES_SOON]})})})})))()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{i(),V=o(),C(),B(),r(),{expect:H,within:U}=__STORYBOOK_MODULE_TEST__,W={title:`Product/EventPhotosView`,component:I,tags:[`autodocs`],parameters:{layout:`fullscreen`,nextjs:{appDirectory:!0}},args:{event:{id:`evento-1`,title:`Maratón de los Andes`,date:`2027-03-10T12:00:00.000Z`,city:`Arequipa`},albums:T,bib:null,photoUrl:()=>w}},G={play:async({canvasElement:e})=>{let t=U(e);await H(t.getByRole(`heading`,{level:1,name:`Maratón de los Andes`})).toBeInTheDocument(),await H(t.getByLabelText(`Tu número de dorsal`)).toBeInTheDocument(),await H(t.getByText(`Por Lente Sur`)).toBeInTheDocument()}},K={args:{albums:[S({coverPhotoId:`g-1`})]}},q={args:{bib:`1234`,albums:[S({matches:6}),S({id:`a2`,matches:0,photographer:{id:`f2`,name:`Lente Sur`}})]},play:async({canvasElement:e})=>{let t=U(e);await H(t.getByRole(`heading`,{name:`Fotos del dorsal 1234`})).toBeInTheDocument(),await H(t.getByText(/6 fotos de tu dorsal/)).toBeInTheDocument(),await H(t.queryByText(`Por Lente Sur`)).not.toBeInTheDocument()}},J={args:{bib:`999`,albums:T.map(e=>({...e,matches:0}))},play:async({canvasElement:e})=>{await H(U(e).getByText(`Aún no hay fotos del dorsal 999`)).toBeInTheDocument()}},Y={args:{typed:`hola`,bibError:`Escribe un número de dorsal, por ejemplo 1234.`}},X={args:{albums:[]}},Z={args:{albums:[S({forSale:!1})]},play:async({canvasElement:e})=>{await H(U(e).getByText(new RegExp(V.PHOTO_SALES_SOON))).toBeInTheDocument()}},Q=[`Albums`,`WithCover`,`BibFound`,`BibNotFound`,`InvalidBib`,`NoAlbums`,`NotForSale`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByRole('heading', { level: 1, name: 'Maratón de los Andes' }),
        ).toBeInTheDocument();

        await expect(canvas.getByLabelText('Tu número de dorsal')).toBeInTheDocument();
        await expect(canvas.getByText('Por Lente Sur')).toBeInTheDocument();
    },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{ args: { albums: [galleryAlbum({ coverPhotoId: 'g-1' })] } }`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
    args: {
        bib: '1234',
        albums: [
            galleryAlbum({ matches: 6 }),
            galleryAlbum({ id: 'a2', matches: 0, photographer: { id: 'f2', name: 'Lente Sur' } }),
        ],
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvas.getByRole('heading', { name: 'Fotos del dorsal 1234' }),
        ).toBeInTheDocument();

        await expect(canvas.getByText(/6 fotos de tu dorsal/)).toBeInTheDocument();
        await expect(canvas.queryByText('Por Lente Sur')).not.toBeInTheDocument();
    },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
    args: { bib: '999', albums: galleryAlbums.map((album) => ({ ...album, matches: 0 })) },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText('Aún no hay fotos del dorsal 999'),
        ).toBeInTheDocument();
    },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
    args: { typed: 'hola', bibError: 'Escribe un número de dorsal, por ejemplo 1234.' },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{ args: { albums: [] } }`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    args: { albums: [galleryAlbum({ forSale: false })] },
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByText(new RegExp(PHOTO_SALES_SOON)),
        ).toBeInTheDocument();
    },
}`,...Z.parameters?.docs?.source},description:{story:`An album by a photographer without Yape: it shows, but its photos are not for sale yet.`,...Z.parameters?.docs?.description}}}})))()}$();export{G as Albums,q as BibFound,J as BibNotFound,Y as InvalidBib,X as NoAlbums,Z as NotForSale,K as WithCover,Q as __namedExportsOrder,W as default};