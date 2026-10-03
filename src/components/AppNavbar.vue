<script setup lang="ts">
import { Sun } from '@lucide/vue'
import IconButton from '@/components/IconButton.vue'
</script>

<template>
  <header class="navbar">
    <h1 class="title">Pocket Pokédex</h1>
    <IconButton label="Toggle mode" :icon="Sun" />
  </header>
</template>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-3);
}

.title {
  font-size: var(--font-size-3xl);
  line-height: var(--line-height-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-on-canvas);
}
</style>
