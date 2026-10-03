<script setup lang="ts">
import FilterTag from '@/components/FilterTag.vue'

defineProps<{
  /** Type names from the API (see `pokemonService.getTypes`). */
  types: string[]
}>()

/** The selected type name, or `null` for no filter. */
const selected = defineModel<string | null>({ default: null })

// Clicking the selected tag again clears the filter.
function toggle(type: string) {
  selected.value = selected.value === type ? null : type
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
        :selected="selected === type"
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
</style>
