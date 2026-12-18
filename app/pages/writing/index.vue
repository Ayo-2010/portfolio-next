<script setup lang="ts">
import { featuredPosts, posts } from '~/data/posts'

usePageSeo({
  title: 'Writing — Abdullah Abdulwahab',
  description:
    'Essays on frontend engineering, design systems, accessibility, performance and the craft of shipping interfaces that hold up in use.',
  path: '/writing'
})

const rest = posts.filter((post) => !post.featured)
const categories = [...new Set(posts.map((post) => post.category))]
</script>

<template>
  <div>
    <PageHeader
      tone="cyan"
      label="04 — Writing"
      title="Notes from the build."
      lede="Essays on the decisions that sit under the interface — systems, accessibility, performance and process. Every piece has its own page and a link you can share."
      :crumbs="[{ label: 'Home', href: '/' }, { label: 'Writing' }]"
    >
      <template #aside>
        <p class="mono head-metric">{{ posts.length }} essays</p>
        <p class="mono head-note">{{ categories.join(' · ') }}</p>
      </template>
    </PageHeader>

    <section class="section" aria-labelledby="featured-writing">
      <div class="shell">
        <div class="section-kicker">
          <span class="mono">Selected</span>
          <span class="rule" aria-hidden="true" />
          <span class="mono count">{{ featuredPosts.length }} essays</span>
        </div>
        <h2 id="featured-writing" class="sr-only">Featured essays</h2>

        <div class="featured">
          <PostCard v-for="post in featuredPosts" :key="post.slug" :post="post" size="large" />
        </div>
      </div>
    </section>

    <section class="section archive tone-cyan" aria-labelledby="archive-title">
      <div class="shell">
        <div class="section-kicker">
          <span class="mono">Archive</span>
          <span class="rule" aria-hidden="true" />
          <span class="mono count">{{ rest.length }} more</span>
        </div>
        <h2 id="archive-title" class="h2 archive-title">The rest of the archive.</h2>

        <div class="archive-grid">
          <PostCard v-for="post in rest" :key="post.slug" :post="post" />
        </div>
      </div>
    </section>

    <section class="section">
      <div class="shell writing-note">
        <p class="mono note-label">About this section</p>
        <p class="note-text">
          These are written for this site, not republished from another outlet. There is no newsletter, no
          tracking pixel and no paywall — just pages that can be linked to directly.
        </p>
      </div>
    </section>

    <ContactCta />
  </div>
</template>

<style scoped>
.head-metric {
  color: var(--ink-soft);
  margin-bottom: 0.6rem;
}

.head-note {
  line-height: 1.8;
}

.section-kicker {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid var(--line);
  margin-bottom: 1rem;
  color: var(--muted);
}

.rule {
  flex: 1;
  height: 1px;
  background: var(--line);
}

.count {
  color: var(--muted-2);
}

.featured {
  display: grid;
  gap: 0;
}

/* Archive band: aqua wash, cyan accents. */
.archive {
  position: relative;
  overflow: hidden;
  border-block: 1px solid var(--tone-line);
  background-color: var(--aqua);
  background-image: radial-gradient(50% 86% at 100% 0%, rgba(0, 180, 216, 0.18) 0%, transparent 70%),
    radial-gradient(42% 72% at 0% 100%, rgba(91, 83, 251, 0.08) 0%, transparent 72%);
}

.archive .section-kicker {
  border-bottom-color: var(--tone-line);
  color: var(--cyan-ink);
}

.archive .rule {
  background: var(--tone-line);
}

.archive .count {
  color: var(--muted);
}

.archive :deep(.post-card) {
  border-top-color: var(--tone-line);
}

.archive-title {
  margin: 1.75rem 0 1.5rem;
  max-width: 20ch;
}

.archive-grid {
  display: grid;
  gap: 0 2.5rem;
}

/* Note panel: aqua wash with a cyan spine. */
.writing-note {
  display: grid;
  gap: 1rem;
  padding: 1.4rem 1.5rem;
  border: 1px solid color-mix(in srgb, var(--cyan) 34%, transparent);
  border-left: 3px solid var(--cyan);
  border-radius: 0 14px 14px 0;
  background-color: var(--aqua);
  background-image: radial-gradient(70% 130% at 100% 0%, rgba(91, 83, 251, 0.08) 0%, transparent 70%);
}

.note-label {
  color: var(--cyan-ink);
}

.note-text {
  max-width: 62ch;
  font-size: 0.9375rem;
  line-height: 1.7;
  color: var(--ink-soft);
}

@media (min-width: 720px) {
  .archive-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .writing-note {
    grid-template-columns: 12rem minmax(0, 1fr);
    gap: 2rem;
  }
}
</style>
