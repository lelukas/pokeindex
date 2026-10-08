<script setup lang="ts">
import { computed, ref } from 'vue'
import IconButton from '@/components/IconButton.vue'
import TypeBadge from '@/components/TypeBadge.vue'
import { usePokemonImage } from '@/composables/usePokemonImage'
import type { Pokemon } from '@/types/pokeapi'

const { pokemon, hidden = false, favorite = false } = defineProps<{
  pokemon: Pokemon
  favorite?: boolean
  /** Keeps the layout but hides the card, while a copy of it is animating elsewhere. */
  hidden?: boolean
}>()

const emit = defineEmits<{
  /** The card was activated (name button or anywhere on the card). Carries the card element. */
  select: [card: HTMLElement]
  /** The favorite button was clicked. */
  toggleFavorite: []
}>()

const card = ref<HTMLElement>()
const number = `#${String(pokemon.id).padStart(3, '0')}`
const { imageOf } = usePokemonImage()
const image = computed(() => imageOf(pokemon))
</script>

<template>
  <article ref="card" class="card" :class="{ 'card--hidden': hidden }">
    <header class="header">
      <h3 class="name">
        <!-- Stretched over the whole card so the card is one click target
             without nesting the add button inside another button. -->
        <button class="select" type="button" @click="emit('select', card!)">
          {{ pokemon.name }}
        </button>
      </h3>
      <span class="number">{{ number }}</span>
    </header>

    <div class="image">
      <img v-if="image" :src="image" :alt="pokemon.name" width="120" height="120" loading="lazy" />
    </div>

    <footer class="footer">
      <div class="types">
        <TypeBadge v-for="slot in pokemon.types" :key="slot.slot" :type="slot.type.name" />
      </div>
      <IconButton
        class="favorite"
        :label="favorite ? 'Remove from favorites' : 'Add to favorites'"
        :icon="favorite ? 'minus' : 'plus'"
        shape="round"
        :variant="favorite ? 'primary' : 'secondary'"
        @click="emit('toggleFavorite')"
      />
    </footer>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
  padding: var(--spacing-3);
  border: var(--border-width-1) solid transparent;
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
  -webkit-tap-highlight-color: transparent;

  @media (hover: hover) {
    &:hover {
      border-color: var(--color-primary);
      box-shadow: var(--shadow-card-hover);
    }
  }

  &:has(.select:focus-visible) {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
}

[data-theme='sword'] .card {
  gap: 0;
  padding: 0;
  border-radius: 0;
  background: var(--color-surface-muted);

  @media (hover: hover) {
    &:hover {
      box-shadow: 0 0 0 var(--border-width-3) var(--color-primary);

      &::before {
        content: '';
        position: absolute;
        inset-block-start: 50%;
        inset-inline-start: -40px;
        inline-size: 4rem;
        aspect-ratio: 49.17 / 60.71;
        background: url('/sword-chevron-selector.svg') center / contain no-repeat;
        transform: translateY(-50%);
        pointer-events: none;

        @media (prefers-reduced-motion: no-preference) {
          animation: chevron-nudge 0.3s ease-in-out infinite alternate;
        }
      }
    }
  }
}

[data-theme='sword'] .header,
[data-theme='sword'] .footer {
  padding: var(--spacing-3);
}

[data-theme='sword'] .header {
  border-block-end: var(--border-width-2) solid var(--color-line-muted);
}

[data-theme='sword'] .footer {
  border-block-start: var(--border-width-2) solid var(--color-line-muted);
}

[data-theme='sword'] .image {
  margin-block: var(--spacing-2);
}

@keyframes chevron-nudge {
  from {
    transform: translate(0, -50%);
  }

  to {
    transform: translate(0.5rem, -50%);
  }
}

.card--hidden {
  visibility: hidden;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-2);
}

.name {
  font-size: var(--font-size-lg);
  line-height: var(--line-height-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-on-canvas);
  text-transform: capitalize;
}

.select {
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: start;
  text-transform: inherit;
  cursor: pointer;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
  }

  &:focus-visible {
    outline: none;
  }
}

.number {
  font-size: var(--font-size-md);
  line-height: var(--line-height-md);
  font-weight: var(--font-weight-medium);
  color: var(--color-on-surface-muted);
}

.image {
  display: grid;
  place-items: center;
  block-size: 9rem; /* 144px */

  img {
    inline-size: 7.5rem; /* 120px */
    block-size: 7.5rem;
    object-fit: contain;
  }
}

.footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-2);
}

.types {
  display: flex;
  gap: var(--spacing-1);
}

/* Above the stretched select button. */
.favorite {
  position: relative;
}

[data-theme='gold'] .card {
  gap: var(--spacing-3);
  padding: var(--spacing-4);
  border: var(--border-width-2) solid var(--color-line);
}

[data-theme='gold'] .header {
  flex-wrap: wrap;
}

[data-theme='gold'] .image {
  border: var(--border-width-1) solid var(--color-line);
}

[data-theme='gold'] .types {
  flex-wrap: wrap;
}
</style>
