<script setup lang="ts">
import { projects } from '~/data/projects'

usePageSeo({
  title: 'Work — Abdullah Abdulwahab',
  description:
    'Selected frontend work: a studio site, a learning platform, solar energy, automotive, education and seasonal builds — each with a full case study.',
  path: '/work'
})
</script>

<template>
  <div>
    <PageHeader
      tone="violet"
      label="03 — Selected work"
      title="Some things I've built."
      lede="A collection of projects demonstrating my approach to building functional, scalable and thoughtfully designed digital experiences."
      :crumbs="[{ label: 'Home', href: '/' }, { label: 'Work' }]"
    >
      <template #aside>
        <p class="mono head-metric">07 projects</p>
        <p class="mono head-note">Case studies<br />Process &amp; outcomes</p>
      </template>
    </PageHeader>

    <section class="section" aria-labelledby="work-list-title">
      <div class="shell">
        <h2 id="work-list-title" class="sr-only">Project case studies</h2>

        <div class="work-grid">
          <ProjectCard
            v-for="(project, index) in projects"
            :key="project.slug"
            :project="project"
            :large="index === 0"
            :class="{ 'is-full': index === 0 }"
          />
        </div>

        <aside class="work-note" aria-label="About these projects">
          <p class="mono note-label">Note on the work</p>
          <div class="note-body">
            <p>
              Every project listed here is a live site. Where a build is a concept or demonstration, the project
              page says so, and the site itself labels sample content. No traffic, revenue or performance outcomes
              are claimed without measurement.
            </p>
            <p>
              Each case study is structured the same way: context, process, the friction encountered, and what
              actually shipped.
            </p>
          </div>
        </aside>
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

.work-grid {
  display: grid;
  gap: clamp(2.5rem, 4.5vw, 4rem) clamp(1.5rem, 3vw, 2.5rem);
}

.is-full {
  grid-column: 1 / -1;
}

/* Note panel: lavender wash with a violet spine. */
.work-note {
  display: grid;
  gap: 1.25rem;
  margin-top: clamp(3rem, 6vw, 5rem);
  padding: 1.5rem 1.5rem;
  border: 1px solid color-mix(in srgb, var(--accent) 24%, transparent);
  border-left: 3px solid var(--accent);
  border-radius: 0 14px 14px 0;
  background-color: var(--lavender);
  background-image: radial-gradient(70% 130% at 100% 0%, rgba(0, 180, 216, 0.1) 0%, transparent 70%);
}

.note-label {
  color: var(--accent-deep);
}

.note-body {
  display: grid;
  gap: 1rem;
  max-width: 72ch;
}

.note-body p {
  font-size: 0.875rem;
  line-height: 1.7;
  color: var(--ink-soft);
}

@media (min-width: 760px) {
  .work-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .work-note {
    grid-template-columns: 12rem minmax(0, 1fr);
    gap: 2rem;
  }
}
</style>
