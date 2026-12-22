/** The lowercase words of one name: `EventoCard.tsx` → `evento`, `card`, `tsx`. */
export const nameWords = (name: string): string[] =>
    name
        .replaceAll(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replaceAll(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
        .split(/[^A-Za-z0-9]+/)
        .filter((word) => word !== '')
        .map((word) => word.toLowerCase());

/**
 * The problems of one repository path: a part with an accent or with a Spanish word (owner,
 * 2026-12-22: everything in the repository is in English; only what users read stays in Spanish).
 * The words are whole words, matched against the parts of a name split on separators and camelCase,
 * so English words that contain them (`icon`, `contact`) pass.
 */
export const spanishNameProblems = (path: string, spanishWords: ReadonlySet<string>): string[] =>
    path.split('/').flatMap((part) => {
        if (/[^\u0020-\u007E]/.test(part)) {
            return [`${path}: «${part}» has a non-ASCII character`];
        }

        const words = nameWords(part).filter((word) => spanishWords.has(word));

        return words.length > 0
            ? [`${path}: «${part}» has Spanish words (${words.join(', ')})`]
            : [];
    });
