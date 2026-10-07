<script setup lang="ts">
import FilterTag from '@/components/FilterTag.vue'

defineProps<{
  /** Type names from the API (see `pokemonService.getTypes`). */
  types: string[]
}>()

/** Selected type names. The parent owns this state; the component only displays it. */
const selected = defineModel<string[]>({ default: () => [] })

/** Emits the next selection, with `type` added or removed. */
function toggle(type: string) {
  selected.value = selected.value.includes(type)
    ? selected.value.filter((name) => name !== type)
    : [...selected.value, type]
}
</script>

<template>
  <section class="type-filter">
    <h2 class="title">Filter by type</h2>
    <div class="tags">
      <FilterTag
        v-for="type in types"
        :key="type"
        :type="type"
        :selected="selected.includes(type)"
        @click="toggle(type)"
      />
    </div>
  </section>
</template>

<style scoped>
.type-filter {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
}

.title {
  font-size: var(--font-size-lg);
  line-height: var(--line-height-lg);
  font-weight: var(--font-weight-medium);
  color: var(--color-on-canvas);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
}

[data-theme='sword'] .tags {
  justify-content: center;
  gap: var(--spacing-2);
}
</style>
