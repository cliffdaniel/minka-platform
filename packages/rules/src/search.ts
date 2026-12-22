/** Text without accents and in lowercase, so «camana» finds «Camaná». */
export const normalizeText = (text: string): string =>
    text.normalize('NFD').replaceAll(/[̀-ͯ]/g, '').toLowerCase().trim();

/** Does any of the fields contain the query? An empty query matches everything. */
export const matchesQuery = (query: string, ...fields: (string | null | undefined)[]): boolean => {
    const wanted = normalizeText(query);

    return (
        !wanted ||
        fields.some((field) => typeof field === 'string' && normalizeText(field).includes(wanted))
    );
};
