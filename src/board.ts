import { icon, sprite } from './icons.ts'
import { spells } from './catalog.ts'
import { apply, initial, legal, type State, type Scenario } from './rules.ts'
import { between, box, cap, option, small, button } from './ui.ts'

export const labels = { journal: 'History', reference: 'Spellbook', win: 'Mirror broken', unitSuffix: '' }
export const progress = (s: State) => (s.book ? 'Turn ' + s.t + ' / 10' : 'Choose a spellbook')
export const extraRules = ''
const spell = (k?: number) => (k == null ? 'No cast' : k < 0 ? spells[-k]![0] + ' silenced' : spells[k]![0])

function sky(s: State) {
  const spoken = s.c.sky
    .map(([ward, storm], i) => 'Turn ' + (i + 1) + ', ward ' + ward + ', storm ' + storm)
    .join('. ')
  return (
    '<span class="sr">' +
    spoken +
    '</span><div aria-hidden="true">' +
    box(
      ['Turn', 'Ward', 'Storm']
        .map(
          (k, i) =>
            '<b>' +
            k +
            '</b>' +
            s.c.sky
              .map(
                ([w, h], j) =>
                  `<span class="${j + 1 === s.t ? 'today' : j + 1 < s.t ? 'past' : ''}">${[j + 1, w, h][i]}</span>`,
              )
              .join(''),
        )
        .join(''),
      'sky',
    ) +
    '</div>'
  )
}
function price(k: number) {
  return cap(spells[k]![1] + '<span aria-hidden="true"> ◆</span><span class="sr"> focus</span>')
}
function book(ids: number[]) {
  return box(
    ids
      .map((i) =>
        box(
          (i ? sprite(i - 1) : '') +
            between(
              '<b class="' + (spell(i).length > 11 ? 'long' : '') + '">' + spell(i) + '</b>',
              price(i),
            ) +
            small(spells[i]![2]),
          'entry',
        ),
      )
      .join(''),
    'list',
  )
}
function focus(s: State) {
  return box(
    cap('Focus') +
      '<strong>' +
      s.focus +
      '</strong>' +
      box('<i></i>'.repeat(s.focus) + '<i class="empty"></i>'.repeat(5 - s.focus), 'gems'),
    'focus',
  )
}

function castLabel(side: 'Mirror' | 'Your') {
  const first = side === 'Mirror'
  const id = first ? 'mirror-order' : 'your-order'
  const explanation = first
    ? 'The mirror’s cast resolves before yours.'
    : 'If you survive the mirror’s cast, yours resolves next.'
  return box(
    `<button type="button" data-op="timing" class="cast-label" aria-expanded="false" aria-controls="${id}" aria-describedby="${id}">
      ${cap(side + ' cast')} <span class="ordinal" aria-hidden="true">${first ? 'I' : 'II'}</span>
    </button><span class="cast-tip" id="${id}">${explanation}</span>`,
    'timing',
  )
}

function echo(k: number, label?: 'Next turn') {
  const token = k ? sprite(k - 1) : '<i class="moon" aria-hidden="true"></i>'
  const name = spell(k)
  return button(
    'inspect',
    box(
      `<span class="token">${token}</span>` +
        (label ? cap(label) : '') +
        `<b${name.length > 11 ? ' class="long"' : ''}>${name}</b>`,
      'returning',
    ),
    k,
    'inspect',
  )
}

// The two arrows run in resolution order. Your choice is still open until you tap a card or Rest.
function reflection(s: State) {
  const arrow = `<svg class="flight" aria-hidden="true" viewBox="0 0 200 40" preserveAspectRatio="none">
    <path d="M201 38Q171 0 116 0H84Q31 0 7 32" stroke="currentColor" fill="none" stroke-width="2"/>
    <path d="M1 40 5 20 10 29 21 30Z" fill="currentColor"/>
  </svg>`
  const choice = '<span class="token choice" aria-hidden="true">?</span>'
  return box(
    box(castLabel('Mirror') + box(arrow + echo(s.queue[0]), 'path'), 'inbound') +
      box(
        castLabel('Your') + box(arrow + choice + '<span class="sr">Choose a spell or Rest.</span>', 'path'),
        'outbound',
      ),
    'circuit',
  )
}

function battle(s: State) {
  const live = s.status === 'live'
  const vitals = (i: 0 | 1) =>
    box(
      (live && i === 1 ? cap('Mirror') + ' ' : '') +
        '<strong>' +
        s.hp[i] +
        '</strong> HP' +
        box(`<i style="width:${(100 * s.hp[i]!) / 36}%"></i>`, 'health') +
        small('Guard ' + s.guard[i]) +
        (s.mute[i] ? small('Silenced') : '') +
        (s.immune[i] ? small('Immune') : ''),
      'vitals',
    )
  const piece = '<i class="piece" aria-hidden="true"></i>'
  const ally = box(cap('You<span class="sr"> · Mage</span>') + piece + vitals(0), 'ally')
  if (!live) return box(ally + focus(s) + box(cap('Mirror') + piece + vitals(1), 'enemy'), 'battle')
  const next =
    s.t < s.c.sky.length
      ? echo(s.queue[1], 'Next turn')
      : box('<i aria-hidden="true">✦</i>' + cap('Final turn'), 'beyond')
  return box(ally + reflection(s) + box(next + vitals(1), 'enemy mirror'), 'battle arena')
}
export function board(s: State, target?: number) {
  if (!s.book) {
    const shared = s.c.books[0]!.filter((id) => s.c.books[1]!.includes(id))
    const unique = s.c.books.map((list) => list.filter((id) => !shared.includes(id)))
    const picks = unique
      .map((_, i) => option(i, icon('book') + ' Choose ' + 'AB'[i], target, false, 'primary'))
      .join('')
    const pairs = unique[0]!
      .map((_, i) => box(unique.map((ids) => book([ids[i]!])).join(''), 'grid pair'))
      .join('')
    return (
      box(
        box(
          '<i class="piece" aria-hidden="true"></i>' +
            box('<b>← Echo from two turns ago</b><b>Your cast →</b>', 'exchange') +
            '<i class="piece" aria-hidden="true"></i>',
          'duel',
        ) +
          sky(s) +
          small('Six spells · ◆ focus cost · both books can win') +
          box(picks, 'grid picks'),
        'position',
      ) +
      box(
        between(cap('Only in A'), cap('Only in B')) +
          pairs +
          (shared.length ? cap('In both books') + book(shared) : ''),
        'choices library',
      )
    )
  }
  const playable = legal(s)
  const buttons = s.book
    .map((k) => {
      const [, cost, effect] = spells[k]!
      const status =
        s.uses[k] === 2
          ? 'Spent'
          : s.ready[k]! > s.t
            ? 'Ready on ' + s.ready[k]
            : cost > s.focus
              ? 'Need focus'
              : s.uses[k]
                ? '<span class="sr">Repeat · </span>Mirror +5 guard'
                : '2 charges'
      return option(
        k,
        price(k) +
          `<span class="pips" aria-hidden="true">${'●'.repeat(2 - s.uses[k]!)}${'○'.repeat(s.uses[k]!)}</span>` +
          box(sprite(k - 1), 'sigil') +
          '<strong class="' +
          (spell(k).length > 11 ? 'long' : '') +
          '">' +
          spell(k) +
          '</strong>' +
          small(effect) +
          box(status, 'charge'),
        target,
        !playable.includes(k),
        'spell',
      )
    })
    .join('')
  const rest = option(
    0,
    'Rest · 0<span class="sr"> focus. Regain one focus each continuing turn.</span>',
    target,
    false,
    'rest',
  )
  const skyNow = s.c.sky
    .slice(s.t - 1, s.t + 1)
    .map(([w, h], i) => '<span><b>' + (i ? 'Next' : 'Now') + '</b> Ward ' + w + ' · Storm ' + h + '</span>')
    .join('')
  return (
    box(
      battle(s) +
        box(
          focus(s) + rest + button('sky', box(skyNow, 'outlook') + '<b>Sky ›</b>', '', 'forecast'),
          'reserve',
        ),
      'position',
    ) +
    box(
      box(buttons, 'hand') +
        small('Mirror → You → Storm<span class="sr">. Regain one focus each continuing turn.</span>'),
      'choices',
    )
  )
}
export const forecast = (s: State) =>
  sky(s) +
  '<p>Ward adds guard to the mirror before it casts. Storm hits you after both spells if both sides survive.</p>'
export function returning(k: number) {
  return book([k]) + '<p>The mirror casts before you and spends no focus. Only your Gamble costs HP.</p>'
}

function resolution(before: State, after: State, k: number) {
  const [ward, storm] = before.c.sky[before.t - 1]!
  const headings = {
    ward: 'Ward ' + ward + (k && before.uses[k] ? ' · Repeat +5' : ''),
    mirror: 'Mirror · ' + spell(after.events?.[0]),
    cast: 'You · ' + spell(after.events?.[1]),
    storm: 'Storm ' + storm,
  }
  const steps = after.steps ?? []
  return (
    small(
      'Focus ' +
        before.focus +
        ' − ' +
        spells[k]![1] +
        ' cost' +
        (after.status === 'live' ? ' + 1 recovery (max 5)' : '') +
        ' → ' +
        after.focus,
    ) +
    steps
      .map((step, i) => {
        const last = steps[i - 1] ?? before
        const changes = ['You', 'Mirror']
          .map((name, x) => {
            const fields = [
              step.hp[x] !== last.hp[x] ? 'HP ' + last.hp[x] + ' → ' + step.hp[x] : '',
              step.guard[x] !== last.guard[x] ? 'guard ' + last.guard[x] + ' → ' + step.guard[x] : '',
              step.immune[x] !== last.immune[x] ? (step.immune[x] ? 'immune' : 'immunity ended') : '',
              step.mute[x] !== last.mute[x] ? (step.mute[x] ? 'silenced' : 'silence spent') : '',
            ].filter(Boolean)
            return fields.length ? small(name + ' · ' + fields.join(', ')) : ''
          })
          .join('')
        return box('<b>' + headings[step.stage] + '</b>' + (changes || small('No change')), 'step')
      })
      .join('') +
    (after.events?.length === 1 ? small('Your ' + spell(k) + ' did not resolve.') : '')
  )
}
export function result(s: State) {
  const reason =
    s.status === 'won'
      ? 'You survived the mirror with ' + s.hp[0] + ' HP on turn ' + s.t + '.'
      : !s.hp[0]
        ? s.events?.length === 1
          ? 'The returning ' + spell(s.events[0]) + ' struck before your action.'
          : s.steps?.at(-1)?.stage === 'storm'
            ? 'The storm took your last HP after both casts on turn ' + s.t + '.'
            : 'Your ' + spell(s.events?.[1]) + ' spent your remaining HP on turn ' + s.t + '.'
        : 'The mirror survived turn 10.'
  return { reason, details: battle(s) }
}
export function reference(s: State, _path: number[]) {
  return sky(s) + book(s.book ?? [...new Set(s.c.books.flat())])
}
export function history(c: Scenario, path: number[]) {
  let s = initial(c)
  return (
    '<p>You / Mirror · Latest decision first</p>' +
    path
      .map((a, i) => {
        const before = s
        s = apply(s, a)
        if (!i) return box(cap('Draft') + '<h3>Book ' + 'AB'[a] + '</h3>')
        return box(cap('Turn ' + i) + '<h3>' + spell(a) + '</h3>' + resolution(before, s, a))
      })
      .reverse()
      .join('')
  )
}
