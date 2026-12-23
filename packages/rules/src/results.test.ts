import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    communityRanking,
    formatRaceTime,
    normalizeEvidenceUrl,
    parseRaceTime,
    parseResultsCsv,
    parseResultSex,
    publicInitials,
    RESULTS_CLUB_MAX_LENGTH,
    resultsMessages,
} from './results.js';

describe('results', () => {
    it('reads and writes race times', () => {
        assert.equal(parseRaceTime('1:02:03'), 3_723_000);
        assert.equal(parseRaceTime('42:10'), 2_530_000);
        assert.equal(parseRaceTime('1:02:03,5'), 3_723_500);
        assert.equal(parseRaceTime('61:00'), null);
        assert.equal(parseRaceTime('0:00'), null);
        assert.equal(parseRaceTime('rápido'), null);
        // The database stores milliseconds in an integer: up to 99 hours.
        assert.equal(parseRaceTime('99:59:59'), 359_999_000);
        assert.equal(parseRaceTime('700:00:00'), null);
        assert.equal(formatRaceTime(3_723_000), '1:02:03');
        assert.equal(formatRaceTime(2_530_000), '42:10');
        assert.equal(formatRaceTime(3_723_500), '1:02:03.5');
    });

    it('shows minors with initials', () => {
        assert.equal(publicInitials(' mateo  Mendoza salas '), 'M. M. S.');
    });

    it('parses the organizer CSV with commas or semicolons and reports bad lines', () => {
        const parsed = parseResultsCsv(
            '\uFEFFDorsal;Documento;Nombre;Tiempo;Posición;Posición categoría;Categoría\n#0215;;Lucía Quispe;1:45:10;3;1;General\n;40000001;"Ana, la rápida";1:50:00;;;\n99;;Sin tiempo;;;;\n12;;X;1:00:00;tercero;;\n',
        );

        assert.ok(!('error' in parsed));

        assert.deepEqual(
            parsed.rows.map((row) => [
                row.line,
                row.bib,
                row.documentNumber,
                row.fullName,
                row.timeMs,
                row.overallPosition,
            ]),
            [
                [2, '215', null, 'Lucía Quispe', 6_310_000, 3],
                [3, null, '40000001', 'Ana, la rápida', 6_600_000, null],
            ],
        );

        assert.deepEqual(
            parsed.problems.map((problem) => problem.line),
            [4, 5],
        );

        assert.deepEqual(
            (
                parseResultsCsv('documento,tiempo\n12345678pasaporteextranjero,1:00:00') as {
                    problems: { message: string }[];
                }
            ).problems.map((problem) => problem.message),
            [resultsMessages.document],
        );

        assert.ok('error' in parseResultsCsv('nombre,tiempo\nAna,1:00:00'));
        assert.ok('error' in parseResultsCsv('dorsal,tiempo\n'));
    });

    it('reads the optional club or team column, cut to its limit', () => {
        const parsed = parseResultsCsv(
            `dorsal,tiempo,equipo\n7,0:24:56.044,Club Ficticio\n8,0:25:10,\n9,0:26:00,${'x'.repeat(90)}`,
        );

        assert.ok(!('error' in parsed));

        assert.deepEqual(
            parsed.rows.map((row) => [row.timeMs, row.club]),
            [
                [1_496_044, 'Club Ficticio'],
                [1_510_000, null],
                [1_560_000, 'x'.repeat(RESULTS_CLUB_MAX_LENGTH)],
            ],
        );

        const withoutClub = parseResultsCsv('dorsal,tiempo\n7,1:00:00');

        assert.ok(!('error' in withoutClub));
        assert.equal(withoutClub.rows[0].club, null);
    });

    it('reads the optional «sexo» column as F/M, Femenino/Masculino or Damas/Varones', () => {
        const parsed = parseResultsCsv(
            'dorsal;tiempo;Sexo\n1;1:00:00;F\n2;1:00:01;masculino\n3;1:00:02;Damas\n4;1:00:03;VARONES\n5;1:00:04;\n6;1:00:05;X\n7;1:00:06;Femenino\n8;1:00:07;Varón',
        );

        assert.ok(!('error' in parsed));

        assert.deepEqual(
            parsed.rows.map((row) => row.sex),
            ['female', 'male', 'female', 'male', null, null, 'female', 'male'],
        );

        // An unreadable sex never drops the result.
        assert.equal(parsed.problems.length, 0);
        const withoutSex = parseResultsCsv('dorsal,tiempo\n7,1:00:00');

        assert.ok(!('error' in withoutSex));
        assert.equal(withoutSex.rows[0].sex, null);
        assert.equal(parseResultSex(' m '), 'male');
        assert.equal(parseResultSex(undefined), null);
        assert.match(resultsMessages.header, /«sexo»/);
    });

    it('accepts only Strava or Garmin activity links', () => {
        assert.equal(
            normalizeEvidenceUrl(' https://www.strava.com/activities/123 '),
            'https://www.strava.com/activities/123',
        );

        assert.equal(
            normalizeEvidenceUrl('https://connect.garmin.com/modern/activity/9'),
            'https://connect.garmin.com/modern/activity/9',
        );

        assert.equal(normalizeEvidenceUrl('http://www.strava.com/activities/123'), null);
        assert.equal(normalizeEvidenceUrl('https://strava.com.evil.example/x'), null);
        assert.equal(normalizeEvidenceUrl('no es un enlace'), null);
    });

    it('ranks the community by time', () => {
        assert.deepEqual(
            communityRanking([
                { id: 'b', timeMs: 20 },
                { id: 'a', timeMs: 10 },
            ]).map((item) => [item.id, item.position]),
            [
                ['a', 1],
                ['b', 2],
            ],
        );
    });
});
