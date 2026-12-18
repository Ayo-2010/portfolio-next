<script setup lang="ts">
import { principles } from '~/data/experience'

const tones = ['violet', 'cyan', 'coral', 'amber'] as const
</script>

<template>
  <div class="principles" v-reveal="{ stagger: 0.07 }">
    <article
      v-for="(item, index) in principles"
      :key="item.index"
      class="principle"
      :class="`tone-${tones[index % tones.length]}`"
    >
      <span class="mono principle-index">{{ item.index }}</span>
      <h3 class="principle-title">{{ item.title }}</h3>
      <p class="principle-body">{{ item.body }}</p>
    </article>
  </div>
</template>

<style scoped>
.principles {
  display: grid;
  gap: 0;
  border-top: 1px solid var(--line);
}

.principle {
  position: relative;
  padding: 1.6rem 0;
  border-bottom: 1px solid var(--line);
}

/* A short coloured tick sits on each divider. */
.principle::before {
  content: "";
  position: absolute;
  left: 0;
  bottom: -1px;
  width: 2.5rem;
  height: 2px;
  background: var(--tone);
}

.principle-index {
  display: block;
  margin-bottom: 1.4rem;
  color: var(--tone-ink);
  font-size: clamp(1.4rem, 2.2vw, 1.85rem);
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 1;
}

.principle-title {
  font-size: 1.0625rem;
  font-weight: 500;
  letter-spacing: -0.022em;
  margin-bottom: 0.55rem;
}

.principle-body {
  font-size: 0.875rem;
  line-height: 1.65;
  color: var(--muted);
  max-width: 36ch;
}

@media (min-width: 640px) {
  .principles {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 2.5rem;
  }
}

@media (min-width: 1024px) {
  .principles {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 2.5rem;
  }

  .principle {
    border-bottom: 0;
    border-top: 2px solid var(--tone-line);
    padding: 1.5rem 0 0;
    margin-top: -1px;
  }

  .principle::before {
    top: -2px;
    bottom: auto;
  }
}
</style>
