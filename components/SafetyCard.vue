<!-- One card inside SafetyGrid: icon, title, a note (default slot, may contain inline HTML) and a code sample. -->
<script setup lang="ts">
defineProps<{ icon: string, title: string, code: string }>()
</script>

<template>
  <div class="card">
    <div class="icon" :class="icon" />
    <div>
      <b>{{ title }}</b>
      <p><slot /></p>
      <code>{{ code }}</code>
    </div>
  </div>
</template>

<style scoped>
.card {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  padding: 1.25rem 1.5rem;
  border-radius: 14px;
  background: var(--kt-panel-a);
  border: 1px solid var(--kt-panel-grid);
}
.icon {
  flex: none;
  font-size: 2rem;
  color: var(--kt-accent);
}
b {
  display: block;
  font-size: 1.3rem;
  color: var(--kt-ink);
}
p {
  margin: 0.2rem 0 0.6rem;
  color: var(--kt-muted);
  font-size: 1rem;
  line-height: 1.3;
}
.card > div > code {
  display: inline-block;
  font-size: 0.8rem;
}
</style>
