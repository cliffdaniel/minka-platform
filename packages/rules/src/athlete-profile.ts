import type {
    DisciplineInput,
    DisciplineValue,
    PersonalBestInput,
    PersonalBestValue,
} from './athlete-sport';
import type { Sex, ShirtSize } from './athletes';
/**
 * The athlete profile form: its fields, their labels and messages, and the values once checked
 * (`checkAthleteProfile`). Part of the athlete rules (see `athletes`).
 */
import type { DocumentType } from './participants';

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

export interface CheckProfileOptions {
    now: number;
    /** `minor`: perfil de una persona a cargo (debe tener menos de 18); `adult`: el titular de la cuenta. */
    kind: 'adult' | 'minor';
    /** Para los ID de las marcas nuevas. */
    newId?: () => string;
}
