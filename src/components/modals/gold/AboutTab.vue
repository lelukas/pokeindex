<script setup lang="ts">
import { usePokemonAbout } from '@/components/modals/composables/usePokemonAbout'
import type { EvolutionNode } from '@/components/modals/composables/usePokemonExtras'
import AboutSection from '@/components/modals/gold/AboutSection.vue'
import EvolutionChain from '@/components/modals/gold/EvolutionChain.vue'
import type { Pokemon, PokemonSpecies } from '@/types/pokeapi'

const { pokemon, species, evolutions, loading, error } = defineProps<{
  pokemon: Pokemon
  species: PokemonSpecies | null
  evolutions: EvolutionNode[]
  loading: boolean
  error: Error | null
}>()

const { description, training, physical } = usePokemonAbout(
  () => pokemon,
  () => species,
)
</script>

<template>
  <div class="about">
    <p v-if="error" class="status" role="alert">Could not load details. Try again.</p>
    <p v-else-if="loading" class="status" role="status">Loading…</p>

    <template v-else>
      <AboutSection v-if="description" title="Pokédex Entry">
        <p class="description">{{ description }}</p>
      </AboutSection>

      <div class="groups">
        <AboutSection title="Training">
          <dl class="tiles">
            <div v-for="item in training" :key="item.label" class="tile">
              <dt>{{ item.label }}</dt>
              <dd>{{ item.value }}</dd>
            </div>
          </dl>
        </AboutSection>

        <AboutSection title="Physical Attributes">
          <dl class="tiles">
            <div v-for="item in physical" :key="item.label" class="tile">
              <dt>{{ item.label }}</dt>
              <dd>{{ item.value }}</dd>
            </div>
          </dl>
        </AboutSection>
      </div>

      <AboutSection v-if="evolutions.length > 1" title="Evolution Chain">
        <EvolutionChain :evolutions="evolutions" />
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
  font-size: var(--font-size-md);
  line-height: var(--line-height-lg);

  @media (--md) {
    font-size: var(--font-size-lg);
    line-height: var(--line-height-2xl);
  }
}

.groups {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);

  @media (--md) {
    flex-direction: row;
    flex-wrap: wrap;
    gap: var(--spacing-6) var(--spacing-8);
  }
}

.tiles {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);

  @media (--md) {
    flex-direction: row;
    gap: var(--spacing-3);
  }
}

/* Small screens: the label and the value share a line. */
.tile {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-3);
  padding: var(--spacing-1-5) var(--spacing-3);
  border: var(--border-width-1) solid var(--color-line);

  dt {
    color: var(--color-on-surface-muted);
    font-size: var(--font-size-md);
    line-height: var(--line-height-md);
  }

  dd {
    font-size: var(--font-size-lg);
    line-height: var(--line-height-lg);
    text-align: end;
  }

  @media (--md) {
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--spacing-1);
    min-inline-size: 7.5rem; /* 120px */

    dd {
      text-align: start;
    }
  }
}
</style>
