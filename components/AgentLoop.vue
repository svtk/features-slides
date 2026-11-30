<!-- The Think → Act → Observe circle on the "Coding agent harness" slide. -->
<script setup lang="ts">
defineProps<{ label: string, think: string, act: string, observe: string }>()
</script>

<template>
  <div class="agent-loop">
    <svg viewBox="0 0 400 330" width="400" height="330" aria-hidden="true">
      <circle cx="200" cy="175" r="135" fill="none" stroke="var(--kt-muted)" stroke-width="3" stroke-dasharray="1 9" stroke-linecap="round" />
      <g fill="var(--kt-muted)">
        <path d="M-9,-8 L9,0 L-9,8 Z" transform="translate(317 107.5) rotate(60)" />
        <path d="M-9,-8 L9,0 L-9,8 Z" transform="translate(200 310) rotate(180)" />
        <path d="M-9,-8 L9,0 L-9,8 Z" transform="translate(83 107.5) rotate(-60)" />
      </g>
      <text x="200" y="170" text-anchor="middle" class="agent-loop-label">{{ label }}</text>
    </svg>
    <div class="loop-step" style="left: 136px; top: 12px">
      <b>{{ think }}</b>
    </div>
    <div class="loop-step" style="left: 19px; top: 214px">
      <b>{{ observe }}</b>
    </div>
    <div class="loop-step" style="left: 253px; top: 214px">
      <b>{{ act }}</b>
    </div>
  </div>
</template>

<style scoped>
.agent-loop {
  position: relative;
  width: 400px;
  height: 330px;
}
.agent-loop svg {
  position: absolute;
  inset: 0;
}
.agent-loop-label {
  fill: var(--kt-ink);
  font-size: 22px;
  font-weight: 700;
}
.loop-step {
  position: absolute;
  width: 128px;
  height: 56px;
  padding: 0 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: #342D4C;
  color: #FFFFFF;
  text-align: center;
  line-height: 1.15;
}
.loop-step b {
  font-size: 1.1rem;
}
</style>
