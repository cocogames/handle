<script setup lang="ts">
import {
  breakpoints,
  showCheatSheet,
  showDashboard,
  showFailed,
  showHelp,
  showHint,
  showSettings,
  showShareDialog,
  showVariants,
} from '~/state'
import { t } from '~/i18n'

const lg = breakpoints.lg
</script>

<template>
  <Modal v-model="showCheatSheet" :direction="lg ? 'right' : 'top'" :mask="!lg" :label="t('cheatsheet')">
    <CheatSheet />
  </Modal>
  <Modal v-model="showSettings" direction="top" :label="t('settings')">
    <Settings my6 />
  </Modal>
  <Modal v-model="showHint" direction="top" :label="t('hint')">
    <Hint />
  </Modal>
  <Modal v-model="showFailed" direction="top" :label="t('view-answer')">
    <FailedPage />
  </Modal>
  <Modal v-model="showDashboard" direction="top" :label="t('dashboard')">
    <Dashboard />
  </Modal>
  <Modal v-model="showShareDialog" direction="top" :label="t('share')">
    <ShareDialog />
  </Modal>
  <Modal v-model="showHelp" direction="top" :label="t('rule')">
    <WelcomePage />
  </Modal>
  <Modal v-model="showVariants" direction="top" :label="t('other-variants')">
    <VariantLinks />
  </Modal>
</template>
