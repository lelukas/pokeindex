<script setup lang="ts">
import { computed, ref } from 'vue'
import IconButton from '@/components/IconButton.vue'
import TypeBadge from '@/components/TypeBadge.vue'
import { usePokemonImage } from '@/composables/usePokemonImage'
import type { Pokemon } from '@/types/pokeapi'

const { pokemon, hidden = false } = defineProps<{
  pokemon: Pokemon
  /** Keeps the layout but hides the row, while a copy of it is animating elsewhere. */
  hidden?: boolean
}>()

const emit = defineEmits<{
  /** The row was activated (name button or anywhere on the row). Carries the row element. */
  select: [row: HTMLElement]
  /** The remove button was clicked. */
  remove: []
}>()

const row = ref<HTMLElement>()
const number = `#${String(pokemon.id).padStart(3, '0')}`
const { imageOf } = usePokemonImage()
const image = computed(() => imageOf(pokemon))
</script>

<template>
  <article ref="row" class="row" :class="{ 'row--hidden': hidden }">
    <div class="image">
      <img v-if="image" :src="image" :alt="pokemon.name" width="64" height="64" loading="lazy" />
    </div>

    <div class="content">
      <div class="heading">
        <h3 class="name">
          <!-- Stretched over the whole row so the row is one click target
               without nesting the remove button inside another button. -->
          <button class="select" type="button" @click="emit('select', row!)">
            {{ pokemon.name }}
          </button>
        </h3>
        <span class="number">{{ number }}</span>
      </div>

      <div class="types">
        <TypeBadge v-for="slot in pokemon.types" :key="slot.slot" :type="slot.type.name" />
      </div>
    </div>

    <IconButton
      class="remove"
      label="Remove from favorites"
      :icon="'minus'"
      shape="round"
      @click="emit('remove')"
    />
  </article>
</template>

<style scoped>
.row {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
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

.row--hidden {
  visibility: hidden;
}

.image {
  display: grid;
  flex: none;
  place-items: center;
  inline-size: 4rem; /* 64px */
  block-size: 4rem;

  img {
    inline-size: 100%;
    block-size: 100%;
    object-fit: contain;
  }
}

.content {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--spacing-2);
  min-inline-size: 0;
}

.heading {
  display: flex;
  align-items: center;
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

.types {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
}

/* Above the stretched select button. */
.remove {
  position: relative;
  flex: none;
}

[data-theme='sword'] .row {
  border-radius: 0;
  background: var(--color-surface-muted);

  @media (hover: hover) {
    &:hover {
      box-shadow: 0 0 0 var(--border-width-3) var(--color-primary);

      &::before {
        content: '';
        position: absolute;
        inset-block-start: 50%;
        inset-inline-start: -52px;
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

@keyframes chevron-nudge {
  from {
    transform: translate(0, -50%);
  }

  to {
    transform: translate(0.5rem, -50%);
  }
}

/* A flat list: the rows are divided by a line, and invert when pointed at or pressed. */
[data-theme='gold'] .row {
  padding: var(--spacing-2);
  border: 0;
  border-block-end: var(--border-width-1) solid var(--color-line-muted);
  background: var(--row-bg, transparent);
  box-shadow: none;
  color: var(--row-fg, inherit);

  @media (hover: hover) {
    &:hover {
      --row-bg: var(--color-primary);
      --row-fg: var(--color-on-primary);
      --row-muted: var(--color-line-muted);

      box-shadow: none;
    }
  }

  &:active {
    --row-bg: var(--color-primary);
    --row-fg: var(--color-on-primary);
    --row-muted: var(--color-line-muted);
  }
}

[data-theme='gold'] .heading {
  flex-wrap: wrap;
  column-gap: var(--spacing-2);
  row-gap: 0;
}

[data-theme='gold'] .name {
  color: var(--row-fg, var(--color-on-canvas));
}

[data-theme='gold'] .number {
  color: var(--row-muted, var(--color-on-surface-muted));
}

[data-theme='gold'] .remove {
  border-color: var(--row-fg, var(--color-line));
  background: var(--row-bg, var(--color-surface));
  color: var(--row-fg, var(--color-primary));
}

[data-theme='gold'] .image {
  inline-size: 3.5rem; /* 56px */
  block-size: 3.5rem;
  border: var(--border-width-1) solid currentColor;
  background: var(--color-surface);

  img {
    inline-size: 2.5rem; /* 40px, the size of a Gen II sprite */
    block-size: 2.5rem;
  }
}
</style>
