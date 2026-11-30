<!-- A vertical list of HarnessPart rows (instructions, tools, context, guardrails). -->
<template>
  <div class="harness-parts">
    <slot />
  </div>
</template>

<style scoped>
.harness-parts {
  width: 310px;
  border-bottom: 1px solid color-mix(in srgb, var(--kt-muted) 22%, transparent);
}
</style>
