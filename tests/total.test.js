import assert from 'node:assert/strict';
import test from 'node:test';
import { total } from '../src/total.js';

for (const [name, price, tax, expected] of [
  ['zero balance', 0, 0, 0],
  ['price plus tax', 2, 3, 5],
  ['negative price adjustment', -4, 5, 1],
  ['fractional amount with credit', 1.5, -2, -0.5],
  ['large subtotal', 100000, 1, 100001],
]) {
  test(name, () => assert.equal(total(price, tax), expected));
}
