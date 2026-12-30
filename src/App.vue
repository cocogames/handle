<script setup lang="ts">
import '~/init'
import { answer, dayNo, daySince, isDev } from '~/state'
import { colorblind } from '~/storage'
import { t } from '~/i18n'
import { DAYS_PLAY_BACK } from '~/logic/constants'

const { height } = useWindowSize()

watchEffect(() => {
  document.documentElement.style.setProperty('--vh', `${height.value / 100}px`)
})
</script>

<template>
  <div class="app-shell" font-sans text-center :class="{ colorblind }">
    <a class="skip-link" href="#main-content">
      {{ t('skip-to-game') }}
    </a>
    <NotTodayBanner v-if="dayNo < daySince" />
    <Navbar />
    <main id="main-content" class="workspace" tabindex="-1">
      <section class="game-content" aria-labelledby="game-title" select-none>
        <header class="game-intro">
          <h1 id="game-title">
            {{ t('page-title') }}
          </h1>
          <p>
            {{ t('page-description') }}
          </p>
        </header>
        <div class="game-board">
          <NoQuizToday v-if="!answer.word" />
          <NoFuturePlay v-else-if="dayNo > daySince && !isDev" />
          <NoPastPlay v-else-if="daySince - dayNo > DAYS_PLAY_BACK && !isDev" />
          <Play v-else />
        </div>
      </section>
      <GameGuide />
    </main>
    <ModalsLayer />
    <Confetti />
  </div>
</template>
