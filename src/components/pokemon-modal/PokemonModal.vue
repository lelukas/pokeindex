<script setup lang="ts">
import { Ruler, Scale, Star, X, Zap } from '@lucide/vue'
import { computed, onMounted, ref, toRef } from 'vue'
import { pokemonService } from '@/api/pokemonService'
import AboutTab from '@/components/pokemon-modal/AboutTab.vue'
import MovesTab from '@/components/pokemon-modal/MovesTab.vue'
import StatsTab from '@/components/pokemon-modal/StatsTab.vue'
import TabList from '@/components/TabList.vue'
import TypeBadge from '@/components/TypeBadge.vue'
import { usePokemonExtras } from '@/composables/usePokemonExtras'
import type { Pokemon } from '@/types/pokeapi'

const props = defineProps<{ pokemon: Pokemon }>()

const emit = defineEmits<{
  /** The dialog closed, by the button, Escape or a click on the backdrop. */
  close: []
}>()

const TABS = [
  { id: 'stats', label: 'Stats' },
  { id: 'moves', label: 'Moves' },
  { id: 'about', label: 'About' },
]

const dialog = ref<HTMLDialogElement>()
const tab = ref('stats')

const { species, evolutions, loading, error } = usePokemonExtras(toRef(props, 'pokemon'))

const number = computed(() => `#${String(props.pokemon.id).padStart(3, '0')}`)
const image = computed(
  () =>
    props.pokemon.sprites.other['official-artwork'].front_default ??
    pokemonService.getArtworkUrl(props.pokemon.id),
)
const abilities = computed(() => abilityNames(false))
const hiddenAbilities = computed(() => abilityNames(true))

function abilityNames(hidden: boolean) {
  const names = props.pokemon.abilities
    .filter((a) => a.is_hidden === hidden)
    .map((a) => a.ability.name.replaceAll('-', ' '))
  return names.length ? names.join(', ') : '—'
}

const details = computed(() => [
  { label: 'Height', value: `${props.pokemon.height / 10} m`, icon: Ruler, color: 'height' },
  { label: 'Weight', value: `${props.pokemon.weight / 10} kg`, icon: Scale, color: 'weight' },
  { label: 'Abilities', value: abilities.value, icon: Zap, color: 'ability' },
  { label: 'Hidden Ability', value: hiddenAbilities.value, icon: Star, color: 'hidden-ability' },
])

onMounted(() => dialog.value?.showModal())

/** The dialog fills the viewport only through its backdrop, so a click on itself is outside the content. */
function onClick(event: MouseEvent) {
  if (event.target === dialog.value) dialog.value.close()
}
</script>

<template>
  <dialog
    ref="dialog"
    class="modal"
    aria-labelledby="modal-title"
    @click="onClick"
    @close="emit('close')"
  >
    <h2 id="modal-title" class="title">Pokémon Details</h2>

    <button class="close" type="button" aria-label="Close" @click="dialog?.close()">
      <X :size="16" />
    </button>

    <section class="box summary">
      <div class="figure">
        <img :src="image" :alt="pokemon.name" />
      </div>

      <div class="info">
        <span class="number">{{ number }}</span>
        <h3 class="name">{{ pokemon.name }}</h3>

        <div class="types">
          <TypeBadge v-for="slot in pokemon.types" :key="slot.slot" :type="slot.type.name" size="md" />
        </div>

        <dl class="details">
          <div v-for="item in details" :key="item.label" class="detail">
            <component
              :is="item.icon"
              class="detail-icon"
              :style="{ color: `var(--color-icon-${item.color})` }"
              :size="16"
              aria-hidden="true"
            />
            <div>
              <dt>{{ item.label }}</dt>
              <dd>{{ item.value }}</dd>
            </div>
          </div>
        </dl>
      </div>
    </section>

    <div class="box">
      <TabList v-model="tab" :tabs="TABS">
        <StatsTab v-if="tab === 'stats'" :pokemon="pokemon" />
        <MovesTab v-else-if="tab === 'moves'" :pokemon="pokemon" />
        <AboutTab
          v-else
          :pokemon="pokemon"
          :species="species"
          :evolutions="evolutions"
          :loading="loading"
          :error="error"
        />
      </TabList>
    </div>
  </dialog>
</template>

<style scoped>
.modal {
  inline-size: min(37.5rem, calc(100% - var(--spacing-8))); /* 600px */
  max-block-size: calc(100dvh - var(--spacing-8));
  margin: auto;
  padding: var(--spacing-6);
  overflow-y: auto;
  border: var(--border-width-1) solid var(--color-line);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  color: var(--color-on-surface);
  box-shadow: var(--shadow-modal);

  &::backdrop {
    background: var(--color-backdrop);
  }

  &[open] {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-4);
  }
}

.title {
  font-size: var(--font-size-xl);
  line-height: var(--line-height-xl);
  font-weight: var(--font-weight-semibold);
}

.close {
  position: absolute;
  inset-block-start: var(--spacing-4);
  inset-inline-end: var(--spacing-4);
  display: grid;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: var(--radius-sm);
  background: none;
  color: inherit;
  opacity: 0.7;
  cursor: pointer;

  /* Larger hit area than the 16px icon. */
  &::after {
    content: '';
    position: absolute;
    inset: -8px;
  }

  &:hover {
    opacity: 1;
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
    opacity: 1;
  }
}

.box {
  padding: var(--spacing-4);
  border: var(--border-width-1) solid var(--color-line);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.summary {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);

  @media (--md) {
    flex-direction: row;
  }
}

.figure {
  display: grid;
  flex: none;
  place-items: center;
  block-size: 13.625rem; /* 218px */

  img {
    max-inline-size: 100%;
    max-block-size: 100%;
    object-fit: contain;
  }

  @media (--md) {
    inline-size: 12.5rem; /* 200px */
  }
}

.info {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-inline-size: 0;
}

.number {
  color: var(--color-on-surface-muted);
  line-height: var(--line-height-md);
}

.name {
  font-size: var(--font-size-2xl);
  line-height: var(--line-height-2xl);
  font-weight: var(--font-weight-bold);
  text-transform: capitalize;
}

.types {
  display: flex;
  gap: var(--spacing-2);
  padding-block: var(--spacing-2) var(--spacing-4);
}

.details {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.75rem var(--spacing-4); /* 28px */
}

.detail {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);

  dt {
    color: var(--color-on-surface-muted);
    font-size: var(--font-size-sm);
    line-height: var(--line-height-sm);
  }

  dd {
    font-size: var(--font-size-sm);
    line-height: var(--line-height-sm);
    font-weight: var(--font-weight-medium);
  }
}

.detail-icon {
  flex: none;
}
</style>
