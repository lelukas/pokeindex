<script setup lang="ts">
import { computed, onMounted, ref, toRef } from 'vue'
import IconButton from '@/components/IconButton.vue'
import AboutTab from '@/components/modals/gold/AboutTab.vue'
import MovesTab from '@/components/modals/gold/MovesTab.vue'
import StatsTab from '@/components/modals/gold/StatsTab.vue'
import { usePokemonAbout } from '@/components/modals/composables/usePokemonAbout'
import { usePokemonExtras } from '@/components/modals/composables/usePokemonExtras'
import TabList from '@/components/modals/TabList.vue'
import TypeBadge from '@/components/TypeBadge.vue'
import { usePokemonImage } from '@/composables/usePokemonImage'
import type { Pokemon } from '@/types/pokeapi'

const props = defineProps<{ pokemon: Pokemon }>()

const emit = defineEmits<{
  /** The dialog closed, by the button or Escape. */
  close: []
}>()

const TABS = [
  { id: 'stats', label: 'Stats' },
  { id: 'moves', label: 'Moves' },
  { id: 'about', label: 'About' },
]

/** How long the backdrop takes to fade in. */
const BACKDROP_DURATION = 300
/** How many frames the backdrop fade has: fewer is choppier. */
const BACKDROP_STEPS = 4
/** How long after the backdrop starts the dialog starts to appear. */
const MODAL_DELAY = 150
/** How long the dialog takes to grow to its size. */
const MODAL_DURATION = 300
/** How many frames the dialog's growth has: fewer is choppier. */
const MODAL_STEPS = 4
/** The size the dialog starts at, as a share of its own. */
const MODAL_SCALE_FROM = 0.6

const dialog = ref<HTMLDialogElement>()
const tab = ref('stats')
const { species, evolutions, loading, error } = usePokemonExtras(toRef(props, 'pokemon'))
const { classification } = usePokemonAbout(
  () => props.pokemon,
  () => species.value,
)
const { imageOf } = usePokemonImage()

const image = computed(() => imageOf(props.pokemon))
const number = computed(() => `No.${String(props.pokemon.id).padStart(3, '0')}`)

onMounted(() => dialog.value?.showModal())

/** A click on the backdrop lands on the dialog itself, so tell it apart from one on its padding by position. */
function closeOnBackdrop(event: MouseEvent) {
  const box = dialog.value?.getBoundingClientRect()
  if (!box) return
  const outside =
    event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom
  if (outside) dialog.value?.close()
}
</script>

<template>
  <dialog
    ref="dialog"
    class="gold-modal"
    :aria-label="pokemon.name"
    :style="{
      '--backdrop-duration': `${BACKDROP_DURATION}ms`,
      '--backdrop-steps': BACKDROP_STEPS,
      '--modal-delay': `${MODAL_DELAY}ms`,
      '--modal-duration': `${MODAL_DURATION}ms`,
      '--modal-steps': MODAL_STEPS,
      '--modal-scale-from': MODAL_SCALE_FROM,
    }"
    @click="closeOnBackdrop"
    @close="emit('close')"
  >
    <header class="header">
      <div class="top">
        <span class="number">{{ number }}</span>
        <IconButton label="Close" icon="x" @click="dialog?.close()" />
      </div>

      <div class="portrait">
        <div class="portrait-box">
          <img v-if="image" class="portrait-image" :src="image" :alt="pokemon.name" />
        </div>
      </div>

      <div class="info">
        <h2 class="name">{{ pokemon.name }}</h2>
        <p class="classification">{{ classification }}</p>
        <div class="types">
          <TypeBadge v-for="slot in pokemon.types" :key="slot.slot" :type="slot.type.name" size="md" />
        </div>
      </div>
    </header>

    <div class="content">
      <TabList v-model="tab" :tabs="TABS">
        <div class="panel">
          <KeepAlive>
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
          </KeepAlive>
        </div>
      </TabList>
    </div>
  </dialog>
</template>

<style scoped>
.gold-modal {
  inline-size: 90dvw;
  block-size: 90dvh;
  max-inline-size: none;
  max-block-size: none;
  margin: auto;
  padding: var(--spacing-4);
  border: var(--border-width-2) solid var(--color-line);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
  color: var(--color-on-surface);
  overflow: hidden;

  /* A checker of two translucent blacks, 4px a cell. */
  &::backdrop {
    background: conic-gradient(
        var(--color-backdrop-strong) 25%,
        var(--color-backdrop) 0 50%,
        var(--color-backdrop-strong) 0 75%,
        var(--color-backdrop) 0
      )
      0 0 / 8px 8px;
    backdrop-filter: grayscale(1);

    @media (prefers-reduced-motion: no-preference) {
      animation: backdrop-in var(--backdrop-duration) steps(var(--backdrop-steps), jump-start) both;
    }
  }

  &[open] {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-4);

    @media (prefers-reduced-motion: no-preference) {
      animation: modal-in var(--modal-duration) steps(var(--modal-steps), jump-start)
        var(--modal-delay) both;
    }
  }

  /* A square, like the game's windows, as large as the viewport allows. On a short viewport it
     keeps a minimum width and becomes a rectangle. */
  @media (--md) {
    --size: min(90dvh, 90dvw, 50rem);

    inline-size: max(var(--size), min(90dvw, 40rem));
    block-size: var(--size);
    padding: var(--spacing-8);

    &[open] {
      gap: var(--spacing-6);
    }
  }
}

.header {
  display: grid;
  flex: none;
  grid-template-columns: auto 1fr;
  grid-template-areas:
    'top top'
    'portrait info';
  gap: var(--spacing-4);

  @media (--md) {
    grid-template-areas:
      'portrait top'
      'portrait info';
    grid-template-rows: auto 1fr;
    gap: var(--spacing-4) var(--spacing-8);
  }
}

.top {
  display: flex;
  grid-area: top;
  align-items: center;
  justify-content: space-between;
  font-size: var(--font-size-md);
  line-height: var(--line-height-md);

  @media (--md) {
    align-items: flex-start;
    font-size: var(--font-size-lg);
    line-height: var(--line-height-lg);
  }
}

.portrait {
  grid-area: portrait;
  inline-size: 8rem; /* 128px */
  block-size: 8rem;
  padding: var(--spacing-2);
  border: var(--border-width-2) solid var(--color-line);
  box-shadow: var(--shadow-card);

  @media (--md) {
    inline-size: 17.5rem; /* 280px */
    block-size: 17.5rem;
    padding: var(--spacing-4);
  }
}

.portrait-box {
  display: grid;
  place-items: center;
  block-size: 100%;
  border: var(--border-width-1) solid var(--color-line);
}

/* A whole multiple of the 40px Gen II sprites: 2x, then 5x. */
.portrait-image {
  inline-size: 5rem;
  block-size: 5rem;
  object-fit: contain;

  @media (--md) {
    inline-size: 12.5rem;
    block-size: 12.5rem;
  }
}

.info {
  display: flex;
  grid-area: info;
  flex-direction: column;
  gap: var(--spacing-2);
  min-inline-size: 0;

  @media (--md) {
    gap: var(--spacing-4);
  }
}

.name {
  font-size: var(--font-size-lg);
  line-height: var(--line-height-lg);
  font-weight: var(--font-weight-bold);
  text-transform: capitalize;

  @media (--md) {
    font-size: var(--font-size-3xl);
    line-height: var(--line-height-3xl);
  }
}

.classification {
  min-block-size: var(--line-height-md);
  font-size: var(--font-size-md);
  line-height: var(--line-height-md);

  @media (--md) {
    font-size: var(--font-size-lg);
    line-height: var(--line-height-lg);
  }
}

.types {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
  margin-block-start: auto;
}

.content {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-block-size: 0;

  :deep(.tabs) {
    flex: 1;
    min-block-size: 0;
  }

  :deep([role='tabpanel']) {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-block-size: 0;
  }
}

.panel {
  flex: 1;
  min-block-size: 0;
  padding: var(--spacing-4);
  border: var(--border-width-2) solid var(--color-line);
  background: var(--color-surface);
  overflow-y: auto;

  @media (--md) {
    padding: var(--spacing-6) var(--spacing-8);
  }
}

@keyframes modal-in {
  from {
    transform: scale(var(--modal-scale-from));
  }

  to {
    transform: scale(1);
  }
}

@keyframes backdrop-in {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}
</style>
