<!-- One card inside CustomHarness: an icon badge, a title and an optional note. -->
<script setup lang="ts">
defineProps<{ icon: string, title: string, note?: string }>()
</script>

<template>
  <div class="card">
    <div class="badge">
      <div class="icon" :class="icon" />
    </div>
    <b>{{ title }}</b>
    <span v-if="note" class="note">{{ note }}</span>
  </div>
</template>

<style scoped>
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
