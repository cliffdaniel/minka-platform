/**
 * An account's password: the same rules at sign-up, when organizers are added and when the password
 * changes, in the API and in the forms. It is measured in characters (not in UTF-16 units) and in
 * UTF-8 bytes, because bcrypt only uses the first 72 bytes.
 */
export const PASSWORD_MIN_LENGTH = 12;
export const PASSWORD_MAX_BYTES = 72;

/** UTF-8 writes a code point below `below` in `bytes` bytes; anything higher takes the maximum. */
const UTF8_SIZES = [
    { below: 0x80, bytes: 1 },
    { below: 0x800, bytes: 2 },
    { below: 0x1_00_00, bytes: 3 },
] as const;

const UTF8_MAX_BYTES_PER_CHARACTER = 4;

const utf8Size = (code: number): number =>
    UTF8_SIZES.find(({ below }) => code < below)?.bytes ?? UTF8_MAX_BYTES_PER_CHARACTER;

const utf8Bytes = (value: string): number => {
    let bytes = 0;

    for (const character of value) {
        bytes += utf8Size(character.codePointAt(0) ?? 0);
    }

    return bytes;
};

/** Length in characters (code points), not in UTF-16 units. */
const characterCount = (value: string): number => Array.from(value).length;

/** What a new password is missing, or `null` if it meets the rule. */
export const passwordProblem = (password: string): string | null => {
    if (characterCount(password) < PASSWORD_MIN_LENGTH) {
        return `La contraseña debe tener al menos ${PASSWORD_MIN_LENGTH} caracteres.`;
    }

    if (utf8Bytes(password) > PASSWORD_MAX_BYTES) {
        return 'La contraseña es demasiado larga. Usa menos caracteres o menos tildes y símbolos.';
    }

    return null;
};

/** The step of the strength bar for a password that has half the minimum length or more. */
const ALMOST_READY_SHARE = 0.5;

/** Steps of the password strength bar at sign-up (0 = empty, 3 = meets the rule). */
export type PasswordStrength = 0 | 1 | 2 | 3;

/**
 * How far a new password is from passing `passwordProblem`, for the 3-step bar and the hint below
 * the field. It only measures the real rule (length in characters and in bytes): it does not
 * require symbols or uppercase letters that the API does not ask for.
 */
export const passwordStrength = (password: string): { level: PasswordStrength; hint: string } => {
    const length = characterCount(password);
    const rule = `usa al menos ${PASSWORD_MIN_LENGTH} caracteres.`;

    if (!length) {
        return { level: 0, hint: `Usa al menos ${PASSWORD_MIN_LENGTH} caracteres.` };
    }

    const problem = passwordProblem(password);

    if (!problem) {
        return { level: 3, hint: `Lista: tiene ${PASSWORD_MIN_LENGTH} caracteres o más.` };
    }

    if (length >= PASSWORD_MIN_LENGTH) {
        return { level: 1, hint: problem };
    }

    if (length >= Math.ceil(PASSWORD_MIN_LENGTH * ALMOST_READY_SHARE)) {
        return { level: 2, hint: `Casi lista: ${rule}` };
    }

    return { level: 1, hint: `Muy corta: ${rule}` };
};
