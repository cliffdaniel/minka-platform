/**
 * Resultados (demo del deportista, fase 6): oficiales por CSV del organizador, vinculados por
 * dorsal o documento, y autodeclarados por el deportista con evidencia (siempre «no oficial»).
 * En listas públicas, los menores aparecen con iniciales.
 */
import { csvHeaderKey, csvSeparator, splitCsvLine } from './csv';
import { BYTES_PER_MEGABYTE } from './file-sizes';
import { normalizeBib } from './photo-orders';
import { MILLISECONDS_PER_SECOND, MINUTES_PER_HOUR, SECONDS_PER_MINUTE } from './units';

const SECONDS_PER_HOUR = MINUTES_PER_HOUR * SECONDS_PER_MINUTE;

/** Digits of the fraction of a race time, read as milliseconds («.4» is 400 ms). */
const RACE_TIME_FRACTION_DIGITS = 3;

/** A race time is shown to the tenth of a second. */
const MILLISECONDS_PER_TENTH = 100;

/** Digits of the minutes and of the seconds of a clock («1:02:03»). */
const CLOCK_FIELD_DIGITS = 2;

/** Longest evidence link, in characters. */
const EVIDENCE_URL_MAX_LENGTH = 300;

export type ResultSource = 'official' | 'self_reported';

export const resultSourceLabels: Record<ResultSource, string> = {
    official: 'Oficial',
    self_reported: 'No oficial',
};

export const RESULTS_CSV_MAX_ROWS = 5000;
/** Largo máximo del documento en una fila del CSV (la columna guarda 20). */
export const RESULTS_DOCUMENT_MAX_LENGTH = 20;
/** Límite en caracteres (≈ bytes para un CSV de texto común). */
export const RESULTS_CSV_MAX_BYTES = BYTES_PER_MEGABYTE;
/** Largo máximo del club o equipo de una fila (la columna guarda 80). */
export const RESULTS_CLUB_MAX_LENGTH = 80;
/** Longest full name kept from a row; a longer one is cut. */
export const RESULTS_FULL_NAME_MAX_LENGTH = 120;
/** Longest category kept from a row; a longer one is cut. */
export const RESULTS_CATEGORY_MAX_LENGTH = 60;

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

    if (!match) {
        return null;
    }

    const [, hours = '0', minutes, seconds, fraction = ''] = match;
    const ms = Number(fraction.padEnd(RACE_TIME_FRACTION_DIGITS, '0'));

    const totalSeconds =
        (Number(hours) * MINUTES_PER_HOUR + Number(minutes)) * SECONDS_PER_MINUTE + Number(seconds);

    const total = totalSeconds * MILLISECONDS_PER_SECOND + ms;

    return total > 0 ? total : null;
};

/** Minutes or seconds of a clock, with their leading zero: `5` → `05`. */
const clockField = (value: number): string => String(value).padStart(CLOCK_FIELD_DIGITS, '0');

/** `1:02:03` o `42:10` (con décimas si las tiene). */
export const formatRaceTime = (ms: number): string => {
    const totalSeconds = Math.floor(ms / MILLISECONDS_PER_SECOND);
    const hours = Math.floor(totalSeconds / SECONDS_PER_HOUR);
    const minutes = Math.floor((totalSeconds % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE);
    const seconds = totalSeconds % SECONDS_PER_MINUTE;
    const tenths = Math.floor((ms % MILLISECONDS_PER_SECOND) / MILLISECONDS_PER_TENTH);

    const clock = hours
        ? `${hours}:${clockField(minutes)}:${clockField(seconds)}`
        : `${minutes}:${clockField(seconds)}`;

    return tenths ? `${clock}.${tenths}` : clock;
};

/** Nombre de un menor en listas públicas: solo iniciales («Mateo Mendoza» → «M. M.»). */
export const publicInitials = (fullName: string): string =>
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

/** What a column of the CSV holds. */
type ResultsColumn = keyof Omit<ResultsCsvRow, 'line' | 'timeMs'> | 'time';

/** The columns the header names, in order (`undefined` for a column the reader ignores). */
type ResultsColumns = readonly (ResultsColumn | undefined)[];

const HEADERS: Record<string, ResultsColumn> = {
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

    if (!text) {
        return null;
    }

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

interface ResultsHeader {
    /** Index of the header among the file's lines. */
    index: number;
    separator: string;
    columns: ResultsColumns;
}

/** The first non-blank line, read as the header: it must name the time and the bib or the document. */
const readResultsHeader = (lines: readonly string[]): ResultsHeader | { error: string } => {
    const index = lines.findIndex((line) => line.trim());

    if (index === -1) {
        return { error: resultsMessages.empty };
    }

    const separator = csvSeparator(lines[index]);

    const columns: ResultsColumns = splitCsvLine(lines[index], separator).map(
        (cell) => HEADERS[csvHeaderKey(cell)],
    );

    const identifiesAthlete = columns.includes('bib') || columns.includes('documentNumber');

    if (!columns.includes('time') || !identifiesAthlete) {
        return { error: resultsMessages.header };
    }

    return { index, separator, columns };
};

/** The non-blank lines after the header, with their line number in the file (counted from 1). */
const resultsBody = (
    lines: readonly string[],
    headerIndex: number,
): { line: number; text: string }[] => {
    const firstIndex = headerIndex + 1;

    return lines
        .slice(firstIndex)
        .map((text, offset) => ({ line: firstIndex + offset + 1, text }))
        .filter(({ text }) => text.trim());
};

type CellReader = (column: ResultsColumn) => string | undefined;

/** A cell's text, or `null` when the column is missing or the cell is empty. */
const optionalCell = (text: string | undefined): string | null => {
    if (!text) {
        return null;
    }

    return text;
};

/** Who a row is about (its bib, its document or both), or why the row cannot say. */
const rowAthlete = (cell: CellReader): Pick<ResultsCsvRow, 'bib' | 'documentNumber'> | string => {
    const bibCell = cell('bib');
    const bib = bibCell?.trim() ? normalizeBib(bibCell) : null;

    const documentNumber = optionalCell(
        cell('documentNumber')?.replaceAll(/\s+/g, '').toUpperCase(),
    );

    if (!bib && !documentNumber) {
        return resultsMessages.who;
    }

    if (documentNumber && documentNumber.length > RESULTS_DOCUMENT_MAX_LENGTH) {
        return resultsMessages.document;
    }

    return { bib, documentNumber };
};

/** One row of the CSV read as a result, or the problem that keeps it out. */
const parseResultsRow = (
    line: number,
    cells: readonly string[],
    columns: ResultsColumns,
): ResultsCsvRow | ResultsCsvProblem => {
    const cell: CellReader = (column) => {
        const index = columns.indexOf(column);

        return index === -1 ? undefined : cells[index];
    };

    const timeMs = parseRaceTime(cell('time'));

    if (timeMs === null) {
        return { line, message: resultsMessages.time };
    }

    const athlete = rowAthlete(cell);

    if (typeof athlete === 'string') {
        return { line, message: athlete };
    }

    const overallPosition = position(cell('overallPosition'));
    const categoryPosition = position(cell('categoryPosition'));

    if (overallPosition === undefined || categoryPosition === undefined) {
        return { line, message: resultsMessages.position };
    }

    return {
        line,
        bib: athlete.bib,
        documentNumber: athlete.documentNumber,
        fullName: optionalCell(cell('fullName')?.slice(0, RESULTS_FULL_NAME_MAX_LENGTH)),
        timeMs,
        overallPosition,
        categoryPosition,
        category: optionalCell(cell('category')?.slice(0, RESULTS_CATEGORY_MAX_LENGTH)),
        club: optionalCell(cell('club')?.slice(0, RESULTS_CLUB_MAX_LENGTH)),
        sex: parseResultSex(cell('sex')),
    };
};

/** Lee el CSV del organizador: filas válidas y, aparte, los problemas por línea. */
export const parseResultsCsv = (
    text: string,
): { rows: ResultsCsvRow[]; problems: ResultsCsvProblem[] } | { error: string } => {
    if (text.length > RESULTS_CSV_MAX_BYTES) {
        return { error: resultsMessages.tooBig };
    }

    const lines = text.replace(/^\uFEFF/, '').split(/\r\n|\r|\n/);
    const header = readResultsHeader(lines);

    if ('error' in header) {
        return header;
    }

    const body = resultsBody(lines, header.index);

    if (!body.length) {
        return { error: resultsMessages.empty };
    }

    if (body.length > RESULTS_CSV_MAX_ROWS) {
        return { error: resultsMessages.tooMany };
    }

    const rows: ResultsCsvRow[] = [];
    const problems: ResultsCsvProblem[] = [];

    for (const { line, text: row } of body) {
        const result = parseResultsRow(line, splitCsvLine(row, header.separator), header.columns);

        if ('message' in result) {
            problems.push(result);
        } else {
            rows.push(result);
        }
    }

    return { rows, problems };
};

/** Evidencia de un tiempo autodeclarado: enlace https a una actividad de Strava o Garmin Connect. */
export const normalizeEvidenceUrl = (value: string | null | undefined): string | null => {
    const text = (value ?? '').trim();

    if (text.length > EVIDENCE_URL_MAX_LENGTH || /\s/.test(text)) {
        return null;
    }

    const match = /^https:\/\/([^/?#:@]+)(?:[/?#]|$)/i.exec(text);

    if (!match) {
        return null;
    }

    const host = match[1].toLowerCase();
    const allowed = ['strava.com', 'www.strava.com', 'strava.app.link', 'connect.garmin.com'];

    return allowed.includes(host)
        ? `https://${host}${text.slice(match[0].length - (/[/?#]$/.test(match[0]) ? 1 : 0))}`
        : null;
};

/** Clasificación comunitaria: solo quienes aportaron tiempo, del más rápido al más lento. */
export const communityRanking = <T extends { timeMs: number }>(
    results: readonly T[],
): (T & { position: number })[] =>
    [...results]
        .sort((a, b) => a.timeMs - b.timeMs)
        .map((result, index) => ({ ...result, position: index + 1 }));
