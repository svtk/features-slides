<!-- The four harness components (instructions, tools, context, guardrails). -->
<script setup lang="ts">
const parts = [
  { icon: 'i-ph-book-open', title: 'Instructions' },
  { icon: 'i-ph-wrench', title: 'Tools' },
  { icon: 'i-ph-database', title: 'Context and memory' },
  { icon: 'i-ph-lock-simple', title: 'Guardrails' },
]
</script>

<template>
  <div class="harness-parts">
    <div v-for="part in parts" :key="part.title">
      <div class="icon" :class="part.icon" />
      <div><b>{{ part.title }}</b></div>
    </div>
  </div>
</template>

<style scoped>
.harness-parts {
  width: 310px;
}
.harness-parts > div {
  display: flex;
  gap: 1rem;
  align-items: center;
  padding: 1rem 0;
  border-top: 1px solid color-mix(in srgb, var(--kt-muted) 22%, transparent);
}
.harness-parts > div:last-child {
  border-bottom: 1px solid color-mix(in srgb, var(--kt-muted) 22%, transparent);
}
.icon {
  flex: none;
  font-size: 1.4rem;
  color: var(--kt-accent);
}
.harness-parts b {
  display: block;
  font-size: 1.2rem;
  line-height: 1.25;
  color: var(--kt-ink);
}
</style>
