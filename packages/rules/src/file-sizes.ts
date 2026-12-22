/**
 * Units for upload limits. Internal to the rules: the package exports each limit in bytes
 * (`PHOTO_MAX_BYTES`, `SELFIE_MAX_BYTES`, ...), not these units.
 */

/** Bytes in a kilobyte, as upload limits count them (1 KB = 1024 bytes). */
export const BYTES_PER_KILOBYTE = 1024;

/** Bytes in a megabyte, as upload limits count them (1 MB = 1024 KB). */
export const BYTES_PER_MEGABYTE = BYTES_PER_KILOBYTE * BYTES_PER_KILOBYTE;
