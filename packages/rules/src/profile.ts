/** Lo que se recomienda completar para que el perfil se vea bien en la página pública. */
export type MissingProfilePart = 'description' | 'city' | 'logo' | 'contact';

export const missingProfileParts = (profile: {
    description: string | null;
    city: string | null;
    hasLogo: boolean;
    contactEmail: string | null;
    whatsapp: string | null;
}): MissingProfilePart[] => {
    const missing: MissingProfilePart[] = [];

    if (!profile.description) {
        missing.push('description');
    }

    if (!profile.city) {
        missing.push('city');
    }

    if (!profile.hasLogo) {
        missing.push('logo');
    }

    if (!profile.contactEmail && !profile.whatsapp) {
        missing.push('contact');
    }

    return missing;
};

export const missingPartLabels: Record<MissingProfilePart, string> = {
    description: 'la descripción',
    city: 'la ciudad',
    logo: 'el logo',
    contact: 'un contacto (correo o WhatsApp)',
};

/** «la descripción, la ciudad y el logo». */
export const listMissing = (missing: readonly MissingProfilePart[]): string => {
    const labels = missing.map((part) => missingPartLabels[part]);

    return labels.length > 1
        ? `${labels.slice(0, -1).join(', ')} y ${labels.at(-1)}`
        : (labels[0] ?? '');
};
