import { BRAND_NAME } from './beta';
import { categoryLooksMinor } from './face-search';
import { isDocumentType, normalizeDocument, normalizePhone } from './registrations';
import type { DocumentType } from './registrations';

/**
 * Perfil del deportista (ROL-01) y personas a cargo (ROL-02, DEC-06): quién es, qué practica, su
 * kit, su contacto de emergencia y, aparte y con consentimiento propio, su salud. Lo usan la API
 * para validar y la web para los formularios, con los mismos mensajes.
 */

/** Desde esta edad una persona tiene cuenta propia; antes la gestiona un adulto apoderado (DEC-06). */
export const ADULT_AGE = 18;

export type Sex = 'female' | 'male' | 'undisclosed';

export const sexLabels: Record<Sex, string> = {
    female: 'Femenino',
    male: 'Masculino',
    undisclosed: 'Prefiero no decir',
};

export const isSex = (value: unknown): value is Sex =>
    typeof value === 'string' && Object.hasOwn(sexLabels, value);

/** Disciplinas de la visión del producto. La lista es abierta: «Otra» lleva su nombre. */
export type AthleteDiscipline =
    | 'running'
    | 'trail'
    | 'cycling'
    | 'swimming'
    | 'multisport'
    | 'fitness'
    | 'recreation'
    | 'other';

export const athleteDisciplineLabels: Record<AthleteDiscipline, string> = {
    running: 'Running y atletismo',
    trail: 'Trail',
    cycling: 'Ciclismo',
    swimming: 'Natación',
    multisport: 'Multideporte',
    fitness: 'Fitness competitivo',
    recreation: 'Recreación y caminatas',
    other: 'Otra disciplina',
};

export const isAthleteDiscipline = (value: unknown): value is AthleteDiscipline =>
    typeof value === 'string' && Object.hasOwn(athleteDisciplineLabels, value);

export type SportLevel = 'beginner' | 'intermediate' | 'advanced' | 'elite';

export const sportLevelLabels: Record<SportLevel, string> = {
    beginner: 'Empezando',
    intermediate: 'Intermedio',
    advanced: 'Avanzado',
    elite: 'Élite',
};

export const isSportLevel = (value: unknown): value is SportLevel =>
    typeof value === 'string' && Object.hasOwn(sportLevelLabels, value);

/** Tallas de polo: de niño (4 a 14) y de adulto (XS a XXL). */
export const SHIRT_SIZES = [
    '4',
    '6',
    '8',
    '10',
    '12',
    '14',
    'XS',
    'S',
    'M',
    'L',
    'XL',
    'XXL',
] as const;
export type ShirtSize = (typeof SHIRT_SIZES)[number];

export const shirtSizeLabel = (size: string) => (/^\d+$/.test(size) ? `Niño ${size}` : size);

export const isShirtSize = (value: unknown): value is ShirtSize =>
    typeof value === 'string' && (SHIRT_SIZES as readonly string[]).includes(value);

/** Regiones del Perú (24 departamentos y la Provincia Constitucional del Callao). */
export const PERU_REGIONS = [
    'Amazonas',
    'Áncash',
    'Apurímac',
    'Arequipa',
    'Ayacucho',
    'Cajamarca',
    'Callao',
    'Cusco',
    'Huancavelica',
    'Huánuco',
    'Ica',
    'Junín',
    'La Libertad',
    'Lambayeque',
    'Lima',
    'Loreto',
    'Madre de Dios',
    'Moquegua',
    'Pasco',
    'Piura',
    'Puno',
    'San Martín',
    'Tacna',
    'Tumbes',
    'Ucayali',
] as const;

export const isPeruRegion = (value: unknown): value is (typeof PERU_REGIONS)[number] =>
    typeof value === 'string' && (PERU_REGIONS as readonly string[]).includes(value);

export type PeruRegion = (typeof PERU_REGIONS)[number];

const regionKey = (text: string) =>
    text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z ]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

/** Ciudades y lugares de eventos frecuentes que no se llaman como su región. */
const CITY_REGIONS: Record<string, PeruRegion> = {
    chachapoyas: 'Amazonas',
    huaraz: 'Áncash',
    chimbote: 'Áncash',
    caraz: 'Áncash',
    abancay: 'Apurímac',
    andahuaylas: 'Apurímac',
    huamanga: 'Ayacucho',
    'machu picchu': 'Cusco',
    urubamba: 'Cusco',
    'valle sagrado': 'Cusco',
    pisac: 'Cusco',
    ollantaytambo: 'Cusco',
    paracas: 'Ica',
    nasca: 'Ica',
    nazca: 'Ica',
    pisco: 'Ica',
    chincha: 'Ica',
    huacachina: 'Ica',
    huancayo: 'Junín',
    tarma: 'Junín',
    jauja: 'Junín',
    'la merced': 'Junín',
    trujillo: 'La Libertad',
    huanchaco: 'La Libertad',
    chiclayo: 'Lambayeque',
    miraflores: 'Lima',
    barranco: 'Lima',
    'san isidro': 'Lima',
    surco: 'Lima',
    'santiago de surco': 'Lima',
    'la molina': 'Lima',
    chorrillos: 'Lima',
    'san borja': 'Lima',
    lurin: 'Lima',
    'punta hermosa': 'Lima',
    'punta negra': 'Lima',
    asia: 'Lima',
    canete: 'Lima',
    huacho: 'Lima',
    chosica: 'Lima',
    cieneguilla: 'Lima',
    iquitos: 'Loreto',
    'puerto maldonado': 'Madre de Dios',
    ilo: 'Moquegua',
    'cerro de pasco': 'Pasco',
    oxapampa: 'Pasco',
    mancora: 'Piura',
    sullana: 'Piura',
    talara: 'Piura',
    juliaca: 'Puno',
    tarapoto: 'San Martín',
    moyobamba: 'San Martín',
    pucallpa: 'Ucayali',
};

const REGION_KEYS = new Map(PERU_REGIONS.map((region) => [regionKey(region), region] as const));

/**
 * La región de una ciudad o lugar escrito a mano («Arequipa», «Trujillo», «Miraflores, Lima»). Sin
 * GPS: sirve para «cerca de mí» con la región del perfil. `null` si no se reconoce.
 */
export const regionForCity = (city: string | null | undefined): PeruRegion | null => {
    if (!city) return null;
    const key = regionKey(city);
    if (!key) return null;
    const parts = [key, ...key.split(' ')];
    const direct = REGION_KEYS.get(key) ?? CITY_REGIONS[key];
    if (direct) return direct;
    // «Miraflores, Lima» o «Playa Asia - Cañete»: la primera parte reconocida, de más larga a más corta.
    const pieces = city
        .split(/[,\-–/()]/)
        .map(regionKey)
        .filter(Boolean);
    const found = [...pieces, ...parts]
        .map((piece) => REGION_KEYS.get(piece) ?? CITY_REGIONS[piece])
        .find((region) => region !== undefined);
    return found ?? null;
};

export const BLOOD_TYPES = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'] as const;

/** Edad cumplida en una fecha (en Lima); `null` si la fecha de nacimiento no es válida. */
export const ageOn = (
    birthDate: string | null | undefined,
    at: Date | number | string,
): number | null => {
    if (!birthDate || !/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) return null;
    const time = typeof at === 'number' ? at : new Date(at).getTime();
    if (!Number.isFinite(time)) return null;
    // La fecha del día en Lima (UTC−5 todo el año).
    const lima = new Date(time - 5 * 3_600_000).toISOString().slice(0, 10);
    const [by, bm, bd] = birthDate.split('-').map(Number);
    const [y, m, d] = lima.split('-').map(Number);
    let age = y - by;
    if (m < bm || (m === bm && d < bd)) age -= 1;
    return age;
};

/** ¿Es menor de 18 en esa fecha? Una fecha inválida no cuenta como menor. */
export const isMinorOn = (birthDate: string | null | undefined, at: Date | number | string) => {
    const age = ageOn(birthDate, at);
    return age !== null && age < ADULT_AGE;
};

// ---------------------------------------------------------------------------------------------
// Apoderados y consentimientos (texto versionado: si cambia, se sube la versión).
// ---------------------------------------------------------------------------------------------

export type GuardianRelationship = 'mother' | 'father' | 'legal_guardian' | 'authorized';

export const guardianRelationshipLabels: Record<GuardianRelationship, string> = {
    mother: 'Madre',
    father: 'Padre',
    legal_guardian: 'Tutor legal',
    authorized: 'Otro apoderado autorizado',
};

export const isGuardianRelationship = (value: unknown): value is GuardianRelationship =>
    typeof value === 'string' && Object.hasOwn(guardianRelationshipLabels, value);

export const GUARDIAN_CONSENT_VERSION = '2026-12-20';

export const guardianDeclarationText = `Declaro que soy su madre, padre o tutor legal, o que tengo la autorización de ellos para registrarlo, y acepto que ${BRAND_NAME} trate los datos de esta persona menor de edad según la política de privacidad.`;

export const HEALTH_CONSENT_VERSION = '2026-12-20';

export const healthConsentText = `Autorizo a ${BRAND_NAME} a guardar estos datos de salud, que son sensibles, solo para que el organizador de un evento en el que esté inscrito los consulte en caso de emergencia. Puedo retirar esta autorización cuando quiera y los datos se borran.`;

export const PARTICIPATION_AUTHORIZATION_VERSION = '2026-12-15';

/** Autorización del apoderado para que un menor participe (texto por defecto si el organizador no tiene uno). */
export const participationAuthorizationText = (participantName: string, eventTitle: string) =>
    `Como su apoderado, autorizo a ${participantName} a participar en ${eventTitle}, declaro que está en condiciones de hacerlo y acepto las condiciones del evento.`;

export const guardianMessages = {
    declaration: 'Marca la declaración del apoderado para agregar a esta persona.',
    relationship: 'Elige tu relación con esta persona.',
    notMinor:
        'Solo puedes agregar como persona a tu cargo a alguien menor de 18 años. Si ya es mayor de edad, puede crear su propia cuenta.',
    documentTaken:
        'Esa persona ya está registrada por otro apoderado. Pídele que te invite como apoderado.',
    onlyPrimaryRemoves: 'Solo el apoderado principal puede quitar a otro apoderado.',
    turnedAdult: 'Ya cumplió 18 años: puede tener su propia cuenta.',
} as const;

// ---------------------------------------------------------------------------------------------
// Datos del perfil.
// ---------------------------------------------------------------------------------------------

export interface DisciplineInput {
    discipline: string;
    level: string;
    /** Nombre de la disciplina si es «Otra». */
    name?: string;
}

export interface PersonalBestInput {
    id?: string;
    discipline: string;
    /** Por ejemplo «10K», «21 km», «1500 m». */
    distance: string;
    /** `h:mm:ss` o `mm:ss`. */
    time: string;
    /** `AAAA-MM-DD`. */
    date: string;
    eventName?: string;
    url?: string;
}

/** Lo que se escribe en el formulario del perfil. Todo opcional: cada sección se guarda por separado. */
export interface AthleteProfileInput {
    firstName: string;
    lastName: string;
    documentType: string;
    documentNumber: string;
    birthDate: string;
    sex: string;
    phone: string;
    /** Código ISO del país de residencia; `PE` por defecto. */
    country: string;
    region: string;
    province: string;
    district: string;
    club: string;
    shirtSize: string;
    shoeSize: string;
    emergencyName: string;
    emergencyRelationship: string;
    emergencyPhone: string;
    disciplines: DisciplineInput[];
    personalBests: PersonalBestInput[];
}

export type AthleteProfileField = keyof AthleteProfileInput;

export const athleteProfileFieldLabels: Record<AthleteProfileField, string> = {
    firstName: 'Nombres',
    lastName: 'Apellidos',
    documentType: 'Tipo de documento',
    documentNumber: 'Número de documento',
    birthDate: 'Fecha de nacimiento',
    sex: 'Sexo',
    phone: 'Celular',
    country: 'País de residencia',
    region: 'Región',
    province: 'Provincia',
    district: 'Distrito',
    club: 'Club o equipo',
    shirtSize: 'Talla de polo',
    shoeSize: 'Talla de zapatilla',
    emergencyName: 'Nombre del contacto de emergencia',
    emergencyRelationship: 'Parentesco',
    emergencyPhone: 'Celular del contacto de emergencia',
    disciplines: 'Disciplinas',
    personalBests: 'Marcas personales',
};

export const athleteProfileMessages: Record<AthleteProfileField, string> & { adultOnly: string } = {
    firstName: 'Escribe los nombres (de 2 a 80 caracteres).',
    lastName: 'Escribe los apellidos (de 2 a 80 caracteres).',
    documentType: 'Elige el tipo de documento.',
    documentNumber:
        'Revisa el número: el DNI tiene 8 dígitos; el carné de extranjería, de 8 a 12 caracteres; el pasaporte, de 6 a 12.',
    birthDate: 'Ingresa una fecha de nacimiento válida.',
    sex: 'Elige una opción: femenino, masculino o prefiero no decir.',
    phone: 'Ingresa un celular peruano de 9 dígitos o uno internacional con +.',
    country: 'Elige el país de residencia.',
    region: 'Elige una región del Perú.',
    province: 'Escribe la provincia (hasta 60 caracteres).',
    district: 'Escribe el distrito (hasta 60 caracteres).',
    club: 'El club o equipo tiene hasta 120 caracteres.',
    shirtSize: 'Elige una talla de polo de la lista.',
    shoeSize: 'Escribe la talla de zapatilla, por ejemplo 40 o 8.5.',
    emergencyName: 'Escribe el nombre del contacto de emergencia (de 2 a 120 caracteres).',
    emergencyRelationship:
        'Escribe el parentesco (hasta 40 caracteres), por ejemplo «madre» o «pareja».',
    emergencyPhone:
        'Ingresa el celular del contacto de emergencia: peruano de 9 dígitos o internacional con +.',
    disciplines: 'Elige cada disciplina y su nivel (hasta 8).',
    personalBests:
        'Revisa tus marcas: disciplina, distancia, tiempo (h:mm:ss) y una fecha pasada (hasta 20).',
    adultOnly:
        'Para tener tu propia cuenta necesitas 18 años o más. Un adulto puede agregarte como persona a su cargo.',
};

export interface DisciplineValue {
    discipline: AthleteDiscipline;
    level: SportLevel;
    name?: string;
}

export interface PersonalBestValue {
    id: string;
    discipline: AthleteDiscipline;
    distance: string;
    /** Segundos. */
    seconds: number;
    date: string;
    eventName?: string;
    url?: string;
}

/** Valores ya normalizados, solo de los campos enviados. */
export interface AthleteProfileValues {
    firstName?: string;
    lastName?: string;
    documentType?: DocumentType | null;
    documentNumber?: string | null;
    birthDate?: string | null;
    sex?: Sex | null;
    phone?: string | null;
    country?: string;
    region?: string | null;
    province?: string | null;
    district?: string | null;
    club?: string | null;
    shirtSize?: ShirtSize | null;
    shoeSize?: string | null;
    emergencyName?: string | null;
    emergencyRelationship?: string | null;
    emergencyPhone?: string | null;
    disciplines?: DisciplineValue[];
    personalBests?: PersonalBestValue[];
}

const clean = (value: string) => value.trim().replace(/\s+/g, ' ');
const textBetween = (value: string, min: number, max: number) => {
    const text = clean(value);
    return text.length >= min && text.length <= max ? text : null;
};

const validDate = (value: string) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const time = Date.parse(`${value}T00:00:00Z`);
    return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value;
};

/** `h:mm:ss`, `mm:ss` o `ss` → segundos; `null` si no es un tiempo válido (menos de 100 horas). */
export const parseDuration = (value: string): number | null => {
    const parts = value.trim().split(':');
    if (!parts.length || parts.length > 3 || parts.some((part) => !/^\d{1,2}$/.test(part)))
        return null;
    const numbers = parts.map(Number);
    if (numbers.slice(1).some((part) => part > 59)) return null;
    const seconds = numbers.reduce((total, part) => total * 60 + part, 0);
    return seconds > 0 ? seconds : null;
};

/** Segundos → `h:mm:ss` (o `mm:ss` si es menos de una hora). */
export const formatDuration = (seconds: number) => {
    const total = Math.round(seconds);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    const pad = (n: number) => String(n).padStart(2, '0');
    return h ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
};

/** Enlace `http` o `https` sin espacios (hasta 500 caracteres); `null` si no lo es. */
const httpUrl = (value: string) => {
    const url = value.trim();
    return url.length <= 500 && /^https?:\/\/[^\s/$.?#][^\s]*$/i.test(url) ? url : null;
};

export interface CheckProfileOptions {
    now: number;
    /** `minor`: perfil de una persona a cargo (debe tener menos de 18); `adult`: el titular de la cuenta. */
    kind: 'adult' | 'minor';
    /** Para los ID de las marcas nuevas. */
    newId?: () => string;
}

const randomId = () => Math.random().toString(36).slice(2, 12);

/**
 * Valida y normaliza solo los campos enviados. Un campo opcional vacío se guarda como `null`
 * (para poder borrarlo); nombres, apellidos y fecha de nacimiento no se pueden vaciar.
 */
export const checkAthleteProfile = (
    input: Partial<AthleteProfileInput>,
    options: CheckProfileOptions,
) => {
    const errors: Partial<Record<AthleteProfileField, string>> = {};
    const values: AthleteProfileValues = {};
    const has = (field: AthleteProfileField) => input[field] !== undefined;
    const optionalText = (
        field: 'province' | 'district' | 'club' | 'emergencyRelationship',
        max: number,
    ) => {
        if (!has(field)) return;
        const raw = String(input[field] ?? '');
        if (!raw.trim()) values[field] = null;
        else if (clean(raw).length > max) errors[field] = athleteProfileMessages[field];
        else values[field] = clean(raw);
    };

    for (const field of ['firstName', 'lastName'] as const) {
        if (!has(field)) continue;
        const text = textBetween(String(input[field] ?? ''), 2, 80);
        if (text) values[field] = text;
        else errors[field] = athleteProfileMessages[field];
    }

    if (has('documentType') || has('documentNumber')) {
        const typeRaw = String(input.documentType ?? '');
        const numberRaw = String(input.documentNumber ?? '');
        if (!typeRaw && !numberRaw.trim()) {
            values.documentType = null;
            values.documentNumber = null;
        } else if (!isDocumentType(typeRaw)) {
            errors.documentType = athleteProfileMessages.documentType;
        } else {
            const number = normalizeDocument(typeRaw, numberRaw);
            if (!number) errors.documentNumber = athleteProfileMessages.documentNumber;
            else {
                values.documentType = typeRaw;
                values.documentNumber = number;
            }
        }
    }

    if (has('birthDate')) {
        const value = String(input.birthDate ?? '').trim();
        const time = Date.parse(`${value}T00:00:00Z`);
        if (
            !validDate(value) ||
            time >= options.now ||
            time < options.now - 110 * 365.25 * 86_400_000
        ) {
            errors.birthDate = athleteProfileMessages.birthDate;
        } else {
            const minor = isMinorOn(value, options.now);
            if (options.kind === 'minor' && !minor) errors.birthDate = guardianMessages.notMinor;
            else if (options.kind === 'adult' && minor)
                errors.birthDate = athleteProfileMessages.adultOnly;
            else values.birthDate = value;
        }
    }

    if (has('sex')) {
        const value = String(input.sex ?? '');
        if (!value) values.sex = null;
        else if (isSex(value)) values.sex = value;
        else errors.sex = athleteProfileMessages.sex;
    }

    for (const field of ['phone', 'emergencyPhone'] as const) {
        if (!has(field)) continue;
        const raw = String(input[field] ?? '');
        if (!raw.trim()) values[field] = null;
        else {
            const phone = normalizePhone(raw);
            if (phone) values[field] = phone;
            else errors[field] = athleteProfileMessages[field];
        }
    }

    if (has('country')) {
        const value =
            String(input.country ?? '')
                .trim()
                .toUpperCase() || 'PE';
        if (/^[A-Z]{2}$/.test(value)) values.country = value;
        else errors.country = athleteProfileMessages.country;
    }

    if (has('region')) {
        const value = String(input.region ?? '').trim();
        if (!value) values.region = null;
        else if (isPeruRegion(value)) values.region = value;
        else errors.region = athleteProfileMessages.region;
    }
    optionalText('province', 60);
    optionalText('district', 60);
    optionalText('club', 120);
    optionalText('emergencyRelationship', 40);

    if (has('emergencyName')) {
        const raw = String(input.emergencyName ?? '');
        if (!raw.trim()) values.emergencyName = null;
        else {
            const text = textBetween(raw, 2, 120);
            if (text) values.emergencyName = text;
            else errors.emergencyName = athleteProfileMessages.emergencyName;
        }
    }

    if (has('shirtSize')) {
        const value = String(input.shirtSize ?? '')
            .trim()
            .toUpperCase();
        if (!value) values.shirtSize = null;
        else if (isShirtSize(value)) values.shirtSize = value;
        else errors.shirtSize = athleteProfileMessages.shirtSize;
    }

    if (has('shoeSize')) {
        const value = String(input.shoeSize ?? '')
            .trim()
            .replace(',', '.');
        if (!value) values.shoeSize = null;
        else if (/^\d{1,2}(\.5)?$/.test(value)) values.shoeSize = value;
        else errors.shoeSize = athleteProfileMessages.shoeSize;
    }

    if (has('disciplines')) {
        const list = Array.isArray(input.disciplines) ? input.disciplines : null;
        const parsed: DisciplineValue[] = [];
        const ok =
            list !== null &&
            list.length <= 8 &&
            list.every((item) => {
                if (!item || !isAthleteDiscipline(item.discipline) || !isSportLevel(item.level))
                    return false;
                const name =
                    item.discipline === 'other'
                        ? textBetween(String(item.name ?? ''), 2, 40)
                        : null;
                if (item.discipline === 'other' && !name) return false;
                if (
                    parsed.some(
                        (existing) =>
                            existing.discipline === item.discipline &&
                            existing.name === (name ?? undefined),
                    )
                )
                    return false;
                parsed.push({
                    discipline: item.discipline,
                    level: item.level,
                    ...(name ? { name } : {}),
                });
                return true;
            });
        if (ok) values.disciplines = parsed;
        else errors.disciplines = athleteProfileMessages.disciplines;
    }

    if (has('personalBests')) {
        const list = Array.isArray(input.personalBests) ? input.personalBests : null;
        const parsed: PersonalBestValue[] = [];
        const newId = options.newId ?? randomId;
        const today = new Date(options.now - 5 * 3_600_000).toISOString().slice(0, 10);
        const ok =
            list !== null &&
            list.length <= 20 &&
            list.every((item) => {
                if (!item || !isAthleteDiscipline(item.discipline)) return false;
                const distance = textBetween(String(item.distance ?? ''), 1, 40);
                const seconds = parseDuration(String(item.time ?? ''));
                const date = String(item.date ?? '').trim();
                if (!distance || !seconds || !validDate(date) || date > today) return false;
                const eventName = item.eventName?.trim()
                    ? textBetween(item.eventName, 2, 120)
                    : undefined;
                if (eventName === null) return false;
                const url = item.url?.trim() ? httpUrl(item.url) : undefined;
                if (url === null) return false;
                const id =
                    typeof item.id === 'string' && /^[a-z0-9-]{4,40}$/i.test(item.id)
                        ? item.id
                        : newId();
                parsed.push({
                    id,
                    discipline: item.discipline,
                    distance,
                    seconds,
                    date,
                    ...(eventName ? { eventName } : {}),
                    ...(url ? { url } : {}),
                });
                return true;
            });
        if (ok) values.personalBests = parsed;
        else errors.personalBests = athleteProfileMessages.personalBests;
    }

    return { errors, values };
};

// ---------------------------------------------------------------------------------------------
// Salud (opcional y sensible).
// ---------------------------------------------------------------------------------------------

export interface HealthInput {
    bloodType: string;
    allergies: string;
    conditions: string;
    medications: string;
    insurance: string;
}

export type HealthField = keyof HealthInput;

export const healthFieldLabels: Record<HealthField, string> = {
    bloodType: 'Grupo sanguíneo',
    allergies: 'Alergias',
    conditions: 'Condiciones médicas relevantes',
    medications: 'Medicamentos',
    insurance: 'Seguro médico',
};

export const healthMessages = {
    consent: 'Para guardar datos de salud, marca la autorización.',
    bloodType: 'Elige un grupo sanguíneo de la lista.',
    text: 'Cada dato de salud tiene hasta 300 caracteres.',
    empty: 'Escribe al menos un dato de salud o retira la autorización.',
} as const;

export type HealthValues = Partial<Record<HealthField, string>>;

/** Datos de salud normalizados; los vacíos no se guardan. */
export const checkHealth = (input: Partial<HealthInput>) => {
    const errors: Partial<Record<HealthField, string>> = {};
    const values: HealthValues = {};
    const blood = String(input.bloodType ?? '')
        .trim()
        .toUpperCase();
    if (blood) {
        if ((BLOOD_TYPES as readonly string[]).includes(blood)) values.bloodType = blood;
        else errors.bloodType = healthMessages.bloodType;
    }
    for (const field of ['allergies', 'conditions', 'medications', 'insurance'] as const) {
        const text = clean(String(input[field] ?? ''));
        if (!text) continue;
        if (text.length > 300) errors[field] = healthMessages.text;
        else values[field] = text;
    }
    return { errors, values, empty: Object.keys(values).length === 0 };
};

// ---------------------------------------------------------------------------------------------
// Qué falta para inscribirse y cuánto está completo.
// ---------------------------------------------------------------------------------------------

export interface ProfileSnapshot {
    firstName?: string | null;
    lastName?: string | null;
    documentType?: string | null;
    documentNumber?: string | null;
    birthDate?: string | null;
    sex?: string | null;
    phone?: string | null;
    country?: string | null;
    region?: string | null;
    disciplines?: readonly unknown[] | null;
    shirtSize?: string | null;
    emergencyName?: string | null;
    emergencyPhone?: string | null;
}

export type RegistrationRequirement =
    'names' | 'document' | 'birthDate' | 'sex' | 'phone' | 'emergency';

export const registrationRequirementLabels: Record<RegistrationRequirement, string> = {
    names: 'nombres y apellidos',
    document: 'documento de identidad',
    birthDate: 'fecha de nacimiento',
    sex: 'sexo (para las categorías)',
    phone: 'celular',
    emergency: 'contacto de emergencia',
};

/** Lo que falta en el perfil para poder inscribir a esa persona. El celular no se pide a un menor. */
export const missingForRegistration = (
    profile: ProfileSnapshot,
    options: { minor: boolean },
): RegistrationRequirement[] => {
    const missing: RegistrationRequirement[] = [];
    if (!profile.firstName || !profile.lastName) missing.push('names');
    if (!profile.documentType || !profile.documentNumber) missing.push('document');
    if (!profile.birthDate) missing.push('birthDate');
    if (!profile.sex) missing.push('sex');
    if (!options.minor && !profile.phone) missing.push('phone');
    if (!profile.emergencyName || !profile.emergencyPhone) missing.push('emergency');
    return missing;
};

/** Porcentaje del perfil completo (sin la salud, que es opcional). */
export const profileCompletion = (profile: ProfileSnapshot, options: { minor: boolean }) => {
    const checks = [
        Boolean(profile.firstName && profile.lastName),
        Boolean(profile.documentType && profile.documentNumber),
        Boolean(profile.birthDate),
        Boolean(profile.sex),
        ...(options.minor ? [] : [Boolean(profile.phone)]),
        Boolean(profile.region || (profile.country && profile.country !== 'PE')),
        Boolean(profile.disciplines?.length),
        Boolean(profile.shirtSize),
        Boolean(profile.emergencyName && profile.emergencyPhone),
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
};

/** Une la lista de lo que falta en una frase: «documento, sexo y contacto de emergencia». */
export const listRequirements = (missing: readonly RegistrationRequirement[]) => {
    const labels = missing.map((item) => registrationRequirementLabels[item]);
    if (labels.length <= 1) return labels.join('');
    return `${labels.slice(0, -1).join(', ')} y ${labels[labels.length - 1]}`;
};

/** Nombre para listados públicos: un menor solo con iniciales («M. Q.»). */
export const publicParticipantName = (fullName: string, minor: boolean) => {
    const name = clean(fullName);
    if (!minor) return name;
    return name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => `${part[0].toUpperCase()}.`)
        .join(' ');
};

// ---------------------------------------------------------------------------------------------
// Quién puede participar en cada modalidad: edad y sexo al día del evento.
// ---------------------------------------------------------------------------------------------

const plain = (text: string) => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

const FEMALE = /\b(damas?|mujer(es)?|femenin[oa]s?|women|female|chicas)\b/;
const MALE = /\b(varon(es)?|hombres?|masculin[oa]s?|caballeros?|men|male|chicos)\b/;
const RANGE = /\b(\d{1,2})\s*(?:-|–|a|al)\s*(\d{1,2})\b(?!\s*(?:k|km|m|mi|millas)\b)/;
const PLUS = /\b(\d{1,2})\s*(?:\+|a mas|y mas|o mas)(?=\s|$|\b)/;
const OVER = /\b(?:mayores de|desde|mas de)\s*(\d{1,2})\b(?!\s*(?:k|km|m|mi|millas)\b)/;
const UNDER = /\b(?:sub|u)[\s-]?(\d{1,2})\b/;
const UP_TO = /\b(?:hasta)\s*(\d{1,2})\b(?!\s*(?:k|km|m|mi|millas)\b)/;
const LESS_THAN = /\b(?:menores de|menos de)\s*(\d{1,2})\b(?!\s*(?:k|km|m|mi|millas)\b)/;
const KIDS = /\b(infantil(es)?|pre-?infantil(es)?|nin[oa]s?|kids?|ninos y ninas)\b/;

export interface CategoryRule {
    minAge?: number;
    maxAge?: number;
    sex?: 'female' | 'male';
}

/** Edad y sexo que se leen del nombre de una categoría: «Juvenil 16-19», «Máster 60+», «Sub-12», «Damas». */
export const categoryRule = (category: string): CategoryRule => {
    const text = plain(category);
    const rule: CategoryRule = {};
    if (FEMALE.test(text) && !MALE.test(text)) rule.sex = 'female';
    else if (MALE.test(text) && !FEMALE.test(text)) rule.sex = 'male';
    const range = text.match(RANGE);
    if (range) {
        rule.minAge = Math.min(Number(range[1]), Number(range[2]));
        rule.maxAge = Math.max(Number(range[1]), Number(range[2]));
        return rule;
    }
    const plus = text.match(PLUS) ?? text.match(OVER);
    if (plus) rule.minAge = Number(plus[1]) + (/mayores de|mas de/.test(plus[0]) ? 1 : 0);
    const under = text.match(UNDER) ?? text.match(LESS_THAN);
    if (under) rule.maxAge = Number(under[1]) - 1;
    const upTo = text.match(UP_TO);
    if (upTo) rule.maxAge = Number(upTo[1]);
    if (rule.maxAge === undefined && rule.minAge === undefined && KIDS.test(text))
        rule.maxAge = ADULT_AGE - 1;
    return rule;
};

export const categoryFits = (category: string, person: { age: number; sex: Sex | null }) => {
    const rule = categoryRule(category);
    if (rule.minAge !== undefined && person.age < rule.minAge) return false;
    if (rule.maxAge !== undefined && person.age > rule.maxAge) return false;
    // Con «prefiero no decir» no se le ofrece una categoría de un sexo: el organizador la ubica después.
    if (rule.sex && person.sex !== rule.sex) return false;
    return true;
};

export interface EligibilityModality {
    name?: string;
    date?: string | null;
    categories?: readonly string[];
    includesMinors?: boolean;
    minAge?: number | null;
    maxAge?: number | null;
}

/** ¿La modalidad admite menores de 18? Si lo declara, si su rango de edad lo incluye o si sus categorías lo parecen. */
export const modalityAdmitsMinors = (modality: EligibilityModality) =>
    modality.includesMinors === true ||
    (modality.minAge !== undefined && modality.minAge !== null && modality.minAge < ADULT_AGE) ||
    (modality.maxAge !== undefined && modality.maxAge !== null && modality.maxAge < ADULT_AGE) ||
    (modality.categories ?? []).some(categoryLooksMinor) ||
    (modality.name ? categoryLooksMinor(modality.name) : false);

export type EligibilityRefusal =
    'missing_birth_date' | 'too_young' | 'too_old' | 'minors_not_allowed' | 'no_category';

export const eligibilityMessages: Record<EligibilityRefusal, string> = {
    missing_birth_date: 'Falta la fecha de nacimiento para saber qué modalidades le corresponden.',
    too_young: 'No tiene la edad mínima de esta modalidad al día del evento.',
    too_old: 'Pasa la edad máxima de esta modalidad al día del evento.',
    minors_not_allowed: 'Esta modalidad no admite menores de 18 años.',
    no_category: 'Ninguna categoría de esta modalidad corresponde a su edad o sexo.',
};

export type Eligibility =
    | { eligible: true; age: number; minor: boolean; categories: string[] }
    | { eligible: false; reason: EligibilityRefusal; age: number | null };

/**
 * Si una persona puede inscribirse en una modalidad, con su edad **al día de la modalidad** (o del
 * evento) y las categorías que le corresponden. La API lo vuelve a revisar al inscribir.
 */
export const modalityEligibility = (
    modality: EligibilityModality,
    eventDate: string | Date,
    person: { birthDate: string | null | undefined; sex: string | null | undefined },
): Eligibility => {
    const at = modality.date || eventDate;
    const age = ageOn(person.birthDate, at);
    if (age === null) return { eligible: false, reason: 'missing_birth_date', age: null };
    const { minAge, maxAge } = modality;
    if (minAge !== undefined && minAge !== null && age < minAge)
        return { eligible: false, reason: 'too_young', age };
    if (maxAge !== undefined && maxAge !== null && age > maxAge)
        return { eligible: false, reason: 'too_old', age };
    const minor = age < ADULT_AGE;
    if (minor && !modalityAdmitsMinors(modality))
        return { eligible: false, reason: 'minors_not_allowed', age };
    const sex = isSex(person.sex) ? person.sex : null;
    const all = modality.categories ?? [];
    const categories = all.filter((category) => categoryFits(category, { age, sex }));
    if (all.length && !categories.length) return { eligible: false, reason: 'no_category', age };
    return { eligible: true, age, minor, categories };
};

/** Edad mínima y máxima de una modalidad, como las escribe el organizador (vacías = sin límite). */
export const modalityAgeProblem = (
    minAge: number | null | undefined,
    maxAge: number | null | undefined,
): string | null => {
    const valid = (value: number | null | undefined) =>
        value === undefined ||
        value === null ||
        (Number.isInteger(value) && value >= 0 && value <= 99);
    if (!valid(minAge) || !valid(maxAge))
        return 'La edad mínima y la máxima son números enteros de 0 a 99.';
    if (
        minAge !== undefined &&
        minAge !== null &&
        maxAge !== undefined &&
        maxAge !== null &&
        minAge > maxAge
    ) {
        return 'La edad mínima no puede ser mayor que la máxima.';
    }
    return null;
};

/** Texto corto de la edad de una modalidad: «De 6 a 12 años», «Desde 18 años». */
export const modalityAgeLabel = (
    minAge: number | null | undefined,
    maxAge: number | null | undefined,
) => {
    const min = minAge ?? null;
    const max = maxAge ?? null;
    if (min !== null && max !== null) return `De ${min} a ${max} años`;
    if (min !== null) return `Desde ${min} años`;
    if (max !== null) return `Hasta ${max} años`;
    return null;
};
