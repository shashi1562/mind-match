import { describe, it, expect } from 'vitest'
import {
  POINTS_PER_MATCH,
  cleanAnswer,
  creatorFor,
  groupAnswers,
  isAnswered,
  normalise,
  scoreRound,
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
  // Rahul asks for a superhero and answers Spider-Man. Five others agree,
  // two say Hulk, one goes it alone.
  const answers = {
    rahul: { text: 'Spider-Man' },
    p1: { text: 'spiderman' },
    p2: { text: 'SPIDER MAN' },
    p3: { text: 'Spider-man' },
    p4: { text: 'the spiderman' },
    p5: { text: 'Spiderman' },
    p6: { text: 'Hulk' },
    p7: { text: 'Batman' },
  }
  const opts = { order, creatorUid: 'rahul' }

  it('pays the author 2 for each player who matched', () => {
    expect(scoreRound(answers, opts).rahul).toBe(10)
  })

  it('pays a pair 2 each', () => {
    const two = { ...answers, p7: { text: 'hulk' } }
    const s = scoreRound(two, opts)
    expect(s.p6).toBe(2)
    expect(s.p7).toBe(2)
  })

  it('pays a lone answer nothing', () => {
    expect(scoreRound(answers, opts).p7).toBe(0)
  })

  it('pays everyone in the big group the same as the author', () => {
    const s = scoreRound(answers, opts)
    for (const uid of ['p1', 'p2', 'p3', 'p4', 'p5']) expect(s[uid]).toBe(10)
  })

  it('labels the group with the author spelling', () => {
    expect(groupAnswers(answers, opts)[0].label).toBe('Spider-Man')
  })

  it('puts the biggest group first', () => {
    const g = groupAnswers({ ...answers, p7: { text: 'hulk' } }, opts)
    expect(g.map((x) => x.size)).toEqual([6, 2])
  })
})

describe('scoreRound', () => {
  const three = ['a', 'b', 'c']

  it('gives everybody an entry, including those who never answered', () => {
    const s = scoreRound({ a: { text: 'x' } }, { order: three, creatorUid: 'a' })
    expect(s).toEqual({ a: 0, b: 0, c: 0 })
  })

  it('scores a whole-table match', () => {
    const all = { a: { text: 'x' }, b: { text: 'X' }, c: { text: ' x ' } }
    expect(scoreRound(all, { order: three, creatorUid: 'a' })).toEqual({ a: 4, b: 4, c: 4 })
  })

  it('never pays for matching yourself', () => {
    const s = scoreRound({ a: { text: 'x' } }, { order: three, creatorUid: 'a' })
    expect(s.a).toBe(0)
  })

  it('is worth 2 a head', () => {
    const pair = { a: { text: 'x' }, b: { text: 'x' } }
    expect(scoreRound(pair, { order: three, creatorUid: 'a' }).a).toBe(POINTS_PER_MATCH)
  })

  it('ignores a blank answer rather than grouping the blanks together', () => {
    const s = scoreRound(
      { a: { text: '' }, b: { text: '  ' }, c: { text: 'x' } },
      { order: three, creatorUid: 'a' },
    )
    expect(s).toEqual({ a: 0, b: 0, c: 0 })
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
