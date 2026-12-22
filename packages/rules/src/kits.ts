/**
 * Entrega de kits y dorsales: el organizador (o su equipo de kits) busca la inscripción por el
 * código del QR, ve solo los datos mínimos (nombre, modalidad, talla y dorsal) y marca «kit
 * entregado». Los dorsales se asignan uno por uno o numerando en bloque una modalidad.
 */
import { csvHeaderKey, csvSeparator, splitCsvLine } from './csv';
import { normalizeBib } from './photo-orders';
import {
    RESULTS_CSV_MAX_BYTES,
    RESULTS_CSV_MAX_ROWS,
    RESULTS_DOCUMENT_MAX_LENGTH,
} from './results';

/** El dorsal escrito por el organizador, con la misma forma que la búsqueda de fotos por dorsal. */
export const normalizeRegistrationBib = (value: string | null | undefined) =>
    normalizeBib(value ?? '');

/** Número desde el que se numera en bloque; `null` si no es un entero de 1 a 99999. */
export const parseBibStart = (value: string | number | null | undefined): number | null => {
    const text = String(value ?? '').trim();
    if (!text) return 1;
    if (!/^\d{1,5}$/.test(text)) return null;
    const start = Number(text);
    return start >= 1 ? start : null;
};

/** Los siguientes `count` dorsales numéricos desde `start`, sin repetir los que ya tiene el evento. */
export const nextBibs = (used: ReadonlySet<string>, count: number, start: number): string[] => {
    const bibs: string[] = [];
    let candidate = start;
    while (bibs.length < count) {
        const bib = String(candidate);
        if (!used.has(bib)) bibs.push(bib);
        candidate += 1;
    }
    return bibs;
};

/** El código del QR o el que se escribe a mano: sin espacios; `null` si no puede ser un código. */
export const normalizeKitCode = (value: string | null | undefined) => {
    const text = (value ?? '').trim();
    // Si se pega la dirección completa del QR, se toma su parámetro `codigo`.
    const fromUrl = /[?&]codigo=([^&#\s]+)/.exec(text)?.[1];
    let code: string;
    try {
        code = decodeURIComponent(fromUrl ?? text).replace(/\s+/g, '');
    } catch {
        return null;
    }
    return /^[A-Za-z0-9_-]{16,64}$/.test(code) ? code : null;
};

/** A quién se entregó el kit: texto opcional de hasta 120 caracteres. */
export const normalizeDeliveredTo = (value: string | null | undefined) => {
    const text = (value ?? '').trim().replace(/\s+/g, ' ');
    if (!text) return null;
    return text.length <= 120 ? text : false;
};

export const kitMessages = {
    code: 'Escribe el código del QR (o pega la dirección que abre el QR).',
    notFound: 'No encontramos una inscripción de este evento con ese código.',
    notConfirmed:
        'La inscripción no está confirmada: el kit se entrega cuando el pago está confirmado.',
    delivered: 'Este kit ya se entregó.',
    deliveredTo: 'Escribe a quién se entregó (hasta 120 caracteres).',
    bib: 'Escribe un dorsal de hasta 10 números o letras, con al menos un número.',
    bibTaken: 'Ese dorsal ya lo tiene otra persona en este evento.',
    bibStart: 'Escribe el número desde el que se numera (de 1 a 99999).',
    csvHeader:
        'La primera fila debe tener los encabezados «documento» y «dorsal» y, si alguien tiene más de una inscripción, «modalidad». Sirve la lista de inscritos que descargas, con la columna «Dorsal» llena.',
    csvEmpty: 'El archivo no tiene dorsales: llena la columna «Dorsal».',
    csvTooMany: `El archivo tiene más de ${RESULTS_CSV_MAX_ROWS} filas.`,
    csvTooBig: 'El archivo pesa más de 1 MB.',
    csvDocument: `Falta el documento, o tiene más de ${RESULTS_DOCUMENT_MAX_LENGTH} letras o números.`,
    csvRepeated: (line: number) => `Ese dorsal ya está en la línea ${line} del archivo.`,
    csvNoMatch: 'No hay una inscripción activa con ese documento (y modalidad) en este evento.',
    csvAmbiguous:
        'Esa persona tiene más de una inscripción en el evento: agrega la columna «modalidad».',
    csvSameRegistration: (line: number) =>
        `Esa inscripción ya recibe un dorsal en la línea ${line} del archivo.`,
} as const;

export interface BibsCsvRow {
    line: number;
    documentNumber: string;
    /** Nombre de la modalidad, si el archivo la trae. */
    modality: string | null;
    bib: string;
}

export interface BibsCsvProblem {
    line: number;
    message: string;
}

const BIB_HEADERS: Record<string, keyof Omit<BibsCsvRow, 'line'>> = {
    documento: 'documentNumber',
    dni: 'documentNumber',
    document: 'documentNumber',
    modalidad: 'modality',
    modality: 'modality',
    dorsal: 'bib',
    bib: 'bib',
};

/**
 * El documento como se compara con el de la inscripción: sin espacios, puntos ni guiones, en
 * mayúsculas y, si es solo de números, sin ceros a la izquierda (Excel los quita al abrir el CSV).
 */
export const csvDocumentNumber = (value: string | null | undefined) => {
    const clean = (value ?? '').replace(/[\s.-]/g, '').toUpperCase();
    return /^\d+$/.test(clean) ? clean.replace(/^0+(?=\d)/, '') : clean;
};

/** La modalidad como se compara: sin tildes, mayúsculas ni espacios de más. */
export const modalityKey = (value: string | null | undefined) =>
    (value ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\s+/g, ' ').trim();

/**
 * Lee el CSV de dorsales: filas con documento, dorsal y (opcional) modalidad; las filas sin dorsal
 * se saltan (no cambian nada) y los problemas van por línea. Los dorsales repetidos los revisa
 * `planBibImport`, entre las filas que sí tienen inscripción.
 */
export const parseBibsCsv = (
    text: string,
): { rows: BibsCsvRow[]; problems: BibsCsvProblem[] } | { error: string } => {
    if (text.length > RESULTS_CSV_MAX_BYTES) return { error: kitMessages.csvTooBig };
    const lines = text.replace(/^\uFEFF/, '').split(/\r\n|\r|\n/);
    const headerIndex = lines.findIndex((line) => line.trim());
    if (headerIndex === -1) return { error: kitMessages.csvEmpty };
    const separator = csvSeparator(lines[headerIndex]);
    const columns = splitCsvLine(lines[headerIndex], separator).map(
        (cell) => BIB_HEADERS[csvHeaderKey(cell)],
    );
    if (!columns.includes('documentNumber') || !columns.includes('bib'))
        return { error: kitMessages.csvHeader };
    const body = lines
        .slice(headerIndex + 1)
        .map((line, offset) => ({ line: headerIndex + offset + 2, text: line }))
        .filter(({ text: row }) => row.trim());
    if (body.length > RESULTS_CSV_MAX_ROWS) return { error: kitMessages.csvTooMany };

    const rows: BibsCsvRow[] = [];
    const problems: BibsCsvProblem[] = [];
    body.forEach(({ line, text: row }) => {
        const cells = splitCsvLine(row, separator);
        const value = (key: keyof Omit<BibsCsvRow, 'line'>) => {
            const index = columns.indexOf(key);
            return index === -1 ? '' : (cells[index] ?? '');
        };
        if (!value('bib').trim()) return;
        const bib = normalizeRegistrationBib(value('bib'));
        if (!bib) {
            problems.push({ line, message: kitMessages.bib });
            return;
        }
        const documentNumber = csvDocumentNumber(value('documentNumber'));
        if (!documentNumber || documentNumber.length > RESULTS_DOCUMENT_MAX_LENGTH) {
            problems.push({ line, message: kitMessages.csvDocument });
            return;
        }
        rows.push({ line, documentNumber, modality: value('modality').trim() || null, bib });
    });
    if (!rows.length && !problems.length) return { error: kitMessages.csvEmpty };
    return { rows, problems };
};

/** Lo que el plan de dorsales necesita de cada inscripción activa del evento. */
export interface BibImportRegistration {
    id: string;
    documentNumber: string | null;
    modalityName: string;
    bib: string | null;
}

export interface BibAssignment {
    line: number;
    registrationId: string;
    bib: string;
}

/**
 * Vincula cada fila del CSV con una inscripción activa por documento (y modalidad, si la trae) y
 * descarta los dorsales repetidos en el archivo y los que ya tiene otra inscripción que el archivo
 * no cambia. Un dorsal que pasa de una persona a otra dentro del mismo archivo sí vale. Devuelve
 * solo los cambios: quien ya tiene ese dorsal no aparece.
 */
export const planBibImport = (
    rows: readonly BibsCsvRow[],
    registrations: readonly BibImportRegistration[],
): { assignments: BibAssignment[]; problems: BibsCsvProblem[] } => {
    const problems: BibsCsvProblem[] = [];
    const matched: BibAssignment[] = [];
    const takenBy = new Map<string, number>();
    const bibAt = new Map<string, number>();
    rows.forEach((row) => {
        const candidates = registrations.filter(
            (registration) =>
                csvDocumentNumber(registration.documentNumber) === row.documentNumber &&
                (row.modality === null ||
                    modalityKey(registration.modalityName) === modalityKey(row.modality)),
        );
        if (!candidates.length) {
            problems.push({ line: row.line, message: kitMessages.csvNoMatch });
            return;
        }
        if (candidates.length > 1) {
            problems.push({ line: row.line, message: kitMessages.csvAmbiguous });
            return;
        }
        const registrationId = candidates[0].id;
        const earlier = takenBy.get(registrationId);
        if (earlier !== undefined) {
            problems.push({ line: row.line, message: kitMessages.csvSameRegistration(earlier) });
            return;
        }
        // Un dorsal repetido en el archivo: vale la primera fila que tiene inscripción.
        const bibLine = bibAt.get(row.bib);
        if (bibLine !== undefined) {
            problems.push({ line: row.line, message: kitMessages.csvRepeated(bibLine) });
            return;
        }
        takenBy.set(registrationId, row.line);
        bibAt.set(row.bib, row.line);
        matched.push({ line: row.line, registrationId, bib: row.bib });
    });
    // Los dorsales de las inscripciones que el archivo no cambia siguen ocupados. Si una fila se
    // descarta, su inscripción conserva el dorsal que tenía: se repite hasta que nada cambie.
    let assignments = matched;
    for (;;) {
        const changing = new Set(assignments.map((assignment) => assignment.registrationId));
        const kept = new Set(
            registrations
                .filter((registration) => registration.bib && !changing.has(registration.id))
                .map((registration) => registration.bib as string),
        );
        const clashing = assignments.filter((assignment) => kept.has(assignment.bib));
        if (!clashing.length) break;
        clashing.forEach((assignment) =>
            problems.push({ line: assignment.line, message: kitMessages.bibTaken }),
        );
        assignments = assignments.filter((assignment) => !kept.has(assignment.bib));
    }
    // Quien ya tiene ese mismo dorsal no cambia (volver a subir la lista no cuenta como carga).
    const current = new Map(
        registrations.map((registration) => [registration.id, registration.bib]),
    );
    return {
        assignments: assignments.filter(
            (assignment) => current.get(assignment.registrationId) !== assignment.bib,
        ),
        problems: problems.sort((a, b) => a.line - b.line),
    };
};
