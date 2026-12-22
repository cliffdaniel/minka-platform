/** Texto sin tildes y en minúsculas, para que «camana» encuentre «Camaná». */
export const normalizeText = (text: string) =>
    text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

/** ¿Alguno de los campos contiene la búsqueda? Una búsqueda vacía coincide con todo. */
export const matchesQuery = (query: string, ...fields: (string | null | undefined)[]) => {
    const wanted = normalizeText(query);
    return (
        !wanted ||
        fields.some((field) => Boolean(field) && normalizeText(field as string).includes(wanted))
    );
};
