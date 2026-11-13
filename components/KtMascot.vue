<script setup lang="ts">
// Kodee artwork from the Kotlin theme, placed at a fixed spot on a KtStage.
// The theme's package `exports` does not expose its assets, so they are
// globbed through the relative path. Extra poses live in `extra_kodees/`
// (named without the `kodee-` prefix) and take precedence over theme assets.
import { computed } from 'vue'

const themeAssets = import.meta.glob('../node_modules/slidev-theme-kotlin/assets/kodee-*.svg', {
  eager: true,
  import: 'default',
  query: '?url',
}) as Record<string, string>

const extraAssets = import.meta.glob('../extra_kodees/*.svg', {
  eager: true,
  import: 'default',
  query: '?url',
}) as Record<string, string>

const props = defineProps<{ variant: string }>()

const src = computed(() => {
  const short = props.variant.replace(/^kodee-/, '')
  return extraAssets[`../extra_kodees/${short}.svg`]
    ?? themeAssets[`../node_modules/slidev-theme-kotlin/assets/kodee-${short}.svg`]
})
</script>

<template>
  <img v-if="src" :src="src" alt="" class="kt-mascot">
</template>
