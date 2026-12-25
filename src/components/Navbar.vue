<script setup lang="ts">
import { isDark, showDashboard, showHelp, showSettings, useMask } from '~/state'
import { gamesCount } from '~/storage'

const toggleDark = useToggle(isDark)
const toggleSettings = useToggle(showSettings)
const toggleDashboard = useToggle(showDashboard)

function openHelp() {
  showHelp.value = true
  useMask.value = false
}
</script>

<template>
  <nav class="app-header">
    <div class="app-name" absolute font-serif text-2xl left-0 right-0 top-0 bottom-0 tracking-2 flex pointer-events-none>
      <AppName ma />
    </div>
    <div class="app-header-inner" relative z-1 flex items-center justify-between md:max-w-md ma px3>
      <div flex items-center>
        <button icon-btn mx1 p2 @click="openHelp()">
          <div i-carbon-help />
        </button>
        <button v-if="gamesCount" icon-btn mx1 p2 @click="toggleDashboard()">
          <div i-carbon-catalog />
        </button>
      </div>
      <div flex items-center>
        <button icon-btn mx1 p2 @click="toggleSettings()">
          <div i-carbon-settings />
        </button>
        <button icon-btn mx1 p2 @click="toggleDark()">
          <div i-carbon-sun dark:i-carbon-moon />
        </button>
      </div>
    </div>
  </nav>
</template>
