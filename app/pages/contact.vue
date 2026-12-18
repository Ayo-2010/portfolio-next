<script setup lang="ts">
import { profile, socials } from '~/data/site'

usePageSeo({
  title: 'Contact — Abdullah Abdulwahab',
  description:
    'Start a conversation about a frontend project, collaboration or role. Email, phone and a project enquiry form, answered within two working days.',
  path: '/contact'
})

const phone = '+2347045033528'
const phoneHref = `tel:${phone.replace(/\s+/g, '')}`

const canHelp = [
  {
    title: 'Product interfaces',
    body: 'Marketing sites, dashboards and web applications built from a brief, a design file or a problem statement.'
  },
  {
    title: 'Design systems',
    body: 'Shared components, tokens and documentation that let a second team move without reinventing the first screen.'
  },
  {
    title: 'Performance & accessibility',
    body: 'Audits and fixes for slow pages, redesigns that lost their keyboard access, and interfaces that fail on small phones.'
  }
]

const include = [
  'What the product is and who uses it',
  'The outcome you are trying to reach',
  'Any fixed timeline or launch date',
  'Whether a design exists already',
  'How you would like to work together'
]
</script>

<template>
  <div>
    <PageHeader
      tone="coral"
      label="05 — Contact"
      title="Let's talk about the work."
      lede="Open to frontend roles, collaborations and project work. Tell me what you are building and what success looks like — I reply to every genuine message."
      :crumbs="[{ label: 'Home', href: '/' }, { label: 'Contact' }]"
    >
      <template #aside>
        <p class="mono head-status"><span class="status-dot" aria-hidden="true" />{{ profile.availability }}</p>
        <p class="mono head-note">Usually replies<br />within two working days</p>
      </template>
    </PageHeader>

    <section class="section">
      <div class="shell contact-grid">
        <div class="contact-info">
          <p class="mono info-label">Direct</p>

          <ul class="details">
            <li>
              <span class="mono detail-label">Email</span>
              <a :href="`mailto:${profile.email}`" class="detail-value detail-link">{{ profile.email }}</a>
            </li>
            <li>
              <span class="mono detail-label">Phone</span>
              <a :href="phoneHref" class="detail-value detail-link">{{ phone }}</a>
            </li>
            <li>
              <span class="mono detail-label">GitHub</span>
              <a
                :href="profile.github"
                class="detail-value detail-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/Ayo-2010
              </a>
            </li>
            <li>
              <span class="mono detail-label">Base</span>
              <span class="detail-value">{{ profile.location }} · {{ profile.timezone }}</span>
            </li>
            <li>
              <span class="mono detail-label">Availability</span>
              <span class="detail-value detail-status">
                <span class="status-dot" aria-hidden="true" />
                {{ profile.availability }}
              </span>
            </li>
          </ul>

          <div class="help">
            <p class="mono info-label">Where I can help</p>
            <ul class="help-list">
              <li v-for="item in canHelp" :key="item.title">
                <span class="help-title">{{ item.title }}</span>
                <span class="help-body">{{ item.body }}</span>
              </li>
            </ul>
          </div>

          <div class="socials">
            <p class="mono info-label">Elsewhere</p>
            <div class="social-links">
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
            </div>
          </div>
        </div>

        <div class="contact-form-col">
          <div class="form-head">
            <h2 class="form-title">Send a message</h2>
            <p class="form-lede">
              A short, specific note is more useful than a long one. The form below goes straight to my inbox.
            </p>
          </div>

          <ContactForm />

          <div class="include">
            <p class="mono info-label">Helpful to include</p>
            <ul class="include-list">
              <li v-for="item in include" :key="item">
                <span class="include-marker" aria-hidden="true">+</span>
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section band tone-amber">
      <div class="shell contact-note">
        <p class="mono note-label">A note on the form</p>
        <p class="note-text">
          The form is validated on the server, rate-limited and protected by a honeypot. If email delivery is not
          configured on this deployment, it will say so rather than pretending the message was sent — in that case
          the direct email link above is the reliable route.
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.head-status {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.6rem;
  color: var(--ink-soft);
}

.head-note {
  line-height: 1.8;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--coral-ink);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--coral) 24%, transparent);
  flex: 0 0 auto;
}

.contact-grid {
  display: grid;
  gap: clamp(2.5rem, 5vw, 4.5rem);
}

.info-label {
  font-size: 0.5625rem;
  color: var(--muted-2);
  margin-bottom: 0.9rem;
}

.details {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--line);
}

.details li {
  display: grid;
  gap: 0.25rem;
  padding: 0.85rem 0;
  border-bottom: 1px solid var(--line);
}

.detail-label {
  font-size: 0.5625rem;
  color: var(--muted-2);
}

.detail-value {
  font-size: 0.9375rem;
  color: var(--ink-soft);
  line-height: 1.5;
  word-break: break-word;
}

.detail-link {
  justify-self: start;
  border-bottom: 1px solid var(--line-strong);
  padding-bottom: 1px;
  transition: color 0.2s, border-color 0.2s;
}

.detail-link:hover {
  color: var(--coral-ink);
  border-color: var(--coral);
}

.detail-status {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.help,
.socials {
  margin-top: 2.25rem;
}

/* Where I can help: blush cards with a coral spine. */
.help-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.help-list li {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.85rem 1rem;
  border: 1px solid color-mix(in srgb, var(--coral) 30%, transparent);
  border-left: 3px solid var(--coral);
  border-radius: 0 12px 12px 0;
  background: var(--blush);
}

.help-title {
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: -0.015em;
  color: var(--ink);
}

.help-body {
  font-size: 0.8125rem;
  line-height: 1.6;
  color: var(--muted);
}

.social-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  font-size: 0.8125rem;
}

.contact-form-col {
  min-width: 0;
}

.form-head {
  margin-bottom: 1.75rem;
}

.form-title {
  font-size: clamp(1.5rem, 2.6vw, 2rem);
  font-weight: 500;
  letter-spacing: -0.035em;
  line-height: 1.1;
}

.form-lede {
  margin-top: 0.65rem;
  font-size: 0.9375rem;
  line-height: 1.65;
  color: var(--muted);
  max-width: 46ch;
}

/* Helpful to include: butter panel with an amber spine. */
.include {
  margin-top: 2.25rem;
  padding: 1.2rem 1.3rem;
  border: 1px solid color-mix(in srgb, var(--amber) 36%, transparent);
  border-left: 3px solid var(--amber);
  border-radius: 0 14px 14px 0;
  background: var(--butter);
}

.include .info-label {
  color: var(--amber-ink);
}

.include-list {
  display: grid;
  gap: 0.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.include-list li {
  display: flex;
  gap: 0.6rem;
  font-size: 0.8125rem;
  line-height: 1.55;
  color: var(--ink-soft);
}

.include-marker {
  flex: 0 0 auto;
  width: 1rem;
  font-family: var(--font-mono);
  color: var(--amber-ink);
  font-weight: 500;
}

/* Form note band: butter wash, amber accents. */
.band {
  position: relative;
  overflow: hidden;
  background-color: var(--butter);
  background-image: radial-gradient(50% 84% at 100% 0%, rgba(255, 178, 36, 0.2) 0%, transparent 70%),
    radial-gradient(42% 72% at 0% 100%, rgba(255, 107, 74, 0.1) 0%, transparent 72%);
  border-block: 1px solid var(--tone-line);
}

.contact-note {
  display: grid;
  gap: 1rem;
}

.note-label {
  color: var(--amber-ink);
}

.note-text {
  max-width: 66ch;
  font-size: 0.875rem;
  line-height: 1.7;
  color: var(--ink-soft);
}

@media (min-width: 560px) {
  .details li {
    grid-template-columns: 7rem minmax(0, 1fr);
    align-items: baseline;
    gap: 1rem;
  }
}

@media (min-width: 900px) {
  .contact-grid {
    grid-template-columns: minmax(16rem, 0.75fr) minmax(0, 1.25fr);
    align-items: start;
  }

  .contact-info {
    position: sticky;
    top: 112px;
  }
}

@media (min-width: 720px) {
  .contact-note {
    grid-template-columns: 12rem minmax(0, 1fr);
    gap: 2rem;
  }
}
</style>
