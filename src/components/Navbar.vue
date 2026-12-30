<script setup lang="ts">
import { isDark, showDashboard, showHelp, showSettings, useMask } from '~/state'
import { gamesCount } from '~/storage'
import { locale, t } from '~/i18n'

const toggleDark = useToggle(isDark)
const toggleSettings = useToggle(showSettings)
const toggleDashboard = useToggle(showDashboard)

function openHelp() {
  showHelp.value = true
  useMask.value = false
}
</script>

<template>
  <header class="app-header">
    <nav class="app-header-inner" :aria-label="t('name')">
      <div class="header-brand" aria-hidden="true">
        <AppName />
        <div class="brand-copy">
          <span class="brand-title">{{ t('workbench-name') }}</span>
          <span class="brand-subtitle">{{ t('description') }}</span>
        </div>
      </div>

      <div class="header-actions">
        <label class="language-picker">
          <span class="sr-only">{{ t('language') }}</span>
          <div i-carbon-language aria-hidden="true" />
          <select v-model="locale" :aria-label="t('language')" :title="t('language')">
            <option value="hans">简体中文</option>
            <option value="hant">繁體中文</option>
            <option value="en">English</option>
          </select>
          <div i-carbon-chevron-down aria-hidden="true" />
        </label>
        <button class="header-action" type="button" :aria-label="t('rule')" :title="t('rule')" @click="openHelp()">
          <div i-carbon-help aria-hidden="true" />
          <span class="action-label">{{ t('rule') }}</span>
        </button>
        <button v-if="gamesCount" class="header-action" type="button" :aria-label="t('dashboard')" :title="t('dashboard')" @click="toggleDashboard()">
          <div i-carbon-catalog aria-hidden="true" />
          <span class="action-label">{{ t('dashboard') }}</span>
        </button>
        <button class="header-action" type="button" :aria-label="t('settings')" :title="t('settings')" @click="toggleSettings()">
          <div i-carbon-settings aria-hidden="true" />
          <span class="action-label">{{ t('settings') }}</span>
        </button>
        <button class="header-action" type="button" :aria-label="t('toggle-dark')" :title="t('toggle-dark')" @click="toggleDark()">
          <div i-carbon-sun dark:i-carbon-moon aria-hidden="true" />
        </button>
      </div>
    </nav>
  </header>
</template>
