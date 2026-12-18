<script setup lang="ts">
import { featuredProjects } from '~/data/projects'
import { posts } from '~/data/posts'
import { profile } from '~/data/site'

usePageSeo({
  title: 'Abdullah Abdulwahab — Frontend Developer',
  description:
    'Frontend developer in Nigeria building thoughtful, accessible web experiences with Vue, Nuxt, React and TypeScript. Selected work, case studies and writing.',
  path: '/'
})

const latestPosts = posts.slice(0, 3)
</script>

<template>
  <div>
    <HomeHero />

    <section class="section" aria-labelledby="selected-work-title">
      <div class="shell">
        <SectionHeading
          index="01"
          label="Selected work"
          title="Interfaces built to hold up under use."
          lede="Seven live builds — studio sites, learning platforms, commerce and institutional systems. Each one documented with the process, the friction and what actually shipped."
          coordinates="LIVE / 07"
        />
        <h2 id="selected-work-title" class="sr-only">Selected work</h2>

        <div class="work-list">
          <ProjectCard
            v-for="(project, index) in featuredProjects"
            :key="project.slug"
            :project="project"
            large
            :reverse="index % 2 === 1"
          />
        </div>

        <div class="work-more">
          <AppButton href="/work" variant="ghost" arrow>View all seven projects</AppButton>
        </div>
      </div>
    </section>

    <section class="section about-strip tone-violet" aria-labelledby="about-strip-title">
      <div class="shell about-grid">
        <div class="about-head">
          <p class="eyebrow"><span class="dot" aria-hidden="true" />02 — About</p>
          <h2 id="about-strip-title" class="h2 about-title">
            Clarity over cleverness — in the interface and in the code.
          </h2>
          <AppButton href="/about" variant="ghost" arrow>More about me</AppButton>
        </div>

        <div class="about-body">
          <p class="lede">
            I build modern, responsive websites and web applications that help businesses and organisations
            establish their digital presence and improve how they operate. The work usually starts with a
            question about the problem, not the framework.
          </p>

          <dl class="facts">
            <div class="fact">
              <dt class="mono">Role</dt>
              <dd>Frontend developer</dd>
            </div>
            <div class="fact">
              <dt class="mono">Base</dt>
              <dd>{{ profile.location }} · {{ profile.timezone }}</dd>
            </div>
            <div class="fact">
              <dt class="mono">Primary stack</dt>
              <dd>Vue · Nuxt · React · TypeScript</dd>
            </div>
            <div class="fact">
              <dt class="mono">Also studying</dt>
              <dd>{{ profile.education.level }} {{ profile.education.programme }}, {{ profile.education.institution }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <section class="section writing-strip tone-cyan" aria-labelledby="writing-strip-title">
      <div class="shell">
        <div class="strip-head">
          <div>
            <p class="eyebrow"><span class="dot" aria-hidden="true" />03 — Writing</p>
            <h2 id="writing-strip-title" class="h2">Notes from the build.</h2>
          </div>
          <NuxtLink to="/writing" class="strip-link">All essays <span aria-hidden="true">→</span></NuxtLink>
        </div>

        <div class="post-grid">
          <PostCard v-for="post in latestPosts" :key="post.slug" :post="post" />
        </div>
      </div>
    </section>

    <ContactCta />
  </div>
</template>

<style scoped>
.work-list {
  display: grid;
  gap: clamp(2rem, 4vw, 3.5rem);
}

.work-more {
  display: flex;
  justify-content: flex-start;
  margin-top: clamp(2rem, 4vw, 3rem);
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--tone);
  box-shadow: 0 0 0 3px var(--tone-soft);
}

/* 02 — About: lavender wash in the work/violet family. */
.about-strip {
  position: relative;
  overflow: hidden;
  border-block: 1px solid var(--tone-line);
  background-color: var(--lavender);
  background-image: radial-gradient(52% 86% at 100% 0%, rgba(91, 83, 251, 0.15) 0%, transparent 70%),
    radial-gradient(40% 70% at 0% 100%, rgba(0, 180, 216, 0.1) 0%, transparent 70%);
}

.about-strip :deep(.eyebrow) {
  color: var(--tone-ink);
}

.about-strip :deep(.lede) {
  color: var(--ink-soft);
}

.about-strip :deep(.facts) {
  border-top-color: var(--tone-line);
}

.about-strip :deep(.fact) {
  border-bottom-color: var(--tone-line);
}

.about-strip :deep(.btn--ghost) {
  border-color: var(--tone-line);
}

.about-strip :deep(.btn--ghost:hover) {
  border-color: var(--tone);
  color: var(--tone-ink);
  background: var(--tone-soft);
}

.about-grid {
  display: grid;
  gap: clamp(2rem, 5vw, 4rem);
}

.about-head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;
}

.about-title {
  max-width: 16ch;
}

.about-body {
  max-width: 52rem;
}

.facts {
  display: grid;
  gap: 0;
  margin: 2rem 0 0;
  border-top: 1px solid var(--line);
}

.fact {
  display: grid;
  grid-template-columns: 9rem minmax(0, 1fr);
  gap: 1rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--line);
}

.fact dt {
  padding-top: 0.2rem;
}

.fact dd {
  margin: 0;
  font-size: 0.875rem;
  color: var(--ink-soft);
}

.strip-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.25rem;
  margin-bottom: 1rem;
}

.strip-head .eyebrow {
  margin-bottom: 0.9rem;
}

.strip-link {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--tone-ink);
  padding-bottom: 2px;
  border-bottom: 1px solid color-mix(in srgb, var(--tone) 45%, transparent);
  transition: color 0.2s, border-color 0.2s;
}

.strip-link span {
  display: inline-block;
  transition: transform 0.25s var(--ease-out);
}

.strip-link:hover {
  color: var(--ink);
  border-color: var(--ink);
}

.strip-link:hover span {
  transform: translateX(3px);
}

.post-grid {
  display: grid;
  gap: 0 2.5rem;
  border-bottom: 1px solid var(--tone-line);
}

/* 03 — Writing: aqua wash in the cyan family. */
.writing-strip {
  position: relative;
  overflow: hidden;
  border-block: 1px solid var(--tone-line);
  background-color: var(--aqua);
  background-image: radial-gradient(48% 84% at 0% 0%, rgba(0, 180, 216, 0.16) 0%, transparent 70%),
    radial-gradient(42% 74% at 100% 100%, rgba(91, 83, 251, 0.1) 0%, transparent 72%);
}

.writing-strip :deep(.eyebrow) {
  color: var(--tone-ink);
}

.writing-strip :deep(.post-card) {
  border-top-color: var(--tone-line);
}

@media (min-width: 700px) {
  .post-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 880px) {
  .about-grid {
    grid-template-columns: minmax(18rem, 0.8fr) minmax(0, 1.2fr);
    align-items: start;
  }

  .about-head {
    position: sticky;
    top: 112px;
  }
}
</style>
