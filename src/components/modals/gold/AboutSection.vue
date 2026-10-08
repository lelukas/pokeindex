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
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
}

.title {
  color: var(--color-on-surface-muted);
  font-size: var(--font-size-md);
  line-height: var(--line-height-md);
  font-weight: var(--font-weight-regular);
}
</style>
