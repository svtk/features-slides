<!-- One harness component row inside HarnessParts. -->
<script setup lang="ts">
defineProps<{ icon: string, title: string }>()
</script>

<template>
  <div class="harness-part">
    <div class="icon" :class="icon" />
    <b>{{ title }}</b>
  </div>
</template>

<style scoped>
.harness-part {
  display: flex;
  gap: 1rem;
  align-items: center;
  padding: 1rem 0;
  border-top: 1px solid color-mix(in srgb, var(--kt-muted) 22%, transparent);
}
.icon {
  flex: none;
  font-size: 1.4rem;
  color: var(--kt-accent);
}
b {
  display: block;
  font-size: 1.2rem;
  line-height: 1.25;
  color: var(--kt-ink);
}
</style>
