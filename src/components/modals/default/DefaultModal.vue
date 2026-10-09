<script setup lang="ts">
import { Ruler, Scale, Star, X, Zap } from '@lucide/vue'
import { computed, onBeforeUnmount, onMounted, ref, toRef } from 'vue'
import { pokemonService } from '@/api/pokemonService'
import FavoriteRow from '@/components/FavoriteRow.vue'
import { usePokemonExtras } from '@/components/modals/composables/usePokemonExtras'
import AboutTab from '@/components/modals/default/AboutTab.vue'
import MovesTab from '@/components/modals/default/MovesTab.vue'
import StatsTab from '@/components/modals/default/StatsTab.vue'
import TabList from '@/components/modals/TabList.vue'
import PokemonCard from '@/components/PokemonCard.vue'
import TypeBadge from '@/components/TypeBadge.vue'
import { useFavorites } from '@/composables/useFavorites'
import type { Pokemon } from '@/types/pokeapi'
import { spring } from '@/utils/spring'

const props = withDefaults(
  defineProps<{
    pokemon: Pokemon
    /** The card or row the modal flips out of, and back into when it closes. */
    origin: HTMLElement
    /** What the origin is, so the front face shows a copy of the same thing. */
    variant?: 'card' | 'row'
  }>(),
  { variant: 'card' },
)

const emit = defineEmits<{
  /** The dialog closed, by the button, Escape or a click on the backdrop. */
  close: []
}>()

const TABS = [
  { id: 'stats', label: 'Stats' },
  { id: 'moves', label: 'Moves' },
  { id: 'about', label: 'About' },
]

/** Hardcoded for now: the modal is 600px wide and 789px tall (viewport permitting). */
const MODAL_HEIGHT = '49.3125rem'
/** Slightly underdamped: a small overshoot, then it settles. The duration is the settling time. */
const { easing: EASING, duration: DURATION } = spring({ stiffness: 200, damping: 30 })
/** The card's content fades out over the first FADE_DURATION of the flip. */
const FADE_DURATION = 200
/** Closing: how many ms before the end of the flip the content starts fading back in. */
const FADE_IN_OFFSET = 350
/** Closing: how many ms before the end of the flip the page can scroll again. */
const SCROLL_UNLOCK_OFFSET = 500
/** Opening: how many ms after the flip starts the stats begin to fill. */
const STATS_START = 0

const { isFavorite } = useFavorites()

const dialog = ref<HTMLDialogElement>()
const flipper = ref<HTMLElement>()
const frontContent = ref<HTMLElement>()
const animating = ref(false)
const scrollReleased = ref(false)
const statsPlay = ref(false)
let unlockTimer: ReturnType<typeof setTimeout> | undefined
let statsTimer: ReturnType<typeof setTimeout> | undefined
let openingAnimations: Animation[] = []
let closingAnimations: Animation[] = []
let closing = false

let watchFrame = 0

onBeforeUnmount(() => {
  clearTimeout(unlockTimer)
  clearTimeout(statsTimer)
  cancelAnimationFrame(watchFrame)
})

/**
 * The closing flip aims at where the card was. If the card moves (the page was
 * scrolled once the lock was released, or anything else shifted it), that spot is
 * stale, so the animation ends right there. It checks the card itself every frame
 * instead of listening for `scroll`, which does not cover every way it can move.
 */
function finishIfMoved(target: DOMRect) {
  const now = props.origin.getBoundingClientRect()
  if (now.left === target.left && now.top === target.top) {
    watchFrame = requestAnimationFrame(() => finishIfMoved(target))
    return
  }
  closingAnimations.forEach((a) => a.finish())
}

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

onMounted(() => {
  dialog.value?.showModal()
  play(false)
  statsTimer = setTimeout(() => (statsPlay.value = true), STATS_START)
})

/** Where each animated part is right now, in the same units the keyframes use. */
function currentState(d: HTMLElement, f: HTMLElement, card: Element) {
  const dialogStyle = getComputedStyle(d)
  const move = new DOMMatrixReadOnly(dialogStyle.transform)
  const turn = new DOMMatrixReadOnly(getComputedStyle(f).transform)
  let angle = (Math.atan2(turn.m31, turn.m11) * 180) / Math.PI
  if (angle < -90) angle += 360 // The spring can go a little past 180deg.

  return {
    dialog: {
      width: dialogStyle.width,
      height: dialogStyle.height,
      transform: `translate(${move.m41}px, ${move.m42}px)`,
    },
    flip: { transform: `rotateY(${angle}deg)` },
    backdrop: { opacity: getComputedStyle(d, '::backdrop').opacity },
    content: { opacity: getComputedStyle(card).opacity },
  }
}

async function play(reverse: boolean) {
  const d = dialog.value
  const f = flipper.value
  const card = frontContent.value
  if (!d || !f || !card || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  // Closing before the opening ended: start from what is on screen, so nothing jumps.
  const start = reverse && openingAnimations.some((a) => a.playState === 'running') ? currentState(d, f, card) : null
  if (start) {
    openingAnimations.forEach((a) => a.cancel())
    openingAnimations = []
  }

  const from = props.origin.getBoundingClientRect()
  const to = d.getBoundingClientRect()
  const dx = from.left + from.width / 2 - (to.left + to.width / 2)
  const dy = from.top + from.height / 2 - (to.top + to.height / 2)
  // Closing plays the keyframes backwards by swapping them: `direction: 'reverse'`
  // would also reverse the spring, putting its bounce at the start.
  const ordered = (frames: Keyframe[]) => (reverse ? [...frames].reverse() : frames)
  const withStart = (frames: Keyframe[], current?: Keyframe) => (current ? [current, frames[1]] : frames)
  const options: KeyframeAnimationOptions = { duration: DURATION, easing: EASING, fill: 'both' }
  // Runs alongside the flip: out at the start when opening, back in at the end when closing.
  const fadeOptions: KeyframeAnimationOptions = {
    duration: FADE_DURATION,
    easing: 'ease-out',
    fill: 'both',
    delay: reverse ? Math.max(0, DURATION - FADE_DURATION - FADE_IN_OFFSET) : 0,
  }

  // Both faces keep a fixed content size while the dialog grows, so neither reflows:
  // the back at its final size, the front at the size of the card it came from.
  d.style.setProperty('--final-width', `${to.width}px`)
  d.style.setProperty('--final-height', `${to.height}px`)
  d.style.setProperty('--card-width', `${from.width}px`)
  d.style.setProperty('--card-height', `${from.height}px`)
  animating.value = true
  if (reverse) {
    unlockTimer = setTimeout(
      () => (scrollReleased.value = true),
      Math.max(0, DURATION - SCROLL_UNLOCK_OFFSET),
    )
    finishIfMoved(from)
  }

  const running = [
    d.animate(
      withStart(
        ordered([
          {
            width: `${from.width}px`,
            height: `${from.height}px`,
            transform: `translate(${dx}px, ${dy}px)`,
          },
          { width: `${to.width}px`, height: `${to.height}px`, transform: 'translate(0, 0)' },
        ]),
        start?.dialog,
      ),
      options,
    ),
    f.animate(
      withStart(ordered([{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(180deg)' }]), start?.flip),
      options,
    ),
    d.animate(withStart(ordered([{ opacity: 0 }, { opacity: 1 }]), start?.backdrop), {
      ...options,
      pseudoElement: '::backdrop',
    }),
    card.animate(withStart(ordered([{ opacity: 1 }, { opacity: 0 }]), start?.content), fadeOptions),
  ]
  if (reverse) closingAnimations = running
  else openingAnimations = running

  try {
    await Promise.all(running.map((a) => a.finished))
  } catch {
    return // Cancelled, the component went away mid-animation.
  }

  // Opening ends on the resting styles; closing holds its last frame until the dialog closes.
  // If it was closed meanwhile, the closing took over the dialog: leave it alone.
  if (!reverse && !closing) {
    openingAnimations = []
    running.forEach((a) => a.cancel())
    d.style.removeProperty('--final-width')
    d.style.removeProperty('--final-height')
    d.style.removeProperty('--card-width')
    d.style.removeProperty('--card-height')
  }
  cancelAnimationFrame(watchFrame)
  animating.value = false
}

async function requestClose() {
  if (closing) return
  closing = true
  await play(true)
  dialog.value?.close()
}

function onClick(event: MouseEvent) {
  if (event.target === dialog.value) requestClose()
}
</script>

<template>
  <dialog
    ref="dialog"
    class="modal"
    :class="{ 'modal--animating': animating }"
    :data-scroll-released="scrollReleased || undefined"
    :style="{ '--modal-height': MODAL_HEIGHT }"
    aria-labelledby="modal-title"
    @click="onClick"
    @cancel.prevent="requestClose"
    @close="emit('close')"
  >
    <div ref="flipper" class="flipper">
      <!-- Front: the card or row, a visual copy only. -->
      <div class="face front" inert aria-hidden="true">
        <div ref="frontContent" class="front-content">
          <FavoriteRow v-if="variant === 'row'" :pokemon="pokemon" />
          <PokemonCard v-else :pokemon="pokemon" :favorite="isFavorite(pokemon.id)" />
        </div>
      </div>

      <div class="face back">
      <h2 id="modal-title" class="title">Pokémon Details</h2>

      <button class="close" type="button" aria-label="Close" @click="requestClose">
        <X />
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

      <div class="box tabs-box">
        <TabList v-model="tab" :tabs="TABS">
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
        </TabList>
      </div>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.modal {
  inline-size: min(37.5rem, calc(100% - var(--spacing-8))); /* 600px */
  block-size: min(var(--modal-height), calc(100dvh - var(--spacing-8)));
  margin: auto;
  padding: 0;
  overflow: visible;
  border: 0;
  background: none;
  color: var(--color-on-surface);
  perspective: 100rem;

  &::backdrop {
    background: var(--color-backdrop);
  }
}

/* Own compositor layer, only while it moves. */
.modal--animating,
.modal--animating .flipper {
  will-change: transform;
}

/* Rests on the back face: the flip animates from the card (0deg) to here. */
.flipper {
  position: absolute;
  inset: 0;
  transform: rotateY(180deg);
  transform-style: preserve-3d;
}

.face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
}

.front {
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);

}

.front-content {
  position: absolute;
  inset-block-start: 0;
  inset-inline-start: 50%;
  inline-size: var(--card-width, 100%);
  block-size: var(--card-height, 100%);
  translate: -50% 0;

  > :deep(*) {
    inline-size: 100%;
    block-size: 100%;
    border-color: transparent;
    background: none;
    box-shadow: none;
  }
}

.back {
  inset: auto;
  inset-block-start: 50%;
  inset-inline-start: 50%;
  inline-size: var(--final-width, 100%);
  block-size: var(--final-height, 100%);
  /* One `transform`: the minifier drops a `translate` declared next to it. */
  transform: translate(-50%, -50%) rotateY(180deg);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  padding: var(--spacing-6);
  overflow-y: auto;
  border: var(--border-width-1) solid var(--color-line);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-modal);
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
  font-size: var(--font-size-md);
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

/* The tabs take the height that is left, and their content scrolls inside. A viewport too short
   for that keeps a minimum height and scrolls the whole dialog instead. */
.tabs-box {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-block-size: 20rem;

  :deep(.tabs) {
    flex: 1;
    min-block-size: 0;
  }

  :deep([role='tabpanel']) {
    flex: 1;
    min-block-size: 0;
    padding-inline-end: var(--spacing-2);
    overflow-y: auto;
  }
}

.summary {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);

  @media (--md) {
    flex-direction: row;
  }
}

.figure {
  --size: 10rem;

  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  flex: none;
  align-self: center;
  place-items: center;
  inline-size: var(--size);
  block-size: var(--size);

  img {
    max-inline-size: 100%;
    max-block-size: 100%;
    object-fit: contain;
  }

  @media (--md) {
    --size: 13.625rem; /* 218px */

    align-self: auto;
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
  font-size: var(--font-size-2xl);

  @media (--xl) {
    font-size: var(--font-size-md);
  }
}
</style>
