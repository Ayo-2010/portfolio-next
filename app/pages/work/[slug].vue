<script setup lang="ts">
import { getAdjacentProject, getProject, getProjectTone } from '~/data/projects'

const route = useRoute()
const project = getProject(String(route.params.slug))

if (!project) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Project not found',
    fatal: true
  })
}

const projectTone = project ? getProjectTone(project.slug) : 'violet'
const { previous, next } = getAdjacentProject(project.slug)
const config = useRuntimeConfig()
const site = String(config.public.siteUrl || '').replace(/\/$/, '')

usePageSeo({
  title: `${project.title} — Case study`,
  description: project.description,
  path: `/work/${project.slug}`,
  image: project.image,
  type: 'article'
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: project.title,
        description: project.description,
        url: `${site}/work/${project.slug}`,
        image: `${site}${project.image}`,
        author: {
          '@type': 'Person',
          name: 'Abdullah Abdulwahab Ayomide',
          url: site
        },
        about: project.category
      })
    }
  ]
})

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'process', label: 'Process' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'outcomes', label: 'Outcomes' },
  { id: 'decisions', label: 'Decisions' },
  { id: 'technical', label: 'Technical notes' }
]
</script>

<template>
  <div v-if="project" :class="`tone-${projectTone}`">
    <header class="case-head blueprint">
      <div class="shell">
        <Breadcrumbs
          :items="[
            { label: 'Home', href: '/' },
            { label: 'Work', href: '/work' },
            { label: project.title }
          ]"
          class="case-crumbs"
        />

        <p class="eyebrow case-label">
          <span class="label-dot" aria-hidden="true" />
          {{ project.category }} · {{ project.type }} · {{ project.year }}
        </p>

        <div class="case-title-row">
          <h1 class="case-title">{{ project.title }}</h1>
          <AppButton :href="project.url" external arrow>Visit live site</AppButton>
        </div>

        <p class="case-lede">{{ project.description }}</p>

        <dl class="case-meta">
          <div>
            <dt class="mono">Role</dt>
            <dd>{{ project.role }}</dd>
          </div>
          <div>
            <dt class="mono">Year</dt>
            <dd>{{ project.year }}</dd>
          </div>
          <div>
            <dt class="mono">Type</dt>
            <dd>{{ project.type }}</dd>
          </div>
          <div>
            <dt class="mono">Status</dt>
            <dd class="meta-status"><span class="dot" aria-hidden="true" />{{ project.status }}</dd>
          </div>
        </dl>
      </div>
    </header>

    <div class="shell case-media">
      <ProjectMedia :src="project.image" :alt="project.imageAlt" :href="project.url" :title="project.title" />
    </div>

    <div class="shell case-layout">
      <aside class="case-aside">
        <nav class="aside-block" aria-label="On this page">
          <p class="mono aside-label">On this page</p>
          <ul class="toc">
            <li v-for="section in sections" :key="section.id">
              <a :href="`#${section.id}`">{{ section.label }}</a>
            </li>
          </ul>
        </nav>

        <div class="aside-block">
          <p class="mono aside-label">Stack</p>
          <ul class="aside-chips">
            <li v-for="item in project.stack" :key="item" class="chip">{{ item }}</li>
          </ul>
        </div>

        <div class="aside-block">
          <p class="mono aside-label">Live</p>
          <a :href="project.url" class="link aside-live" target="_blank" rel="noopener noreferrer">
            {{ project.url.replace('https://', '') }}
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
              <path d="M4 12 12 4M6 4h6v6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>
      </aside>

      <article class="case-body">
        <section id="overview" class="anchor case-section">
          <div class="section-label">
            <span class="mono">01</span>
            <span class="mono">Overview</span>
            <span class="section-rule" aria-hidden="true" />
          </div>

          <h2 class="case-h2">The context.</h2>

          <div class="case-prose">
            <p v-for="paragraph in project.caseStudy.context" :key="paragraph">{{ paragraph }}</p>
          </div>

          <div class="features">
            <p class="mono features-label">What it does</p>
            <ul>
              <li v-for="feature in project.caseStudy.features" :key="feature">
                <span class="marker" aria-hidden="true">+</span>
                <span>{{ feature }}</span>
              </li>
            </ul>
          </div>
        </section>

        <section id="process" class="anchor case-section">
          <div class="section-label">
            <span class="mono">02</span>
            <span class="mono">Process</span>
            <span class="section-rule" aria-hidden="true" />
          </div>

          <h2 class="case-h2">How it was built.</h2>

          <ol class="process-list">
            <li v-for="step in project.caseStudy.process" :key="step.index" class="process-step">
              <span class="mono process-index">{{ step.index }}</span>
              <div>
                <h3 class="process-title">{{ step.title }}</h3>
                <p class="process-body">{{ step.body }}</p>
              </div>
            </li>
          </ol>
        </section>

        <section id="challenges" class="anchor case-section">
          <div class="section-label">
            <span class="mono">03</span>
            <span class="mono">Challenges</span>
            <span class="section-rule" aria-hidden="true" />
          </div>

          <h2 class="case-h2">Where it got difficult.</h2>

          <div class="challenges">
            <div v-for="item in project.caseStudy.challenges" :key="item.challenge" class="challenge">
              <div class="challenge-side">
                <p class="mono challenge-label">Challenge</p>
                <p class="challenge-text">{{ item.challenge }}</p>
              </div>
              <div class="challenge-side response">
                <p class="mono challenge-label">Response</p>
                <p class="challenge-text">{{ item.response }}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="outcomes" class="anchor case-section">
          <div class="section-label">
            <span class="mono">04</span>
            <span class="mono">Outcomes</span>
            <span class="section-rule" aria-hidden="true" />
          </div>

          <h2 class="case-h2">What shipped.</h2>

          <ul class="outcomes">
            <li v-for="outcome in project.caseStudy.outcomes" :key="outcome">
              <span class="outcome-icon" aria-hidden="true">
                <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4">
                  <path d="m2.5 7 3 3 6-6.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
              <span>{{ outcome }}</span>
            </li>
          </ul>

          <p class="outcome-note">
            Outcomes describe what was built and shipped. No traffic, revenue or performance results are claimed
            without measurement.
          </p>
        </section>

        <section id="decisions" class="anchor case-section">
          <div class="section-label">
            <span class="mono">05</span>
            <span class="mono">Decisions</span>
            <span class="section-rule" aria-hidden="true" />
          </div>

          <h2 class="case-h2">The trade-offs.</h2>

          <div class="decisions">
            <article v-for="decision in project.caseStudy.decisions" :key="decision.title" class="decision">
              <h3 class="decision-title">{{ decision.title }}</h3>
              <p class="decision-body">{{ decision.body }}</p>
            </article>
          </div>
        </section>

        <section id="technical" class="anchor case-section">
          <div class="section-label">
            <span class="mono">06</span>
            <span class="mono">Technical notes</span>
            <span class="section-rule" aria-hidden="true" />
          </div>

          <h2 class="case-h2">Under the hood.</h2>

          <ul class="tech-list">
            <li v-for="note in project.caseStudy.technical" :key="note">
              <span class="tech-dash" aria-hidden="true" />
              <span>{{ note }}</span>
            </li>
          </ul>

          <p v-if="project.caseStudy.note" class="case-note">
            <span class="mono note-tag">Note</span>
            {{ project.caseStudy.note }}
          </p>
        </section>
      </article>
    </div>

    <nav class="shell case-nav" aria-label="Project navigation">
      <NuxtLink v-if="previous" :to="`/work/${previous.slug}`" class="nav-item">
        <span class="mono nav-label">← Previous</span>
        <span class="nav-title">{{ previous.title }}</span>
      </NuxtLink>
      <span v-else />
      <NuxtLink v-if="next" :to="`/work/${next.slug}`" class="nav-item next">
        <span class="mono nav-label">Next →</span>
        <span class="nav-title">{{ next.title }}</span>
      </NuxtLink>
    </nav>

    <ContactCta />
  </div>
</template>

<style scoped>
/* Each case study opens on a tinted wash in its project's accent, then keeps
   that accent in small doses through the section markers and callouts. */
.case-head {
  position: relative;
  overflow: hidden;
  padding-top: clamp(2rem, 4vw, 3rem);
  padding-bottom: clamp(2rem, 4vw, 3rem);
  border-bottom: 1px solid var(--tone-line);
  background-color: var(--tone-wash);
  background-image: radial-gradient(54% 92% at 100% 0%, var(--tone-glow) 0%, transparent 72%),
    radial-gradient(42% 74% at 0% 100%, color-mix(in srgb, var(--tone) 10%, transparent) 0%, transparent 70%);
  --grid-line: color-mix(in srgb, var(--tone) 14%, transparent);
}

.case-crumbs {
  margin-bottom: clamp(1.75rem, 3vw, 2.5rem);
}

.case-label {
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

.case-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.25rem 2rem;
}

.case-title {
  font-size: clamp(2.4rem, 6vw, 4.75rem);
  font-weight: 500;
  letter-spacing: -0.052em;
  line-height: 0.98;
  max-width: 16ch;
}

.case-lede {
  margin-top: 1.4rem;
  max-width: 62ch;
  font-size: clamp(1rem, 1.5vw, 1.125rem);
  line-height: 1.62;
  color: var(--ink-soft);
}

.case-meta {
  display: grid;
  gap: 1.25rem 2rem;
  margin: clamp(2rem, 4vw, 3rem) 0 0;
  padding-top: 1.5rem;
  border-top: 1px solid var(--tone-line);
}

.case-meta dt {
  margin-bottom: 0.35rem;
  font-size: 0.5625rem;
}

.case-meta dd {
  margin: 0;
  font-size: 0.8125rem;
  color: var(--ink-soft);
  line-height: 1.5;
}

.meta-status {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: var(--tone-ink);
}

.dot {
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--tone);
}

.case-media {
  margin-top: clamp(1.5rem, 3vw, 2.5rem);
}

.case-layout {
  display: grid;
  gap: 2.5rem;
  margin-top: clamp(2.5rem, 5vw, 4.5rem);
}

.case-aside {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.aside-block {
  padding-top: 1rem;
  border-top: 1px solid var(--tone-line);
}

.aside-label {
  margin-bottom: 0.75rem;
  font-size: 0.5625rem;
  color: var(--tone-ink);
}

.toc ul,
.toc {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.toc a {
  font-size: 0.8125rem;
  color: var(--muted);
  transition: color 0.2s;
}

.toc a:hover {
  color: var(--tone-ink);
}

.aside-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.aside-live {
  font-size: 0.75rem;
  word-break: break-all;
  transition: color 0.2s;
}

.aside-live:hover {
  color: var(--tone-ink);
}

.aside-live svg {
  width: 11px;
  height: 11px;
  flex: 0 0 auto;
}

.case-body {
  min-width: 0;
  max-width: 72ch;
}

.case-section {
  padding-top: 1rem;
}

.case-section + .case-section {
  margin-top: clamp(3rem, 6vw, 5rem);
  padding-top: clamp(2.5rem, 5vw, 4rem);
  border-top: 1px solid var(--line);
}

.section-label {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
  color: var(--muted);
}

.section-label .mono:first-child {
  color: var(--tone-ink);
}

.section-rule {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, var(--tone-line), var(--line) 62%);
}

.case-h2 {
  font-size: clamp(1.65rem, 3vw, 2.15rem);
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 1.08;
  margin-bottom: 1.25rem;
}

.case-prose p {
  font-size: 1rem;
  line-height: 1.75;
  color: var(--ink-soft);
}

.case-prose p + p {
  margin-top: 1.1rem;
}

.features {
  margin-top: 2rem;
  padding: 1.25rem 1.35rem;
  border: 1px solid var(--tone-line);
  border-left: 3px solid var(--tone);
  border-radius: 0 14px 14px 0;
  background: color-mix(in srgb, var(--tone-wash) 62%, var(--surface));
}

.features-label {
  margin-bottom: 0.85rem;
  font-size: 0.5625rem;
  color: var(--tone-ink);
}

.features ul {
  display: grid;
  gap: 0.55rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.features li {
  display: flex;
  gap: 0.65rem;
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--ink-soft);
}

.marker {
  flex: 0 0 auto;
  width: 1rem;
  font-family: var(--font-mono);
  color: var(--tone-ink);
}

.process-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--tone-line);
}

.process-step {
  display: grid;
  grid-template-columns: 3rem minmax(0, 1fr);
  gap: 1rem;
  padding: 1.35rem 0;
  border-bottom: 1px solid var(--tone-line);
}

.process-index {
  color: var(--tone-ink);
  padding-top: 0.2rem;
}

.process-title {
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  margin-bottom: 0.45rem;
}

.process-body {
  font-size: 0.875rem;
  line-height: 1.7;
  color: var(--muted);
}

.challenges {
  display: flex;
  flex-direction: column;
}

.challenge {
  display: grid;
  gap: 1rem;
  padding: 1.5rem 0;
  border-top: 1px solid var(--tone-line);
}

.challenge-label {
  margin-bottom: 0.5rem;
  font-size: 0.5625rem;
  color: var(--muted-2);
}

.challenge-text {
  font-size: 0.9375rem;
  line-height: 1.65;
  color: var(--ink-soft);
}

.response {
  padding-left: 1rem;
  border-left: 2px solid var(--tone-line);
}

.response .challenge-label {
  color: var(--tone-ink);
}

.outcomes {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.outcomes li {
  display: flex;
  gap: 0.75rem;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--ink-soft);
}

.outcome-icon {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 20px;
  height: 20px;
  margin-top: 0.15rem;
  border: 1px solid var(--tone-line);
  border-radius: 999px;
  background: var(--tone-soft);
  color: var(--tone-ink);
}

.outcome-icon svg {
  width: 11px;
  height: 11px;
}

.outcome-note {
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid var(--tone-line);
  font-size: 0.75rem;
  line-height: 1.6;
  color: var(--muted-2);
}

.decisions {
  display: grid;
  gap: 1rem;
}

.decision {
  padding: 1.25rem;
  border: 1px solid var(--tone-line);
  border-top: 2px solid var(--tone);
  border-radius: var(--radius);
  background: color-mix(in srgb, var(--tone-wash) 58%, var(--surface));
}

.decision-title {
  font-size: 0.9375rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  margin-bottom: 0.5rem;
}

.decision-body {
  font-size: 0.8125rem;
  line-height: 1.65;
  color: var(--muted);
}

.tech-list {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.tech-list li {
  display: flex;
  gap: 0.75rem;
  font-size: 0.875rem;
  line-height: 1.65;
  color: var(--ink-soft);
}

.tech-dash {
  flex: 0 0 auto;
  width: 14px;
  height: 1px;
  margin-top: 0.7rem;
  background: var(--tone);
}

.case-note {
  margin-top: 2rem;
  padding: 1rem 1.1rem;
  border: 1px solid var(--tone-line);
  border-left: 3px solid var(--tone);
  border-radius: 0 12px 12px 0;
  background: var(--tone-soft);
  font-size: 0.8125rem;
  line-height: 1.65;
  color: var(--ink-soft);
}

.note-tag {
  display: block;
  margin-bottom: 0.35rem;
  font-size: 0.5625rem;
  color: var(--tone-ink);
}

.case-nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem;
  margin-top: clamp(3rem, 6vw, 5rem);
  padding-top: 1.5rem;
  border-top: 1px solid var(--line);
}

.nav-item {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 1rem 0;
  transition: color 0.2s;
}

.nav-item.next {
  text-align: right;
  margin-left: auto;
}

.nav-label {
  font-size: 0.5625rem;
  color: var(--muted-2);
}

.nav-title {
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: -0.02em;
}

.nav-item:hover .nav-title {
  color: var(--tone-ink);
}

@media (min-width: 560px) {
  .case-meta {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (min-width: 720px) {
  .challenge {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 2rem;
  }

  .decisions {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .features ul {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.75rem 2rem;
  }
}

@media (min-width: 1000px) {
  .case-layout {
    grid-template-columns: minmax(13rem, 0.28fr) minmax(0, 0.72fr);
    gap: clamp(2.5rem, 5vw, 5rem);
  }

  .case-aside {
    position: sticky;
    top: 104px;
    align-self: start;
  }
}
</style>
