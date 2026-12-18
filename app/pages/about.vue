<script setup lang="ts">
import { profile, socials } from '~/data/site'

usePageSeo({
  title: 'About — Abdullah Abdulwahab',
  description:
    'Frontend developer in Nigeria working across component architecture, design systems and accessible interfaces — and a 100-level Mechatronics Engineering student at FUTMinna.',
  path: '/about'
})

const interests = [
  'Useful digital products',
  'Software architecture',
  'UI/UX engineering',
  'Performance',
  'Accessibility'
]
</script>

<template>
  <div>
    <PageHeader
      tone="violet"
      label="01 — About"
      title="A frontend developer with a systems habit."
      lede="Building thoughtful digital experiences through clean code and purposeful design — with the process to back it up."
      :crumbs="[{ label: 'Home', href: '/' }, { label: 'About' }]"
    >
      <template #aside>
        <p class="mono head-coord">N 09°03' · E 006°01'</p>
        <p class="mono head-note">Nigeria<br />GMT+1</p>
      </template>
    </PageHeader>

    <section class="section">
      <div class="shell story-grid">
        <div class="story-main">
          <p class="story-lede">{{ profile.intro }}</p>

          <p>
            I work across the frontend — from component architecture and design systems to API integration and the
            small interaction details that decide whether a product feels trustworthy. My tools of choice are Vue,
            Nuxt, React and TypeScript, with plain HTML, CSS and JavaScript underneath all of it.
          </p>

          <p>
            Alongside development, I am a 100-level Mechatronics Engineering student at FUTMinna — learning to work
            where software meets machines. That background keeps me curious about systems: how interfaces, hardware
            and people fit together, and why a small delay in one place shows up somewhere else.
          </p>

          <p>
            I am not a qualified engineer, and I do not present myself as one. What I bring is frontend delivery
            experience, a growing engineering education, and a habit of asking what is actually happening before
            choosing a tool.
          </p>

          <blockquote class="story-quote">
            <p>“Every design decision should have a purpose. Every animation should improve the experience.”</p>
          </blockquote>
        </div>

        <aside class="story-aside" aria-label="Profile details">
          <div class="identity">
            <div class="identity-top">
              <span class="mono">Profile / AA-01</span>
              <span class="dot" aria-hidden="true" />
            </div>

            <dl class="identity-list">
              <div>
                <dt class="mono">Role</dt>
                <dd>Frontend Developer</dd>
              </div>
              <div>
                <dt class="mono">Base</dt>
                <dd>{{ profile.location }} · {{ profile.timezone }}</dd>
              </div>
              <div>
                <dt class="mono">Specialisation</dt>
                <dd>Web &amp; application development</dd>
              </div>
              <div>
                <dt class="mono">Education</dt>
                <dd>{{ profile.education.level }}, {{ profile.education.programme }} — {{ profile.education.institution }}</dd>
              </div>
              <div>
                <dt class="mono">Availability</dt>
                <dd class="identity-status"><span class="dot" aria-hidden="true" />{{ profile.availability }}</dd>
              </div>
            </dl>
          </div>

          <div class="interests tone-violet">
            <p class="mono">Professional interests</p>
            <ul>
              <li v-for="interest in interests" :key="interest" class="chip">{{ interest }}</li>
            </ul>
          </div>

          <div class="aside-links">
            <a :href="`mailto:${profile.email}`" class="link">{{ profile.email }}</a>
            <span class="aside-socials">
              <a
                v-for="item in socials"
                :key="item.label"
                :href="item.href"
                class="link"
                :target="item.href.startsWith('http') ? '_blank' : undefined"
                :rel="item.href.startsWith('http') ? 'noopener noreferrer' : undefined"
              >
                {{ item.label }}
              </a>
            </span>
          </div>
        </aside>
      </div>
    </section>

    <section class="section band tone-amber">
      <div class="shell">
        <SectionHeading
          index="02"
          tone="amber"
          label="Approach"
          title="How I approach development."
          lede="Four principles that survive contact with a deadline."
          coordinates="METHOD / 04"
        />
        <PrinciplesGrid />
      </div>
    </section>

    <section class="section">
      <div class="shell">
        <SectionHeading
          index="03"
          tone="cyan"
          label="Technologies"
          title="Tools I use to bring ideas to life."
          lede="Used in production is different from working knowledge. Both are marked honestly."
          coordinates="STACK / 04"
        />
        <SkillsGrid />
      </div>
    </section>

    <ContactCta />
  </div>
</template>

<style scoped>
.head-coord {
  color: var(--ink-soft);
  margin-bottom: 0.6rem;
}

.head-note {
  line-height: 1.8;
}

.story-grid {
  display: grid;
  gap: clamp(2.5rem, 5vw, 4.5rem);
}

.story-main {
  max-width: 62ch;
}

.story-main p {
  font-size: 1.0625rem;
  line-height: 1.78;
  color: var(--ink-soft);
}

.story-main p + p {
  margin-top: 1.3rem;
}

.story-lede {
  font-size: clamp(1.15rem, 1.9vw, 1.375rem) !important;
  line-height: 1.55 !important;
  color: var(--ink) !important;
  letter-spacing: -0.015em;
}

.story-quote {
  margin: 2.5rem 0 0;
  padding: 1.2rem 1.4rem;
  border-left: 3px solid var(--accent);
  border-radius: 0 14px 14px 0;
  background-color: var(--lavender);
  background-image: radial-gradient(74% 130% at 100% 0%, rgba(0, 180, 216, 0.14) 0%, transparent 70%);
}

.story-quote p {
  margin: 0;
  font-size: 1.0625rem;
  line-height: 1.6;
  color: var(--ink);
  font-weight: 500;
  letter-spacing: -0.015em;
}

.story-aside {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

/* Profile card: a deep violet block in both themes, with light ink and an amber status dot. */
.identity {
  --ink: #f4f3ff;
  --ink-soft: #d9d6ff;
  --muted: #d9d6ff;
  --muted-2: #c9c5f5;
  --line: rgba(255, 255, 255, 0.16);
  --line-strong: rgba(255, 255, 255, 0.28);

  position: relative;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: var(--radius);
  background-color: #1b1666;
  background-image: radial-gradient(70% 52% at 100% 0%, rgba(0, 180, 216, 0.34) 0%, transparent 70%),
    radial-gradient(56% 46% at 0% 100%, rgba(255, 107, 74, 0.26) 0%, transparent 72%),
    linear-gradient(160deg, #2a23a6 0%, #1b1666 55%, #141040 100%);
  box-shadow: 0 26px 50px -28px rgba(43, 35, 166, 0.65);
  color: var(--ink);
}

.identity-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.8rem 1.1rem;
  border-bottom: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.07);
  color: #d9d6ff;
}

.dot {
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--accent);
  flex: 0 0 auto;
}

.identity .dot {
  background: #ffb224;
  box-shadow: 0 0 0 3px rgba(255, 178, 36, 0.24);
}

.identity-list {
  margin: 0;
  padding: 0.35rem 1.1rem;
}

.identity-list > div {
  display: grid;
  gap: 0.2rem;
  padding: 0.7rem 0;
  border-bottom: 1px solid var(--line);
}

.identity-list > div:last-child {
  border-bottom: 0;
}

.identity-list dt {
  font-size: 0.5625rem;
  color: #d9d6ff;
}

.identity-list dd {
  margin: 0;
  font-size: 0.8125rem;
  color: #f4f3ff;
  line-height: 1.5;
}

.identity-status {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.interests > p {
  margin-bottom: 0.75rem;
}

.interests ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.aside-links {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--line);
  font-size: 0.8125rem;
}

.aside-socials {
  display: flex;
  gap: 1.25rem;
}

/* Approach band: warm butter wash, amber accents. */
.band {
  position: relative;
  overflow: hidden;
  background-color: var(--butter);
  background-image: radial-gradient(48% 84% at 100% 0%, rgba(255, 178, 36, 0.22) 0%, transparent 70%),
    radial-gradient(40% 72% at 0% 100%, rgba(255, 107, 74, 0.12) 0%, transparent 72%);
  border-block: 1px solid var(--tone-line);
}

@media (min-width: 920px) {
  .story-grid {
    grid-template-columns: minmax(0, 1.35fr) minmax(17rem, 0.65fr);
    align-items: start;
  }

  .story-aside {
    position: sticky;
    top: 112px;
  }
}
</style>
