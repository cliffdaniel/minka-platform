/**
 * The site photo pack's own description (`site-photos.json` next to the photos): what each photo
 * shows (Spanish alt text), who took it, its license, its focal point and where it fits. A photo
 * without any of those is refused: no credit, no photo.
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';

/** The pack the owner approved on December 22, 2026, relative to the platform root. */
export const DEFAULT_SOURCE_DIR = '.agents/tasks/archive/web-redesign/reference/photos';

/** The description file inside the pack. */
export const SOURCE_FILE = 'site-photos.json';

/** The event disciplines, as the API and the web name them (`EventSport`). */
export const DISCIPLINES = [
    'running',
    'athletics',
    'trail',
    'triathlon',
    'duathlon',
    'cycling',
    'swimming',
    'fitness',
    'other',
];

/** Where a photo may be used on the site. */
export const SECTIONS = ['hero', 'discipline', 'city', 'auth', 'invitation', 'event-fallback'];

/** Shortest alt text that still says what the photo shows. */
const MIN_ALT_LENGTH = 12;

const imageFile = /^[a-z0-9]+(?:-[a-z0-9]+)*\.(?:jpe?g|png|webp)$/;

const text = (value) => (typeof value === 'string' ? value.trim() : '');

const isUnit = (value) => typeof value === 'number' && value >= 0 && value <= 1;

const isHttpsUrl = (value) => {
    try {
        return new URL(value).protocol === 'https:';
    } catch {
        return false;
    }
};

const listOf = (value) =>
    Array.isArray(value) ? value.map((item) => text(item)).filter(Boolean) : null;

/** The problems of one list field: not a list, or values outside `allowed`. */
const listProblems = ({ label, value, allowed }) => {
    const list = listOf(value);

    if (!list) {
        return [`${label} must be a list`];
    }

    const unknown = allowed ? list.filter((item) => !allowed.includes(item)) : [];

    return unknown.length ? [`${label} has unknown values: ${unknown.join(', ')}`] : [];
};

const creditProblems = (photo) =>
    [
        ['author', text(photo.author)],
        ['source', text(photo.source)],
        ['license', text(photo.license)],
    ]
        .filter(([, value]) => !value)
        .map(([field]) => `${field} is missing (no credit, no photo)`);

const shapeProblems = (photo) => [
    ...(imageFile.test(text(photo.file))
        ? []
        : ['file must be a plain kebab-case .jpg, .png or .webp name']),
    ...(text(photo.alt).length >= MIN_ALT_LENGTH
        ? []
        : [`alt must describe the photo in Spanish (${MIN_ALT_LENGTH}+ characters)`]),
    ...(isHttpsUrl(text(photo.licenseUrl)) ? [] : ['licenseUrl must be an https address']),
    ...(isUnit(photo.focalPoint?.x) && isUnit(photo.focalPoint?.y)
        ? []
        : ['focalPoint needs x and y between 0 and 1']),
    ...(typeof photo.minors === 'boolean' ? [] : ['minors must be true or false']),
];

/** Every problem of one photo entry, as readable sentences. */
export const photoProblems = (photo) => {
    if (!photo || typeof photo !== 'object') {
        return ['is not an object'];
    }

    return [
        ...shapeProblems(photo),
        ...creditProblems(photo),
        ...listProblems({ label: 'disciplines', value: photo.disciplines, allowed: DISCIPLINES }),
        ...listProblems({ label: 'cities', value: photo.cities }),
        ...listProblems({ label: 'sections', value: photo.sections, allowed: SECTIONS }),
    ];
};

/** The photo's id: its file name without the extension (`hero-trail.jpg` → `hero-trail`). */
export const photoId = (file) => file.replace(/\.[a-z]+$/, '');

/** The clean entry of a valid photo. */
const cleanPhoto = (photo) => ({
    id: photoId(text(photo.file)),
    file: text(photo.file),
    alt: text(photo.alt),
    author: text(photo.author),
    source: text(photo.source),
    license: text(photo.license),
    licenseUrl: text(photo.licenseUrl),
    focalPoint: { x: photo.focalPoint.x, y: photo.focalPoint.y },
    disciplines: listOf(photo.disciplines),
    cities: listOf(photo.cities),
    sections: listOf(photo.sections),
    minors: photo.minors,
});

/**
 * Validates the pack description. Returns the clean photos and the problems found; any problem
 * means nothing is published.
 */
export const parseSource = (description) => {
    const entries = Array.isArray(description?.photos) ? description.photos : null;

    if (!entries?.length) {
        return { photos: [], problems: ['The description has no "photos" list.'] };
    }

    const problems = entries.flatMap((photo, index) =>
        photoProblems(photo).map(
            (problem) => `${text(photo?.file) || `photo ${index + 1}`}: ${problem}.`,
        ),
    );

    const files = entries.map((photo) => text(photo?.file));
    const repeated = files.filter((file, index) => file && files.indexOf(file) !== index);

    if (repeated.length) {
        problems.push(`Repeated files: ${[...new Set(repeated)].join(', ')}.`);
    }

    return { photos: problems.length ? [] : entries.map(cleanPhoto), problems };
};

/** Reads and validates `site-photos.json` in the pack folder. */
export const readSource = async (directory) => {
    const raw = await readFile(path.join(directory, SOURCE_FILE), 'utf8');

    return parseSource(JSON.parse(raw));
};
