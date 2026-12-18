<script setup lang="ts">
import { socials } from '~/data/site'

withDefaults(defineProps<{ stacked?: boolean }>(), { stacked: false })
</script>

<template>
  <ul class="socials" :class="{ 'is-stacked': stacked }">
    <li v-for="item in socials" :key="item.label">
      <a
        :href="item.href"
        class="social"
        :target="item.href.startsWith('http') ? '_blank' : undefined"
        :rel="item.href.startsWith('http') ? 'noopener noreferrer' : undefined"
        :aria-label="`${item.label}${item.handle ? ` — ${item.handle}` : ''}`"
      >
        <span class="social-label">{{ item.label }}</span>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
          <path d="M4 12 12 4M6 4h6v6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.socials {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 1.4rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.socials.is-stacked {
  flex-direction: column;
  gap: 0.75rem;
}

.social {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.8125rem;
  color: var(--muted);
  transition: color 0.2s;
}

.social svg {
  width: 12px;
  height: 12px;
  transition: transform 0.25s var(--ease-out);
}

.social:hover {
  color: var(--ink);
}

.social:hover svg {
  transform: translate(1px, -1px);
}
</style>
