/**
 * Circuit standings (kits-circuits-mobile, block B): the places within a stage group and the
 * standings of a group, computed from the official results on every read.
 */
import { circuitPoints, circuitPointsTable } from './circuits.js';
import type { CircuitRules } from './circuits.js';

/** Sorts last: a missing position or a person without a place in the final. */
const NO_POSITION = Number.MAX_SAFE_INTEGER;

/** The final counts double when the rules say so. */
const FINAL_POINTS_FACTOR = 2;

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
): (Entry & { rank: number })[] =>
    [...entries]
        .sort((a, b) =>
            byTime
                ? a.timeMs - b.timeMs
                : (a.position ?? NO_POSITION) - (b.position ?? NO_POSITION) || a.timeMs - b.timeMs,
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

/** A person of the group and their best place in each stage they ran. */
interface StandingsPerson {
    name: string;
    positions: Map<string, number>;
}

/** What every row of one group's standings is computed with. */
interface StandingsContext {
    stages: readonly CircuitStandingsStage[];
    rules: CircuitRules;
    table: readonly number[];
    finalStage: CircuitStandingsStage | undefined;
}

/** One person's place and points in one stage, with the stage's order in the circuit. */
interface ScoredStage {
    stageId: string;
    order: number;
    position: number | null;
    points: number | null;
}

/** A stage the person ran. */
interface RunStage extends ScoredStage {
    position: number;
    points: number;
}

/** A row with what the ties are broken by. */
interface RankedRow extends CircuitStandingRow {
    finalPosition: number;
    bestPosition: number;
}

const isRun = (stage: ScoredStage): stage is RunStage =>
    stage.points !== null && stage.position !== null;

/** Each person's best place per stage, from the valid results of the group's stages. */
const positionsByPerson = (
    stages: readonly CircuitStandingsStage[],
    results: readonly CircuitStandingsResult[],
): Map<string, StandingsPerson> => {
    const stageIds = new Set(stages.map((stage) => stage.stageId));
    const people = new Map<string, StandingsPerson>();

    for (const result of results) {
        if (
            !stageIds.has(result.stageId) ||
            !Number.isInteger(result.position) ||
            result.position < 1
        ) {
            continue;
        }

        const person = people.get(result.personKey) ?? {
            name: result.name,
            positions: new Map<string, number>(),
        };

        const current = person.positions.get(result.stageId);

        if (current === undefined || result.position < current) {
            person.positions.set(result.stageId, result.position);
        }

        people.set(result.personKey, person);
    }

    return people;
};

/** The place and points of a person in every stage of the circuit, in stage order. */
const scoreStages = (person: StandingsPerson, context: StandingsContext): ScoredStage[] =>
    context.stages.map((stage, order) => {
        const position = person.positions.get(stage.stageId) ?? null;
        const factor = stage.final && context.rules.doubleFinal ? FINAL_POINTS_FACTOR : 1;

        return {
            stageId: stage.stageId,
            order,
            position,
            points: position === null ? null : circuitPoints(position, context.table) * factor,
        };
    });

/** The stages whose points are in the total: the best N, the earlier stage first on equal points. */
const countedStageIds = (run: readonly RunStage[], bestStages: number | null): Set<string> =>
    new Set(
        [...run]
            .sort((a, b) => b.points - a.points || a.order - b.order)
            .slice(0, bestStages ?? run.length)
            .map((stage) => stage.stageId),
    );

const standingRow = (
    personKey: string,
    person: StandingsPerson,
    context: StandingsContext,
): RankedRow => {
    const scored = scoreStages(person, context);
    const run = scored.filter(isRun);
    const counted = countedStageIds(run, context.rules.bestStages);
    const positions = run.map((stage) => stage.position);

    return {
        personKey,
        name: person.name,
        position: 0,
        total: run
            .filter((stage) => counted.has(stage.stageId))
            .reduce((sum, stage) => sum + stage.points, 0),
        stagesRun: run.length,
        stagesCounted: counted.size,
        wins: positions.filter((position) => position === 1).length,
        finalPosition: context.finalStage
            ? (person.positions.get(context.finalStage.stageId) ?? NO_POSITION)
            : NO_POSITION,
        bestPosition: Math.min(...positions),
        stages: scored.map(({ stageId, position, points }) => ({
            stageId,
            position,
            points,
            counted: counted.has(stageId),
        })),
    };
};

const compareText = (a: string, b: string): number => {
    if (a < b) {
        return -1;
    }

    return a > b ? 1 : 0;
};

/** More points first; ties by stage wins, the final, the best single place, the name and the key. */
const compareRows = (a: RankedRow, b: RankedRow): number =>
    b.total - a.total ||
    b.wins - a.wins ||
    a.finalPosition - b.finalPosition ||
    a.bestPosition - b.bestPosition ||
    a.name.localeCompare(b.name, 'es', { sensitivity: 'base' }) ||
    compareText(a.personKey, b.personKey);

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
    const context: StandingsContext = {
        stages,
        rules,
        table: circuitPointsTable(rules),
        finalStage: [...stages].reverse().find((stage) => stage.final),
    };

    return [...positionsByPerson(stages, results).entries()]
        .map(([personKey, person]) => standingRow(personKey, person, context))
        .filter((row) => row.stagesRun >= rules.minStages)
        .sort(compareRows)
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
