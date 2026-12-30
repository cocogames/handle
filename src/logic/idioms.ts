import { ref } from 'vue'
import { toSimplified } from '../../packages/tools/src/convert'

type GameData = typeof import('./game-data')

let data: GameData | undefined
let pending: Promise<boolean> | undefined

export const gameDataReady = ref(false)
export const gameDataError = ref(false)

export function loadGameData(): Promise<boolean> {
  if (gameDataReady.value && data)
    return Promise.resolve(true)
  if (pending)
    return pending

  gameDataError.value = false
  pending = import('./game-data')
    .then((module) => {
      data = module
      gameDataReady.value = true
      return true
    })
    .catch(() => {
      gameDataError.value = true
      return false
    })
    .finally(() => {
      pending = undefined
    })

  return pending
}

export function getIdiom(word: string): [string, string | undefined] | undefined {
  if (!gameDataReady.value || !data)
    return undefined

  const simplified = toSimplified(word)
  if (data.polyphones[word])
    return [word, data.polyphones[word]]
  if (data.polyphones[simplified])
    return [word, data.polyphones[simplified]]
  if (data.idioms.has(word))
    return [word, undefined]
  if (data.idioms.has(simplified))
    return [simplified, undefined]
  return undefined
}

export function getPinyin(word: string) {
  if (!gameDataReady.value || !data)
    return Array.from(word).map(() => '')
  return data.getPinyinFromData(word)
}
