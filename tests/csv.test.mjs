import test from 'node:test';
import assert from 'node:assert/strict';
import { toCsv } from '../src/csv.mjs';

const shift = { date: '2026-12-01', location: 'Hall, east', role: 'driver', volunteer: { first: 'Ana', last: 'Smith', phone: '0123' } };

test('header and one line per shift', () => {
  assert.equal(toCsv([shift, shift]).split('\n').length, 3);
  assert.equal(toCsv([]).split('\n')[0], 'date,location,role,volunteer');
});
test('quotes commas and quotes', () => {
  assert.match(toCsv([{ ...shift, role: 'say "hi"' }]), /"Hall, east","say ""hi"""/);
});
test('never exports surname or phone', () => {
  const out = toCsv([shift]);
  assert.ok(!out.includes('Smith') && !out.includes('0123'));
});
