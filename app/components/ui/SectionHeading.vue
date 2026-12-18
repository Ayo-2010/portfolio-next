<script setup lang="ts">
withDefaults(
  defineProps<{
    index: string
    label: string
    title: string
    lede?: string
    coordinates?: string
    tone?: 'violet' | 'cyan' | 'coral' | 'amber'
  }>(),
  { lede: '', coordinates: '', tone: 'violet' }
)
</script>

<template>
  <header class="section-head" :class="`tone-${tone}`">
    <div class="meta-row" v-reveal>
      <span class="mono index">{{ index }}</span>
      <span class="circuit" aria-hidden="true">
        <svg viewBox="0 0 300 10" preserveAspectRatio="none" fill="none">
          <path d="M0 5H118" stroke="currentColor" stroke-width="1" stroke-dasharray="2 5" />
          <rect x="122" y="2" width="6" height="6" fill="var(--tone)" />
          <path d="M132 5H300" stroke="currentColor" stroke-width="1" />
          <circle cx="262" cy="5" r="2" fill="var(--tone)" />
        </svg>
      </span>
      <span class="mono label">{{ label }}</span>
      <span v-if="coordinates" class="mono coord">{{ coordinates }}</span>
    </div>

    <div class="title-row">
      <h2 class="h2 title" v-reveal>{{ title }}</h2>
      <p v-if="lede" class="lede head-lede" v-reveal="{ delay: 0.08 }">{{ lede }}</p>
    </div>
  </header>
</template>

<style scoped>
.section-head {
  margin-bottom: clamp(2.25rem, 4.5vw, 3.75rem);
}

.meta-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding-bottom: 0.9rem;
  border-bottom: 1px solid var(--line);
  margin-bottom: clamp(1.5rem, 3vw, 2.5rem);
}

.index {
  color: var(--tone-ink);
  font-size: clamp(1.35rem, 2vw, 1.75rem);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.03em;
}

.circuit {
  display: flex;
  flex: 1 1 auto;
  min-width: 1.5rem;
  color: var(--tone-line);
}

.circuit svg {
  width: 100%;
  height: 10px;
}

.label {
  color: var(--ink-soft);
}

.coord {
  padding-left: 0.9rem;
  border-left: 1px solid var(--line);
  color: var(--muted-2);
  white-space: nowrap;
}

.title-row {
  display: grid;
  gap: 1rem 3rem;
  align-items: end;
}

.title {
  max-width: 24ch;
}

.head-lede {
  max-width: 46ch;
}

@media (min-width: 900px) {
  .title-row {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  }

  .head-lede {
    padding-bottom: 0.4rem;
  }
}

@media (max-width: 640px) {
  .coord {
    display: none;
  }
}
</style>
