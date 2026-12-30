<script setup lang="ts">
import { colorblind, inputMode, meta, spMode, useCheckAssist, useNoHint, useNumberTone as useNumberToneRaw, useStrictMode } from '~/storage'
import { useNumberTone } from '~/state'
import { locale, t } from '~/i18n'

defineProps<{
  lite?: boolean
}>()
</script>

<template>
  <div class="settings-panel">
    <section class="settings-section" aria-labelledby="settings-language">
      <h3 id="settings-language">{{ t('language') }}</h3>
      <div class="settings-options" role="group" :aria-label="t('language')">
        <button type="button" :class="{ active: locale === 'hans' }" :aria-pressed="locale === 'hans'" @click="locale = 'hans'">简体中文</button>
        <button type="button" :class="{ active: locale === 'hant' }" :aria-pressed="locale === 'hant'" @click="locale = 'hant'">繁體中文</button>
        <button type="button" :class="{ active: locale === 'en' }" :aria-pressed="locale === 'en'" @click="locale = 'en'">English</button>
      </div>
    </section>

    <section class="settings-section" aria-labelledby="settings-display">
      <h3 id="settings-display">{{ t('display') }}</h3>
      <button class="settings-toggle" type="button" :class="{ active: colorblind }" :aria-pressed="colorblind" @click="colorblind = !colorblind">
        {{ t('colorblind-mode') }}
        <span class="toggle-indicator" aria-hidden="true" />
      </button>
    </section>

    <section class="settings-section" aria-labelledby="settings-input">
      <h3 id="settings-input">{{ t('input-mode') }}</h3>
      <div class="settings-options" role="group" :aria-label="t('input-mode')">
        <button type="button" :class="{ active: inputMode === 'py' }" :aria-pressed="inputMode === 'py'" @click="inputMode = 'py'">{{ t('pinyin') }}</button>
        <button type="button" :class="{ active: inputMode === 'zy' }" :aria-pressed="inputMode === 'zy'" @click="inputMode = 'zy'">{{ t('zhuyin') }}</button>
        <button type="button" :class="{ active: inputMode === 'sp' }" :aria-pressed="inputMode === 'sp'" @click="inputMode = 'sp'">{{ t('shuangpin') }}</button>
      </div>
    </section>

    <section class="settings-section" aria-labelledby="settings-tone">
      <h3 id="settings-tone">{{ t('tone-display') }}</h3>
      <div class="settings-options" role="group" :aria-label="t('tone-display')">
        <button type="button" :disabled="inputMode !== 'py'" :class="{ active: !useNumberTone }" :aria-pressed="!useNumberTone" @click="useNumberToneRaw = false">{{ t('tone-symbol') }}</button>
        <button type="button" :disabled="inputMode !== 'py'" :class="{ active: useNumberTone }" :aria-pressed="useNumberTone" @click="useNumberToneRaw = true">{{ t('tone-number') }}</button>
      </div>
    </section>

    <section v-if="inputMode === 'sp'" class="settings-section" aria-labelledby="settings-shuangpin">
      <h3 id="settings-shuangpin">{{ t('shuangpin-scheme') }}</h3>
      <div class="settings-options" role="group" :aria-label="t('shuangpin-scheme')">
        <button type="button" :class="{ active: spMode === 'sougou' }" :aria-pressed="spMode === 'sougou'" @click="spMode = 'sougou'">{{ t('shuangpin-sougou') }}</button>
        <button type="button" :class="{ active: spMode === 'xiaohe' }" :aria-pressed="spMode === 'xiaohe'" @click="spMode = 'xiaohe'">{{ t('shuangpin-xiaohe') }}</button>
      </div>
    </section>

    <section v-if="!lite" class="settings-section" aria-labelledby="settings-gameplay">
      <h3 id="settings-gameplay">{{ t('gameplay-options') }}</h3>
      <div class="settings-toggle-list">
        <button class="settings-toggle" type="button" :class="{ active: useNoHint }" :aria-pressed="useNoHint" @click="useNoHint = !useNoHint">
          {{ t('hard-mode') }}<span class="toggle-indicator" aria-hidden="true" />
        </button>
        <button class="settings-toggle" type="button" :class="{ active: useCheckAssist }" :aria-pressed="useCheckAssist" @click="useCheckAssist = !useCheckAssist">
          {{ t('check-assist') }}<span class="toggle-indicator" aria-hidden="true" />
        </button>
        <button class="settings-toggle" type="button" :class="{ active: useStrictMode }" :aria-pressed="useStrictMode" :disabled="!!meta.tries?.length" @click="useStrictMode = !useStrictMode">
          {{ t('strict-mode') }}<span class="toggle-indicator" aria-hidden="true" />
        </button>
      </div>
    </section>
  </div>
</template>
