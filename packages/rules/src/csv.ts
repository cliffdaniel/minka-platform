/**
 * Reading the CSV files the organizer uploads (results, bibs): `,` or `;` as separator (the one
 * Excel uses in Spanish), double quotes, and headers read without accents, capitals or spaces.
 */

/** The header as a key: «Posición categoría» → `posicioncategoria`. */
export const csvHeaderKey = (cell: string): string =>
    cell
        .normalize('NFD')
        .replaceAll(/\p{M}/gu, '')
        .toLowerCase()
        .replaceAll(/[^a-z]/g, '');

/** `;` if the header row has more semicolons than commas. */
export const csvSeparator = (header: string): ';' | ',' =>
    (header.match(/;/g)?.length ?? 0) > (header.match(/,/g)?.length ?? 0) ? ';' : ',';

/** One CSV line, with double quotes. */
export const splitCsvLine = (line: string, separator: string): string[] => {
    const cells: string[] = [];
    let current = '';
    let quoted = false;

    for (let index = 0; index < line.length; index += 1) {
        const char = line[index];

        if (quoted && char === '"' && line[index + 1] === '"') {
            current += '"';
            index += 1;
        } else if (char === '"') {
            quoted = !quoted;
        } else if (char === separator && !quoted) {
            cells.push(current.trim());
            current = '';
        } else {
            current += char;
        }
    }

    cells.push(current.trim());

    return cells;
};
