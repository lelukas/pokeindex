<script setup lang="ts">
import { BookOpen, Dumbbell, GitBranch, Ruler, Sparkles, Tag } from '@lucide/vue'
import { computed } from 'vue'
import { pokemonService } from '@/api/pokemonService'
import type { EvolutionNode } from '@/components/modals/composables/usePokemonExtras'
import AboutSection from '@/components/modals/default/AboutSection.vue'
import EvolutionChain from '@/components/modals/default/EvolutionChain.vue'
import TypeBadge from '@/components/TypeBadge.vue'
import { useTheme } from '@/composables/useTheme'
import type { Pokemon, PokemonSpecies } from '@/types/pokeapi'

const { pokemon, species, evolutions, loading, error } = defineProps<{
  pokemon: Pokemon
  species: PokemonSpecies | null
  evolutions: EvolutionNode[]
  loading: boolean
  error: Error | null
}>()

const { theme } = useTheme()

// The API gives height in decimetres and weight in hectograms.
const height = computed(() => `${pokemon.height / 10} m`)
const weight = computed(() => `${pokemon.weight / 10} kg`)

const description = computed(() => species && pokemonService.getFlavorText(species))
const classification = computed(
  () => species?.genera.find((g) => g.language.name === 'en')?.genus ?? null,
)
const training = computed(() => [
  { label: 'Base EXP', value: pokemon.base_experience ?? '—' },
  { label: 'Catch Rate', value: species?.capture_rate ?? '—' },
  { label: 'Growth Rate', value: species?.growth_rate.name.replaceAll('-', ' ') ?? '—' },
])
const physical = computed(() => [
  { label: 'Height', value: height.value },
  { label: 'Weight', value: weight.value },
])
</script>

<template>
  <div class="about">
    <p v-if="error" class="status" role="alert">Could not load details. Try again.</p>
    <p v-else-if="loading" class="status" role="status">Loading…</p>

    <template v-else>
      <AboutSection v-if="description" title="Pokédex Entry" :icon="BookOpen" tight>
        <p class="description">{{ description }}</p>
      </AboutSection>

      <!-- The default modal already shows the types in its header. -->
      <AboutSection v-if="theme === 'sword'" title="Type" :icon="Tag" tight>
        <div class="types">
          <TypeBadge v-for="slot in pokemon.types" :key="slot.slot" :type="slot.type.name" size="md" />
        </div>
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

.types {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
  padding: var(--spacing-3) var(--spacing-4);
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

/* Sword: the values are tables like the stats, with the labels on the page's gray and the values on white. */
[data-theme='sword'] .about {
  gap: var(--spacing-2);
}

[data-theme='sword'] .tiles {
  grid-template-columns: 1fr;
  gap: 0;
}

[data-theme='sword'] .tile {
  display: grid;
  grid-template-columns: 8rem 1fr;
  padding: 0;
  border-radius: 0;

  dt,
  dd {
    padding: var(--spacing-3) var(--spacing-4);
    font-size: var(--font-size-sm);
    line-height: var(--line-height-sm);
  }

  dt {
    border-block-end: var(--border-width-2) solid var(--color-line-muted);
    color: var(--color-on-surface);
    font-weight: var(--font-weight-semibold);
  }

  dd {
    background: var(--color-surface);

    &::first-letter {
      text-transform: uppercase;
    }
  }
}

[data-theme='sword'] .description {
  padding: var(--spacing-3) var(--spacing-4);
  background: var(--color-surface);
}

[data-theme='sword'] .classification {
  border: 0;
  border-radius: 0;
  box-shadow: none;
  color: var(--color-on-surface);
}
</style>
