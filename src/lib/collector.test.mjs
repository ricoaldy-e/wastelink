// Jalankan: node src/lib/collector.test.mjs
import assert from 'node:assert/strict';
import { formatHours, waHref, mapsHref } from './collector.ts';

assert.equal(formatHours('08.00-17.00'), '08.00–17.00');
assert.equal(formatHours('Senin - Sabtu'), 'Senin - Sabtu');
assert.match(waHref('0857-2985-8096', 'A'), /^https:\/\/wa\.me\/6285729858096\?text=Halo%20A/);
assert.match(waHref('85729858096', 'A'), /wa\.me\/6285729858096/);
assert.match(waHref('+62 857 2985', 'A', 'Organik'), /wa\.me\/628572985\?.*organik/);
assert.equal(waHref('', 'A'), null);
assert.equal(waHref(null, 'A'), null);
assert.equal(mapsHref('maps.app.goo.gl/x'), 'https://maps.app.goo.gl/x');
assert.equal(mapsHref(null), null);
console.log('collector.ts OK');
