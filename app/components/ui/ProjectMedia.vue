<script setup lang="ts">
const props = defineProps<{
  src: string
  alt: string
  href?: string
  title?: string
}>()

const failed = ref(false)
const host = computed(() => {
  if (!props.href) return 'project preview'
  try {
    return new URL(props.href).host
  } catch {
    return 'project preview'
  }
})
</script>

<template>
  <figure class="media">
    <div class="media-chrome" aria-hidden="true">
      <span class="dots"><i /><i /><i /></span>
      <span class="mono media-host">{{ host }}</span>
      <span class="mono media-tag">live</span>
    </div>

    <div class="media-screen">
      <img
        v-if="!failed"
        :src="src"
        :alt="alt"
        width="1440"
        height="900"
        loading="lazy"
        decoding="async"
        class="media-img"
        @error="failed = true"
      />
      <div v-else class="media-fallback">
        <span class="mono fallback-label">Preview unavailable</span>
        <p class="fallback-title">{{ title }}</p>
        <span class="fallback-hint mono">View the live site</span>
      </div>
    </div>
  </figure>
</template>

<style scoped>
/* The frame takes its accent from the nearest .tone-* context. */
.media {
  margin: 0;
  padding: 0.5rem 0.5rem 0.55rem;
  border: 1px solid var(--tone-line, var(--line));
  border-radius: var(--radius);
  background: var(--tone-soft, var(--surface-2));
  overflow: hidden;
  box-shadow: 16px 20px 44px -28px var(--tone-shadow, rgba(18, 17, 43, 0.35));
  transition: box-shadow 0.4s var(--ease-out), border-color 0.3s;
}

.media-chrome {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  height: 30px;
  padding: 0 0.35rem 0.15rem;
}

.dots {
  display: inline-flex;
  gap: 4px;
}

.dots i {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--tone, var(--line-strong));
}

.dots i:first-child {
  background: #ff6b4a;
}

.dots i:nth-child(2) {
  background: #ffb224;
}

.dots i:nth-child(3) {
  background: #00b4d8;
}

.media-host {
  flex: 1;
  font-size: 0.5625rem;
  letter-spacing: 0.08em;
  text-transform: none;
  color: var(--tone-ink, var(--muted));
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.media-tag {
  font-size: 0.5625rem;
  color: var(--tone-ink, var(--muted-2));
}

.media-screen {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border: 1px solid var(--tone-line, var(--line));
  border-radius: 10px;
  background: var(--surface);
}

.media-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  transition: transform 0.7s var(--ease-out);
}

.media-fallback {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-end;
  gap: 0.5rem;
  height: 100%;
  padding: clamp(1.25rem, 4vw, 2.5rem);
  background-image: linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: 32px 32px;
}

.fallback-label {
  color: var(--tone-ink, var(--accent));
}

.fallback-title {
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  font-weight: 500;
  letter-spacing: -0.04em;
}

.fallback-hint {
  color: var(--muted-2);
}

@media (prefers-reduced-motion: reduce) {
  .media-img {
    transition: none;
  }
}
</style>
