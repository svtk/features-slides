<!-- A row of CustomHarnessCard items: the parts of the harness you customize yourself. -->
<template>
  <div class="custom-harness">
    <slot />
  </div>
</template>

<style scoped>
.custom-harness {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1rem;
}
</style>
