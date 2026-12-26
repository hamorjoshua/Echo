import { spells } from './catalog.ts'

export type Action = number
export interface Scenario {
  books: number[][]
  sky: [number, number][]
}
export interface Step {
  stage: 'ward' | 'mirror' | 'cast' | 'storm'
  hp: number[]
  guard: number[]
  mute: boolean[]
  immune: boolean[]
}
export interface State {
  c: Scenario
  status: 'live' | 'won' | 'lost'
  t: number
  book: number[] | null
  focus: number
  ready: number[]
  uses: number[]
  hp: number[]
  guard: number[]
  mute: boolean[]
  immune: boolean[]
  queue: [number, number]
  events?: number[]
  steps?: Step[]
}
export function initial(c: Scenario): State {
  return {
    c,
    t: 1,
    status: 'live',
    book: null,
    focus: 3,
    ready: spells.map(() => 1),
    uses: spells.map(() => 0),
    hp: [36, 36],
    guard: [0, 0],
    mute: [false, false],
    immune: [false, false],
    queue: [0, 0],
  }
}
export function legal(s: State): number[] {
  if (s.status !== 'live') return []
  if (!s.book) return [0, 1]
  return [0, ...s.book.filter((x) => s.uses[x]! < 2 && s.ready[x]! <= s.t && spells[x]![1] <= s.focus)]
}

export function apply(s: State, k: Action): State {
  if (!legal(s).includes(k)) throw new Error('Unavailable book or spell')
  if (!s.book) return { ...s, book: s.c.books[k]! }
  const { t } = s
  const hp = s.hp.slice(),
    guard = s.guard.slice(),
    mute = s.mute.slice(),
    immune = s.immune.slice()
  const uses = s.uses.slice(),
    ready = s.ready.slice(),
    events: number[] = []
  const [ward, storm] = s.c.sky[t - 1]!
  // Reserve the command first. Silence never refunds a charge or removes the queued echo.
  let focus = s.focus - spells[k]![1]
  if (k) {
    ready[k] = t + 3
    uses[k] = uses[k]! + 1
  }
  function shield(i: number, n: number) {
    guard[i] = Math.min(15, guard[i]! + n)
  }
  function heal(i: number, n: number) {
    hp[i] = Math.min(36, hp[i]! + n)
  }
  function hit(i: number, n: number, pierce = false) {
    if (immune[i]) return
    const blocked = pierce ? 0 : Math.min(n, guard[i]!)
    guard[i] = guard[i]! - blocked
    hp[i] = Math.max(0, hp[i]! - n + blocked)
  }
  // Record actual boundaries, including skipped phases, without a second combat simulator.
  const steps: Step[] = []
  function record(stage: Step['stage']) {
    steps.push({ stage, hp: hp.slice(), guard: guard.slice(), mute: mute.slice(), immune: immune.slice() })
  }
  shield(1, ward + (k && uses[k] === 2 ? 5 : 0))
  function cast(i: 0 | 1, x: number) {
    const j = i === 0 ? 1 : 0
    immune[i] = false
    if (x && mute[i]) {
      mute[i] = false
      events.push(-x)
      return
    }
    events.push(x)
    switch (x) {
      case 0:
        return
      case 1:
        hit(j, 12)
        break
      case 2:
        hit(j, 8, true)
        break
      case 3:
        hit(j, 5)
        break
      case 4:
        immune[i] = true
        break
      case 5:
        shield(i, 7)
        break
      case 6:
        shield(i, 4)
        hit(j, 4)
        break
      case 7:
        heal(i, 8)
        break
      case 8:
        hit(j, 5)
        heal(i, 3)
        break
      case 9:
        heal(i, 4)
        shield(i, 2)
        break
      case 10:
        mute[j] = true
        break
      case 11:
        guard[j] = 0
        hit(j, 4)
        break
      case 12:
        if (!guard[i]) heal(i, 2)
        shield(i, 3)
        break
      case 13: {
        const delta = Math.max(-6, Math.min(6, hp[j]! - hp[i]!))
        hp[i] = hp[i]! + delta
        hp[j] = hp[j]! - delta
        break
      }
      case 14:
        if (i === 0) hp[i] = Math.max(0, hp[i]! - 3)
        hit(j, 8)
        break
      case 15:
        hit(j, hp[j]! <= 12 ? 10 : 4)
        break
      case 16:
        heal(i, 4)
        hit(j, 4)
        break
      case 17:
        hit(j, t % 2 === 0 ? 8 : 6)
        break
      case 18:
        shield(i, 10)
        break
      case 19:
        hit(j, hp[i]! < hp[j]! ? 6 : 3)
        break
      case 20:
        hit(j, 3)
        shield(i, 3)
        break
      default:
        throw new Error('Unknown spell')
    }
  }
  record('ward')
  cast(1, s.queue[0])
  record('mirror')
  if (hp[0] && hp[1]) {
    cast(0, k)
    record('cast')
  }
  if (hp[0] && hp[1]) {
    hit(0, storm)
    record('storm')
  }
  const end = !hp[0] || !hp[1] || t === s.c.sky.length
  if (!end) focus = Math.min(5, focus + 1)
  return {
    ...s,
    status: !end ? 'live' : hp[0] && hp[1] === 0 ? 'won' : 'lost',
    focus,
    hp,
    guard,
    immune,
    mute,
    uses,
    ready,
    events,
    steps,
    t: end ? t : t + 1,
    queue: [s.queue[1], k],
  }
}
