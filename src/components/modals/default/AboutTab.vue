<script setup lang="ts">
import { BookOpen, Dumbbell, GitBranch, Ruler, Sparkles } from '@lucide/vue'
import { usePokemonAbout } from '@/components/modals/composables/usePokemonAbout'
import type { EvolutionNode } from '@/components/modals/composables/usePokemonExtras'
import AboutSection from '@/components/modals/default/AboutSection.vue'
import EvolutionChain from '@/components/modals/default/EvolutionChain.vue'
import type { Pokemon, PokemonSpecies } from '@/types/pokeapi'

const { pokemon, species, evolutions, loading, error } = defineProps<{
  pokemon: Pokemon
  species: PokemonSpecies | null
  evolutions: EvolutionNode[]
  loading: boolean
  error: Error | null
}>()

const { description, classification, training, physical } = usePokemonAbout(
  () => pokemon,
  () => species,
)
</script>

<template>
  <div class="about">
    <p v-if="error" class="status" role="alert">Could not load details. Try again.</p>
    <p v-else-if="loading" class="status" role="status">Loading…</p>

    <template v-else>
      <AboutSection v-if="description" title="Pokédex Entry" :icon="BookOpen" tight>
        <p class="description">{{ description }}</p>
      </AboutSection>

      <AboutSection title="Training" :icon="Dumbbell">
        <dl class="tiles">
          <div v-for="item in training" :key="item.label" class="tile">
            <dt>{{ item.label }}</dt>
            <dd>{{ item.value }}</dd>
          </div>
        </dl>
      </AboutSection>

      <AboutSection title="Physical Attributes" :icon="Ruler">
        <dl class="tiles">
          <div v-for="item in physical" :key="item.label" class="tile">
            <dt>{{ item.label }}</dt>
            <dd>{{ item.value }}</dd>
          </div>
        </dl>
      </AboutSection>

      <AboutSection v-if="evolutions.length > 1" title="Evolution Chain" :icon="GitBranch">
        <EvolutionChain :evolutions="evolutions" />
      </AboutSection>

      <AboutSection v-if="classification" title="Classification" :icon="Sparkles" tight>
        <span class="classification">{{ classification }}</span>
      </AboutSection>
    </template>
  </div>
</template>

<style scoped>
.about {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
}

.status {
  color: var(--color-on-surface-muted);
  text-align: center;
}

.description {
  font-size: var(--font-size-sm);
  line-height: 1.625; /* 22.75px */
}

.tiles {
  display: grid;
  align-self: stretch;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-4);
}

.tile {
  padding: var(--spacing-2) var(--spacing-2) var(--spacing-2) 0;
  border-radius: var(--radius-md);

  dt {
    color: var(--color-on-surface-muted);
    font-size: var(--font-size-xs);
    line-height: var(--line-height-xs);
  }

  dd {
    font-size: var(--font-size-md);
    line-height: var(--line-height-md);
    font-weight: var(--font-weight-medium);
  }
}

.classification {
  padding: var(--spacing-2) var(--spacing-3);
  border: var(--border-width-1) solid var(--color-line);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
  color: var(--color-primary);
  font-size: var(--font-size-sm);
  line-height: var(--line-height-sm);
  font-weight: var(--font-weight-medium);
}
</style>
