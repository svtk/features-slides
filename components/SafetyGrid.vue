<!-- The four kinds of extra safety the language gives you. Used on the "Additional safety from the language" slide; one card per click. -->
<script setup lang="ts">
const items = [
  { icon: 'i-ph-tag', title: 'Domain nouns', note: 'Inline value classes', code: 'value class OrderId(val value: Long)' },
  { icon: 'i-ph-lock-key', title: 'Unsafe on purpose', note: 'Opt-in to dangerous operations', code: '@OptIn(RawCardAccess::class)' },
  { icon: 'i-ph-snowflake', title: 'Immutability', note: 'Prefer <code>val</code> and read-only data', code: 'data class Order(val items: List<Item>)' },
  { icon: 'i-ph-warning-circle', title: 'Rich errors', note: 'Failures are part of the signature', code: 'fun parse(s: String): OrderId | InvalidOrderId' },
]
</script>

<template>
  <div class="safety-grid">
    <div v-for="item in items" :key="item.title" v-click class="card">
      <div class="icon" :class="item.icon" />
      <div>
        <b>{{ item.title }}</b>
        <p v-html="item.note" />
        <code>{{ item.code }}</code>
      </div>
    </div>
  </div>
</template>

<style scoped>
.safety-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 2.5rem;
}
.card {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  padding: 1.25rem 1.5rem;
  border-radius: 14px;
  background: var(--kt-panel-a);
  border: 1px solid var(--kt-panel-grid);
}
.card:nth-child(2n) {
  background: var(--kt-panel-b);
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
