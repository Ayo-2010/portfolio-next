<script setup lang="ts">
import { roles } from '~/data/experience'

usePageSeo({
  title: 'Experience — Abdullah Abdulwahab',
  description:
    'Frontend development experience at Crinsol, Al-Khayr Services and Yomlinks — from kickoff and estimation through implementation, QA and staged release.',
  path: '/experience'
})

const stepTones = ['violet', 'cyan', 'coral', 'amber'] as const

const workflow = [
  {
    index: '01',
    title: 'Requirements & estimate',
    body: 'Clarify the outcome, break the work into stories, and give an estimate I can defend. Ambiguity gets raised here, not discovered in QA.'
  },
  {
    index: '02',
    title: 'Build in increments',
    body: 'Ship in reviewed slices against shared components. Every slice should be usable, testable and reversible.'
  },
  {
    index: '03',
    title: 'Review & QA',
    body: 'Code review, cross-browser and assistive-technology testing, and a check against the acceptance criteria before anything is called done.'
  },
  {
    index: '04',
    title: 'Release & monitor',
    body: 'A staged release, a short record of decisions, and post-release monitoring so regressions are found by us rather than by users.'
  }
]
</script>

<template>
  <div>
    <PageHeader
      tone="amber"
      label="02 — Experience"
      title="Where I've worked."
      lede="Six years across client sites, dashboards and training platforms — with ownership from the first estimate to post-release monitoring."
      :crumbs="[{ label: 'Home', href: '/' }, { label: 'Experience' }]"
    >
      <template #aside>
        <p class="mono head-metric">2020 — 2026</p>
        <p class="mono head-note">3 roles<br />Client &amp; product work</p>
      </template>
    </PageHeader>

    <section class="section" aria-labelledby="roles-title">
      <div class="shell">
        <h2 id="roles-title" class="sr-only">Roles and dates</h2>
        <ExperienceTimeline :roles="roles" />
      </div>
    </section>

    <section class="section band tone-cyan">
      <div class="shell">
        <SectionHeading
          index="03"
          tone="cyan"
          label="Working method"
          title="How I run a change."
          lede="The same lifecycle at every scale — a landing page or a multi-role platform."
          coordinates="CYCLE / 04"
        />

        <div class="workflow" v-reveal="{ stagger: 0.07 }">
          <article
            v-for="(step, index) in workflow"
            :key="step.index"
            class="step"
            :class="`tone-${stepTones[index % stepTones.length]}`"
          >
            <span class="mono step-index">{{ step.index }}</span>
            <h3 class="step-title">{{ step.title }}</h3>
            <p class="step-body">{{ step.body }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="shell collab tone-coral">
        <div>
          <p class="eyebrow"><span class="dot" aria-hidden="true" />Collaboration</p>
          <h2 class="h2 collab-title">Comfortable in the room where scope is decided.</h2>
        </div>
        <div class="collab-body">
          <p>
            I have worked inside Agile cycles — sprint planning, daily stand-ups, backlog refinement, review and
            retrospective — alongside designers, back-end developers and product owners. I am used to being the
            frontend voice in a scope conversation, not just the person who receives a finished file.
          </p>
          <p>
            That includes saying when a date will not hold, writing down the decision that was made, and leaving
            enough context behind that the next developer is not performing archaeology.
          </p>
        </div>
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

/* Working method band: aqua wash, cyan accents, four tone-tinted step cards. */
.band {
  position: relative;
  overflow: hidden;
  background-color: var(--aqua);
  background-image: radial-gradient(50% 84% at 100% 0%, rgba(0, 180, 216, 0.18) 0%, transparent 70%),
    radial-gradient(42% 72% at 0% 100%, rgba(91, 83, 251, 0.1) 0%, transparent 72%);
  border-block: 1px solid var(--tone-line);
}

.workflow {
  display: grid;
  gap: 1.25rem;
}

.step {
  position: relative;
  min-width: 0;
  padding: 1.5rem 1.4rem 1.4rem;
  border: 1px solid var(--tone-line);
  border-top: 3px solid var(--tone);
  border-radius: var(--radius);
  background: color-mix(in srgb, var(--tone-wash) 68%, var(--surface));
  transition: transform 0.3s var(--ease-out), box-shadow 0.3s var(--ease-out);
}

.step:hover {
  transform: translateY(-3px);
  box-shadow: 14px 18px 34px -22px var(--tone-shadow);
}

.step-index {
  display: inline-grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  margin-bottom: 1.25rem;
  border: 1px solid var(--tone-line);
  border-radius: 8px;
  background: var(--tone-soft);
  color: var(--tone-ink);
  font-size: 0.75rem;
  font-weight: 500;
}

.step-title {
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  margin-bottom: 0.5rem;
  color: var(--ink);
}

.step-body {
  font-size: 0.875rem;
  line-height: 1.65;
  color: var(--ink-soft);
  max-width: 34ch;
}

.collab {
  display: grid;
  gap: 2rem;
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--tone);
  box-shadow: 0 0 0 3px var(--tone-soft);
}

.collab :deep(.eyebrow) {
  color: var(--tone-ink);
}

.collab-title {
  margin-top: 1rem;
  max-width: 18ch;
}

.collab-body {
  max-width: 58ch;
}

.collab-body p {
  font-size: 1rem;
  line-height: 1.72;
  color: var(--ink-soft);
}

.collab-body p + p {
  margin-top: 1.1rem;
}

@media (min-width: 640px) {
  .workflow {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .workflow {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.1rem;
  }
}

@media (min-width: 900px) {
  .collab {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    gap: 4rem;
    align-items: start;
  }
}
</style>
