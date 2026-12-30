<script setup lang="ts">
import { showHelp, useMask } from '~/state'
import { t } from '~/i18n'

function openHelp() {
  showHelp.value = true
  useMask.value = false
}
</script>

<template>
  <section class="guide-section" aria-labelledby="guide-title">
    <div class="guide-inner">
      <header class="guide-intro">
        <h2 id="guide-title">
          {{ t('guide-title') }}
        </h2>
        <p>
          {{ t('guide-description') }}
        </p>
      </header>

      <div class="guide-list">
        <details class="guide-item" open>
          <summary>{{ t('guide-how-q') }}</summary>
          <p>{{ t('guide-how-a') }}</p>
        </details>
        <details class="guide-item">
          <summary>{{ t('guide-colors-q') }}</summary>
          <p>{{ t('guide-colors-a') }}</p>
        </details>
        <details class="guide-item">
          <summary>{{ t('guide-daily-q') }}</summary>
          <p>{{ t('guide-daily-a') }}</p>
        </details>
        <details class="guide-item">
          <summary>{{ t('guide-input-q') }}</summary>
          <p>{{ t('guide-input-a') }}</p>
        </details>
        <details class="guide-item">
          <summary>{{ t('guide-storage-q') }}</summary>
          <p>{{ t('guide-storage-a') }}</p>
        </details>
      </div>

      <button class="guide-help-button" type="button" @click="openHelp">
        {{ t('guide-open-rules') }}
      </button>
    </div>
  </section>
</template>
