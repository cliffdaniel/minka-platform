import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { compose, pg, ports, root } from './config.mjs';

const read = (file) => readFileSync(join(root, file), 'utf8');

const valuesOf = (text, key) =>
    [...text.matchAll(new RegExp(`^\\s*${key}: (.+)$`, 'gm'))].map(([, value]) => value);

test('the demo shares no container, volume or port with development', () => {
    const demo = read('docker-compose.demo.yml');
    const development = read('docker-compose.yml');

    assert.deepEqual(valuesOf(demo, 'container_name'), ['runkay-demo-postgres']);
    assert.ok(!valuesOf(development, 'container_name').includes('runkay-demo-postgres'));

    // Two PostgreSQL containers on one volume corrupt it: the demo's name is fixed, not a variable.
    assert.match(demo, /^ {8}name: runkay-demo_postgres_data$/m);
    assert.doesNotMatch(demo, /RUNKAY_VOLUME_PREFIX:|POSTGRES_PORT/);
    assert.deepEqual(ports, { database: 5433, api: 4100, web: 3100 });
});

test('every Compose command names the demo project and file, and the credentials match', () => {
    assert.deepEqual(compose('up').slice(0, 5), [
        'compose',
        '-p',
        'runkay-demo',
        '-f',
        join(root, 'docker-compose.demo.yml'),
    ]);

    assert.deepEqual(valuesOf(read('docker-compose.demo.yml'), 'POSTGRES_USER'), [pg.user]);
    assert.deepEqual(valuesOf(read('docker-compose.demo.yml'), 'POSTGRES_PASSWORD'), [pg.password]);
});
