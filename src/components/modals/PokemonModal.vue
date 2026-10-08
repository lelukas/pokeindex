<script setup lang="ts">
import DefaultModal from '@/components/modals/default/DefaultModal.vue'
import GoldModal from '@/components/modals/gold/GoldModal.vue'
import SwordModal from '@/components/modals/sword/SwordModal.vue'
import { useTheme } from '@/composables/useTheme'
import type { Pokemon } from '@/types/pokeapi'

defineProps<{
  pokemon: Pokemon
  /** The card or row the default modal flips out of. The others do not use it. */
  origin: HTMLElement
  /** What the origin is, so the default modal's front face shows a copy of the same thing. */
  variant?: 'card' | 'row'
}>()

const emit = defineEmits<{
  /** The dialog closed. */
  close: []
}>()

const { theme } = useTheme()
</script>

<template>
  <SwordModal v-if="theme === 'sword'" :pokemon="pokemon" @close="emit('close')" />
  <GoldModal v-else-if="theme === 'gold'" :pokemon="pokemon" @close="emit('close')" />
  <DefaultModal v-else :pokemon="pokemon" :origin="origin" :variant="variant" @close="emit('close')" />
</template>
