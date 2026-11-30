<!-- One term with an accent bar, e.g. "Model — brings the horsepower". Used on the "Agent = Model + Harness" slide. -->
<script setup lang="ts">
defineProps<{ term: string, note: string }>()
</script>

<template>
  <div class="horse-term">
    <b>{{ term }}</b>
    <span>{{ note }}</span>
  </div>
</template>

<style scoped>
.horse-term {
  margin: 2rem 0;
  padding-left: 1.25rem;
  border-left: 6px solid var(--kt-accent);
}
.horse-term b {
  display: block;
  font-size: 2.5rem;
  line-height: 1.1;
  color: var(--kt-accent);
}
.horse-term span {
  display: block;
  margin-top: 0.4rem;
  font-size: 1.6rem;
  line-height: 1.3;
  color: var(--kt-muted);
}
</style>
