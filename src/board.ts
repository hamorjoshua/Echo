import { sprite } from './icons.ts'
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
function battle(s: State, rest = '') {
  const side = (i: number) =>
    box(
      between(cap(i ? 'Mirror' : 'You'), small('Guard ' + s.guard[i])) +
        '<strong>' +
        s.hp[i] +
        '</strong> HP' +
        box(`<i style="width:${(100 * s.hp[i]!) / 36}%"></i>`, 'health') +
        (s.mute[i] ? small('Silenced') : '') +
        (s.immune[i] ? small('Immune') : ''),
      i ? 'enemy' : 'ally',
    )
  return box(
    side(0) +
      box(
        cap('Focus') +
          '<strong>' +
          s.focus +
          '</strong>' +
          box('<i></i>'.repeat(s.focus) + '<i class="empty"></i>'.repeat(5 - s.focus), 'gems') +
          rest,
        'focus',
      ) +
      side(1),
    'battle',
  )
}
export function board(s: State, target?: number) {
  if (!s.book) {
    const shared = s.c.books[0]!.filter((id) => s.c.books[1]!.includes(id))
    const unique = s.c.books.map((list) => list.filter((id) => !shared.includes(id)))
    const picks = unique
      .map((_, i) => option(i, 'Choose ' + 'AB'[i] + ' →', target, false, 'primary'))
      .join('')
    const pairs = unique[0]!
      .map((_, i) => box(unique.map((ids) => book([ids[i]!])).join(''), 'grid pair'))
      .join('')
    return (
      box(
        sky(s) + small('Pick six spells · ◆ focus cost · both books can win') + box(picks, 'grid picks'),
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
  const queue = box(
    box(
      s.queue
        .map((k, i) =>
          button(
            'inspect',
            box(
              (k > 0 ? sprite(k - 1) : '') + cap(i ? 'Next turn' : 'Mirror now') + '<b>' + spell(k) + '</b>',
              'returning',
            ),
            k,
            'inspect',
          ),
        )
        .join(''),
      'grid',
    ),
    'callout',
  )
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
                ? 'Repeat · mirror +5 guard'
                : '2 charges'
      return option(
        k,
        sprite(k - 1) +
          '<strong class="' +
          (spell(k).length > 11 ? 'long' : '') +
          '">' +
          spell(k) +
          '</strong>' +
          price(k) +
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
  const forecast = s.c.sky
    .slice(s.t - 1, s.t + 1)
    .map(([w, h], i) => '<span><b>' + (i ? 'Next' : 'Now') + '</b> · Ward ' + w + ' · Storm ' + h + '</span>')
    .join('')
  return (
    box(
      battle(s, rest) + queue + button('sky', box(forecast, 'outlook') + '<b>Sky ›</b>', '', 'forecast'),
      'position',
    ) +
    box(
      box(buttons, 'grid') +
        small('Mirror first, then your spell, then storm. Regain 1 focus each continuing turn.'),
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
