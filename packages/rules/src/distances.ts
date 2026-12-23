/**
 * Distances read from a modality's name («13K», «21,1 km», «Media maratón»): the events catalog
 * filters by them, results show the pace, and the passport adds up kilometers and best times.
 */
import { MILLISECONDS_PER_SECOND, MINUTES_PER_HOUR, SECONDS_PER_MINUTE } from './units.js';

export const HALF_MARATHON_KM = 21.0975;
export const MARATHON_KM = 42.195;

/** What counts as a half marathon or a marathon: «21K» to «21,2 km», «42K» to «42,3 km». */
const HALF_MARATHON_MIN_KM = 21;
const HALF_MARATHON_MAX_KM = 21.2;
const MARATHON_MIN_KM = 42;
const MARATHON_MAX_KM = 42.3;

/** The upper ends of the short distance buckets, in kilometers (each one included). */
const UP_TO_5K_MAX_KM = 5;
const FROM_5_TO_10K_MAX_KM = 10;

const METERS_PER_KILOMETER = 1000;

/** Below this distance, a distance without whole kilometers is said in meters (swimming, track). */
const METERS_LABEL_MAX_KM = 5;

/** Kilometer labels keep one decimal: «10,5K». */
const KM_LABEL_TENTHS = 10;

const SECONDS_PER_HOUR = MINUTES_PER_HOUR * SECONDS_PER_MINUTE;

/** A number with its decimal comma or point: «21,1» or «42.195». */
const NUMBER = String.raw`(\d+(?:[.,]\d+)?)`;
const KILOMETERS = new RegExp(String.raw`${NUMBER}\s*(?:k|km|kms|kilometros?)\b`);
const METERS = new RegExp(String.raw`(\d{1,3}(?:[.,]\d{3})+|${NUMBER.slice(1, -1)})\s*m\b`);

const plainText = (name: string) =>
    name
        .toLowerCase()
        .normalize('NFD')
        .replaceAll(/[\u0300-\u036f]/g, '');

const decimal = (text: string) => Number(text.replace(',', '.'));

/** «1,500» or «1.500» before «m» are thousands, not decimals. */
const meters = (text: string) =>
    /^\d{1,3}(?:[.,]\d{3})+$/.test(text) ? Number(text.replaceAll(/[.,]/g, '')) : decimal(text);

/**
 * Distance in kilometers stated by the name of a modality or of a mark («21K», «13k running»,
 * «7.7K», «21,1 km», «1500 m», «Media maratón», «Maratón»); `null` if the name does not state one
 * («Carrera infantil», «Ultramaratón» without its kilometers). A written number wins over the word:
 * «Ultramaratón 50K» is 50 and «Maratón de Lima 10K» is 10.
 */
export const modalityDistanceKm = (name: string): number | null => {
    const text = plainText(name);
    const km = KILOMETERS.exec(text);

    if (km) {
        return decimal(km[1]);
    }

    const inMeters = METERS.exec(text);

    if (inMeters) {
        return meters(inMeters[1]) / METERS_PER_KILOMETER;
    }

    if (text.includes('ultra')) {
        return null;
    }

    if (/medi[ao]\s*marat/.test(text)) {
        return HALF_MARATHON_KM;
    }

    return text.includes('marat') ? MARATHON_KM : null;
};

export const isHalfMarathon = (km: number | null): boolean =>
    km !== null && km >= HALF_MARATHON_MIN_KM && km <= HALF_MARATHON_MAX_KM;

export const isMarathon = (km: number | null): boolean =>
    km !== null && km >= MARATHON_MIN_KM && km <= MARATHON_MAX_KM;

/** «Media maratón», «Maratón», «10K» or «1500 m». */
export const distanceLabel = (km: number): string => {
    if (isHalfMarathon(km)) {
        return 'Media maratón';
    }

    if (isMarathon(km)) {
        return 'Maratón';
    }

    // Below 5 km, a distance without whole kilometers is said in meters (swimming, track).
    if (km < 1 || (km < METERS_LABEL_MAX_KM && !Number.isInteger(km))) {
        return `${Math.round(km * METERS_PER_KILOMETER)} m`;
    }

    return `${String(Math.round(km * KM_LABEL_TENTHS) / KM_LABEL_TENTHS).replace('.', ',')}K`;
};

/** The distance ranges of the events catalog's «Distancia» filter, shortest first. */
export const DISTANCE_BUCKETS = [
    'upTo5k',
    'from5To10k',
    'from10To21k',
    'over21k',
    'ultra',
] as const;

export type DistanceBucket = (typeof DISTANCE_BUCKETS)[number];

/** What people read for each range. */
export const distanceBucketLabels: Record<DistanceBucket, string> = {
    upTo5k: 'Hasta 5K',
    from5To10k: '5K a 10K',
    from10To21k: '10K a 21K',
    over21k: '21K a 42K',
    ultra: 'Ultra (más de 42K)',
};

/**
 * The range of a distance: up to 5 km, up to 10, up to the half marathon, up to the marathon
 * (both with their tolerance: «21,1 km» is a half marathon, «42,2 km» a marathon) and beyond it
 * (ultra). `null` for an unknown or impossible distance: such an event matches no range.
 */
export const distanceBucket = (km: number | null): DistanceBucket | null => {
    if (km === null || !Number.isFinite(km) || km <= 0) {
        return null;
    }

    if (km <= UP_TO_5K_MAX_KM) {
        return 'upTo5k';
    }

    if (km <= FROM_5_TO_10K_MAX_KM) {
        return 'from5To10k';
    }

    if (km <= HALF_MARATHON_MAX_KM) {
        return 'from10To21k';
    }

    return km <= MARATHON_MAX_KM ? 'over21k' : 'ultra';
};

/** Seconds per kilometer of a time over a distance; `null` without a distance or a time. */
export const paceSecondsPerKm = (timeMs: number, km: number | null): number | null => {
    if (km === null || !Number.isFinite(km) || km <= 0 || !Number.isFinite(timeMs) || timeMs <= 0) {
        return null;
    }

    return Math.round(timeMs / MILLISECONDS_PER_SECOND / km);
};

/** Minutes and seconds of a pace are written with two digits: «5:07». */
const CLOCK_DIGITS = 2;

const twoDigits = (value: number) => String(value).padStart(CLOCK_DIGITS, '0');

/**
 * The pace of a time over a distance, as results show it: «5:12 /km», or «1:02:05 /km» from an
 * hour per kilometer up (a long walk). `null` when the distance is unknown: the pace column hides.
 */
export const formatPace = (timeMs: number, km: number | null): string | null => {
    const pace = paceSecondsPerKm(timeMs, km);

    if (pace === null) {
        return null;
    }

    const hours = Math.floor(pace / SECONDS_PER_HOUR);
    const minutes = Math.floor((pace % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE);
    const seconds = twoDigits(pace % SECONDS_PER_MINUTE);

    return hours ? `${hours}:${twoDigits(minutes)}:${seconds} /km` : `${minutes}:${seconds} /km`;
};
