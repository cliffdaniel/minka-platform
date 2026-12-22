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

/**
 * The key each word stands for, from the words of each key. Organizers upload files with Spanish
 * headers and values (`dorsal`, `documento`, `Damas`): those words are data that must match what
 * people type, so they are listed as strings under their English key, already as `csvHeaderKey`
 * leaves them. A `Map` also keeps a header such as `constructor` from reading the object's
 * prototype.
 */
export const keysByWord = <Key extends string>(
    wordsByKey: Readonly<Partial<Record<Key, readonly string[]>>>,
): ReadonlyMap<string, Key> =>
    new Map(
        (Object.entries(wordsByKey) as [Key, readonly string[]][]).flatMap(([key, words]) =>
            words.map((word): [string, Key] => [word, key]),
        ),
    );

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
