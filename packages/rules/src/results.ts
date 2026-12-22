/**
 * Resultados (demo del deportista, fase 6): oficiales por CSV del organizador, vinculados por
 * dorsal o documento, y autodeclarados por el deportista con evidencia (siempre «no oficial»).
 * En listas públicas, los menores aparecen con iniciales.
 */
import { csvHeaderKey, csvSeparator, splitCsvLine } from './csv';
import { normalizeBib } from './photo-orders';

export type ResultSource = 'official' | 'self_reported';

export const resultSourceLabels: Record<ResultSource, string> = {
    official: 'Oficial',
    self_reported: 'No oficial',
};

export const RESULTS_CSV_MAX_ROWS = 5000;
/** Largo máximo del documento en una fila del CSV (la columna guarda 20). */
export const RESULTS_DOCUMENT_MAX_LENGTH = 20;
/** Límite en caracteres (≈ bytes para un CSV de texto común). */
export const RESULTS_CSV_MAX_BYTES = 1024 * 1024;
/** Largo máximo del club o equipo de una fila (la columna guarda 80). */
export const RESULTS_CLUB_MAX_LENGTH = 80;

/** The sex of an official result, for the «General Damas» and «General Varones» podiums. */
export type ResultSex = 'female' | 'male';

const RESULT_SEX: Record<string, ResultSex> = {
    f: 'female',
    femenino: 'female',
    female: 'female',
    mujer: 'female',
    dama: 'female',
    damas: 'female',
    m: 'male',
    masculino: 'male',
    male: 'male',
    hombre: 'male',
    varon: 'male',
    varones: 'male',
};

/** «F», «Femenino», «Damas» → `female`; «M», «Masculino», «Varones» → `male`; anything else → `null`. */
export const parseResultSex = (value: string | null | undefined): ResultSex | null =>
    RESULT_SEX[csvHeaderKey(value ?? '')] ?? null;

/** Tiempo escrito como `h:mm:ss` (hasta 99 h), `mm:ss` o con décimas (`1:02:03.4`); en milisegundos, o `null`. */
export const parseRaceTime = (value: string | null | undefined): number | null => {
    const text = (value ?? '').trim().replace(',', '.');
    const match = /^(?:(\d{1,2}):)?([0-5]?\d):([0-5]\d)(?:\.(\d{1,3}))?$/.exec(text);
    if (!match) return null;
    const [, hours = '0', minutes, seconds, fraction = ''] = match;
    const ms = Number(fraction.padEnd(3, '0'));
    const total = ((Number(hours) * 60 + Number(minutes)) * 60 + Number(seconds)) * 1000 + ms;
    return total > 0 ? total : null;
};

/** `1:02:03` o `42:10` (con décimas si las tiene). */
export const formatRaceTime = (ms: number): string => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const tenths = Math.floor((ms % 1000) / 100);
    const clock = hours
        ? `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
        : `${minutes}:${String(seconds).padStart(2, '0')}`;
    return tenths ? `${clock}.${tenths}` : clock;
};

/** Nombre de un menor en listas públicas: solo iniciales («Mateo Mendoza» → «M. M.»). */
export const publicInitials = (fullName: string) =>
    fullName
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => `${word.charAt(0).toLocaleUpperCase('es')}.`)
        .join(' ');

export interface ResultsCsvRow {
    line: number;
    bib: string | null;
    documentNumber: string | null;
    fullName: string | null;
    timeMs: number;
    overallPosition: number | null;
    categoryPosition: number | null;
    category: string | null;
    /** Club or team as the organizer published it, when the CSV has the column. */
    club: string | null;
    /** From the optional «sexo» column; `null` when it is missing or unreadable. */
    sex: ResultSex | null;
}

export interface ResultsCsvProblem {
    line: number;
    message: string;
}

const HEADERS: Record<string, keyof Omit<ResultsCsvRow, 'line' | 'timeMs'> | 'time'> = {
    dorsal: 'bib',
    bib: 'bib',
    documento: 'documentNumber',
    dni: 'documentNumber',
    document: 'documentNumber',
    nombre: 'fullName',
    name: 'fullName',
    tiempo: 'time',
    time: 'time',
    posicion: 'overallPosition',
    general: 'overallPosition',
    puesto: 'overallPosition',
    posicioncategoria: 'categoryPosition',
    puestocategoria: 'categoryPosition',
    categoria: 'category',
    category: 'category',
    club: 'club',
    equipo: 'club',
    team: 'club',
    sexo: 'sex',
    sex: 'sex',
    genero: 'sex',
    rama: 'sex',
};

const position = (value: string | undefined) => {
    const text = (value ?? '').trim();
    if (!text) return null;
    return /^\d{1,6}$/.test(text) && Number(text) > 0 ? Number(text) : undefined;
};

export const resultsMessages = {
    empty: 'El archivo no tiene filas de resultados.',
    header: 'La primera fila debe tener los encabezados: «dorsal» o «documento», «tiempo» y, si los tienes, «posicion», «posicion_categoria», «categoria», «nombre», «club» y «sexo» (F o M).',
    tooMany: `El archivo tiene más de ${RESULTS_CSV_MAX_ROWS} filas.`,
    tooBig: 'El archivo pesa más de 1 MB.',
    time: 'Escribe el tiempo como h:mm:ss o mm:ss.',
    who: 'Falta el dorsal o el documento.',
    document: `El documento debe tener hasta ${RESULTS_DOCUMENT_MAX_LENGTH} letras o números.`,
    position: 'La posición debe ser un número entero.',
    evidence: 'Pega el enlace de la actividad en Strava o Garmin Connect (https://…).',
    selfTooEarly: 'Podrás registrar tu tiempo cuando empiece el evento.',
    selfHasOfficial: 'Este evento ya tiene resultados oficiales para tu modalidad.',
    officialMissing:
        'El organizador ya cargó los resultados oficiales de esta modalidad. Si no apareces, escríbele para que te ubique.',
} as const;

/** Lee el CSV del organizador: filas válidas y, aparte, los problemas por línea. */
export const parseResultsCsv = (
    text: string,
): { rows: ResultsCsvRow[]; problems: ResultsCsvProblem[] } | { error: string } => {
    if (text.length > RESULTS_CSV_MAX_BYTES) return { error: resultsMessages.tooBig };
    const lines = text.replace(/^\uFEFF/, '').split(/\r\n|\r|\n/);
    const headerIndex = lines.findIndex((line) => line.trim());
    if (headerIndex === -1) return { error: resultsMessages.empty };
    const header = lines[headerIndex];
    const separator = csvSeparator(header);
    const columns = splitCsvLine(header, separator).map((cell) => HEADERS[csvHeaderKey(cell)]);
    if (
        !columns.includes('time') ||
        !(columns.includes('bib') || columns.includes('documentNumber'))
    )
        return { error: resultsMessages.header };

    const body = lines
        .slice(headerIndex + 1)
        .map((line, offset) => ({ line: headerIndex + offset + 2, text: line }))
        .filter(({ text: row }) => row.trim());
    if (!body.length) return { error: resultsMessages.empty };
    if (body.length > RESULTS_CSV_MAX_ROWS) return { error: resultsMessages.tooMany };

    const rows: ResultsCsvRow[] = [];
    const problems: ResultsCsvProblem[] = [];
    body.forEach(({ line, text: row }) => {
        const cells = splitCsvLine(row, separator);
        const value = (key: string) => {
            const index = columns.indexOf(key as never);
            return index === -1 ? undefined : cells[index];
        };
        const timeMs = parseRaceTime(value('time'));
        if (timeMs === null) {
            problems.push({ line, message: resultsMessages.time });
            return;
        }
        const bib = value('bib')?.trim() ? normalizeBib(value('bib') ?? '') : null;
        const documentNumber = value('documentNumber')?.replace(/\s+/g, '').toUpperCase() || null;
        if (!bib && !documentNumber) {
            problems.push({ line, message: resultsMessages.who });
            return;
        }
        if (documentNumber && documentNumber.length > RESULTS_DOCUMENT_MAX_LENGTH) {
            problems.push({ line, message: resultsMessages.document });
            return;
        }
        const overallPosition = position(value('overallPosition'));
        const categoryPosition = position(value('categoryPosition'));
        if (overallPosition === undefined || categoryPosition === undefined) {
            problems.push({ line, message: resultsMessages.position });
            return;
        }
        rows.push({
            line,
            bib,
            documentNumber,
            fullName: value('fullName')?.slice(0, 120) || null,
            timeMs,
            overallPosition,
            categoryPosition,
            category: value('category')?.slice(0, 60) || null,
            club: value('club')?.slice(0, RESULTS_CLUB_MAX_LENGTH) || null,
            sex: parseResultSex(value('sex')),
        });
    });
    return { rows, problems };
};

/** Evidencia de un tiempo autodeclarado: enlace https a una actividad de Strava o Garmin Connect. */
export const normalizeEvidenceUrl = (value: string | null | undefined): string | null => {
    const text = (value ?? '').trim();
    if (text.length > 300 || /\s/.test(text)) return null;
    const match = /^https:\/\/([^/?#:@]+)(?:[/?#]|$)/i.exec(text);
    if (!match) return null;
    const host = match[1].toLowerCase();
    const allowed = ['strava.com', 'www.strava.com', 'strava.app.link', 'connect.garmin.com'];
    return allowed.includes(host)
        ? `https://${host}${text.slice(match[0].length - (/[/?#]$/.test(match[0]) ? 1 : 0))}`
        : null;
};

/** Clasificación comunitaria: solo quienes aportaron tiempo, del más rápido al más lento. */
export const communityRanking = <T extends { timeMs: number }>(results: readonly T[]) =>
    [...results]
        .sort((a, b) => a.timeMs - b.timeMs)
        .map((result, index) => ({ ...result, position: index + 1 }));
