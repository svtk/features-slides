<!-- A language feature paired with the harness part it plays. Used in a grid on the "language as harness" slide. -->
<script setup lang="ts">
defineProps<{ lang: string, langIcon: string, harness: string, harnessIcon: string }>()
</script>

<template>
  <div class="lang-pair">
    <div class="side side--lang">
      <div class="icon" :class="langIcon" />
      <b>{{ lang }}</b>
    </div>
    <div class="link" />
    <div class="side side--harness">
      <div class="icon" :class="harnessIcon" />
      <b>{{ harness }}</b>
    </div>
  </div>
</template>

<style scoped>
.lang-pair {
  display: grid;
  grid-template-columns: 1fr 96px 1fr;
  align-items: center;
}
.side {
  display: flex;
  gap: 0.6rem;
  align-items: center;
  justify-content: center;
  height: 64px;
  border-radius: 10px;
}
.side b {
  font-size: 1.4rem;
  line-height: 1;
}
.icon {
  flex: none;
  font-size: 1.6rem;
}
.side--lang {
  border: 1.5px solid color-mix(in srgb, var(--kt-accent) 35%, transparent);
  background: var(--kt-panel-a);
  color: var(--kt-ink);
}
.side--lang .icon {
  color: var(--kt-accent);
}
.side--harness {
  background: var(--kt-accent);
  color: #FFFFFF;
}
.link {
  height: 2px;
  background: var(--kt-accent);
}
</style>
