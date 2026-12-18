<script setup lang="ts">
interface Crumb {
  label: string
  href?: string
}

withDefaults(
  defineProps<{
    label: string
    title: string
    lede?: string
    crumbs?: Crumb[]
    tone?: 'violet' | 'cyan' | 'coral' | 'amber'
  }>(),
  { lede: '', crumbs: () => [], tone: 'violet' }
)
</script>

<template>
  <header class="page-head blueprint" :class="`tone-${tone}`">
    <div class="shell">
      <Breadcrumbs v-if="crumbs.length" :items="crumbs" class="page-crumbs" />

      <div class="page-grid">
        <div class="page-main">
          <p class="eyebrow page-label">
            <span class="label-dot" aria-hidden="true" />
            {{ label }}
          </p>
          <h1 class="page-title">{{ title }}</h1>
          <p v-if="lede" class="page-lede">{{ lede }}</p>
        </div>

        <div v-if="$slots.aside" class="page-aside">
          <slot name="aside" />
        </div>
      </div>

      <slot name="meta" />
    </div>
  </header>
</template>

<style scoped>
/* Each page opens on a tinted wash of its own accent, with the blueprint grid
   picked up in that same hue. */
.page-head {
  position: relative;
  overflow: hidden;
  padding-top: clamp(2.5rem, 5vw, 4.5rem);
  padding-bottom: clamp(2.5rem, 4.5vw, 3.75rem);
  border-bottom: 1px solid var(--tone-line);
  border-radius: 0 0 clamp(20px, 3vw, 34px) clamp(20px, 3vw, 34px);
  background-color: var(--tone-wash);
  background-image: radial-gradient(54% 92% at 100% 0%, var(--tone-glow) 0%, transparent 72%),
    radial-gradient(42% 74% at 0% 100%, color-mix(in srgb, var(--tone) 10%, transparent) 0%, transparent 70%);
  --grid-line: color-mix(in srgb, var(--tone) 14%, transparent);
}

.page-crumbs {
  margin-bottom: clamp(1.75rem, 3vw, 2.75rem);
}

.page-grid {
  display: grid;
  gap: 2.5rem;
}

.page-main {
  max-width: 58rem;
}

.page-label {
  margin-bottom: 1.1rem;
  color: var(--tone-ink);
}

.label-dot {
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--tone);
  box-shadow: 0 0 0 3px var(--tone-soft);
}

.page-title {
  font-size: clamp(2.35rem, 5.6vw, 4.25rem);
  font-weight: 500;
  letter-spacing: -0.048em;
  line-height: 0.99;
  max-width: 20ch;
}

.page-lede {
  margin-top: 1.4rem;
  font-size: clamp(1rem, 1.5vw, 1.1875rem);
  line-height: 1.62;
  color: var(--muted);
  max-width: 54ch;
}

.page-aside {
  align-self: end;
}

@media (min-width: 960px) {
  .page-grid {
    grid-template-columns: minmax(0, 1.65fr) minmax(15rem, 0.35fr);
    align-items: end;
    gap: 3.5rem;
  }
}
</style>
