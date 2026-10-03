<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { pokemonService } from '@/api/pokemonService'
import AppNavbar from '@/components/AppNavbar.vue'
import TypeFilter from '@/components/TypeFilter.vue'

const types = ref<string[]>([])
const selectedType = ref<string | null>(null)

const controller = new AbortController()

onMounted(async () => {
  try {
    const list = await pokemonService.getTypes(controller.signal)
    types.value = list.map((type) => type.name)
  } catch (error) {
    if (!controller.signal.aborted) console.error(error)
  }
})

onUnmounted(() => controller.abort())
</script>

<template>
  <main class="app">
    <AppNavbar />
    <TypeFilter v-if="types.length" v-model="selectedType" :types="types" />
  </main>
</template>

<style scoped>
.app {
  @mixin container;
  display: flex;
  flex-direction: column;
  gap: 3.3125rem; /* 53px */
  padding-block: var(--spacing-8);
}
</style>
