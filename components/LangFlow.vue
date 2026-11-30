<!-- Write → compile → test → review, with the error and test-failure loops back to the agent. Builds up over five clicks; the sixth highlights the compiler step. -->
<script setup lang="ts">
import { useId } from 'vue'

defineProps<{
  write: string
  compile: string
  compileError: string
  test: string
  testFailure: string
  review: string
}>()

// Slidev keeps several slides in the DOM at once; marker ids must be unique.
const id = useId()
const arrowId = `lang-arrow-${id}`
const loopArrowId = `lang-loop-arrow-${id}`
</script>

<template>
  <div class="lang-flow">
    <!-- Each layer is one click: an arrow with its box, or a feedback loop with its label. -->
    <svg viewBox="0 0 868 180" width="868" height="180" aria-hidden="true">
      <defs>
        <marker :id="arrowId" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 Z" fill="var(--kt-muted)" />
        </marker>
        <marker :id="loopArrowId" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 Z" fill="var(--kt-accent)" />
        </marker>
      </defs>
    </svg>
    <div class="lang-step" style="left: 0">{{ write }}</div>

    <div v-click class="lang-layer">
      <svg viewBox="0 0 868 180" width="868" height="180" aria-hidden="true">
        <line x1="164" y1="88" x2="211" y2="88" class="lang-arrow" :marker-end="`url(#${arrowId})`" />
      </svg>
      <div class="lang-step" style="left: 216px">{{ compile }}</div>
    </div>

    <div v-click class="lang-layer">
      <svg viewBox="0 0 868 180" width="868" height="180" aria-hidden="true">
        <path d="M 276 56 C 256 0, 100 0, 80 54" class="lang-loop" :marker-end="`url(#${loopArrowId})`" />
        <rect x="116" y="2" width="124" height="24" fill="var(--kt-bg)" />
        <text x="178" y="19" text-anchor="middle" class="lang-loop-label">{{ compileError }}</text>
      </svg>
    </div>

    <div v-click class="lang-layer">
      <svg viewBox="0 0 868 180" width="868" height="180" aria-hidden="true">
        <line x1="380" y1="88" x2="427" y2="88" class="lang-arrow" :marker-end="`url(#${arrowId})`" />
      </svg>
      <div class="lang-step" style="left: 432px">{{ test }}</div>
    </div>

    <div v-click class="lang-layer">
      <svg viewBox="0 0 868 180" width="868" height="180" aria-hidden="true">
        <path d="M 512 120 C 494 178, 100 178, 80 124" class="lang-loop" :marker-end="`url(#${loopArrowId})`" />
        <rect x="236" y="146" width="120" height="24" fill="var(--kt-bg)" />
        <text x="296" y="163" text-anchor="middle" class="lang-loop-label">{{ testFailure }}</text>
      </svg>
    </div>

    <div v-click class="lang-layer">
      <svg viewBox="0 0 868 180" width="868" height="180" aria-hidden="true">
        <!-- Broken arrow (--..-->): more steps may happen between tests and review. -->
        <line x1="596" y1="88" x2="632" y2="88" class="lang-arrow" />
        <circle cx="641" cy="88" r="2" class="lang-dot" />
        <circle cx="650" cy="88" r="2" class="lang-dot" />
        <circle cx="659" cy="88" r="2" class="lang-dot" />
        <line x1="668" y1="88" x2="703" y2="88" class="lang-arrow" :marker-end="`url(#${arrowId})`" />
      </svg>
      <div class="lang-step" style="left: 708px">{{ review }}</div>
    </div>

    <!-- Last click: highlight the compiler step, the focus of the talk. -->
    <div v-click class="lang-layer">
      <div class="lang-step lang-step--focus" style="left: 216px">{{ compile }}</div>
    </div>
  </div>
</template>

<style scoped>
.lang-flow {
  position: relative;
  width: 868px;
  height: 180px;
  margin-top: 1.5rem;
}
.lang-flow svg,
.lang-layer {
  position: absolute;
  inset: 0;
}
.lang-arrow {
  stroke: var(--kt-muted);
  stroke-width: 2;
}
.lang-dot {
  fill: var(--kt-muted);
}
.lang-loop {
  fill: none;
  stroke: var(--kt-accent);
  stroke-width: 2;
  stroke-dasharray: 6 5;
}
.lang-loop-label {
  fill: var(--kt-accent);
  font-size: 14px;
  font-weight: 700;
}
.lang-step {
  position: absolute;
  top: 60px;
  width: 160px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  border-radius: 10px;
  border: 1.5px solid color-mix(in srgb, var(--kt-accent) 35%, transparent);
  background: var(--kt-panel-a);
  color: var(--kt-ink);
  font-size: 1rem;
  font-weight: 700;
  text-align: center;
  line-height: 1.15;
}
.lang-step--focus {
  border: none;
  background: #342D4C;
  color: #FFFFFF;
}
</style>
