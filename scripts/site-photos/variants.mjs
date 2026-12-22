/**
 * Makes the web versions of one photo with sharp: AVIF and WebP at each width (never wider than the
 * original) and a tiny blurred placeholder (LQIP) inlined as a data URL.
 */
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

import { contentHash, FORMATS, variantFile, variantWidths } from './manifest.mjs';

// sharp is a root devDependency of the platform (the backend has its own copy).
const sharp = createRequire(import.meta.url)('sharp');

/** Encoder settings per format: quality chosen for photos seen at full width. */
const ENCODERS = {
    avif: (image) => image.avif({ quality: 50, effort: 4 }),
    webp: (image) => image.webp({ quality: 72, effort: 5 }),
};

/** Content type of each format. */
export const CONTENT_TYPES = { avif: 'image/avif', webp: 'image/webp' };

/** Width of the placeholder: just enough for the colors and shapes under the blur. */
const LQIP_WIDTH = 24;

const LQIP_QUALITY = 40;

/** The tiny WebP placeholder as a `data:` URL (a few hundred bytes). */
export const lqipOf = async (bytes) => {
    const placeholder = await sharp(bytes)
        .rotate()
        .resize({ width: LQIP_WIDTH })
        .webp({ quality: LQIP_QUALITY })
        .toBuffer();

    return `data:image/webp;base64,${placeholder.toString('base64')}`;
};

/** One encoded variant: its bytes and where it goes in the manifest. */
const encode = async ({ bytes, width, format, name }) => {
    const { data, info } = await ENCODERS[format](sharp(bytes).rotate().resize({ width })).toBuffer(
        { resolveWithObject: true },
    );

    return {
        file: name,
        format,
        contentType: CONTENT_TYPES[format],
        width: info.width,
        height: info.height,
        bytes: data,
    };
};

/**
 * Every variant of a photo plus its LQIP and the original's size. `files` holds the bytes to
 * store; `variants` is what the manifest lists, per format, from the narrowest.
 */
export const renderPhoto = async ({ id, path }) => {
    const bytes = await readFile(path);
    const metadata = await sharp(bytes).metadata();
    // The size as shown, after the EXIF orientation is applied.
    const { width, height } = metadata.autoOrient ?? metadata;
    const hash = contentHash(bytes);

    const jobs = FORMATS.flatMap((format) =>
        variantWidths(width).map((variantWidth) => ({
            bytes,
            width: variantWidth,
            format,
            name: variantFile({ id, hash, width: variantWidth, format }),
        })),
    );

    const files = [];

    // One at a time: AVIF encoding already uses every core.
    for (const job of jobs) {
        files.push(await encode(job));
    }

    const variants = Object.fromEntries(
        FORMATS.map((format) => [
            format,
            files
                .filter((file) => file.format === format)
                .map((file) => ({ width: file.width, height: file.height, file: file.file })),
        ]),
    );

    return { width, height, lqip: await lqipOf(bytes), files, variants };
};
