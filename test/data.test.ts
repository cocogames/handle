import { beforeAll, expect, it } from 'vitest'
import { getPinyin, loadGameData } from '../src/logic'

beforeAll(async () => {
  if (!await loadGameData())
    throw new Error('Failed to load test game data')
})

it('getPinyin', () => {
  expect(getPinyin('自怨自艾')).toMatchInlineSnapshot(`
    [
      "zi4",
      "yvan4",
      "zi4",
      "yi4",
    ]
  `)
})
