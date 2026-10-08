<script setup lang="ts">
import { usePokemonAbout } from '@/components/modals/composables/usePokemonAbout'
import type { EvolutionNode } from '@/components/modals/composables/usePokemonExtras'
import EvolutionChain from '@/components/modals/default/EvolutionChain.vue'
import AboutSection from '@/components/modals/sword/AboutSection.vue'
import TypeBadge from '@/components/TypeBadge.vue'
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
      <AboutSection v-if="description" title="Pokédex Entry">
        <p class="description">{{ description }}</p>
      </AboutSection>

      <AboutSection title="Type">
        <div class="types">
          <TypeBadge v-for="slot in pokemon.types" :key="slot.slot" :type="slot.type.name" size="md" />
        </div>
      </AboutSection>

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

      <AboutSection v-if="evolutions.length > 1" title="Evolution Chain">
        <div class="chain">
          <EvolutionChain :evolutions="evolutions" />
        </div>
      </AboutSection>

      <AboutSection v-if="classification" title="Classification">
        <span class="classification">{{ classification }}</span>
      </AboutSection>
    </template>
  </div>
</template>

<style scoped>
/* The sections are boxes of their own, with the dialog showing between them. */
.about {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
}

.status {
  color: var(--color-on-surface-muted);
  text-align: center;
}

.description {
  padding: var(--spacing-3) var(--spacing-4);
  background: var(--color-surface);
  font-size: var(--font-size-sm);
  line-height: 1.625; /* 22.75px */
}

.types {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
  padding: var(--spacing-3) var(--spacing-4);
  background: var(--color-surface);
}

/* Tables: the labels are the first column, on the section's gray, and the values the second, on white. */
.tile {
  display: grid;
  grid-template-columns: 8rem 1fr;

  dt,
  dd {
    padding: var(--spacing-3) var(--spacing-4);
    font-size: var(--font-size-sm);
    line-height: var(--line-height-sm);
  }

  dt {
    border-block-end: var(--border-width-2) solid var(--color-line-muted);
    font-weight: var(--font-weight-semibold);
  }

  dd {
    background: var(--color-surface);

    &::first-letter {
      text-transform: uppercase;
    }
  }
}

.chain {
  padding: var(--spacing-3) var(--spacing-4);
  background: var(--color-surface);
}

.classification {
  display: block;
  padding: var(--spacing-2) var(--spacing-3);
  background: var(--color-surface);
  font-size: var(--font-size-sm);
  line-height: var(--line-height-sm);
  font-weight: var(--font-weight-medium);
}
</style>
