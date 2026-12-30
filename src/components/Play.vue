<script setup lang="ts">
import { filterNonChineseChars } from '../../packages/tools/src/hanzi/filter'
import { answer, dayNo, isDev, isFailed, isFinished, showCheatSheet, showFailed, showHelp, showHint } from '~/state'
import { markStart, meta, tries, useNoHint, useStrictMode } from '~/storage'
import { t } from '~/i18n'
import { TRIES_LIMIT, WORD_LENGTH, checkValidIdiom, loadGameData } from '~/logic'

const el = ref<HTMLInputElement>()
const input = ref('')
const inputValue = ref('')
const showToast = autoResetRef(false, 1000)
const showLoadError = autoResetRef(false, 2000)
const inputError = computed(() => showToast.value || showLoadError.value)
const submitting = ref(false)
const shake = autoResetRef(false, 500)

const isFinishedDelay = debouncedRef(isFinished, 800)

async function enter() {
  const word = input.value
  if (submitting.value || word.length !== WORD_LENGTH)
    return

  const submittedDay = dayNo.value
  submitting.value = true
  try {
    const loaded = await loadGameData()
    if (!loaded) {
      showLoadError.value = true
      return
    }
    if (dayNo.value !== submittedDay)
      return
    if (!checkValidIdiom(word, useStrictMode.value)) {
      showToast.value = true
      shake.value = true
      return
    }
    if (meta.value.strict == null)
      meta.value.strict = useStrictMode.value
    tries.value.push(word)
    if (input.value === word) {
      input.value = ''
      inputValue.value = ''
    }
  }
  finally {
    submitting.value = false
  }
}
function reset() {
  tries.value = []
  meta.value = {}
  input.value = ''
  inputValue.value = ''
}
function handleInput(e: Event) {
  const el = (e.target! as HTMLInputElement)
  input.value = filterNonChineseChars(el.value).slice(0, 4)
  markStart()
}
function focus() {
  el.value?.focus()
}
function hint() {
  meta.value.hint = true
  if (!meta.value.hintLevel)
    meta.value.hintLevel = 1
  showHint.value = true
}
function sheet() {
  showCheatSheet.value = !showCheatSheet.value
}

watchEffect(() => {
  if (!showHelp.value)
    focus()
})

watchEffect(() => {
  if (isFailed.value && !meta.value.failed) {
    meta.value.failed = true
    setTimeout(() => {
      showFailed.value = true
    }, 1200)
  }
})
</script>

<template>
  <div>
    <div flex="~ col" pt4 items-center>
      <WordBlocks v-for="w, i of tries" :key="i" :word="w" :revealed="true" @click="focus()" />

      <template v-if="meta.answer">
        <div my4>
          <div font-serif p2>
            {{ t('correct-answer') }}
          </div>
          <WordBlocks :word="answer.word" />
        </div>
      </template>

      <WordBlocks
        v-if="!isFinished"
        :class="{ shake }"
        :word="input"
        :active="true"
        @click="focus()"
      />

      <div mt-1 />

      <Transition name="fade-out">
        <div v-if="!isFinished" class="game-form" :aria-busy="submitting">
          <div class="game-input-wrap" relative border="2 base rounded-0">
            <input
              ref="el"
              v-model="inputValue"
              class="game-input"
              bg-transparent w-86 max-w-full p3 outline-none text-center
              type="text"
              autocomplete="off"
              enterkeyhint="done"
              :aria-label="t('input-placeholder')"
              :placeholder="t('input-placeholder')"
              :disabled="isFinished"
              :class="{ shake }"
              @input="handleInput"
              @keydown.enter="enter"
            >
            <div
              absolute top-0 left-0 right-0 bottom-0
              flex="~ center" bg-base
              transition-all duration-300 text-mis
              pointer-events-none
              role="status"
              aria-live="polite"
              :aria-hidden="!inputError"
              :class="inputError ? '' : 'op0 translate-y--1'"
            >
              <span tracking-1 pl1>
                {{ showLoadError ? t('data-load-error') : t('invalid-idiom') }}
              </span>
            </div>
          </div>
          <button
            class="game-submit"
            type="button"
            mt3
            btn p="x6 y2"
            :disabled="submitting || input.length !== WORD_LENGTH"
            @click="enter"
          >
            {{ submitting ? t('loading') : t('ok-spaced') }}
          </button>
          <div v-if="tries.length > 4 && !isFailed" op50>
            {{ t('tries-rest', TRIES_LIMIT - tries.length) }}
          </div>
          <button v-if="isFailed" square-btn @click="showFailed = true">
            <div i-mdi-emoticon-devil-outline /> {{ t('view-answer') }}
          </button>

          <div class="game-tools" flex="~ center" mt4 :class="isFinished ? 'op0! pointer-events-none' : ''">
            <button v-if="!useNoHint" type="button" mx2 icon-btn text-base pb2 gap-1 flex="~ center" @click="hint()">
              <div i-carbon-idea aria-hidden="true" /> {{ t('hint') }}
            </button>
            <button type="button" mx2 icon-btn text-base pb2 gap-1 flex="~ center" @click="sheet()">
              <div i-carbon-grid aria-hidden="true" /> {{ t('cheatsheet') }}
            </button>
          </div>
        </div>
      </Transition>
      <Transition name="fade-in">
        <div v-if="isFinishedDelay && isFinished">
          <ResultFooter />
          <Countdown />
        </div>
      </Transition>

      <template v-if="isDev">
        <div h-200 />
        <div op50 mb-2>
          {{ t('dev-only') }}
        </div>
        <div flex gap2>
          <a
            class="btn"
            :href="`/?dev=hey&d=${dayNo - 1}`"
          >
            {{ t('previous-day') }}
          </a>
          <button
            class="btn"
            type="button"
            @click="reset"
          >
            {{ t('reset') }}
          </button>
          <a
            class="btn"
            :href="`/?dev=hey&d=${dayNo + 1}`"
          >
            {{ t('next-day') }}
          </a>
        </div>
      </template>
    </div>
  </div>
</template>
