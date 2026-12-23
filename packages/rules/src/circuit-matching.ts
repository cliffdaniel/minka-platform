/**
 * Circuit matching (kits-circuits-mobile, block B): which standings group a stage's modality and
 * category feed, and which document recognises the same runner across stages.
 */
import { modalityDistanceKm } from './distances.js';
import { normalizeText } from './search.js';

/** Scores of a group suggestion: the same text beats the same distance, which beats one name inside the other. */
const SAME_TEXT_SCORE = 3;
const SAME_DISTANCE_SCORE = 2;
const CONTAINED_SCORE = 1;

/** Two distances closer than this, in kilometres, are the same distance. */
const SAME_DISTANCE_TOLERANCE_KM = 0.01;

/** Letters or digits a document needs to recognise a runner. */
const DOCUMENT_KEY_MIN_LENGTH = 6;

/** Category as compared in the mapping: without accents, case or extra spaces; `''` for the general ranking. */
export const circuitCategoryKey = (category: string | null | undefined): string =>
    normalizeText(category ?? '').replaceAll(/\s+/g, ' ');

/** The category part of a group label: the category itself or «General» without one. */
const groupCategoryLabel = (category: string | null): string => {
    const text = category?.trim();

    if (!text) {
        return 'General';
    }

    return text;
};

/** «24K · General», the label suggested for a modality and category. */
export const circuitGroupLabel = (modalityName: string, category: string | null): string =>
    `${modalityName.trim()} · ${groupCategoryLabel(category)}`;

const labelParts = (label: string) => {
    const [band, ...rest] = label.split(/\s*[·|]\s*|\s+-\s+/);

    return { band, category: rest.join(' ') };
};

const GENERAL = new Set(['', 'general', 'absoluta', 'absoluto', 'todos', 'todas']);

/** The modality and category a group must name, already normalized. */
interface GroupTarget {
    modality: string;
    km: number | null;
    category: string;
}

/** How well a group's band names the modality; 0 when it does not. */
const bandScore = (target: GroupTarget, band: string, bandKm: number | null): number => {
    const { km, modality } = target;
    const bothKnown = km !== null && bandKm !== null;

    if (band === modality) {
        return SAME_TEXT_SCORE;
    }

    if (bothKnown && Math.abs(km - bandKm) < SAME_DISTANCE_TOLERANCE_KM) {
        return SAME_DISTANCE_SCORE;
    }

    // Two known, different distances never match by text («21K» contains «1K»).
    if (!bothKnown && (modality.includes(band) || band.includes(modality))) {
        return CONTAINED_SCORE;
    }

    return 0;
};

/** How well a group's label matches the target; 0 when its category or its band does not. */
const groupScore = (target: GroupTarget, label: string): number => {
    const parts = labelParts(label);
    const band = normalizeText(parts.band);
    const groupCategory = circuitCategoryKey(parts.category);

    const categoryMatches = target.category
        ? groupCategory === target.category
        : GENERAL.has(groupCategory);

    if (!categoryMatches || !band) {
        return 0;
    }

    return bandScore(target, band, modalityDistanceKm(parts.band));
};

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
    const target: GroupTarget = {
        modality: normalizeText(modalityName),
        km: modalityDistanceKm(modalityName),
        category: circuitCategoryKey(category),
    };

    let best: { id: string; score: number } | null = null;

    for (const group of groups) {
        const score = groupScore(target, group.label);

        if (score && (!best || score > best.score)) {
            best = { id: group.id, score };
        }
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
    const key = (value ?? '').replaceAll(/[\s.-]+/g, '').toUpperCase();

    if (key.length < DOCUMENT_KEY_MIN_LENGTH || !/^[A-Z0-9]+$/.test(key) || !/\d/.test(key)) {
        return null;
    }

    if (/^(.)\1+$/.test(key)) {
        return null;
    }

    return key;
};
