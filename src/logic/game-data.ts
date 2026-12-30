import { toSimplified } from '../../packages/tools/src/convert'
// @ts-expect-error missing types
import _pinyinWeb from 'pinyin/lib/web-pinyin.js'
import PolyphonesRaw from '../data/polyphones.json'
import IdiomsRaw from '../data/idioms.txt?raw'

const getPinyinRaw = _pinyinWeb as typeof import('pinyin')

export const idioms = new Set(
  IdiomsRaw.split('\n').map(i => i.trim()).filter(Boolean),
)

export const polyphones = PolyphonesRaw as Record<string, string>

export function getPinyinFromData(word: string) {
  const simplified = toSimplified(word)
  const parts = (polyphones[word] || polyphones[simplified])
    ? (polyphones[word] || polyphones[simplified]).split(/\s+/g)
    : getPinyinRaw(simplified, { style: getPinyinRaw.STYLE_TONE2 }).map(i => i[0])

  // https://baike.baidu.com/item/%E6%B1%89%E8%AF%AD%E6%8B%BC%E9%9F%B3%E6%96%B9%E6%A1%88/1884432
  return parts.map(i => i.replace(/^(y|j|q|x)u([a-z]*[0-9]?)$/g, '$1v$2'))
}
