<script setup lang="ts">
import { getProjectTone, type Project } from '~/data/projects'

const props = withDefaults(defineProps<{ project: Project; large?: boolean; reverse?: boolean }>(), {
  large: false,
  reverse: false
})

const tone = computed(() => getProjectTone(props.project.slug))
</script>

<template>
  <article class="project-card" :class="[`tone-${tone}`, { 'is-large': large, 'is-reverse': reverse }]">
    <div class="card-media">
      <ProjectMedia
        :src="project.image"
        :alt="project.imageAlt"
        :href="project.url"
        :title="project.title"
      />
    </div>

    <div class="card-body">
      <div class="card-meta">
        <span class="mono card-index">{{ project.index }}</span>
        <span class="mono">{{ project.category }}</span>
        <span class="mono card-status">{{ project.status }}</span>
      </div>

      <h3 class="card-title">
        <NuxtLink :to="`/work/${project.slug}`" class="card-link-stretch">
          {{ project.title }}
          <span class="sr-only"> — case study</span>
        </NuxtLink>
      </h3>
      <p class="card-desc">{{ project.description }}</p>

      <ul class="card-tags">
        <li v-for="tag in project.stack.slice(0, 4)" :key="tag" class="chip">{{ tag }}</li>
      </ul>

      <div class="card-foot">
        <span class="card-link">Read the case study</span>
        <span class="card-arrow" aria-hidden="true">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4">
            <path d="M4 16 16 4M7 4h9v9" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.project-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  min-width: 0;
}

.card-media {
  will-change: transform;
}

.project-card:hover :deep(.media),
.project-card:has(.card-link-stretch:focus-visible) :deep(.media) {
  border-color: var(--tone);
  box-shadow: 26px 32px 56px -28px var(--tone-shadow);
}

.project-card:hover :deep(.media-img),
.project-card:has(.card-link-stretch:focus-visible) :deep(.media-img) {
  transform: scale(1.03);
}

.card-link-stretch {
  color: inherit;
}

/* The link stretches across the whole card so the surface stays clickable
   while the accessible name remains the project title. */
.card-link-stretch::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: var(--radius);
}

.card-link-stretch:focus-visible {
  outline: none;
}

.card-link-stretch:focus-visible::after {
  outline: 2px solid var(--tone-ink);
  outline-offset: 5px;
}

.card-body {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.card-meta {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  margin-bottom: 0.75rem;
  color: var(--muted);
}

.card-index {
  color: var(--tone-ink);
}

.card-status {
  margin-left: auto;
  color: var(--muted-2);
}

.card-title {
  font-size: clamp(1.35rem, 2.1vw, 1.75rem);
  font-weight: 500;
  letter-spacing: -0.038em;
  line-height: 1.1;
  margin-bottom: 0.55rem;
  transition: color 0.2s;
}

.project-card:hover .card-title {
  color: var(--tone-ink);
}

.card-desc {
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--muted);
  max-width: 46ch;
}

.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  list-style: none;
  margin: 1.1rem 0 0;
  padding: 0;
}

.card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: auto;
  padding-top: 1.1rem;
}

.card-link {
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--ink);
  border-bottom: 1px solid transparent;
  transition: border-color 0.2s, color 0.2s;
}

.project-card:hover .card-link {
  color: var(--tone-ink);
  border-bottom-color: var(--tone);
}

.card-arrow {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border: 1px solid var(--line);
  border-radius: 999px;
  color: var(--muted);
  transition: color 0.2s, border-color 0.2s, background-color 0.2s, transform 0.3s var(--ease-out);
}

.card-arrow svg {
  width: 13px;
  height: 13px;
}

.project-card:hover .card-arrow {
  color: var(--tone-ink);
  border-color: var(--tone);
  background: var(--tone-soft);
  transform: translate(2px, -2px);
}

@media (min-width: 880px) {
  .project-card.is-large {
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.65fr);
    gap: clamp(1.5rem, 3vw, 2.75rem);
    align-items: start;
  }

  /* Alternating rows: media on the right, copy on the left. */
  .project-card.is-large.is-reverse {
    grid-template-columns: minmax(0, 0.65fr) minmax(0, 1.35fr);
  }

  .project-card.is-large.is-reverse .card-media {
    order: 2;
  }

  .is-large .card-body {
    padding-top: 0.5rem;
    min-height: 100%;
  }

  .is-large .card-title {
    font-size: clamp(1.6rem, 2.4vw, 2.1rem);
  }

  .is-large .card-desc {
    font-size: 0.9375rem;
  }
}
</style>
