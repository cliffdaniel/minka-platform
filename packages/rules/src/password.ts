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

/** Tramos de la barra de seguridad de la contraseña en el registro (0 = vacía, 3 = cumple la regla). */
export type PasswordStrength = 0 | 1 | 2 | 3;

/**
 * Cuánto le falta a una contraseña nueva para cumplir `passwordProblem`, para la barra de 3 tramos
 * y la ayuda debajo del campo. Solo mide la regla real (largo en caracteres y en bytes): no exige
 * símbolos ni mayúsculas que la API no pide.
 */
export const passwordStrength = (password: string): { level: PasswordStrength; hint: string } => {
    const length = [...password].length;
    const rule = `usa al menos ${PASSWORD_MIN_LENGTH} caracteres.`;
    if (!length) return { level: 0, hint: `Usa al menos ${PASSWORD_MIN_LENGTH} caracteres.` };
    const problem = passwordProblem(password);
    if (!problem)
        return { level: 3, hint: `Lista: tiene ${PASSWORD_MIN_LENGTH} caracteres o más.` };
    if (length >= PASSWORD_MIN_LENGTH) return { level: 1, hint: problem };
    if (length >= Math.ceil(PASSWORD_MIN_LENGTH / 2))
        return { level: 2, hint: `Casi lista: ${rule}` };
    return { level: 1, hint: `Muy corta: ${rule}` };
};
