<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, toRef } from 'vue'
import IconButton from '@/components/IconButton.vue'
import { usePokemonExtras } from '@/components/modals/composables/usePokemonExtras'
import AboutTab from '@/components/modals/sword/AboutTab.vue'
import MovesTab from '@/components/modals/sword/MovesTab.vue'
import StatsTab from '@/components/modals/sword/StatsTab.vue'
import TabList from '@/components/modals/TabList.vue'
import type { Pokemon } from '@/types/pokeapi'

const props = defineProps<{ pokemon: Pokemon }>()

const image = computed(
  () =>
    props.pokemon.sprites.other.home.front_default ??
    props.pokemon.sprites.other['official-artwork'].front_default,
)

const emit = defineEmits<{
  /** The dialog closed, by the button or Escape. */
  close: []
}>()

/** How long the white cover takes to fade in over the page. The interface appears after it. */
const COVER_DURATION = 300
/** How long each stripe takes to slide, in and out. */
const STRIPE_DURATION = 300
/** Delay between one stripe moving and the next. */
const STRIPE_STAGGER = 50
/** Delay between one tab appearing and the next. */
const TAB_STAGGER = 80
/** How long each tab takes to appear. */
const TAB_DURATION = 350

const TABS = [
  { id: 'stats', label: 'Stats' },
  { id: 'moves', label: 'Moves' },
  { id: 'about', label: 'About' },
]

/**
 * Moves the panel's start against the moment the last tab has finished appearing: negative
 * starts it earlier, while the tabs are still dropping in, positive later.
 */
const PANEL_OFFSET = -300

/** When the panel with the data appears. The stats fill as it does. */
const PANEL_START = Math.max(
  COVER_DURATION,
  COVER_DURATION + (TABS.length - 1) * TAB_STAGGER + TAB_DURATION + PANEL_OFFSET,
)

/** Closing: how long the interface takes to leave (fade, rise, and the Pokéball turning back). */
const EXIT_UI_DURATION = 200
/**
 * Closing: how long after the interface starts leaving the stripes start. Raise it so the
 * interface is seen going first.
 */
const EXIT_STRIPES_OFFSET = 0
/** Closing: how long the white cover stays alone, once the interface and the stripes are gone. */
const EXIT_COVER_HOLD = 100
/** Closing: when the white cover starts to fade out. */
const EXIT_COVER_START =
  Math.max(EXIT_UI_DURATION, EXIT_STRIPES_OFFSET + STRIPE_STAGGER + STRIPE_DURATION) +
  EXIT_COVER_HOLD
const EXIT_END = EXIT_COVER_START + COVER_DURATION

const dialog = ref<HTMLDialogElement>()
const closing = ref(false)
const tab = ref('stats')
const statsPlay = ref(false)
const { species, evolutions, loading, error } = usePokemonExtras(toRef(props, 'pokemon'))
let statsTimer: ReturnType<typeof setTimeout> | undefined
let closeTimer: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  dialog.value?.showModal()
  statsTimer = setTimeout(() => (statsPlay.value = true), PANEL_START)
})

onBeforeUnmount(() => {
  clearTimeout(statsTimer)
  clearTimeout(closeTimer)
})

/** Plays the exit, then closes the dialog. Without motion it closes at once. */
function requestClose() {
  if (closing.value) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    dialog.value?.close()
    return
  }
  closing.value = true
  closeTimer = setTimeout(() => dialog.value?.close(), EXIT_END)
}
</script>

<template>
  <dialog
    ref="dialog"
    class="sword-modal"
    :class="{ 'sword-modal--closing': closing }"
    :style="{
      '--cover': `${COVER_DURATION}ms`,
      '--stripe-duration': `${STRIPE_DURATION}ms`,
      '--stripe-stagger': `${STRIPE_STAGGER}ms`,
      '--exit-ui': `${EXIT_UI_DURATION}ms`,
      '--exit-stripes': `${EXIT_STRIPES_OFFSET}ms`,
      '--exit-cover': `${EXIT_COVER_START}ms`,
      '--tab-stagger': `${TAB_STAGGER}ms`,
      '--tab-duration': `${TAB_DURATION}ms`,
      '--panel-start': `${PANEL_START}ms`,
    }"
    :aria-label="pokemon.name"
    @cancel.prevent="requestClose"
    @close="emit('close')"
  >
    <div class="cover" aria-hidden="true"></div>
    <div class="gradient" aria-hidden="true"></div>
    <img class="pokeball" src="/sword-pokeball.svg" alt="" aria-hidden="true" />
    <div class="artwork">
      <img v-if="image" class="artwork-image" :src="image" :alt="pokemon.name" />
    </div>
    <div class="content">
      <TabList v-model="tab" :tabs="TABS">
        <div class="panel" :class="{ 'panel--loose': tab === 'about' }">
          <KeepAlive>
            <StatsTab v-if="tab === 'stats'" :pokemon="pokemon" :play="statsPlay" />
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
    <IconButton class="close" label="Close" :icon="'x'" variant="primary" @click="requestClose" />
  </dialog>
</template>

<style scoped>
.sword-modal {
  inline-size: 100%;
  block-size: 100dvh;
  max-inline-size: none;
  max-block-size: none;
  margin: 0;
  padding: var(--spacing-4);
  border: 0;
  background: var(--color-surface);
  color: var(--color-on-surface);
  overflow: hidden;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  --artwork-size: 22dvh;
  --slant: 40dvw;
  --shift: 7rem;
  --stripe-offset: translateY(var(--shift));
  --stripe-front: 0.39;
  --stripe-back: 0.51;
  --front-edge: calc(100% * var(--stripe-front) + var(--shift) * (1 - var(--stripe-front)));
  --back-edge: calc(100% * var(--stripe-back) + var(--shift) * (1 - var(--stripe-back)));
  /* The gradient spans from the lowest point of the back stripe's edge to the far side. */
  --backdrop-size: min(100%, calc(100% * (1 - var(--stripe-back)) + var(--slant)));

  @media (--lg) {
    display: block;
    padding: var(--spacing-6);
    --slant: calc(100dvh * 0.43);
    --stripe-offset: translateX(var(--shift));
    --stripe-front: 0.54;
    --stripe-back: 0.69;
  }

  /* Two stripes aligned to the top (to the left from `--lg`), cut at the same slant: the darker one sits
     behind the lighter one. `--stripe-*` is how far across the dialog each one reaches. They also run
     `--shift` past the start edge, so sliding in never uncovers it, and the edges add the share of
     `--shift` that leaves. */
  &::before,
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    inset-block-start: calc(-1 * var(--shift));

    @media (--lg) {
      inset-block-start: 0;
      inset-inline-start: calc(-1 * var(--shift));
    }
  }

  &::before {
    z-index: -2;
    background: var(--color-accent-dark);
    clip-path: polygon(0 0, 100% 0, 100% calc(var(--back-edge) - var(--slant)), 0 var(--back-edge));

    @media (--lg) {
      clip-path: polygon(0 0, var(--back-edge) 0, calc(var(--back-edge) - var(--slant)) 100%, 0 100%);
    }
  }

  &::after {
    z-index: -1;
    background: var(--color-accent);
    clip-path: polygon(0 0, 100% 0, 100% calc(var(--front-edge) - var(--slant)), 0 var(--front-edge));

    @media (--lg) {
      clip-path: polygon(0 0, var(--front-edge) 0, calc(var(--front-edge) - var(--slant)) 100%, 0 100%);
    }
  }

  /* Entrance: a white cover fades in over the page first, then the interface appears over it. */
  @media (prefers-reduced-motion: no-preference) {
    background: none;

    &[open]::before,
    &[open]::after {
      animation: stripe-in var(--stripe-duration) cubic-bezier(0, 0.6, 0.02, 1) backwards;
    }

    &[open]::before {
      animation-delay: var(--cover);
    }

    &[open]::after {
      animation-delay: calc(var(--cover) + var(--stripe-stagger));
    }

    /* Exit: the stripes slide back out, the lighter one first, after the interface has started going. */
    &.sword-modal--closing[open]::before,
    &.sword-modal--closing[open]::after {
      animation: stripe-out var(--stripe-duration) cubic-bezier(0.98, 0, 1, 0.4) forwards;
    }

    &.sword-modal--closing[open]::after {
      animation-delay: var(--exit-stripes);
    }

    &.sword-modal--closing[open]::before {
      animation-delay: calc(var(--exit-stripes) + var(--stripe-stagger));
    }
  }
}

.cover {
  display: none;
  position: absolute;
  z-index: -4;
  inset: 0;
  background: var(--color-surface);
}

.gradient {
  position: absolute;
  z-index: -3;
  inset: 0;
  background-image: linear-gradient(
    225.81deg,
    var(--color-tint-1) 0%,
    var(--color-tint-2) 41.27%,
    var(--color-tint-3) 90.71%,
    var(--color-tint-4) 96.85%
  );
  background-repeat: no-repeat;
  background-position: bottom;
  background-size: 100% var(--backdrop-size);

  @media (--lg) {
    background-position: right;
    background-size: var(--backdrop-size) 100%;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .cover {
    display: block;
    animation: fade-in var(--cover) ease-out;
  }

  .gradient,
  .artwork,
  .close {
    animation: fade-in 0.35s ease-out var(--cover) backwards;
  }

  .pokeball {
    animation: pokeball-in 0.6s ease-out var(--cover) backwards;
  }

  /* The tabs drop in one after the other, then the panel with the data appears. */
  .content :deep(.tab) {
    animation: tab-in var(--tab-duration) ease-out var(--cover) backwards;

    &:nth-child(2) {
      animation-delay: calc(var(--cover) + var(--tab-stagger));
    }

    &:nth-child(3) {
      animation-delay: calc(var(--cover) + 2 * var(--tab-stagger));
    }
  }

  .panel {
    animation: fade-in 0.35s ease-out var(--panel-start) backwards;
  }

  /* Exit: the interface fades and rises while the Pokéball turns back, all at once. Then the cover goes. */
  .sword-modal--closing {
    pointer-events: none;

    .content,
    .artwork,
    .close {
      animation: ui-out var(--exit-ui) ease-in forwards;
    }

    .gradient {
      animation: fade-out var(--exit-ui) ease-in forwards;
    }

    .pokeball {
      animation: pokeball-out var(--exit-ui) ease-in forwards;
    }

    .cover {
      animation: fade-out var(--cover) ease-in var(--exit-cover) forwards;
    }
  }
}

.pokeball {
  position: absolute;
  z-index: -3;
  inset-block-end: -3rem;
  inset-inline-end: -6rem;
  inline-size: 28rem;
  pointer-events: none;
  user-select: none;
  transform: rotate(-25deg);
  opacity: 0.5;

  @media (--md) {
    inset-block-end: -8rem;
    inset-inline-end: -7rem;
    inline-size: 38rem;
  }

  @media (--lg) {
    inset-block-end: -8rem;
    inset-inline-end: -4rem;
    inline-size: 40rem;
  }

  @media (--xl) {
    inset-block-end: -8rem;
    inset-inline-end: -4rem;
    inline-size: 43rem;
  }
}

[data-mode='dark'] .pokeball {
  opacity: 0.05;
}

.artwork {
  flex: none;
  block-size: var(--artwork-size);
  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  place-items: center;

  @media (--lg) {
    position: absolute;
    grid-template: none;
    inset-block: 0;
    inset-inline-end: 0;
    block-size: auto;
    inline-size: calc(100% * (1 - var(--stripe-front)));
  }
}

.artwork-image {
  inline-size: 100%;
  block-size: 100%;
  object-fit: contain;

  @media (--lg) {
    inline-size: min(70%, 32rem);
    block-size: auto;
  }
}

.content {
  flex: 1;
  min-block-size: 0;

  @media (--lg) {
    position: absolute;
    inset-inline-start: var(--spacing-6);
    inline-size: 40%;
  }
}

.panel {
  /* What is left of the viewport under the tabs: the padding twice, the artwork, the tabs and their gaps. */
  max-block-size: calc(
    100dvh - 3 * var(--spacing-4) - var(--artwork-size) - 2.5rem - var(--spacing-6)
  );
  overflow-y: auto;

  @media (--lg) {
    max-block-size: calc(100dvh - 3 * var(--spacing-6) - 2.5rem);
  }
  background: var(--color-surface-muted);
}

/* The About sections are boxes of their own, so the dialog shows between them. */
.panel--loose {
  background: none;
}

.close {
  position: absolute;
  inset-block-start: var(--spacing-4);
  inset-inline-end: var(--spacing-4);

  @media (--lg) {
    inset-block-start: var(--spacing-6);
    inset-inline-end: var(--spacing-6);
  }
}

@keyframes stripe-in {
  from {
    opacity: 0;
    transform: var(--stripe-offset);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes stripe-out {
  to {
    opacity: 0;
    transform: var(--stripe-offset);
  }
}

@keyframes ui-out {
  to {
    opacity: 0;
    transform: translateY(-1rem);
  }
}

@keyframes fade-out {
  to {
    opacity: 0;
  }
}

@keyframes pokeball-out {
  to {
    opacity: 0;
    transform: rotate(0deg);
  }
}

@keyframes pokeball-in {
  from {
    opacity: 0;
    transform: rotate(0deg);
  }
}

@keyframes tab-in {
  from {
    opacity: 0;
    transform: translateY(-1rem);
  }
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
}

/* The scrollbar gutter shows the page behind, so it takes the dialog's color. */
:global(html:has(.sword-modal[open])) {
  background-color: var(--color-surface);
}
</style>
