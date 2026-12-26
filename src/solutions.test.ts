import { test } from 'node:test'
import assert from 'node:assert/strict'
import { initial, apply, legal, type Action, type Scenario } from './rules.ts'
import { cases, practice, guide, line, lessons } from './content.ts'

// Edition V witnesses stay out of the browser bundle.
const wins: Action[][] = [
  [0,14,2,6,11,0,2,11],
  [0,1,20,11,0,20,4,11,0,14,8],
  [0,1,20,0,11,14,4,0,0,11,1],
  [0,1,11,5,0,0,13,0,0,11,17],
  [0,2,17,0,0,0,17,13,0,2],
  [0,14,20,5,11,2,5,0,11,14,2],
  [0,17,2,0,11,0,6,0,11,15],
  [0,1,11,0,4,0,0,11,17,15],
  [0,14,17,6,0,0,0,11,8,2],
  [0,11,14,4,2,0,20,0,11,14,2],
  [0,2,8,11,19,0,0,11,16,2],
  [0,1,11,0,0,11,0,13,0,1],
  [0,1,11,5,0,11,0,17,15],
  [0,1,11,19,5,0,11,15],
  [0,11,17,4,0,0,11,3,8,15],
  [0,1,11,0,0,11,19,0,8,1],
  [0,2,11,20,2,0,0,20,13,0,11],
  [0,3,17,0,3,11,13,0,17,11],
  [0,1,14,19,5,11,0,5,0,11,1],
  [0,1,11,0,6,19,11,14],
  [0,11,0,19,2,11,19,8,2],
  [0,1,11,5,0,11,0,0,1,15],
  [0,17,2,11,9,0,11,0,13,0,2],
  [0,1,0,14,4,11,0,0,1,19],
]
const losses: Action[][] = [
  [0,2,14,8,19,11,0],
  [0,1,14,11,20,14,0],
  [1,1,11,19,0,11,8,19,0],
  [0,1,11,0,17,11,0],
  [1,1,11,0,17,11,0],
  [1,1,14,11,20,5,11,0,0],
  [0,2,17,11,0,2,11,0],
  [0,1,11,0,17,11,0,0],
  [0,2,14,17,11,0,0],
  [0,2,14,11,2,0,0],
  [1,1,14,11,0,0],
  [1,2,8,19,0,2,0,4,12,0,0],
  [1,1,14,11,0,17,5,0],
  [0,1,11,19,0,11,15,5,0],
  [0,11,17,3,8,11,0,4,0],
  [0,1,11,19,0,11,8,19,0],
  [1,2,6,11,0,2,11,19,0],
  [1,1,14,11,0,0],
  [0,1,14,19,11,0,0],
  [0,1,14,11,19,0,0],
  [0,2,8,11,19,0,2,11,0],
  [1,2,8,11,0,2,11,0],
  [0,2,17,11,0,2,11,0],
  [0,1,14,11,19,9,0],
]
const finishes: Action[][] = [[0,2],[0,6,2,11]]

function verify(scenario: Scenario, path: Action[], result: 'won' | 'lost') {
  const state = path.reduce(apply, initial(scenario))
  assert.equal(state.status, result)
  assert.deepEqual(legal(state), [])
  assert.throws(() => apply(state, path[0]!))
}

test('all 24 published cases have a legal winning line', () => {
  assert.equal(cases.length, wins.length)
  cases.forEach((c,i) => verify(c, wins[i]!, 'won'))
})

test('the immediate-value bot still loses all 24 new cases', () => {
  losses.forEach((p,i) => verify(cases[i + 0]!, p, 'lost'))
})

test('guided run and both unassisted practice endings', () => {
  assert.equal(lessons.length, line.length)
  verify(guide, line, 'won')
  practice.forEach(({scenario, prefix}, i) => {
    assert.equal(prefix.reduce(apply, initial(scenario)).status, 'live')
    verify(scenario, prefix.concat(finishes[i]!), 'won')
  })
})

test('every second spellbook also has a winning line', () => {
  const second: Action[][] = [
  [1,0,0,19,1,0,11,1,15],
  [1,0,0,1,11,13,0,11,17],
  [1,0,11,1,0,0,11,19,16,1],
  [1,0,0,2,0,6,17,13,0,2],
  [1,0,0,11,13,0,1,11,17],
  [1,0,0,14,11,20,0,11,8,1],
  [1,11,2,14,11,19,2],
  [1,0,0,2,11,17,13,0,2],
  [1,1,0,0,0,11,13,0,11,1],
  [1,0,17,0,0,2,17,13,0,2],
  [1,0,11,14,17,1,11],
  [1,0,19,0,2,19,13,0,8,2],
  [1,1,11,14,0,11,17],
  [1,0,11,3,17,0,3,13,11,6],
  [1,0,0,11,1,0,11,1,15],
  [1,0,0,0,11,1,0,11,13,0,1],
  [1,0,0,2,11,6,19,11,16,2],
  [1,11,0,1,11,14,17],
  [1,0,0,11,1,0,11,13,0,1],
  [1,0,0,1,0,11,6,19,11,1],
  [1,0,0,17,0,2,17,13,0,2],
  [1,2,11,0,2,11,20,15],
  [1,0,0,11,17,2,13,0,2],
  [1,0,0,1,0,11,13,0,1,11],
  ]
  second.forEach((p, i) => verify(cases[i]!, p, 'won'))
})
