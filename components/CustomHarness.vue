<!-- The parts of the harness you customize yourself. Used on the "Your customized harness" slide. -->
<script setup lang="ts">
const parts = [
  { icon: 'i-ph-file-text', title: 'AGENTS.md', note: '(CLAUDE.md)' },
  { icon: 'i-ph-graduation-cap', title: 'Skills' },
  { icon: 'i-ph-plugs-connected', title: 'MCP tools' },
  { icon: 'i-ph-shield-check', title: 'Permissions' },
  { icon: 'i-ph-stack', title: 'Technological choices' },
]
</script>

<template>
  <div class="custom-harness">
    <div v-for="part in parts" :key="part.title" class="card">
      <div class="badge">
        <div class="icon" :class="part.icon" />
      </div>
      <b>{{ part.title }}</b>
      <span v-if="part.note" class="note">{{ part.note }}</span>
    </div>
  </div>
</template>

<style scoped>
.custom-harness {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1rem;
}
.card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1.6rem 0.8rem 1.4rem;
  border: 1.5px solid color-mix(in srgb, var(--kt-accent) 30%, transparent);
  border-radius: 14px;
  background: linear-gradient(180deg, var(--kt-panel-a) 0%, var(--kt-panel-b) 100%);
  text-align: center;
}
.badge {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  margin-bottom: 0.4rem;
  border-radius: 50%;
  background: var(--kt-accent);
  color: #FFFFFF;
}
.icon {
  font-size: 2rem;
}
.card b {
  font-size: 1.2rem;
  line-height: 1.25;
  color: var(--kt-ink);
}
.note {
  @apply font-mono;
  font-size: 0.85rem;
  color: var(--kt-muted);
}
</style>
