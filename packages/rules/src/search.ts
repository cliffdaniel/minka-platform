/** Texto sin tildes y en minúsculas, para que «camana» encuentre «Camaná». */
export const normalizeText = (text: string): string =>
    text.normalize('NFD').replaceAll(/[̀-ͯ]/g, '').toLowerCase().trim();

/** ¿Alguno de los campos contiene la búsqueda? Una búsqueda vacía coincide con todo. */
export const matchesQuery = (query: string, ...fields: (string | null | undefined)[]): boolean => {
    const wanted = normalizeText(query);

    return (
        !wanted ||
        fields.some((field) => typeof field === 'string' && normalizeText(field).includes(wanted))
    );
};
