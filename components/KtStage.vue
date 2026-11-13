<script setup lang="ts">
// A fixed 1920×1080 drawing surface scaled to the Slidev canvas, so the
// template layouts can use the design's pixel values unchanged.
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $slidev } = useSlideContext()
const scale = computed(() => ($slidev?.configs.canvasWidth ?? 980) / 1920)
</script>

<template>
  <div class="kt-stage" :style="{ transform: `scale(${scale})` }">
    <slot />
  </div>
</template>
