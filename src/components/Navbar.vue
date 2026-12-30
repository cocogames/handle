<script setup lang="ts">
import { isDark, showDashboard, showHelp, showSettings, useMask } from '~/state'
import { gamesCount } from '~/storage'
import { t } from '~/i18n'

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
    <div class="app-name" absolute font-serif text-2xl left-0 right-0 top-0 bottom-0 tracking-2 flex pointer-events-none aria-hidden="true">
      <AppName ma />
    </div>
    <nav class="app-header-inner" relative z-1 flex items-center justify-between md:max-w-md ma px3 :aria-label="t('name')">
      <div flex items-center>
        <button type="button" icon-btn mx1 p2 :aria-label="t('rule')" :title="t('rule')" @click="openHelp()">
          <div i-carbon-help aria-hidden="true" />
        </button>
        <button v-if="gamesCount" type="button" icon-btn mx1 p2 :aria-label="t('dashboard')" :title="t('dashboard')" @click="toggleDashboard()">
          <div i-carbon-catalog aria-hidden="true" />
        </button>
      </div>
      <div flex items-center>
        <button type="button" icon-btn mx1 p2 :aria-label="t('settings')" :title="t('settings')" @click="toggleSettings()">
          <div i-carbon-settings aria-hidden="true" />
        </button>
        <button type="button" icon-btn mx1 p2 :aria-label="t('toggle-dark')" :title="t('toggle-dark')" @click="toggleDark()">
          <div i-carbon-sun dark:i-carbon-moon aria-hidden="true" />
        </button>
      </div>
    </nav>
  </header>
</template>
