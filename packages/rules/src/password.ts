/**
 * Contraseña de una cuenta: las mismas reglas en el registro, el alta de organizadores y el cambio
 * de contraseña, en la API y en los formularios. Se mide en caracteres (no en unidades UTF-16) y en
 * bytes UTF-8, porque bcrypt solo usa los primeros 72 bytes.
 */
export const PASSWORD_MIN_LENGTH = 12;
export const PASSWORD_MAX_BYTES = 72;

const utf8Bytes = (value: string) => {
    let bytes = 0;
    for (const character of value) {
        const code = character.codePointAt(0) ?? 0;
        if (code < 0x80) bytes += 1;
        else if (code < 0x800) bytes += 2;
        else if (code < 0x10000) bytes += 3;
        else bytes += 4;
    }
    return bytes;
};

/** Qué le falta a una contraseña nueva, o `null` si cumple. */
export const passwordProblem = (password: string): string | null => {
    if ([...password].length < PASSWORD_MIN_LENGTH) {
        return `La contraseña debe tener al menos ${PASSWORD_MIN_LENGTH} caracteres.`;
    }
    if (utf8Bytes(password) > PASSWORD_MAX_BYTES) {
        return 'La contraseña es demasiado larga. Usa menos caracteres o menos tildes y símbolos.';
    }
    return null;
};
