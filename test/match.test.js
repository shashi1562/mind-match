import { describe, it, expect } from 'vitest'
import {
  MAX_WORDS,
  POINTS,
  answerProblem,
  caughtCount,
  cleanAnswer,
  creatorFor,
  groupAnswers,
  isAnswered,
  isValidAnswer,
  normalise,
  roundBreakdown,
  scoreRound,
  wordCount,
} from '../src/lib/match.js'

const order = ['rahul', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7']

describe('normalise', () => {
  it('ignores case, spacing and punctuation', () => {
    const same = ['Spider-Man', 'spiderman', 'SPIDER MAN', 'spider_man', ' Spider  Man ']
    for (const s of same) expect(normalise(s)).toBe('spiderman')
  })

  it('drops a leading article', () => {
    expect(normalise('The Hulk')).toBe(normalise('hulk'))
    expect(normalise('A Dog')).toBe(normalise('dog'))
    expect(normalise('An Apple')).toBe(normalise('apple'))
  })

  it('keeps an article that is part of the word', () => {
    expect(normalise('Theatre')).toBe('theatre')
    expect(normalise('Anchor')).toBe('anchor')
  })

  it('does not guess at spelling', () => {
    expect(normalise('spidey')).not.toBe(normalise('spiderman'))
    expect(normalise('spidermen')).not.toBe(normalise('spiderman'))
  })

  it('treats blank and punctuation-only answers as unanswered', () => {
    for (const s of ['', '   ', '???', null, undefined]) expect(isAnswered(s)).toBe(false)
  })

  it('caps a long answer', () => {
    expect(cleanAnswer('x'.repeat(200))).toHaveLength(40)
  })
})

describe('the worked example from the rules', () => {
  // Shashi asks for something you drink from and answers Bottle. Four others
  // walk into it, three say something else.
  const answers = {
    shashi: { text: 'Bottle' },
    p1: { text: 'bottle' },
    p2: { text: 'BOTTLE' },
    p3: { text: 'Bottle' },
    p4: { text: 'the bottle' },
    p5: { text: 'Cup' },
    p6: { text: 'cup' },
    p7: { text: 'Glass' },
  }
  const order = ['shashi', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7']
  const opts = { order, creatorUid: 'shashi' }

  it('counts who the author caught', () => {
    expect(caughtCount(answers, opts)).toBe(4)
  })

  it('pays the author 1 for asking plus 1 a head', () => {
    expect(scoreRound(answers, opts).shashi).toBe(5)
  })

  it('pays nothing to everybody who said the same thing', () => {
    const s = scoreRound(answers, opts)
    for (const uid of ['p1', 'p2', 'p3', 'p4']) expect(s[uid]).toBe(0)
  })

  it('pays 1 to everybody who said something else', () => {
    const s = scoreRound(answers, opts)
    for (const uid of ['p5', 'p6', 'p7']) expect(s[uid]).toBe(1)
  })

  it('pays the same 1 whether or not the dodgers matched each other', () => {
    // p5 and p6 both said cup; p7 was alone. All three get the same.
    const s = scoreRound(answers, opts)
    expect(s.p5).toBe(s.p7)
  })

  it('still labels the author group with their spelling', () => {
    expect(groupAnswers(answers, opts)[0].label).toBe('Bottle')
  })

  it('puts the author group first so the reveal reads top-down', () => {
    expect(groupAnswers(answers, opts)[0].withCreator).toBe(true)
  })
})

describe('scoreRound', () => {
  const three = ['a', 'b', 'c']
  const opts = { order: three, creatorUid: 'a' }

  it('gives everybody an entry, including those who never answered', () => {
    const s = scoreRound({ a: { text: 'x' } }, opts)
    expect(s).toEqual({ a: 1, b: 0, c: 0 })
  })

  it('still pays the asking point when nobody is caught', () => {
    const s = scoreRound({ a: { text: 'x' }, b: { text: 'y' }, c: { text: 'z' } }, opts)
    expect(s).toEqual({ a: POINTS.ASK, b: 1, c: 1 })
  })

  it('pays the author off a whole table that walked in', () => {
    const all = { a: { text: 'x' }, b: { text: 'X' }, c: { text: ' x ' } }
    expect(scoreRound(all, opts)).toEqual({ a: 3, b: 0, c: 0 })
  })

  it('never pays the author for their own answer', () => {
    expect(scoreRound({ a: { text: 'x' } }, opts).a).toBe(POINTS.ASK)
  })

  it('pays nothing to a player who never answered', () => {
    const s = scoreRound({ a: { text: 'x' }, b: { text: '  ' }, c: { text: 'z' } }, opts)
    expect(s.b).toBe(0)
    expect(s.c).toBe(1)
  })

  it('treats a near-miss spelling as a dodge, not a catch', () => {
    const s = scoreRound({ a: { text: 'spiderman' }, b: { text: 'spidey' } }, opts)
    expect(s.b).toBe(1)
    expect(s.a).toBe(POINTS.ASK)
  })

  it('treats punctuation and case as a catch', () => {
    const s = scoreRound({ a: { text: 'Spider-Man' }, b: { text: 'spider man' } }, opts)
    expect(s.b).toBe(0)
    expect(s.a).toBe(2)
  })
})

describe('roundBreakdown', () => {
  const order = ['a', 'b', 'c', 'd']
  const players = { a: { name: 'Ann' }, b: { name: 'Bo' }, c: { name: 'Cy' }, d: { name: 'Di' } }
  const answers = { a: { text: 'Bottle' }, b: { text: 'bottle' }, c: { text: 'Cup' } }
  const rows = roundBreakdown(answers, { order, creatorUid: 'a', players })

  it('returns a row per player, in seat order', () => {
    expect(rows.map((r) => r.name)).toEqual(['Ann', 'Bo', 'Cy', 'Di'])
  })

  it('marks the author, the caught and the silent', () => {
    expect(rows[0]).toMatchObject({ isAuthor: true, caught: false, points: 2 })
    expect(rows[1]).toMatchObject({ isAuthor: false, caught: true, points: 0 })
    expect(rows[2]).toMatchObject({ caught: false, answered: true, points: 1 })
    expect(rows[3]).toMatchObject({ answered: false, points: 0 })
  })
})

describe('the one-or-two-word rule', () => {
  it('counts words, not characters', () => {
    expect(wordCount('Bottle')).toBe(1)
    expect(wordCount('water bottle')).toBe(2)
    expect(wordCount('  water   bottle  ')).toBe(2)
    expect(wordCount('a water bottle')).toBe(3)
  })

  it('treats a hyphenated name as one word', () => {
    expect(wordCount('Spider-Man')).toBe(1)
    expect(isValidAnswer('Spider-Man')).toBe(true)
  })

  it('accepts one and two words', () => {
    expect(isValidAnswer('Bottle')).toBe(true)
    expect(isValidAnswer('water bottle')).toBe(true)
    expect(MAX_WORDS).toBe(2)
  })

  it('refuses three or more, and says how many there were', () => {
    expect(isValidAnswer('a water bottle')).toBe(false)
    expect(answerProblem('a water bottle')).toMatch(/One or two words only/)
    expect(answerProblem('a water bottle')).toMatch(/3/)
  })

  it('refuses a blank with a different message', () => {
    expect(answerProblem('   ')).toMatch(/Type an answer/)
  })

  it('passes a valid answer with no complaint', () => {
    expect(answerProblem('Bottle')).toBe(null)
  })
})

describe('creatorFor', () => {
  it('rotates a seat per round', () => {
    expect(creatorFor(['a', 'b', 'c'], 1)).toBe('a')
    expect(creatorFor(['a', 'b', 'c'], 2)).toBe('b')
    expect(creatorFor(['a', 'b', 'c'], 3)).toBe('c')
  })

  it('comes back round when there are more rounds than players', () => {
    expect(creatorFor(['a', 'b', 'c'], 4)).toBe('a')
    expect(creatorFor(['a', 'b', 'c'], 7)).toBe('a')
  })

  it('has no author with no players', () => {
    expect(creatorFor([], 1)).toBe(null)
  })
})
