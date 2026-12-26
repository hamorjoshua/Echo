import {
  type Base,
  type File,
  type Pair,
  type Move,
  type Side,
  type Rng,
  base,
  checked,
  clonePair,
  id,
  move,
  other,
  pairs,
  pass,
  payoff,
  publicCard,
  random,
  shuffled,
  sides,
  sorted,
} from './common.ts'
export const game = 'Echo',
  rival = 'Vale',
  unit = 'Hearing',
  resource = 'breath',
  cap = 5,
  goal = 18
export const factions = ['Clerks', 'Advocates', 'Skeptics', 'Patrons']
export const names = ['Pike', 'Reed', 'Ash']
export const pieces = (
  [
    ['Read Back', 2, 'Spend an exhibit to shift two steps toward you.'],
    ['Enter the Record', 1, 'File two exhibits on a hostile witness.'],
    ['Footnote', 1, 'File one exhibit and shift one step toward you.'],
    ['Summation', 2, 'Shift one step toward you for each exhibit here, up to three.'],
    ['Seal the File', 1, 'Remove all exhibits here. Shift one step toward you.'],
    ['Leading Question', 1, 'Shift one step toward you.'],
    ['Recantation', 3, 'Reverse a lean. Reduce credibility by one.'],
    ['Press the Point', 2, 'Shift two steps toward you.'],
    ['Clarify', 1, 'Shift a friendly witness one step further and clear one doubt.'],
    ['Concession', 1, 'Shift two toward you. Reduce credibility by one.'],
    ['Objection', 1, 'Add one doubt to a witness worth at least one.'],
    ['Impeach', 2, 'Add two doubt and shift one step toward you.'],
    ['Contradiction', 1, 'Spend one doubt to shift two steps toward you.'],
    ['Strike Out', 2, 'Neutralize a leaning witness. Add one doubt.'],
    ['Crossfire', 2, 'Add one doubt here and shift every doubtful witness one step toward you.'],
    ['Rehabilitate', 1, 'Clear all doubt and raise credibility by one.'],
    ['Character', 2, 'Raise credibility by two. Shift one step toward you unless hostile.'],
    ['Under Oath', 1, 'Double a friendly lean and raise credibility by one.'],
    ['Endorse', 1, 'Raise a neutral witness’s credibility by one and win one step.'],
    ['Reassure', 2, 'Clear doubt. Move a hostile witness to neutral, otherwise one step toward you.'],
  ] as [string, number, string][]
).map(([name, cost, text]) => ({ name, cost, text }))
export const group = (i: number) => Math.floor(i / 5)
export function makeFile(index: number, lead?: number): File {
  const [a, b] = pairs[index]!
  return {
    lead: lead ?? a,
    ally: lead === b ? a : b,
    cards: pieces.flatMap((_, i) => ([a, b].includes(group(i)) ? [i] : [])),
  }
}
export const fileSize = 10,
  maxCopies = 2
export const fileAction = -2,
  trim = -3
export type Witness = { lean: number; cred: number; doubt: number; ex: number; asked: number }
export type State = Base & {
  rows: Witness[]
  variant: string
  keep: boolean
  penalty: Pair<boolean>
  bonus: Pair<number[]>
  last: number
  first: Side
}
export const variants = ['return', 'discard', 'replace', 'record', 'premium', 'brief', 'file', 'free-mix']
export const active = 'brief'
const sign = (p: Side) => (p === 0 ? 1 : -1)
export const worth = (w: Witness) => Math.max(0, w.cred - w.doubt)
export const award = (s: State) => s.rows.reduce((n, w) => n + Math.sign(w.lean) * worth(w), 0)
export function start(seed: number, files: Pair<File>, variant: string = active, flip = false): State {
  const core = base(seed, files, flip)
  const reserve = (p: Side) => {
    const r = random(seed + 87001 + core.keys[p])
    return Array.from({ length: 60 }, () => files[p].cards[Math.floor(r() * fileSize)]!)
  }
  const s: State = {
    ...core,
    rows: [],
    variant,
    keep: false,
    penalty: [false, false],
    bonus: [reserve(0), reserve(1)],
    last: -1,
    first: 0,
  }
  open(s)
  return s
}
function open(s: State) {
  const r = random(s.seed + 4099 * s.round)
  s.rows = shuffled([-1, 0, 1], r).map((lean) => ({
    lean,
    cred: 1 + Math.floor(r() * 4),
    doubt: 0,
    ex: 0,
    asked: 0,
  }))
  for (const p of sides) {
    const fresh = s.stock[p].splice(0, 2)
    s.penalty[p] = s.variant !== 'free-mix' && fresh.every((c) => group(c) !== s.files[p].lead)
    s.energy[p] = 5 - Number(s.penalty[p])
    s.hand[p].push(...fresh.map((c) => c + 200))
  }
  s.keep = false
  s.closed = false
  s.passed = false
  s.last = -1
  s.first = s.round % 2 ? 0 : 1
  s.turn = s.first
}
const clamp = (x: number, n: number) => Math.max(-n, Math.min(n, x))
function change(w: Witness, k: number, p: Side) {
  const dir = sign(p),
    rel = w.lean * dir
  let shift = 0
  switch (k) {
    case 0:
      if (!w.ex) return false
      w.ex--
      shift = 2
      break
    case 1:
      if (rel >= 0) return false
      w.ex += 2
      break
    case 2:
      w.ex++
      shift = 1
      break
    case 3:
      shift = Math.min(3, w.ex)
      break
    case 4:
      if (!w.ex) return false
      w.ex = 0
      shift = 1
      break
    case 5:
      shift = 1
      break
    case 6:
      if (!rel) return false
      w.lean = -w.lean
      w.cred--
      break
    case 7:
      shift = 2
      break
    case 8:
      if (rel <= 0) return false
      shift = 1
      w.doubt--
      break
    case 9:
      shift = 2
      w.cred--
      break
    case 10:
      if (!worth(w)) return false
      w.doubt++
      break
    case 11:
      w.doubt += 2
      shift = 1
      break
    case 12:
      if (!w.doubt) return false
      w.doubt--
      shift = 2
      break
    case 13:
      if (!rel) return false
      w.lean = 0
      w.doubt++
      break
    case 14:
      w.doubt++
      break
    case 15:
      w.doubt = 0
      w.cred++
      break
    case 16:
      w.cred += 2
      if (rel >= 0) shift = 1
      break
    case 17:
      if (rel <= 0) return false
      w.lean *= 2
      w.cred++
      break
    case 18:
      if (rel) return false
      w.cred++
      shift = 1
      break
    case 19:
      w.doubt = 0
      shift = rel < 0 ? -rel : 1
      break
    default:
      return false
  }
  w.lean = clamp(w.lean + dir * shift, 3)
  w.cred = Math.min(5, Math.max(0, w.cred))
  w.doubt = Math.max(0, w.doubt)
  return true
}
export const cost = (s: State, c: number) =>
  pieces[id(c)]!.cost + Number(s.variant === 'premium' && publicCard(c))
function ask(w: Witness, k: number, p: Side, v: string) {
  if ((v === 'brief' || v === 'file') && k === 1) {
    if (w.lean * sign(p) >= 0) return false
    w.lean += sign(p)
    w.ex += 2
    return true
  }
  return change(w, k, p)
}
export function legal(s: State): Move[] {
  if (s.end || s.closed) return []
  const p = s.turn,
    hand = s.hand[p]
  if (s.keep) return hand.map((_, i) => move(trim, i))
  const opts = [move(pass)]
  if (!s.energy[p]) return opts
  for (let t = 0; t < 3; t++) {
    const w = s.rows[t]!
    opts.push(move(fileAction, t))
    for (let i = 0; i < hand.length; i++) {
      const c = hand[i]!,
        k = id(c)
      if (
        hand.indexOf(c) !== i ||
        cost(s, c) > s.energy[p] ||
        (['record', 'brief'].includes(s.variant) && w.asked & (1 << k))
      )
        continue
      const n = { ...w }
      if (
        ask(n, k, p, s.variant) &&
        (n.lean !== w.lean || n.cred !== w.cred || n.doubt !== w.doubt || n.ex !== w.ex)
      )
        opts.push(move(k, t, i))
    }
  }
  return opts
}
function next(s: State) {
  for (const p of sides)
    if (s.hand[p].length > 2) {
      s.keep = true
      s.turn = p
      return
    }
  for (const p of sides) s.hand[p] = s.hand[p].map((c) => (publicCard(c) ? c : id(c)))
  s.round++
  open(s)
}
export function step(prev: State, m: Move, search = false): State {
  const s: State = {
    ...prev,
    energy: [...prev.energy],
    hand: clonePair(prev.hand),
    rows: prev.rows.map((w) => ({ ...w })),
  }
  const p = s.turn,
    q = other(p),
    { k, t, d } = m
  if (k === trim) {
    s.spent = clonePair(s.spent)
    s.spent[p].push(id(s.hand[p].splice(t, 1)[0]!))
    s.stock = clonePair(s.stock)
    s.penalty = [...s.penalty]
    next(s)
    return s
  }
  s.turn = q
  if (k === pass && prev.passed) {
    s.score = [...s.score]
    for (const w of s.rows) if (w.lean) s.score[w.lean > 0 ? 0 : 1] += worth(w)
    s.end = s.round === cap || Math.max(...s.score) >= goal
    s.closed = true
    if (!search && !s.end) {
      s.stock = clonePair(s.stock)
      s.penalty = [...s.penalty]
      s.closed = false
      next(s)
    }
    return s
  }
  s.passed = k === pass
  s.last = k
  if (k === fileAction) {
    s.energy[p]--
    s.rows[t]!.ex++
  }
  if (k >= 0) {
    s.energy[p] -= cost(s, s.hand[p][d]!)
    s.hand[p].splice(d, 1)
    ask(s.rows[t]!, k, p, s.variant)
    s.rows[t]!.asked |= 1 << k
    if (k === 14) for (const w of s.rows) if (w.doubt) w.lean = clamp(w.lean + sign(p), 3)
    if (s.variant === 'replace') {
      s.bonus = clonePair(s.bonus)
      s.hand[q].push(100 + s.bonus[q].pop()!)
    } else if (s.variant !== 'discard') s.hand[q].push(100 + k)
    if (s.variant === 'discard' || s.variant === 'replace') {
      s.spent = clonePair(s.spent)
      s.spent[p].push(k)
    }
  }
  return s
}
export const apply = (s: State, m: Move) => checked(s, m, legal, step)
// Forget the actual order and private identities before search. A visible surcharge
// constrains only the two fresh draws, not questions carried over or passed in public.
export function sample(s: State, r: Rng): State {
  const q = other(s.turn),
    h = s.hand[q],
    pool = sorted(s.stock[q].concat(h.filter((c) => !publicCard(c)).map(id)))
  const fresh = h.filter((c) => c >= 200).length
  let draw = shuffled(pool, r)
  for (let i = 0; i < 32 && fresh > 0 && s.variant !== 'free-mix'; i++) {
    const off = draw.slice(0, fresh).every((c) => group(c) !== s.files[q].lead)
    if (s.penalty[q] ? off : !off || fresh === 1) break
    draw = shuffled(pool, r)
  }
  const hand = clonePair(s.hand)
  let f = 0,
    old = fresh
  hand[q] = h.map((c) => (publicCard(c) ? c : c >= 200 ? draw[f++]! + 200 : draw[old++]!))
  const bonus: Pair<number[]> = [[], []]
  if (s.variant === 'replace')
    for (const p of sides)
      bonus[p] = Array.from({ length: 12 }, () => s.files[p].cards[Math.floor(r() * fileSize)]!)
  const stock: Pair<number[]> = [[], []]
  stock[q] = draw.slice(old)
  stock[s.turn] = shuffled(sorted(s.stock[s.turn]), r)
  return { ...s, hand, stock, bonus, seed: 0 }
}
export function value(s: State, p: Side, greedy = false) {
  let v = payoff(s, p)
  if (s.end) return Math.sign(v) * 100 + v
  if (!s.closed) {
    v += sign(p) * award(s)
    if (!greedy) {
      const q = other(p)
      v += 0.21 * (s.energy[p] - s.energy[q]) + 0.12 * (s.hand[p].length - s.hand[q].length)
      for (const w of s.rows) v += 0.08 * w.lean * sign(p) * worth(w)
    }
  }
  return v
}
export function bias(s: State, m: Move) {
  return m.k >= 0 && m.k === s.last ? 0.75 : 0
}
export function keepValue(s: State, m: Move) {
  const k = id(s.hand[s.turn][m.t]!)
  return -([3, 1, 5, 2, 1, 4, 5, 4, 2, 4, 2, 3, 2, 3, 4, 3, 3, 2, 3, 3][k] ?? 0)
}
export function describe(s: State, m: Move) {
  if (m.k === trim) return 'Release ' + pieces[id(s.hand[s.turn][m.t]!)]!.name
  if (m.k === pass) return 'Rest'
  return (m.k === fileAction ? 'File' : pieces[m.k]!.name) + ' · ' + names[m.t]
}
export function use(s: State, m: Move) {
  if (m.k === trim) return 'release'
  if (m.k < 0) return m.k === pass ? 'rest' : 'file'
  const v = s.rows[m.t]!.lean * sign(s.turn)
  return (
    (publicCard(s.hand[s.turn][m.d]!) ? 'returned ' : 'fresh ') +
    (v > 0 ? 'friendly' : v < 0 ? 'hostile' : 'neutral')
  )
}
export function line(s: State) {
  return s.rows
    .map((w, i) => names[i] + ' ' + w.lean + ' (' + w.cred + '−' + w.doubt + ', ' + w.ex + ' ex)')
    .join(' / ')
}
