/**
 * Circuits and standings (kits-circuits-mobile, block B; ESC-05, ESC-07): a series of events of one
 * organizer with a shared ranking. Each stage maps its modalities and categories to the circuit's
 * standings groups; only official results count, and the standings are computed from them on every
 * read, so late official results recompute them without deleting anything.
 */
import { BRAND_NAME } from './beta';
import { modalityDistanceKm } from './passport';
import { normalizeText } from './search';

/** Points for 1st to 10th by default; from 11th, 2 points less per place, at least 1 for finishers. */
export const CIRCUIT_DEFAULT_POINTS: readonly number[] = [100, 90, 80, 72, 65, 59, 54, 50, 46, 43];
export const CIRCUIT_POINTS_STEP = 2;
export const CIRCUIT_POINTS_MAX = 1000;
export const CIRCUIT_POINTS_TABLE_MAX = 50;

/** A circuit is published only with at least two stages. */
export const CIRCUIT_MIN_STAGES_TO_PUBLISH = 2;
export const CIRCUIT_MAX_STAGES = 20;
export const CIRCUIT_MAX_GROUPS = 60;
export const CIRCUIT_NAME_MAX = 120;
export const CIRCUIT_SEASON_MAX = 20;
export const CIRCUIT_DESCRIPTION_MAX = 2000;
export const CIRCUIT_GROUP_LABEL_MAX = 80;

export const CIRCUIT_STATUSES = ['draft', 'published'] as const;
export type CircuitStatus = (typeof CIRCUIT_STATUSES)[number];

export const circuitStatusLabels: Record<CircuitStatus, string> = {
    draft: 'Borrador',
    published: 'Publicado',
};

export type CircuitStageStatus = 'done' | 'upcoming';

export const circuitStageStatusLabels: Record<CircuitStageStatus, string> = {
    done: 'Realizada',
    upcoming: 'Próxima',
};

/** «Realizada» once the event date has passed, «Próxima» before. */
export const circuitStageStatus = (date: Date | string, now: Date): CircuitStageStatus =>
    new Date(date).getTime() < now.getTime() ? 'done' : 'upcoming';

/** «Fecha 2 de Perú Trail Series 2025-2026». */
export const circuitStageLabel = (number: number, circuitName: string) =>
    `Fecha ${number} de ${circuitName}`;

export const CIRCUIT_EMPTY_STANDINGS = 'Aún no hay resultados oficiales cargados';

export const circuitMessages = {
    name: `Escribe el nombre del circuito (hasta ${CIRCUIT_NAME_MAX} caracteres).`,
    season: `Escribe la temporada, por ejemplo «2025-2026» (hasta ${CIRCUIT_SEASON_MAX} caracteres).`,
    description: `La descripción puede tener hasta ${CIRCUIT_DESCRIPTION_MAX} caracteres.`,
    notFound: 'Circuito no encontrado.',
    forbidden: 'El circuito es de otro organizador.',
    eventNotFound: 'Uno de los eventos no existe.',
    otherOrganizer: 'Solo puedes agregar eventos que organizas.',
    duplicateStage: 'Un evento solo puede estar una vez en el circuito.',
    oneFinal: 'Solo una fecha puede ser la final.',
    tooManyStages: `El circuito puede tener hasta ${CIRCUIT_MAX_STAGES} fechas.`,
    minStagesToPublish: `Para publicar, el circuito necesita al menos ${CIRCUIT_MIN_STAGES_TO_PUBLISH} fechas con su evento publicado.`,
    groupLabel: `Cada grupo necesita un nombre de hasta ${CIRCUIT_GROUP_LABEL_MAX} caracteres.`,
    duplicateGroup: 'Hay dos grupos con el mismo nombre.',
    tooManyGroups: `El circuito puede tener hasta ${CIRCUIT_MAX_GROUPS} grupos.`,
    mapping: 'Revisa las equivalencias: una fecha, una modalidad o un grupo ya no existe.',
    duplicateMapping: 'Cada modalidad y categoría de una fecha va a un solo grupo.',
    pointsTable: `La tabla de puntos son números enteros de 1 a ${CIRCUIT_POINTS_MAX}, de mayor a menor y separados por comas (hasta ${CIRCUIT_POINTS_TABLE_MAX}).`,
    bestStages: `Las mejores fechas que cuentan es un número entero de 1 a ${CIRCUIT_MAX_STAGES}; déjalo vacío para contar todas.`,
    minStages: `El mínimo de fechas para aparecer es un número entero de 1 a ${CIRCUIT_MAX_STAGES}.`,
    rulesAfterPublishing:
        'El circuito ya está publicado: al guardar, la clasificación se vuelve a calcular con las reglas nuevas.',
    deletePublished: 'Para eliminar el circuito, primero despublícalo.',
    firstStageNumber: `El número de la primera fecha en ${BRAND_NAME} es un número entero de 1 a ${CIRCUIT_MAX_STAGES}.`,
} as const;

/** The points rules of a circuit. `pointsTable: null` uses the default table. */
export interface CircuitRules {
    pointsTable: readonly number[] | null;
    /** The stage marked «Final» counts double. */
    doubleFinal: boolean;
    /** Only the best N stages count; `null` counts all. */
    bestStages: number | null;
    /** Stages a person must run to appear in the standings. */
    minStages: number;
}

export const CIRCUIT_DEFAULT_RULES: CircuitRules = {
    pointsTable: null,
    doubleFinal: true,
    bestStages: null,
    minStages: 1,
};

/** Points for a place: the table, then 2 less per place after its last value, at least 1. */
export const circuitPoints = (
    position: number,
    table: readonly number[] = CIRCUIT_DEFAULT_POINTS,
): number => {
    if (!Number.isInteger(position) || position < 1 || !table.length) return 0;
    if (position <= table.length) return table[position - 1];
    return Math.max(1, table[table.length - 1] - CIRCUIT_POINTS_STEP * (position - table.length));
};

const isWhole = (value: number, min: number, max: number) =>
    Number.isInteger(value) && value >= min && value <= max;

/**
 * The points table from a list or a text like «100, 90, 80»: whole numbers from 1 to 1000, from
 * highest to lowest. Empty means the default table (`null`); `'invalid'` when it is not valid.
 */
export const parseCircuitPointsTable = (value: unknown): number[] | null | 'invalid' => {
    if (value === null || value === undefined) return null;
    let items: unknown[];
    if (Array.isArray(value)) items = value;
    else if (typeof value === 'string') {
        const text = value.trim();
        if (!text) return null;
        items = text.split(/[\s,;]+/).filter(Boolean);
    } else return 'invalid';
    if (!items.length) return null;
    if (items.length > CIRCUIT_POINTS_TABLE_MAX) return 'invalid';
    const numbers = items.map((item) =>
        typeof item === 'string' && /^\d+$/.test(item) ? Number(item) : item,
    );
    if (
        !numbers.every(
            (item): item is number =>
                typeof item === 'number' && isWhole(item, 1, CIRCUIT_POINTS_MAX),
        )
    )
        return 'invalid';
    return numbers.every((item, index) => index === 0 || item <= numbers[index - 1])
        ? numbers
        : 'invalid';
};

const parseCount = (value: unknown): number | null | 'invalid' => {
    if (value === null || value === undefined || (typeof value === 'string' && !value.trim()))
        return null;
    const number =
        typeof value === 'string' && /^\d+$/.test(value.trim()) ? Number(value.trim()) : value;
    return typeof number === 'number' && isWhole(number, 1, CIRCUIT_MAX_STAGES)
        ? number
        : 'invalid';
};

/**
 * The number of the first stage in Runkay, when the series had earlier stages outside Runkay (1 to
 * 20); `'invalid'` otherwise. Stage N in Runkay is «Fecha» `first + N - 1`.
 */
export const parseCircuitFirstStageNumber = (value: unknown): number | 'invalid' => {
    const number = parseCount(value);
    return number === null || number === 'invalid' ? 'invalid' : number;
};

export interface CircuitRulesInput {
    pointsTable?: unknown;
    doubleFinal?: unknown;
    bestStages?: unknown;
    minStages?: unknown;
}

/** The rules after applying the changes in `input` to `current`, or the first problem found. */
export const parseCircuitRules = (
    input: CircuitRulesInput,
    current: CircuitRules = CIRCUIT_DEFAULT_RULES,
): { rules: CircuitRules } | { error: string; field: keyof CircuitRules } => {
    const rules: CircuitRules = { ...current };
    if (input.pointsTable !== undefined) {
        const table = parseCircuitPointsTable(input.pointsTable);
        if (table === 'invalid')
            return { error: circuitMessages.pointsTable, field: 'pointsTable' };
        rules.pointsTable = table;
    }
    if (input.doubleFinal !== undefined) {
        if (typeof input.doubleFinal !== 'boolean')
            return { error: 'Indica si la final vale doble.', field: 'doubleFinal' };
        rules.doubleFinal = input.doubleFinal;
    }
    if (input.bestStages !== undefined) {
        const best = parseCount(input.bestStages);
        if (best === 'invalid') return { error: circuitMessages.bestStages, field: 'bestStages' };
        rules.bestStages = best;
    }
    if (input.minStages !== undefined) {
        const min = parseCount(input.minStages);
        if (min === 'invalid' || min === null)
            return { error: circuitMessages.minStages, field: 'minStages' };
        rules.minStages = min;
    }
    return { rules };
};

/** The table that applies: the circuit's own or the default one. */
export const circuitPointsTable = (rules: Pick<CircuitRules, 'pointsTable'>): readonly number[] =>
    rules.pointsTable?.length ? rules.pointsTable : CIRCUIT_DEFAULT_POINTS;

const listText = (items: readonly (string | number)[]) =>
    items.length > 1
        ? `${items.slice(0, -1).join(', ')} y ${items[items.length - 1]}`
        : String(items[0] ?? '');

/** «Cómo se calculan los puntos»: short lines in Spanish for the public page and the organizer. */
export const circuitPointsSummary = (rules: CircuitRules, hasFinal: boolean): string[] => {
    const table = circuitPointsTable(rules);
    const last = table[table.length - 1];
    return [
        `En cada grupo, el 1.º suma ${table[0]} puntos${table.length > 1 ? `; del 1.º al ${table.length}.º: ${listText(table)}` : ''}. Desde el ${table.length + 1}.º, ${CIRCUIT_POINTS_STEP} puntos menos por puesto${last > 1 ? ', con un mínimo de 1 punto para quien termina' : ''}.`,
        ...(hasFinal && rules.doubleFinal ? ['La fecha final vale el doble.'] : []),
        rules.bestStages
            ? `Solo cuentan las ${rules.bestStages === 1 ? 'mejor fecha' : `${rules.bestStages} mejores fechas`} de cada deportista.`
            : 'Cuentan todas las fechas.',
        ...(rules.minStages > 1
            ? [
                  `Para aparecer en la clasificación hay que correr al menos ${rules.minStages} fechas.`,
              ]
            : []),
        'Solo cuentan los resultados oficiales; los tiempos registrados por los propios deportistas no suman.',
        'Empates: gana quien tiene más victorias de fecha, luego el mejor puesto en la final y luego el mejor resultado en una fecha.',
        `Los menores de edad y quienes no están inscritos en ${BRAND_NAME} aparecen con sus iniciales.`,
    ];
};

/** Category as compared in the mapping: without accents, case or extra spaces; `''` for the general ranking. */
export const circuitCategoryKey = (category: string | null | undefined) =>
    normalizeText(category ?? '').replace(/\s+/g, ' ');

/** «24K · General», the label suggested for a modality and category. */
export const circuitGroupLabel = (modalityName: string, category: string | null) =>
    `${modalityName.trim()} · ${category?.trim() || 'General'}`;

const labelParts = (label: string) => {
    const [band, ...rest] = label.split(/\s*[·|]\s*|\s+-\s+/);
    return { band: band ?? '', category: rest.join(' ') };
};

const GENERAL = new Set(['', 'general', 'absoluta', 'absoluto', 'todos', 'todas']);

/**
 * The group whose label best matches a modality and category, to suggest the mapping: the band
 * must name the modality (same text, same distance or one inside the other) and the category part
 * must be the same category (or «General» for the modality's general ranking). When both distances
 * are known and differ, the text never decides. `null` if none.
 */
export const suggestCircuitGroup = (
    modalityName: string,
    category: string | null,
    groups: readonly { id: string; label: string }[],
): string | null => {
    const modality = normalizeText(modalityName);
    const km = modalityDistanceKm(modalityName);
    const wanted = circuitCategoryKey(category);
    let best: { id: string; score: number } | null = null;
    for (const group of groups) {
        const parts = labelParts(group.label);
        const band = normalizeText(parts.band);
        const groupCategory = circuitCategoryKey(parts.category);
        const categoryMatches = wanted ? groupCategory === wanted : GENERAL.has(groupCategory);
        if (!categoryMatches || !band) continue;
        const bandKm = modalityDistanceKm(parts.band);
        const bothKnown = km !== null && bandKm !== null;
        let score = 0;
        if (band === modality) score = 3;
        else if (bothKnown && Math.abs(km - bandKm) < 0.01) score = 2;
        // Two known, different distances never match by text («21K» contains «1K»).
        else if (!bothKnown && (modality.includes(band) || band.includes(modality))) score = 1;
        if (score && (!best || score > best.score)) best = { id: group.id, score };
    }
    return best?.id ?? null;
};

/**
 * The key used to recognise the same runner across stages by the document written in a results
 * file, or `null` when it does not look like a real ID: at least 6 letters or digits, at least one
 * digit and not one character repeated. Placeholders such as «-», «0», «S/D» or «000000» never
 * match anyone.
 */
export const circuitDocumentKey = (value: string | null | undefined): string | null => {
    const key = (value ?? '').replace(/[\s.-]+/g, '').toUpperCase();
    if (key.length < 6 || !/^[A-Z0-9]+$/.test(key) || !/\d/.test(key)) return null;
    if (/^(.)\1+$/.test(key)) return null;
    return key;
};

export interface CircuitStageEntry {
    position: number | null;
    timeMs: number;
}

/**
 * Places within a group of one stage: by the official position (by time when it is missing), or
 * only by time when several modalities of the stage feed the same group.
 */
export const rankCircuitEntries = <Entry extends CircuitStageEntry>(
    entries: readonly Entry[],
    byTime = false,
) =>
    [...entries]
        .sort((a, b) =>
            byTime
                ? a.timeMs - b.timeMs
                : (a.position ?? Number.MAX_SAFE_INTEGER) -
                      (b.position ?? Number.MAX_SAFE_INTEGER) || a.timeMs - b.timeMs,
        )
        .map((entry, index) => ({ ...entry, rank: index + 1 }));

export interface CircuitStandingsStage {
    stageId: string;
    final: boolean;
}

/** One person's place in one stage of a group. */
export interface CircuitStandingsResult {
    personKey: string;
    name: string;
    stageId: string;
    position: number;
}

export interface CircuitStandingStage {
    stageId: string;
    position: number | null;
    points: number | null;
    /** Whether these points are in the total (best N stages). */
    counted: boolean;
}

export interface CircuitStandingRow {
    personKey: string;
    name: string;
    position: number;
    total: number;
    stagesRun: number;
    stagesCounted: number;
    wins: number;
    /** One per circuit stage, in stage order. */
    stages: CircuitStandingStage[];
}

/**
 * The standings of one group: points per stage (the final counts double if the rules say so), only
 * the best N stages in the total, only people with the minimum stages, and ties broken by more stage
 * wins, then the better place in the final, then the best single place, then the name.
 */
export const circuitStandings = (
    stages: readonly CircuitStandingsStage[],
    results: readonly CircuitStandingsResult[],
    rules: CircuitRules,
): CircuitStandingRow[] => {
    const table = circuitPointsTable(rules);
    const stageIds = new Set(stages.map((stage) => stage.stageId));
    const finalStage = [...stages].reverse().find((stage) => stage.final);
    const people = new Map<string, { name: string; positions: Map<string, number> }>();
    results.forEach((result) => {
        if (
            !stageIds.has(result.stageId) ||
            !Number.isInteger(result.position) ||
            result.position < 1
        )
            return;
        const person = people.get(result.personKey) ?? {
            name: result.name,
            positions: new Map<string, number>(),
        };
        const current = person.positions.get(result.stageId);
        if (current === undefined || result.position < current)
            person.positions.set(result.stageId, result.position);
        people.set(result.personKey, person);
    });
    const rows = [...people.entries()].map(([personKey, person]) => {
        const scored = stages.map((stage, order) => {
            const position = person.positions.get(stage.stageId) ?? null;
            const factor = stage.final && rules.doubleFinal ? 2 : 1;
            return {
                stageId: stage.stageId,
                order,
                position,
                points: position === null ? null : circuitPoints(position, table) * factor,
            };
        });
        const run = scored.filter((stage) => stage.points !== null);
        const counted = new Set(
            [...run]
                .sort((a, b) => (b.points ?? 0) - (a.points ?? 0) || a.order - b.order)
                .slice(0, rules.bestStages ?? run.length)
                .map((stage) => stage.stageId),
        );
        const positions = run.map((stage) => stage.position as number);
        return {
            personKey,
            name: person.name,
            position: 0,
            total: run
                .filter((stage) => counted.has(stage.stageId))
                .reduce((sum, stage) => sum + (stage.points ?? 0), 0),
            stagesRun: run.length,
            stagesCounted: counted.size,
            wins: positions.filter((position) => position === 1).length,
            finalPosition: finalStage
                ? (person.positions.get(finalStage.stageId) ?? Number.MAX_SAFE_INTEGER)
                : Number.MAX_SAFE_INTEGER,
            bestPosition: Math.min(...positions),
            stages: scored.map(({ stageId, position, points }) => ({
                stageId,
                position,
                points,
                counted: counted.has(stageId),
            })),
        };
    });
    return rows
        .filter((row) => row.stagesRun >= rules.minStages)
        .sort(
            (a, b) =>
                b.total - a.total ||
                b.wins - a.wins ||
                a.finalPosition - b.finalPosition ||
                a.bestPosition - b.bestPosition ||
                a.name.localeCompare(b.name, 'es', { sensitivity: 'base' }) ||
                (a.personKey < b.personKey ? -1 : a.personKey > b.personKey ? 1 : 0),
        )
        .map((row, index) => ({
            personKey: row.personKey,
            name: row.name,
            position: index + 1,
            total: row.total,
            stagesRun: row.stagesRun,
            stagesCounted: row.stagesCounted,
            wins: row.wins,
            stages: row.stages,
        }));
};
