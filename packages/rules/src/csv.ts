/**
 * Lectura de los CSV que sube el organizador (resultados, dorsales): separador `,` o `;` (el de
 * Excel en español), comillas dobles y encabezados sin tildes, mayúsculas ni espacios.
 */

/** El encabezado como clave: «Posición categoría» → `posicioncategoria`. */
export const csvHeaderKey = (cell: string): string =>
    cell
        .normalize('NFD')
        .replaceAll(/\p{M}/gu, '')
        .toLowerCase()
        .replaceAll(/[^a-z]/g, '');

/** `;` si la fila de encabezados tiene más puntos y comas que comas. */
export const csvSeparator = (header: string): ';' | ',' =>
    (header.match(/;/g)?.length ?? 0) > (header.match(/,/g)?.length ?? 0) ? ';' : ',';

/** Una línea de CSV con comillas dobles. */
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
