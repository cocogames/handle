<script setup lang="ts">
defineProps<{
  text: string
  value: string | number
}>()
</script>

<template>
  <div class="stat-item">
    <div class="stat-value" text-3xl font-semibold>
      {{ value }}
    </div>
    <div class="stat-label" text-center>
      {{ text }}
    </div>
  </div>
</template>
