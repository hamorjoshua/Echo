import { type Move, id, publicCard } from './common.ts'
import { type State, pieces, names, worth, fileAction, trim, award } from './rules.ts'
export const title = 'Cross-Examination',
  action = 'File',
  startPair = 0
export const pitch = 'Every question you ask goes to Vale. What will he ask you in return?'
export const help = `<h3>Win the room</h3><p>Each hearing starts with five breath, two new questions and three witnesses. Each witness pays their credibility less doubt to the side they lean toward. Neutral pays neither. Lean runs up to three steps either way. Credibility ranges from zero to five. Doubt can reduce an award to zero. The amount paid stays the same.</p>
<h3>Choose a question, then a witness</h3><p>The question goes face up to Vale after use. It can come straight back. A witness can answer the same named question just once per hearing. Returned questions are marked ↩. Filing costs one breath and places an exhibit without giving Vale a question. Either lawyer can use exhibits. Tap an unselected witness to check past questions. Dashed questions have no legal play.</p>
<h3>Two rests close the hearing</h3><p>Play after a rest reopens debate. If more than two questions remain, discard down to two before fresh draws. Public questions stay visible. If both fresh draws are from your second practice you lose one opening breath. First speaker alternates.</p>
<h3>The verdict</h3><p>First to 18 points at closing or most after five hearings. Count both awards before checking. Equal totals draw. Vale likes to send your last question back.</p>`
export const groupLabel = 'practice',
  handLabel = 'Questions',
  passLabel = 'Rest'
export const gists = [
  'Spend exhibits to sway witnesses.',
  'Move testimony quickly.',
  'Cut awards by adding doubt.',
  'Raise the value of a witness.',
]
export function rule(k: number) {
  return k === 1 ? 'Place two exhibits on a hostile witness. Shift one step toward you.' : pieces[k]!.text
}
export const special: number = fileAction
export const instructions = (s: State) =>
  s.keep
    ? 'Tap to discard ' + (s.hand[0].length - 2) + ' before the next hearing. Keep two.'
    : 'Choose a witness'
export const selection = (m: Move, i: number, k: number) => m.k === k && m.d === i
export const release = (i: number) => ({ k: trim, t: i, d: -1 })
export const mark = (c: number) => (publicCard(c) ? '↩ ' : '')
export const price = (_s: State, c: number) => pieces[id(c)]!.cost
export const blocked = (s: State, c: number) =>
  s.rows.every((w) => w.asked & (1 << id(c)))
    ? 'Already asked of all three.'
    : 'No eligible witness. Check prior questions and current leans.'
export const info = (s: State) =>
  'Vale’s public questions · ' +
  (s.hand[1]
    .filter(publicCard)
    .map((k) => pieces[id(k)]!.name)
    .join(', ') || 'none')
export function board(s: State, moves: Move[], selecting: boolean, enabled: boolean) {
  const tally = [0, 0]
  const rows = s.rows
    .map((w, i) => {
      const amount = worth(w)
      if (w.lean) tally[w.lean > 0 ? 0 : 1]! += amount
      const match = moves.findIndex((m) => m.t === i)
      const fill = Array.from(
        { length: 7 },
        (_, n) => `<i class="${n === w.lean + 3 ? 'dot' : ''}">${n === 3 ? '·' : ''}</i>`,
      ).join('')
      const attrs = selecting
        ? match >= 0 && enabled
          ? `data-op="target" data-v="${match}"`
          : 'disabled'
        : `data-op="detail" data-v="${i}"`
      return `<button class="witness ${w.lean > 0 ? 'yours' : w.lean < 0 ? 'theirs' : ''}" ${attrs}>
 <span><b>${names[i]}</b><small>${w.cred} cred − ${w.doubt} doubt</small></span>
 <span class="axis"><span class="marks">${fill}</span><small>${w.lean === 0 ? 'Neutral' : (w.lean > 0 ? 'You' : 'Vale') + ' by ' + Math.abs(w.lean)}</small></span>
 <span><b>${w.lean ? amount + ' pts' : '—'}</b><small>${w.ex} exhibit${w.ex !== 1 ? 's' : ''}</small></span></button>`
    })
    .join('')
  return `<div class="split caption"><b>Witnesses</b><span>${s.keep ? 'Awarded' : 'If closed'} · You +${tally[0]} / Vale +${tally[1]}</span></div><div class="rows">${rows}</div>`
}
export function detail(s: State, i: number) {
  const w = s.rows[i]!
  return [
    names[i]!,
    `<p>Worth ${worth(w)} from ${w.cred} credibility and ${w.doubt} doubt. ${w.ex} exhibits available to either side.</p><h3>Already asked</h3><p>${
      pieces
        .filter((_, k) => w.asked & (1 << k))
        .map((x) => x.name)
        .join(', ') || 'None yet.'
    }</p>`,
  ]
}
export const advice =
  'File an exhibit when Read Back is waiting. Save breath to use a question Vale gives you.'
export const bottom = (s: State, p: 0 | 1) => (s.penalty[p] ? 'Mixed draw · −1' : '')
export const delta = (s: State) => (s.end || s.keep ? 0 : award(s))

export function outcome(before: State, after: State) {
  if (after.keep || after.end || after.round !== before.round) return ''
  const changed = before.rows.flatMap((w, i) => (w.lean * after.rows[i]!.lean < 0 ? [names[i]] : []))
  return changed.length ? ' · Reversed ' + changed.join(', ') : ''
}
