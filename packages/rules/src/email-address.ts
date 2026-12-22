/**
 * The email check of the photo forms (buyer, removal request). Internal to the rules; not part of
 * the package's API.
 */

/** Longest email address that mail servers accept (RFC 5321). */
export const EMAIL_MAX_LENGTH = 254;

/** `something@something.something`, without spaces. */
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Whether an address, already trimmed and in lowercase, has an email's length and shape. */
export const isEmailAddress = (email: string): boolean =>
    email.length <= EMAIL_MAX_LENGTH && EMAIL_SHAPE.test(email);
