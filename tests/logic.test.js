import test from 'node:test'
import assert from 'node:assert'
import { total } from '../src/logic.js'

test('total', () => {
  assert.strictEqual(total([['a',10]],{a:3}), 30)
})
