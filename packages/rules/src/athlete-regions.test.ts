import assert from 'node:assert/strict';
import { it } from 'node:test';

import { regionForCity } from './athlete-regions.js';

it('regionForCity recognizes the region of cities and places written by hand', () => {
    assert.equal(regionForCity('Arequipa'), 'Arequipa');
    assert.equal(regionForCity('cusco'), 'Cusco');
    assert.equal(regionForCity('Trujillo'), 'La Libertad');
    assert.equal(regionForCity('Miraflores, Lima'), 'Lima');
    assert.equal(regionForCity('Playa Asia - Cañete'), 'Lima');
    assert.equal(regionForCity('Huaraz'), 'Áncash');
    assert.equal(regionForCity('Junín'), 'Junín');
    assert.equal(regionForCity('Ciudad inventada'), null);
    assert.equal(regionForCity(''), null);
    assert.equal(regionForCity(null), null);
});
