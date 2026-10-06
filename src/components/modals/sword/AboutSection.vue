<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <section class="section">
    <h3 class="title">{{ title }}</h3>
    <slot />
  </section>
</template>

<style scoped>
.section {
  background: var(--color-surface-muted);
}

.title {
  padding: var(--spacing-3) var(--spacing-4);
  font-size: var(--font-size-sm);
  line-height: var(--line-height-md);
  font-weight: var(--font-weight-semibold);
  text-transform: uppercase;
}
</style>
