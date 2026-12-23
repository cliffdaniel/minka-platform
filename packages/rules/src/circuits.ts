/**
 * Circuits and standings (kits-circuits-mobile, block B; ESC-05, ESC-07): a series of events of one
 * organizer with a shared ranking. Each stage maps its modalities and categories to the circuit's
 * standings groups; only official results count, and the standings are computed from them on every
 * read, so late official results recompute them without deleting anything.
 */
import { BRAND_NAME } from './beta.js';

/** Default points for each of the first ten places. */
const DEFAULT_POINTS_BY_PLACE = {
    first: 100,
    second: 90,
    third: 80,
    fourth: 72,
    fifth: 65,
    sixth: 59,
    seventh: 54,
    eighth: 50,
    ninth: 46,
    tenth: 43,
};

/** Points for 1st to 10th by default; from 11th, 2 points less per place, at least 1 for finishers. */
export const CIRCUIT_DEFAULT_POINTS: readonly number[] = Object.values(DEFAULT_POINTS_BY_PLACE);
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
export const circuitStageLabel = (number: number, circuitName: string): string =>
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
    const last = table.at(-1);

    if (!Number.isInteger(position) || position < 1 || last === undefined) {
        return 0;
    }

    if (position <= table.length) {
        return table[position - 1];
    }

    return Math.max(1, last - CIRCUIT_POINTS_STEP * (position - table.length));
};

const isWhole = (value: number, min: number, max: number) =>
    Number.isInteger(value) && value >= min && value <= max;

/**
 * The points table from a list or a text like «100, 90, 80»: whole numbers from 1 to 1000, from
 * highest to lowest. Empty means the default table (`null`); `'invalid'` when it is not valid.
 */
export const parseCircuitPointsTable = (value: unknown): number[] | null | 'invalid' => {
    if (value === null || value === undefined) {
        return null;
    }

    let items: unknown[];

    if (Array.isArray(value)) {
        items = value;
    } else if (typeof value === 'string') {
        const text = value.trim();

        if (!text) {
            return null;
        }

        items = text.split(/[\s,;]+/).filter(Boolean);
    } else {
        return 'invalid';
    }

    if (!items.length) {
        return null;
    }

    if (items.length > CIRCUIT_POINTS_TABLE_MAX) {
        return 'invalid';
    }

    const numbers = items.map((item) =>
        typeof item === 'string' && /^\d+$/.test(item) ? Number(item) : item,
    );

    if (
        !numbers.every(
            (item): item is number =>
                typeof item === 'number' && isWhole(item, 1, CIRCUIT_POINTS_MAX),
        )
    ) {
        return 'invalid';
    }

    return numbers.every((item, index) => index === 0 || item <= numbers[index - 1])
        ? numbers
        : 'invalid';
};

const parseCount = (value: unknown): number | null | 'invalid' => {
    if (value === null || value === undefined || (typeof value === 'string' && !value.trim())) {
        return null;
    }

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

/** The first problem found in a change of rules, and the rule it belongs to. */
export interface CircuitRulesError {
    error: string;
    field: keyof CircuitRules;
}

/** Applies the points table and the double final of `input` to `rules`, or returns the problem. */
const applyPointsRules = (
    input: CircuitRulesInput,
    rules: CircuitRules,
): CircuitRulesError | null => {
    if (input.pointsTable !== undefined) {
        const table = parseCircuitPointsTable(input.pointsTable);

        if (table === 'invalid') {
            return { error: circuitMessages.pointsTable, field: 'pointsTable' };
        }

        rules.pointsTable = table;
    }

    if (input.doubleFinal !== undefined) {
        if (typeof input.doubleFinal !== 'boolean') {
            return { error: 'Indica si la final vale doble.', field: 'doubleFinal' };
        }

        rules.doubleFinal = input.doubleFinal;
    }

    return null;
};

/** Applies the best stages and the minimum stages of `input` to `rules`, or returns the problem. */
const applyStageRules = (
    input: CircuitRulesInput,
    rules: CircuitRules,
): CircuitRulesError | null => {
    if (input.bestStages !== undefined) {
        const best = parseCount(input.bestStages);

        if (best === 'invalid') {
            return { error: circuitMessages.bestStages, field: 'bestStages' };
        }

        rules.bestStages = best;
    }

    if (input.minStages !== undefined) {
        const min = parseCount(input.minStages);

        if (min === 'invalid' || min === null) {
            return { error: circuitMessages.minStages, field: 'minStages' };
        }

        rules.minStages = min;
    }

    return null;
};

/** The rules after applying the changes in `input` to `current`, or the first problem found. */
export const parseCircuitRules = (
    input: CircuitRulesInput,
    current: CircuitRules = CIRCUIT_DEFAULT_RULES,
): { rules: CircuitRules } | CircuitRulesError => {
    const rules: CircuitRules = { ...current };
    const error = applyPointsRules(input, rules) ?? applyStageRules(input, rules);

    return error ?? { rules };
};

/** The table that applies: the circuit's own or the default one. */
export const circuitPointsTable = (rules: Pick<CircuitRules, 'pointsTable'>): readonly number[] =>
    rules.pointsTable?.length ? rules.pointsTable : CIRCUIT_DEFAULT_POINTS;

const listText = (items: readonly (string | number)[]) =>
    items.length > 1
        ? `${items.slice(0, -1).join(', ')} y ${items.at(-1)}`
        : String(items[0] ?? '');

/** The first line of the summary: the points of the table and how they go down after it. */
const pointsTableLine = (table: readonly number[]): string => {
    const places = table.length > 1 ? `; del 1.º al ${table.length}.º: ${listText(table)}` : '';
    const minimum = (table.at(-1) ?? 0) > 1 ? ', con un mínimo de 1 punto para quien termina' : '';

    return `En cada grupo, el 1.º suma ${table[0]} puntos${places}. Desde el ${table.length + 1}.º, ${CIRCUIT_POINTS_STEP} puntos menos por puesto${minimum}.`;
};

/** «Cómo se calculan los puntos»: short lines in Spanish for the public page and the organizer. */
export const circuitPointsSummary = (rules: CircuitRules, hasFinal: boolean): string[] => {
    const table = circuitPointsTable(rules);

    return [
        pointsTableLine(table),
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
