<script setup lang="ts">
// Kodee artwork from the Kotlin theme, placed at a fixed spot on a KtStage.
// The theme's package `exports` does not expose its assets, so they are
// globbed through the relative path.
import { computed } from 'vue'

const assets = import.meta.glob('../node_modules/slidev-theme-kotlin/assets/kodee-*.svg', {
  eager: true,
  import: 'default',
  query: '?url',
}) as Record<string, string>

const props = defineProps<{ variant: string }>()

const src = computed(() => {
  const name = props.variant.startsWith('kodee-') ? props.variant : `kodee-${props.variant}`
  return assets[`../node_modules/slidev-theme-kotlin/assets/${name}.svg`]
})
</script>

<template>
  <img v-if="src" :src="src" alt="" class="kt-mascot">
</template>
