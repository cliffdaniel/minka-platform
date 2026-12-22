/**
 * Image signatures ("magic bytes"): the first bytes that tell a file's real format, whatever its
 * name or its declared type say. Internal to the rules that check uploads; not part of the
 * package's API.
 */

const HEX_RADIX = 16;

/** A signature written in hex, the way format specifications list it: `'ffd8ff'`. */
const fromHex = (hex: string): readonly number[] =>
    Array.from(hex.match(/[\da-f]{2}/giu) ?? [], (pair) => Number.parseInt(pair, HEX_RADIX));

/** A signature written as ASCII text: `'RIFF'`. */
const fromAscii = (text: string): readonly number[] =>
    Array.from(text, (char) => char.charCodeAt(0));

/** JPEG: the start-of-image marker followed by the first byte of the next marker. */
const JPEG_SIGNATURE = fromHex('ffd8ff');

/** PNG: the full eight-byte signature, `\x89PNG\r\n\x1a\n`. */
const PNG_SIGNATURE = fromHex('89504e470d0a1a0a');

/** `\x89PNG`: the first half of the PNG signature. */
const PNG_NAME = fromHex('89504e47');

/** WebP: a RIFF container whose form type, after the four-byte size, is `WEBP`. */
const RIFF_SIGNATURE = fromAscii('RIFF');
const WEBP_FORM_TYPE = fromAscii('WEBP');
const WEBP_FORM_TYPE_OFFSET = 8;

/** Whether `bytes` holds `signature` starting at `offset`. */
const hasSignature = (bytes: Uint8Array, signature: readonly number[], offset = 0): boolean =>
    bytes.length >= offset + signature.length &&
    signature.every((byte, index) => bytes[offset + index] === byte);

export const isJpeg = (bytes: Uint8Array): boolean => hasSignature(bytes, JPEG_SIGNATURE);

/** A PNG with its whole eight-byte signature. */
export const isPng = (bytes: Uint8Array): boolean => hasSignature(bytes, PNG_SIGNATURE);

/**
 * The looser PNG check of the payment captures and the Yape QR: `\x89PNG` at the start of a file
 * at least as long as the full signature.
 */
export const looksLikePng = (bytes: Uint8Array): boolean =>
    bytes.length >= PNG_SIGNATURE.length && hasSignature(bytes, PNG_NAME);

export const isWebp = (bytes: Uint8Array): boolean =>
    hasSignature(bytes, RIFF_SIGNATURE) &&
    hasSignature(bytes, WEBP_FORM_TYPE, WEBP_FORM_TYPE_OFFSET);
