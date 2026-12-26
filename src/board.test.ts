import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cases, guide, line } from './content.ts'
import { initial, apply } from './rules.ts'
import { sprite } from './icons.ts'
import { spells } from './catalog.ts'
import { board } from './board.ts'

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
