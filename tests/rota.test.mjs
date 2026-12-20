import test from 'node:test';
import assert from 'node:assert/strict';
import { shiftsBetween } from '../src/rota.mjs';

test('shiftsBetween keeps shifts inside the range', () => {
  const shifts = [{ date: '2026-12-01' }, { date: '2026-12-15' }, { date: '2027-01-02' }];
  assert.equal(shiftsBetween(shifts, '2026-12-01', '2026-12-31').length, 2);
});
