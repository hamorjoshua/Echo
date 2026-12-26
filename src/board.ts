import { sprite } from './icons.ts'
import { spells } from './catalog.ts'
import { apply, initial, legal, type State, type Scenario } from './rules.ts'
import { between, box, cap, option, small } from './ui.ts'

export const labels = { journal: 'History', reference: 'Spellbook', win: 'Mirror broken', unitSuffix: '' }
export const progress = (s: State) => (s.book ? 'Turn ' + s.t + ' / 10' : 'Choose a spellbook')
export const extraRules = ''
const spell = (k?: number) => (k == null ? 'No cast' : k < 0 ? spells[-k]![0] + ' silenced' : spells[k]![0])

function sky(s: State) {
  return box(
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
  )
}
function book(ids: number[]) {
  return box(
    ids
      .map((i) =>
        box(
          sprite(i - 1) +
            between(
              '<b class="' + (spell(i).length > 11 ? 'long' : '') + '">' + spell(i) + '</b>',
              cap(spells[i]![1] + ' ◆'),
            ) +
            small(spells[i]![2]),
          'entry',
        ),
      )
      .join(''),
    'list',
  )
}
function battle(s: State) {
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
          box('<i></i>'.repeat(s.focus) + '<i class="empty"></i>'.repeat(5 - s.focus), 'gems'),
        'focus',
      ) +
      side(1),
    'battle',
  )
}
export function board(s: State, target?: number) {
  if (!s.book) {
    const books = s.c.books
      .map((ids, i) =>
        box(
          '<h3>Book ' +
            'AB'[i] +
            '</h3>' +
            book(ids) +
            option(i, 'Choose ' + 'AB'[i] + ' →', target, false, 'full primary'),
          'book',
        ),
      )
      .join('')
    return (
      box(sky(s) + small('Both books can win. Choose a set of six spells. ◆ shows focus cost.'), 'position') +
      box(books, 'grid choices library')
    )
  }
  const queue = box(
    box(
      s.queue
        .map((k, i) =>
          box(
            (k > 0 ? sprite(k - 1) : '') + cap(i ? 'Next turn' : 'Mirror now') + '<b>' + spell(k) + '</b>',
            'returning',
          ),
        )
        .join(''),
      'grid',
    ) + (s.events ? small('Last · Mirror ' + spell(s.events[0]) + ' / You ' + spell(s.events[1])) : ''),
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
                ? '1 charge · repeat'
                : '2 charges'
      return option(
        k,
        sprite(k - 1) +
          '<strong class="' +
          (spell(k).length > 11 ? 'long' : '') +
          '">' +
          spell(k) +
          '</strong>' +
          cap(cost + ' ◆') +
          small(effect) +
          box(status, 'charge'),
        target,
        !playable.includes(k),
        'spell',
      )
    })
    .join('')
  return (
    box(battle(s) + queue + sky(s), 'position') +
    box(
      between(cap('Cast a spell'), small('Repeat adds 5 mirror guard')) +
        box(buttons, 'grid') +
        option(0, 'Rest · spend no focus', target, false, 'full') +
        small('Ward goes to the mirror. Storm hits you after both casts.'),
      'choices',
    )
  )
}
export function result(s: State) {
  const reason =
    s.status === 'won'
      ? 'You survived the mirror with ' + s.hp[0] + ' HP on turn ' + s.t + '.'
      : !s.hp[0]
        ? s.events?.length === 1
          ? 'The returning ' + spell(s.events[0]) + ' struck before your action.'
          : 'You ran out of health on turn ' + s.t + '.'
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
        s = apply(s, a)
        if (!i) return box(cap('Draft') + '<h3>Book ' + 'AB'[a] + '</h3>')
        return box(
          cap('Turn ' + i) +
            '<h3>' +
            spell(a) +
            '</h3>' +
            small('Mirror · ' + spell(s.events?.[0])) +
            small('You · ' + spell(s.events?.[1])) +
            small('HP · ' + s.hp.join(' / ') + '　Guard · ' + s.guard.join(' / ')) +
            small('Focus · ' + s.focus),
        )
      })
      .reverse()
      .join('')
  )
}
