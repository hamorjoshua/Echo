import assert from 'node:assert/strict'
import { test } from 'node:test'
import { cases, guide, line } from './content.ts'
import { initial, apply } from './rules.ts'
import { sprite } from './icons.ts'
import { spells } from './catalog.ts'
import { board, history, result } from './board.ts'

test('reading a book is separate from choosing one and both buttons still work', () => {
  for (const c of cases) {
    const html = board(initial(c))
    const buttons = html.match(/<button .*?<\/button>/gs)!
    assert.equal(buttons.length, 2)
    buttons.forEach((b, i) => {
      assert.ok(b.includes('Choose ' + 'AB'[i]))
      assert.doesNotMatch(b, /entry|disabled/)
      for (const k of c.books[i]!) {
        assert.ok(html.includes(sprite(k - 1)))
        assert.ok(html.includes(spells[k]![0]))
      }
    })
  }
})
test('returning casts keep their names and pictures in play order', () => {
  let s = initial(guide)
  for (const k of line) {
    if (s.book) {
      const queue = [...board(s).matchAll(/class="returning">(.*?)<\/div>/gs)]
      assert.equal(queue.length, 2)
      s.queue.forEach((id, i) => {
        assert.ok(queue[i]![1]!.includes(spells[id]![0]))
        if (id) assert.ok(queue[i]![1]!.includes(sprite(id - 1)))
      })
    }
    s = apply(s, k)
  }
})

test('only the current echo travels along the return arrow while the next waits in the glass', () => {
  const s = [0, 6, 2, 14, 0, 19, 6].reduce(apply, initial(cases[0]!))
  assert.equal(s.t, 7)
  function check(html: string, now: string, next: string) {
    const [arc, glass] = html.split('class="enemy mirror">')
    const spellsIn = (area: string) =>
      [...area.matchAll(/class="returning">.*?<b[^>]*>(.*?)<\/b>/gs)].map((m) => m[1])
    assert.deepEqual(spellsIn(arc!), [now])
    assert.match(arc!, /Mirror now/)
    assert.doesNotMatch(arc!, /Next turn/)
    assert.deepEqual(spellsIn(glass!), [next])
    assert.match(glass!, /Next turn/)
    assert.doesNotMatch(glass!, /Mirror now/)
  }
  check(board(s), 'Balance', 'Riposte')
  check(board(apply(s, 0)), 'Riposte', 'Rest')
})

test('the return, guard and storm appear in resolution order, including guard consumed', () => {
  const c = cases[0]!
  const actions = [0, 14, 2, 6]
  const s = actions.reduce(apply, initial(c))
  assert.deepEqual(
    s.steps?.map((step) => step.stage),
    ['ward', 'mirror', 'cast', 'storm'],
  )
  assert.deepEqual(
    s.steps?.map((step) => step.guard[0]),
    [0, 0, 4, 2],
  )
  const log = history(c, actions)
  assert.match(log, /Mirror · Gamble.*HP 29 → 21.*You · Riposte.*guard 0 → 4.*Storm 2.*guard 4 → 2/s)
  assert.match(board(s), /Rest · 0/)
})
test('death in a storm is distinct from a lethal echo', () => {
  const s = apply(initial(cases[0]!), 0)
  const storm = apply({ ...s, hp: [1, 20] }, 0)
  assert.match(result(storm).reason, /storm/)
  const instant = apply({ ...s, queue: [2, 0], hp: [1, 20] }, 0)
  assert.match(result(instant).reason, /before your action/)
  assert.equal(instant.steps?.length, 2)
})

test('the cast arc and return tokens stop at the last turn of the duel', () => {
  const s = [0, 14, 2].reduce(apply, initial(cases[0]!))
  assert.match(board(s), /Your cast.*Echo on T5.*Mirror now.*Gamble.*Next turn.*Lance/s)
  assert.equal(board(s).match(/class="pips" aria-hidden="true">●○/g)?.length, 2)
  assert.match(board({ ...s, t: 8 }), /Echo on T10/)
  assert.match(board({ ...s, t: 9 }), /No return/)
  const last = board({ ...s, t: 10 })
  assert.equal(last.match(/data-op="inspect"/g)?.length, 1)
  assert.doesNotMatch(last, /Next turn|Echo on T1[12]/)
  assert.match(last, /class="enemy mirror">.*Final turn/s)
})
