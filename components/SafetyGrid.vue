<!-- A 2-column grid of SafetyCard items. Used on the "Additional safety from the language" slide. -->
<template>
  <div class="safety-grid">
    <slot />
  </div>
</template>

<style scoped>
.safety-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 2.5rem;
}
.safety-grid > :deep(:nth-child(2n)) {
  background: var(--kt-panel-b);
}
</style>
