<script setup lang="ts">
import AppNavbar from '@/components/AppNavbar.vue'
</script>

<template>
  <main class="app">
    <AppNavbar />
  </main>
</template>

<style scoped>
.app {
  @mixin container;
  padding-block: var(--spacing-8);
}
</style>
