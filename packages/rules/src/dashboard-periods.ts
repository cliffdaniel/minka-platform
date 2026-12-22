/**
 * The period of the home dashboard selector (web and mobile) and of `GET /api/dashboard/stats`,
 * with the values the API took before block N of the web redesign as aliases.
 */

/** Period of the dashboard selector: the next 30 days, this year or all. */
export type DashboardPeriod = '30d' | 'year' | 'all';

export const dashboardPeriods: { value: DashboardPeriod; label: string }[] = [
    { value: '30d', label: 'Próximos 30 días' },
    { value: 'year', label: 'Este año' },
    { value: 'all', label: 'Todo' },
];

/** The period when none (or an unknown one) is given. */
export const DEFAULT_DASHBOARD_PERIOD: DashboardPeriod = '30d';

/**
 * A period value the API took before block N of the web redesign (December 2026). Old clients
 * still send it: accepted as an alias until January 21, 2027.
 */
export type LegacyDashboardPeriod = '30' | 'ano' | 'todo';

/** The English period of each legacy value. */
export const LEGACY_DASHBOARD_PERIODS: Readonly<Record<LegacyDashboardPeriod, DashboardPeriod>> = {
    '30': '30d',
    ano: 'year',
    todo: 'all',
};

export const isDashboardPeriod = (value: unknown): value is DashboardPeriod =>
    dashboardPeriods.some((period) => period.value === value);

export const isLegacyDashboardPeriod = (value: unknown): value is LegacyDashboardPeriod =>
    typeof value === 'string' && Object.hasOwn(LEGACY_DASHBOARD_PERIODS, value);

/** The period of a request: an English value or a legacy alias; anything else is the default. */
export const parsePeriod = (value: unknown): DashboardPeriod => {
    if (isDashboardPeriod(value)) {
        return value;
    }

    return isLegacyDashboardPeriod(value)
        ? LEGACY_DASHBOARD_PERIODS[value]
        : DEFAULT_DASHBOARD_PERIOD;
};
