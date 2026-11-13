<script setup lang="ts">
// The 667×1080 golden-rectangle panel: nested squares with a golden spiral
// drawn through them. 1080 / 667 ≈ φ, and each square is the next Fibonacci-
// like step (667, 413, 254, 159, 95, 64).
import { useId } from 'vue'

defineProps<{ mirrored?: boolean }>()

// Slidev keeps several slides in the DOM at once; gradient ids must be unique
// per panel or a hidden slide's <defs> would capture the url(#…) references.
const id = useId()
const fillId = `kt-panel-fill-${id}`
const strokeId = `kt-panel-stroke-${id}`

const squares = [
  [0, 413, 667],
  [0, 0, 413],
  [413, 0, 254],
  [508, 254, 159],
  [413, 318, 95],
  [413, 254, 64],
]

const spiral = [
  'M 667 1080 A 667 667 0 0 1 0 413',
  'A 413 413 0 0 1 413 0',
  'A 254 254 0 0 1 667 254',
  'A 159 159 0 0 1 508 413',
  'A 95 95 0 0 1 413 318',
  'A 64 64 0 0 1 477 254',
].join(' ')
</script>

<template>
  <svg
    class="kt-panel"
    :class="{ 'kt-panel--mirrored': mirrored }"
    viewBox="0 0 667 1080"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient :id="fillId" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" class="kt-panel-fill-a" />
        <stop offset="1" class="kt-panel-fill-b" />
      </linearGradient>
      <linearGradient :id="strokeId" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stop-color="#7F52FF" />
        <stop offset="0.55" stop-color="#C811E1" />
        <stop offset="1" stop-color="#E54857" />
      </linearGradient>
    </defs>
    <rect width="667" height="1080" :fill="`url(#${fillId})`" />
    <rect
      v-for="([x, y, s], i) in squares"
      :key="i"
      :x="x" :y="y" :width="s" :height="s"
      class="kt-panel-grid"
    />
    <path :d="spiral" class="kt-panel-spiral" :stroke="`url(#${strokeId})`" />
  </svg>
</template>
