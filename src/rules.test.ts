import { test } from 'node:test'
import assert from 'node:assert/strict'
import { legal, start, apply, makeFile, trim, worth, award } from './rules.ts'
import { move, pass, publicCard } from './common.ts'
function setup(variant = 'brief') {
  const s = start(91, [makeFile(0), makeFile(2)], variant)
  s.rows.forEach((w, i) => Object.assign(w, { lean: i - 1, cred: 4 }))
  s.hand = [[6, 5, 1], [5]]
  s.energy = [4, 3]
  return s
}
test('the original reversal can bounce back on the same witness', () => {
  const s = apply(setup('return'), move(6, 0, 0))
  assert.equal(s.rows[0]!.lean, 1)
  assert.deepEqual(s.hand[1], [5, 106])
  assert.deepEqual(s.energy, [1, 3])
  const t = apply(s, move(6, 0, 1))
  assert.equal(t.rows[0]!.lean, -1)
  assert.equal(t.rows[0]!.cred, 2)
  assert.ok(t.hand[0].some(publicCard))
})
test('on record blocks the same question on this witness, even from another copy', () => {
  let s = apply(setup(), move(5, 1, 1))
  assert.equal(s.hand[1][1], 105)
  assert.ok(!legal(s).some((a) => a.k === 5 && a.t === 1))
  assert.ok(legal(s).some((a) => a.k === 5 && a.t === 2 && a.d === 1))
  s = apply(apply(s, move(pass)), move(pass))
  assert.ok(s.rows.every((w) => !w.asked))
  assert.ok(s.hand[1].includes(105))
})
test('filed exhibits survive only until closing and forced discards precede the next deal', () => {
  let s = apply(setup(), move(1, 0, 2))
  assert.equal(s.rows[0]!.ex, 2)
  assert.equal(s.rows[0]!.lean, 0)
  s.hand[1].push(105, 106)
  s = apply(apply(s, move(pass)), move(pass))
  assert.equal(s.keep, true)
  assert.equal(s.round, 1)
  assert.deepEqual(s.score, [4, 0])
  while (s.keep) s = apply(s, move(trim, 0))
  assert.equal(s.round, 2)
  assert.deepEqual(s.hand[1].slice(0, 2), [105, 106])
  assert.ok(s.rows.every((w) => !w.ex))
})
test('a rest does not bind and two rests count simultaneous awards exactly once', () => {
  let s = apply(setup(), move(pass))
  s = apply(s, move(5, 1, 0))
  assert.equal(s.passed, false)
  assert.equal(award(s), -4)
  s.score = [14, 10]
  s = apply(apply(s, move(pass)), move(pass))
  assert.equal(s.end, true)
  assert.deepEqual(s.score, [18, 18])
  s.rows[1]!.doubt = 9
  assert.equal(worth(s.rows[1]!), 0)
})
test('discard and replacement change only the recipient of a spent card', () => {
  for (const variant of ['discard', 'replace']) {
    const s = setup(variant)
    const t = apply(s, move(5, 1, 1))
    assert.equal(t.hand[1].length, variant === 'discard' ? 1 : 2)
    assert.deepEqual(t.stock, s.stock)
    assert.equal(award(t), 4)
  }
})
test('the opening breath penalty depends only on the two fresh draws', () => {
  const s = setup()
  s.hand = [[0, 100], [7]]
  s.stock = [
    [6, 7, 1],
    [1, 16, 4],
  ]
  const t = apply(apply(s, move(pass)), move(pass))
  assert.deepEqual(t.energy, [4, 5])
  assert.deepEqual(t.penalty, [true, false])
  assert.deepEqual(t.hand[0], [0, 100, 206, 207])
})
