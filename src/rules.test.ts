import { test } from 'node:test'
import assert from 'node:assert/strict'
import { guide, line } from './content.ts'
import { apply, initial, legal } from './rules.ts'

test('Transmutation bypasses guard but cannot transfer more than six HP', () => {
  const draft = apply(initial({ ...guide, books: [[13], [1]] }), 0)
  const turn = apply({ ...draft, hp: [8, 36], guard: [15, 0] }, 13)
  assert.deepEqual(turn.hp, [14, 30])
  assert.deepEqual(turn.queue, [0, 13])
})

test('a silenced spell spends focus and returns two turns later even if it failed', () => {
  const draft = apply(initial(guide), line[0]!)
  const first = apply({ ...draft, mute: [true, false] }, 2)
  assert.deepEqual(first.events, [0, -2])
  assert.equal(first.focus, 2)
  assert.equal(first.uses[2], 1)
  assert.equal(legal(first).includes(2), false)
  const second = apply(first, 0)
  assert.equal(legal(second).includes(2), false)
  const third = apply(second, 0)
  assert.deepEqual(third.events, [2, 0])
  assert.ok(legal(third).includes(2))
})

test('a lethal reflected spell resolves before the paid command', () => {
  const draft = apply(initial(guide), line[0]!)
  const state = apply({ ...draft, hp: [1, 1], queue: [2, 0] }, 2)
  assert.equal(state.status, 'lost')
  assert.deepEqual(state.events, [2])
  assert.equal(state.hp[1], 1)
})
