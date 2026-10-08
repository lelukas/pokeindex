<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, useId, watch } from 'vue'
import AppIcon from '@/components/icons/AppIcon.vue'

export interface ThemeOption {
  id: string
  label: string
}

const { options } = defineProps<{ options: ThemeOption[] }>()
const selected = defineModel<string>({ required: true })

const menuId = useId()
const root = ref<HTMLElement>()
const trigger = ref<HTMLButtonElement>()
const menu = ref<HTMLElement>()
const open = ref(false)

const current = computed(() => options.find((option) => option.id === selected.value))

function items() {
  return Array.from(menu.value?.querySelectorAll<HTMLElement>('[role="menuitemradio"]') ?? [])
}

async function show() {
  open.value = true
  await nextTick()
  const index = options.findIndex((option) => option.id === selected.value)
  items()[Math.max(index, 0)]?.focus()
}

function close(returnFocus = true) {
  open.value = false
  if (returnFocus) trigger.value?.focus()
}

function pick(id: string) {
  selected.value = id
  close()
}

function onMenuKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault()
    close()
    return
  }
  if (event.key === 'Tab') {
    close(false)
    return
  }

  const list = items()
  const index = list.indexOf(document.activeElement as HTMLElement)
  const target = {
    ArrowDown: (index + 1) % list.length,
    ArrowUp: (index - 1 + list.length) % list.length,
    Home: 0,
    End: list.length - 1,
  }[event.key]
  if (target === undefined) return

  event.preventDefault()
  list[target].focus()
}

function onPointerDown(event: PointerEvent) {
  if (!root.value?.contains(event.target as Node)) close(false)
}

watch(open, (isOpen) => {
  if (isOpen) document.addEventListener('pointerdown', onPointerDown)
  else document.removeEventListener('pointerdown', onPointerDown)
})

onBeforeUnmount(() => document.removeEventListener('pointerdown', onPointerDown))
</script>

<template>
  <div ref="root" class="dropdown">
    <button
      ref="trigger"
      class="trigger"
      type="button"
      aria-haspopup="menu"
      :aria-label="`Theme: ${current?.label}`"
      :aria-expanded="open"
      :aria-controls="open ? menuId : undefined"
      @click="open ? close(false) : show()"
      @keydown.down.prevent="show"
    >
      <AppIcon class="trigger-icon" name="brush" :size="16" />
      <span class="trigger-label">{{ current?.label }}</span>
      <AppIcon class="trigger-icon trigger-chevron" name="chevron-down" :size="16" />
    </button>

    <div v-if="open" :id="menuId" ref="menu" class="menu" role="menu" aria-label="Theme" @keydown="onMenuKeydown">
      <button
        v-for="option in options"
        :key="option.id"
        class="item"
        type="button"
        role="menuitemradio"
        :aria-checked="option.id === selected"
        @click="pick(option.id)"
      >
        <span>{{ option.label }}</span>
        <AppIcon v-if="option.id === selected" name="check" :size="16" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.dropdown {
  position: relative;
}

.trigger {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  block-size: var(--block-size-lg); /* Same as the other navbar buttons */
  padding-inline: var(--spacing-3);
  border: var(--border-width-1) solid var(--color-line);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-on-surface);
  font: inherit;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  line-height: var(--line-height-sm);
  cursor: pointer;

  &:hover {
    background: var(--color-surface-muted);
    color: var(--color-ink);
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
}

.trigger-icon {
  color: var(--color-primary);
}

[data-theme='sword'] .trigger-icon {
  color: var(--color-accent);
}

/* Icon only on small screens; the label stays available to screen readers. */
.trigger-label {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;

  @media (--md) {
    position: static;
    inline-size: auto;
    block-size: auto;
    overflow: visible;
    clip-path: none;
  }
}

.trigger-chevron {
  display: none;

  @media (--md) {
    display: block;
  }
}

.menu {
  position: absolute;
  inset-block-start: calc(100% + var(--spacing-1));
  inset-inline-end: 0;
  z-index: 10;
  min-inline-size: 14rem; /* 224px */
  padding: var(--spacing-1);
  border: var(--border-width-1) solid var(--color-line);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-menu);
}

.item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-4);
  inline-size: 100%;
  padding: var(--spacing-1-5) var(--spacing-2);
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-on-surface);
  font: inherit;
  font-size: var(--font-size-sm);
  line-height: var(--line-height-sm);
  text-align: start;
  white-space: nowrap;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background: var(--color-surface-muted);
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: -2px;
  }
}

[data-theme='gold'] .trigger {
  justify-content: center;
  inline-size: var(--block-size-lg); /* The same as the other navbar buttons */
  padding-inline: 0;
  border-color: var(--color-on-accent);
  background: var(--color-accent);
  color: var(--color-on-accent);

  @media (--md) {
    inline-size: auto;
    padding-inline: var(--spacing-3);
  }

  &:hover {
    background: var(--color-on-accent);
    color: var(--color-accent);
  }

  &:focus-visible {
    outline-color: var(--color-on-accent);
  }
}

[data-theme='gold'] .trigger-icon {
  color: inherit;
}
</style>
