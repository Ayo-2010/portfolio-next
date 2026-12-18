<script setup lang="ts">
import { formatDate, type Post } from '~/data/posts'

withDefaults(defineProps<{ post: Post; size?: 'default' | 'large' }>(), { size: 'default' })
</script>

<template>
  <NuxtLink :to="`/writing/${post.slug}`" class="post-card" :class="{ 'is-large': size === 'large' }">
    <PostCover :post="post" decorative class="post-card-cover" />

    <div class="post-card-body">
      <div class="post-meta">
        <span class="mono post-category">{{ post.category }}</span>
        <span class="mono post-date">{{ formatDate(post.date) }}</span>
      </div>

      <h3 class="post-title">{{ post.title }}</h3>
      <p class="post-excerpt">{{ post.excerpt }}</p>

      <div class="post-foot">
        <span class="mono">{{ post.readingTime }}</span>
        <span class="post-read">
          Read essay
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </span>
      </div>
    </div>
  </NuxtLink>
</template>

<style scoped>
.post-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 1.5rem 0;
  border-top: 1px solid var(--line);
}

.post-card-cover {
  margin-bottom: 1.25rem;
  transition: transform 0.35s var(--ease-out), box-shadow 0.35s var(--ease-out);
}

.post-card:hover .post-card-cover,
.post-card:focus-visible .post-card-cover {
  transform: translateY(-3px);
  box-shadow: 0 26px 42px -26px rgba(18, 17, 43, 0.55);
}

.post-card:focus-visible {
  outline-color: var(--cyan-ink);
  border-radius: 6px;
}

.post-card-body {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-width: 0;
}

.post-meta {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.9rem;
}

/* Category reads as a small aqua tag, matching the writing section's wash. */
.post-category {
  display: inline-flex;
  align-items: center;
  padding: 0.28rem 0.6rem;
  border: 1px solid color-mix(in srgb, var(--cyan) 34%, transparent);
  border-radius: 999px;
  background: var(--aqua);
  color: var(--cyan-ink);
  line-height: 1.2;
}

.post-date {
  color: var(--muted-2);
  padding-left: 0.75rem;
  border-left: 1px solid var(--line);
}

.post-title {
  font-size: 1.1875rem;
  font-weight: 500;
  letter-spacing: -0.028em;
  line-height: 1.25;
  max-width: 30ch;
  transition: color 0.2s;
}

.post-card:hover .post-title {
  color: var(--cyan-ink);
}

@media (prefers-reduced-motion: reduce) {
  .post-card:hover .post-card-cover,
  .post-card:focus-visible .post-card-cover {
    transform: none;
  }
}

.post-excerpt {
  margin-top: 0.6rem;
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--muted);
  max-width: 48ch;
}

.post-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: auto;
  padding-top: 1.25rem;
  color: var(--muted-2);
}

.post-read {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--ink);
}

.post-read svg {
  width: 13px;
  height: 13px;
  transition: transform 0.25s var(--ease-out);
}

.post-card:hover .post-read,
.post-card:hover .post-read svg {
  color: var(--cyan-ink);
}

.post-card:hover .post-read svg {
  transform: translateX(3px);
}

.post-card.is-large {
  padding: clamp(1.75rem, 3vw, 2.5rem) 0;
}

.post-card.is-large .post-title {
  font-size: clamp(1.5rem, 2.6vw, 2rem);
  letter-spacing: -0.04em;
  max-width: 24ch;
}

.post-card.is-large .post-excerpt {
  font-size: 0.9375rem;
  max-width: 52ch;
}

@media (min-width: 880px) {
  .post-card.is-large {
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
    gap: clamp(1.75rem, 3.5vw, 3rem);
    align-items: start;
  }

  .post-card.is-large .post-card-cover {
    margin-bottom: 0;
  }

  .post-card.is-large .post-card-body {
    align-self: stretch;
  }
}
</style>
