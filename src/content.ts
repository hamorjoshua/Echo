import type { Action, Scenario } from './rules.ts'

export const id = 'echo'
export const name = 'Echo'
export const title = "The Mirror Grimoire"
export const goal = "Defeat your reflection in ten turns. Every spell comes back two turns later."
export const unit = 'Turn'
export const limit = 10
export const help = "<h3>Break the mirror</h3><p>Pick either book. Both can win. Start at 36 HP each and defeat the mirror by turn 10 with at least one HP left. A tie loses.</p>\n <h3>Pay before the mirror acts</h3><p>Start with three focus. The dots on a spell show its two charges. A spell used on turn 1 is ready again on turn 4. A repeat adds five mirror guard immediately, along with the current ward. Guard persists up to 15.</p>\n <h3>Read the forecast</h3><p>The upper arrow shows the mirror’s cast (I), your command from two turns ago. The question mark on the lower arrow is your choice of spell or Rest. Your cast (II) resolves if you survive the mirror’s cast. Tap either numeral to check the order. The spell inside the mirror returns next turn. If both survive, the storm hits you. Gain one focus up to five on each continuing turn. Rest costs nothing. The mirror uses no focus.</p>\n <p>Guard absorbs damage first. Immunity lasts until your next action slot. Silence cancels the next non-Rest spell, spending its charge and leaving it in the queue. Transmutation shifts each HP total toward the other’s by at most six. Only you pay the cost of Gamble. HP cannot exceed 36.</p>"
export const lessons = [
  "Choose Book A. Lance ignores guard and Fracture breaks it. You will need both against this sky.",
  "Use Lance now. The mirror will repeat it on turn 3 before your spell resolves.",
  "Judgment deals four while the mirror has more than 12 HP. Your Lance waits inside the mirror for next turn.",
  "The returning Lance hits you first. Fracture deals four now. Save its second charge to break guard later.",
  "Balance deals six when you have less HP than your opponent. The storm still hits afterward.",
  "Rest to regain focus. It cannot silence or delay a returning spell.",
  "Rest once more. The next two mirror actions will also be Rest, giving you a window to attack.",
  "A second cast adds five mirror guard. Fracture strips it before dealing four damage.",
  "Siphon restores three HP. This small heal lets you survive the returning Fracture next turn.",
  "Finish with Lance. It pierces the guard granted by using the last charge.",
]

export const guide: Scenario = {"books":[[2,6,8,11,15,19],[1,4,9,11,15,17]],"sky":[[3,1],[0,2],[0,2],[0,4],[0,1],[1,2],[0,2],[0,1],[0,1],[2,3]]}
export const line: Action[] = [0,2,15,11,19,0,0,11,8,2]

// Only the opening moves are shipped for practice. The player finds the ending.
export const practice: {scenario: Scenario, prefix: Action[], hint: string}[] = [
  {"scenario":{"books":[[2,6,9,11,13,20],[2,5,7,11,15,20]],"sky":[[2,2],[0,1],[0,3],[0,2],[0,2],[0,1],[3,2],[1,4],[0,1],[0,1]]},"prefix":[0,2,6,11,20,0,11,0,13],"hint":"Two turns left. You have one focus. Think about whose HP will be higher when Transmutation returns."},
  {"scenario":{"books":[[2,6,9,11,14,17],[2,5,7,11,13,19]],"sky":[[0,2],[0,1],[3,4],[0,1],[0,1],[0,3],[0,2],[2,2],[1,1],[0,2]]},"prefix":[0,14,17,11],"hint":"A Comet is coming, then Fracture. Time your defenses around the order of the two casts."},
]

// Keep these in order. Case numbers are stable save and playtest identifiers.
export const cases: Scenario[] = [
  {"books":[[2,6,8,11,14,19],[1,4,9,11,15,19]],"sky":[[0,2],[0,2],[0,2],[0,4],[1,1],[2,1],[3,1],[0,2],[0,3],[0,1]]},
  {"books":[[1,4,8,11,14,20],[1,4,7,11,13,17]],"sky":[[0,1],[0,1],[1,2],[2,2],[0,1],[3,4],[0,3],[0,2],[0,2],[0,1]]},
  {"books":[[1,4,7,11,14,20],[1,4,8,11,16,19]],"sky":[[2,2],[0,1],[0,3],[3,1],[0,2],[1,4],[0,1],[0,2],[0,1],[0,2]]},
  {"books":[[1,5,8,11,13,17],[2,6,9,12,13,17]],"sky":[[0,3],[0,2],[0,2],[0,2],[0,4],[0,2],[3,1],[1,1],[2,1],[0,1]]},
  {"books":[[2,4,7,10,13,17],[1,4,9,11,13,17]],"sky":[[2,2],[0,2],[0,3],[0,1],[0,4],[0,1],[0,1],[0,2],[1,1],[3,2]]},
  {"books":[[2,5,9,11,14,20],[1,5,8,11,14,20]],"sky":[[0,1],[0,3],[0,2],[2,4],[0,2],[1,1],[3,2],[0,2],[0,1],[0,1]]},
  {"books":[[2,6,9,11,15,17],[2,4,9,11,14,19]],"sky":[[0,1],[0,2],[0,2],[3,1],[0,2],[0,2],[2,3],[1,4],[0,1],[0,1]]},
  {"books":[[1,4,7,11,15,17],[2,5,7,11,13,17]],"sky":[[0,4],[0,2],[0,1],[3,2],[0,1],[0,1],[2,3],[1,2],[0,1],[0,2]]},
  {"books":[[2,6,8,11,14,17],[1,6,7,11,13,18]],"sky":[[0,2],[1,1],[0,2],[0,1],[3,2],[0,1],[2,4],[0,2],[0,1],[0,3]]},
  {"books":[[2,4,9,11,14,20],[2,4,9,12,13,17]],"sky":[[3,3],[0,2],[0,4],[0,1],[0,2],[0,2],[1,1],[2,1],[0,1],[0,2]]},
  {"books":[[2,4,8,11,16,19],[1,6,7,11,14,17]],"sky":[[0,1],[0,4],[0,3],[0,1],[0,2],[3,1],[2,1],[0,2],[1,2],[0,2]]},
  {"books":[[1,5,7,11,13,18],[2,4,8,12,13,19]],"sky":[[0,2],[2,3],[0,1],[0,4],[0,1],[0,1],[0,2],[1,2],[0,1],[3,2]]},
  {"books":[[1,5,7,11,15,17],[1,5,8,11,14,17]],"sky":[[0,2],[2,1],[0,2],[1,1],[0,1],[0,2],[0,4],[0,1],[3,3],[0,2]]},
  {"books":[[1,5,9,11,15,19],[3,6,9,11,13,17]],"sky":[[0,2],[2,3],[0,1],[0,4],[0,1],[1,1],[0,2],[0,2],[0,1],[3,2]]},
  {"books":[[3,4,8,11,15,17],[1,4,9,11,15,18]],"sky":[[2,2],[0,2],[1,1],[0,4],[0,2],[3,1],[0,1],[0,3],[0,1],[0,2]]},
  {"books":[[1,6,8,11,16,19],[1,4,7,11,13,18]],"sky":[[0,1],[1,1],[0,3],[3,2],[2,2],[0,1],[0,2],[0,1],[0,4],[0,2]]},
  {"books":[[2,4,9,11,13,20],[2,6,9,11,16,19]],"sky":[[0,2],[0,4],[3,1],[0,1],[0,3],[0,1],[0,2],[0,2],[2,1],[1,2]]},
  {"books":[[3,4,9,11,13,17],[1,5,9,11,14,17]],"sky":[[0,4],[0,1],[0,3],[2,2],[0,1],[0,1],[0,2],[0,2],[3,1],[1,2]]},
  {"books":[[1,5,9,11,14,19],[1,5,9,11,13,20]],"sky":[[3,2],[0,1],[1,2],[0,1],[2,1],[0,2],[0,3],[0,2],[0,1],[0,4]]},
  {"books":[[1,6,7,11,14,19],[1,6,9,11,13,19]],"sky":[[1,1],[0,2],[0,3],[0,1],[0,1],[0,2],[0,2],[3,2],[0,1],[2,4]]},
  {"books":[[2,5,8,11,16,19],[2,5,8,12,13,17]],"sky":[[0,1],[0,2],[0,1],[0,2],[0,2],[0,1],[0,2],[2,4],[1,1],[3,3]]},
  {"books":[[1,5,8,11,15,18],[2,6,8,11,15,20]],"sky":[[0,2],[1,4],[0,2],[3,1],[0,1],[0,3],[0,2],[0,2],[0,1],[2,1]]},
  {"books":[[2,6,9,11,13,17],[2,6,7,11,13,17]],"sky":[[2,2],[0,1],[3,2],[0,4],[1,2],[0,3],[0,1],[0,1],[0,2],[0,1]]},
  {"books":[[1,4,9,11,14,19],[1,5,9,11,13,18]],"sky":[[0,4],[0,1],[1,1],[0,2],[2,2],[0,3],[0,2],[0,1],[0,1],[3,2]]},
]
