<script setup lang="ts">
import { useId } from 'vue'

export interface Tab {
  id: string
  label: string
}

const { tabs } = defineProps<{ tabs: Tab[] }>()
const active = defineModel<string>({ required: true })

const uid = useId()
const tabId = (id: string) => `${uid}-tab-${id}`
const panelId = `${uid}-panel`

function onKeydown(event: KeyboardEvent) {
  const index = tabs.findIndex((tab) => tab.id === active.value)
  const target = {
    ArrowRight: (index + 1) % tabs.length,
    ArrowLeft: (index - 1 + tabs.length) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  }[event.key]
  if (target === undefined) return

  event.preventDefault()
  active.value = tabs[target].id
  document.getElementById(tabId(tabs[target].id))?.focus()
}
</script>

<template>
  <div class="tabs">
    <div class="tab-list" role="tablist" @keydown="onKeydown">
      <button
        v-for="tab in tabs"
        :id="tabId(tab.id)"
        :key="tab.id"
        class="tab"
        :class="{ 'tab--active': tab.id === active }"
        type="button"
        role="tab"
        :aria-selected="tab.id === active"
        :aria-controls="panelId"
        :tabindex="tab.id === active ? 0 : -1"
        @click="active = tab.id"
      >
        {{ tab.label }}
      </button>
    </div>

    <div :id="panelId" role="tabpanel" :aria-labelledby="tabId(active)">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.tabs {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
}

.tab-list {
  display: flex;
  padding: var(--spacing-1);
  border-radius: var(--radius-md);
  background: var(--color-surface-muted);
}

.tab {
  flex: 1;
  padding: var(--spacing-1-5) var(--spacing-3);
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-on-surface-muted);
  font: inherit;
  font-size: var(--font-size-sm);
  line-height: var(--line-height-sm);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
}

.tab--active {
  background: var(--color-surface);
  color: var(--color-on-surface);
  box-shadow: var(--shadow-card);
}
</style>
