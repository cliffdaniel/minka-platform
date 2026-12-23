/**
 * Files too big for one request go in parts. The web's hosting (Vercel) refuses request bodies over
 * 4.5 MB before they reach the web, so the browser splits the file and the API joins it.
 */
import { BYTES_PER_MEGABYTE } from './file-sizes.js';

/** Biggest piece of a file sent in one request, in megabytes. */
const UPLOAD_PART_MEGABYTES = 4;

/** A file over this size is uploaded in parts of this size: 4 MB. */
export const UPLOAD_PART_BYTES = UPLOAD_PART_MEGABYTES * BYTES_PER_MEGABYTE;

/** In how many requests a file of this size is uploaded. */
export const uploadPartCount = (size: number): number =>
    Math.max(1, Math.ceil(size / UPLOAD_PART_BYTES));
