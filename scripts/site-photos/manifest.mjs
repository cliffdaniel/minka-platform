/**
 * The manifest of the site photos: what the web reads to show them (`site-photos/manifest.json` in
 * the media storage, served by `GET /api/site-photos`). Each variant file is named after the
 * photo, a hash of its bytes and its width, so it can be cached for good and a new version never
 * collides with an old one.
 */
import { createHash } from 'node:crypto';

/** Folder of the site photos in the media storage. */
export const STORAGE_PREFIX = 'site-photos/';

/** The manifest's key in the media storage. */
export const MANIFEST_KEY = `${STORAGE_PREFIX}manifest.json`;

/** Version of the manifest format; the web refuses one it does not know. */
export const MANIFEST_VERSION = 1;

/**
 * Bump it when the encoding settings change: every variant gets a new name, so caches never keep
 * an image made with the old settings.
 */
export const ENCODING_VERSION = 'e1';

/** Widths generated below the photo's own width (never upscaled). */
export const STANDARD_WIDTHS = [320, 640, 960, 1280, 1600];

/** The widest variant, even when the original is larger. */
export const MAX_WIDTH = 1920;

/** The formats generated for every width, best first. */
export const FORMATS = ['avif', 'webp'];

const HASH_LENGTH = 10;

/** The widths to generate for an original `sourceWidth` pixels wide. */
export const variantWidths = (sourceWidth) => {
    const largest = Math.min(sourceWidth, MAX_WIDTH);

    return [...STANDARD_WIDTHS.filter((width) => width < largest), largest];
};

/** Short hash of the original's bytes and the encoding settings. */
export const contentHash = (bytes) =>
    createHash('sha256').update(bytes).update(ENCODING_VERSION).digest('hex').slice(0, HASH_LENGTH);

/** File name of one variant: `hero-trail-3f2a1b9c0d-640.avif`. */
export const variantFile = ({ id, hash, width, format }) => `${id}-${hash}-${width}.${format}`;

/** The visible credit, as the web shows it under or on the photo. */
export const creditOf = ({ author, source }) => `Foto: ${author} · ${source}`;

/** One manifest entry: the photo's description plus its size, LQIP and variant files. */
export const manifestEntry = (photo, { width, height, lqip, variants }) => ({
    id: photo.id,
    alt: photo.alt,
    width,
    height,
    focalPoint: photo.focalPoint,
    lqip,
    author: photo.author,
    source: photo.source,
    license: photo.license,
    licenseUrl: photo.licenseUrl,
    credit: creditOf(photo),
    disciplines: photo.disciplines,
    cities: photo.cities,
    sections: photo.sections,
    minors: photo.minors,
    variants,
});

/** The whole manifest. */
export const buildManifest = (entries, generatedAt = new Date()) => ({
    version: MANIFEST_VERSION,
    generatedAt: generatedAt.toISOString(),
    photos: entries,
});

/** Every variant file a manifest names. */
export const manifestFiles = (manifest) =>
    manifest.photos.flatMap((photo) =>
        FORMATS.flatMap((format) => photo.variants[format].map((variant) => variant.file)),
    );
