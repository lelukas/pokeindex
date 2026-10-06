<script setup lang="ts">
import type { LucideIcon } from '@lucide/vue'

defineProps<{
  title: string
  icon: LucideIcon
  /** Less space between the title and the content, for text-only sections. */
  tight?: boolean
}>()
</script>

<template>
  <section class="section">
    <span class="icon" aria-hidden="true">
      <component :is="icon" />
    </span>
    <div class="content" :class="{ 'content--tight': tight }">
      <h3 class="title">{{ title }}</h3>
      <slot />
    </div>
  </section>
</template>

<style scoped>
.section {
  display: flex;
  gap: var(--spacing-3);
}

.icon {
  display: grid;
  flex: none;
  place-items: center;
  inline-size: 2.25rem; /* 36px */
  block-size: 2.25rem;
  margin-block-start: var(--spacing-1);
  border-radius: var(--radius-md);
  background: var(--color-surface-muted);
  color: var(--color-primary);
  font-size: var(--font-size-xl);
}

.content {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-3);
  min-inline-size: 0;
}

.content--tight {
  gap: var(--spacing-2);
}

.title {
  font-size: var(--font-size-md);
  line-height: var(--line-height-md);
  font-weight: var(--font-weight-medium);
}

[data-theme='sword'] .section {
  background: var(--color-surface-muted);
}

[data-theme='sword'] .icon {
  display: none;
}

[data-theme='sword'] .content {
  align-items: stretch;
  gap: 0;
}

[data-theme='sword'] .title {
  padding: var(--spacing-3) var(--spacing-4);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  text-transform: uppercase;
}
</style>
