/**
 * Regions of Peru and the region of a city written by hand, for «cerca de mí» without GPS. Part of
 * the athlete rules (see `athletes`).
 */

/** Regions of Peru (24 departments and the Constitutional Province of Callao). */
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
        .replaceAll(/[\u0300-\u036f]/g, '')
        .replaceAll(/[^a-z ]+/g, ' ')
        .replaceAll(/\s+/g, ' ')
        .trim();

/**
 * Cities and frequent event places that are not named after their region. Partial: a city that is
 * not in the list looks up `undefined`.
 */
const CITY_REGIONS: Partial<Record<string, PeruRegion>> = {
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
 * The region of a city or place written by hand («Arequipa», «Trujillo», «Miraflores, Lima»). No
 * GPS: it serves «cerca de mí» with the profile's region. `null` if it is not recognized.
 */
export const regionForCity = (city: string | null | undefined): PeruRegion | null => {
    if (!city) {
        return null;
    }

    const key = regionKey(city);

    if (!key) {
        return null;
    }

    const parts = [key, ...key.split(' ')];
    const direct = REGION_KEYS.get(key) ?? CITY_REGIONS[key];

    if (direct) {
        return direct;
    }

    // «Miraflores, Lima» or «Playa Asia - Cañete»: the first recognized part, from longest to
    // shortest.
    const pieces = city
        .split(/[,\-–/()]/)
        .map(regionKey)
        .filter(Boolean);

    const found = [...pieces, ...parts]
        .map((piece) => REGION_KEYS.get(piece) ?? CITY_REGIONS[piece])
        .find((region) => region !== undefined);

    return found ?? null;
};
