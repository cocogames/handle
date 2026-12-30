import { beforeAll, expect, it } from 'vitest'
import { loadGameData, parseChar, parseWord, testAnswer } from '../src/logic'

beforeAll(async () => {
  if (!await loadGameData())
    throw new Error('Failed to load test game data')
})

it('parseChar', () => {
  expect(parseChar('虎')).toMatchSnapshot()
  expect(parseChar('微')).toMatchSnapshot()
  expect(parseChar('姜')).toMatchSnapshot()
  expect(parseChar('寿')).toMatchSnapshot()
  expect(parseChar('翁')).toMatchSnapshot()
})

it('testAnswer', () => {
  expect(testAnswer(parseWord('安'), parseWord('安'))).toMatchSnapshot()
  expect(testAnswer(parseWord('帆'), parseWord('安'))).toMatchSnapshot()
})
