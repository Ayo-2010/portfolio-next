<script setup lang="ts">
import { footerNav, profile, socials } from '~/data/site'

const year = new Date().getFullYear()

function backToTop() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
}
</script>

<template>
  <footer class="site-footer">
    <div class="shell">
      <div class="footer-top">
        <div class="footer-brand">
          <NuxtLink to="/" class="footer-mark">
            <span class="mono" aria-hidden="true">AA</span>
            <span class="sr-only">Abdullah Abdulwahab — home</span>
          </NuxtLink>
          <div>
            <p class="footer-name">{{ profile.name }}</p>
            <p class="footer-tagline">{{ profile.tagline }}</p>
          </div>
        </div>

        <nav class="footer-nav" aria-label="Footer">
          <p class="mono footer-label">Navigate</p>
          <NuxtLink v-for="item in footerNav" :key="item.href" :to="item.href" class="footer-link">
            {{ item.label }}
          </NuxtLink>
        </nav>

        <div class="footer-contact">
          <p class="mono footer-label">Direct</p>
          <a :href="`mailto:${profile.email}`" class="footer-email">{{ profile.email }}</a>
          <div class="footer-socials">
            <a
              v-for="item in socials"
              :key="item.label"
              :href="item.href"
              class="footer-social"
              :target="item.href.startsWith('http') ? '_blank' : undefined"
              :rel="item.href.startsWith('http') ? 'noopener noreferrer' : undefined"
            >
              {{ item.label }}
            </a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="mono">© {{ year }} {{ profile.name }}</p>
        <p class="mono footer-credit">{{ profile.location }} · {{ profile.coordinates }}</p>
        <button type="button" class="back-to-top mono" @click="backToTop">
          Back to top
          <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
            <path d="M7 12V2M3 6l4-4 4 4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </div>

      <p class="footer-wordmark" aria-hidden="true">
        <span class="footer-wordmark-text">Abdullah<span class="footer-wordmark-dot">.</span></span>
      </p>
    </div>
  </footer>
</template>

<style scoped>
/* The footer is always the deep-ink block, in both themes, so it re-declares
   the light-on-dark tokens locally. */
.site-footer {
  --ink: #f4f3ff;
  --ink-soft: #d4d2ea;
  --muted: #a8a5c5;
  --muted-2: #918eb3;
  --line: rgba(244, 243, 255, 0.12);
  --line-strong: rgba(244, 243, 255, 0.22);
  --accent: #a9a2ff;
  --accent-deep: #c9c4ff;
  --accent-soft: rgba(169, 162, 255, 0.16);
  --cyan: #3ccdea;

  position: relative;
  overflow: hidden;
  border-top: 0;
  background-color: #0a0918;
  background-image: radial-gradient(46% 70% at 6% 0%, rgba(91, 83, 251, 0.36) 0%, transparent 70%),
    radial-gradient(44% 66% at 98% 100%, rgba(0, 180, 216, 0.24) 0%, transparent 72%);
  color: var(--ink);
  padding-block: clamp(2.75rem, 5vw, 4rem) 1.25rem;
  margin-top: clamp(1.5rem, 3vw, 2.5rem);
}

.footer-top {
  display: grid;
  gap: 2.5rem;
  padding-bottom: 2.5rem;
  border-bottom: 1px solid var(--line);
}

.footer-brand {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.footer-mark {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  flex: 0 0 auto;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  color: var(--ink);
  transition: border-color 0.2s, background-color 0.2s;
}

.footer-mark:hover {
  border-color: var(--accent);
  background: var(--accent-soft);
}

.footer-name {
  font-weight: 500;
  font-size: 0.9375rem;
  letter-spacing: -0.015em;
  color: #ffffff;
}

.footer-tagline {
  margin-top: 0.3rem;
  font-size: 0.8125rem;
  color: var(--muted);
  max-width: 34ch;
}

.footer-label {
  margin-bottom: 0.9rem;
}

.footer-nav {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.45rem;
}

.footer-link {
  font-size: 0.8125rem;
  color: var(--muted);
  transition: color 0.2s;
}

.footer-link:hover {
  color: var(--accent-deep);
}

.footer-email {
  display: inline-block;
  font-size: 0.9375rem;
  font-weight: 500;
  color: #ffffff;
  border-bottom: 1px solid var(--cyan, #3ccdea);
  padding-bottom: 2px;
  transition: border-color 0.2s, color 0.2s;
}

.footer-email:hover {
  color: #ffcb6b;
  border-color: #ffcb6b;
}

.footer-socials {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1rem;
}

.footer-social {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
  transition: color 0.2s;
}

.footer-social:hover {
  color: var(--accent-deep);
}

.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.5rem;
  padding-top: 1.5rem;
}

.footer-credit {
  color: var(--muted-2);
}

.back-to-top {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-left: auto;
  padding: 0;
  border: 0;
  background: none;
  color: var(--muted);
  cursor: pointer;
  transition: color 0.2s;
}

.back-to-top:hover {
  color: #ffffff;
}

.back-to-top svg {
  width: 12px;
  height: 12px;
  transition: transform 0.25s var(--ease-out);
}

.back-to-top:hover svg {
  transform: translateY(-2px);
}

.footer-wordmark {
  margin: clamp(2rem, 4vw, 3.25rem) 0 0;
  padding-top: clamp(1.25rem, 2.5vw, 2rem);
  border-top: 1px solid var(--line);
  overflow: hidden;
  pointer-events: none;
  user-select: none;
}

.footer-wordmark-text {
  display: block;
  font-size: clamp(3.4rem, 18.6vw, 15rem);
  font-weight: 600;
  letter-spacing: -0.065em;
  line-height: 0.78;
  padding-bottom: 0.04em;
  white-space: nowrap;
  background: linear-gradient(100deg, #9a93ff 0%, #5b53fb 52%, #1fc4e4 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
}

.footer-wordmark-dot {
  color: #ff6b4a;
  -webkit-text-fill-color: #ff6b4a;
}

@media (min-width: 720px) {
  .footer-top {
    grid-template-columns: 1.4fr 0.6fr 1fr;
    gap: 2rem;
  }
}
</style>
