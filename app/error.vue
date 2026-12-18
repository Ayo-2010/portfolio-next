<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const is404 = computed(() => props.error?.statusCode === 404)

const title = computed(() => (is404.value ? 'This page does not exist.' : 'Something went wrong.'))
const message = computed(() =>
  is404.value
    ? 'The link may be out of date, or the page may have moved. The routes below still work.'
    : 'An unexpected error occurred while rendering this page. Try again, or head back to a known route.'
)

useHead({
  title: computed(() => `${props.error?.statusCode ?? 500} — ${title.value}`),
  meta: [{ name: 'robots', content: 'noindex' }]
})

function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="error-page">
    <a class="skip-link" href="#main">Skip to content</a>

    <header class="error-header">
      <NuxtLink to="/" class="brand">
        <span class="brand-mark mono" aria-hidden="true">AA</span>
        <span class="brand-name">Abdullah<span class="brand-dot">.</span><span class="sr-only"> — home</span></span>
      </NuxtLink>
      <ThemeToggle />
    </header>

    <main id="main" class="error-main blueprint tone-violet">
      <div class="error-inner">
        <p class="mono error-code">
          <span class="code-dot" aria-hidden="true" />
          Error / {{ error?.statusCode ?? 500 }}
        </p>

        <p class="error-figure mono" aria-hidden="true">{{ error?.statusCode ?? 500 }}</p>

        <h1 class="error-title">{{ title }}</h1>
        <p class="error-text">{{ message }}</p>

        <p v-if="error?.statusMessage && !is404" class="error-detail mono">
          {{ error.statusMessage }}
        </p>

        <div class="error-actions">
          <button type="button" class="btn btn--coral" @click="goHome">
            Back to home
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <NuxtLink to="/work" class="btn btn--ghost">View work</NuxtLink>
          <NuxtLink to="/contact" class="btn btn--ghost">Contact</NuxtLink>
        </div>

        <nav class="error-nav" aria-label="Useful routes">
          <p class="mono nav-label">Or try</p>
          <ul>
            <li><NuxtLink to="/about" class="link">About</NuxtLink></li>
            <li><NuxtLink to="/experience" class="link">Experience</NuxtLink></li>
            <li><NuxtLink to="/work" class="link">Work</NuxtLink></li>
            <li><NuxtLink to="/writing" class="link">Writing</NuxtLink></li>
            <li><NuxtLink to="/contact" class="link">Contact</NuxtLink></li>
          </ul>
        </nav>
      </div>
    </main>

    <footer class="error-footer">
      <span class="mono">Abdullah Abdulwahab Ayomide</span>
      <span class="mono">Nigeria · GMT+1</span>
    </footer>
  </div>
</template>

<style scoped>
.error-page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--bg);
  color: var(--ink);
}

.error-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 0 var(--gutter);
  height: 72px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: 1px solid transparent;
  border-radius: 9px;
  background: linear-gradient(135deg, #5b53fb 0%, #443cd4 100%);
  color: #ffffff;
  box-shadow: 0 8px 16px -8px rgba(91, 83, 251, 0.75);
  font-size: 0.6875rem;
}

.brand-name {
  font-size: 0.9375rem;
  font-weight: 500;
  letter-spacing: -0.02em;
}

.brand-dot {
  color: var(--coral-ink);
}

/* The 404 sits on a lavender wash in the violet family, with the cyan glow
   bleeding in from the opposite corner. */
.error-main {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  overflow: hidden;
  border-block: 1px solid var(--tone-line);
  background-color: var(--tone-wash);
  background-image: radial-gradient(54% 92% at 100% 0%, var(--tone-glow) 0%, transparent 72%),
    radial-gradient(44% 76% at 0% 100%, color-mix(in srgb, var(--cyan) 14%, transparent) 0%, transparent 70%);
  --grid-line: color-mix(in srgb, var(--tone) 12%, transparent);
}

.error-inner {
  width: min(100% - (var(--gutter) * 2), 64rem);
  margin-inline: auto;
  padding-block: clamp(3rem, 8vw, 6rem);
}

.error-code {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  color: var(--tone-ink);
}

.code-dot {
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--tone);
  box-shadow: 0 0 0 3px var(--tone-soft);
}

.error-figure {
  display: inline-block;
  font-size: clamp(4.5rem, 18vw, 11rem);
  line-height: 0.8;
  letter-spacing: -0.06em;
  margin-bottom: 1.5rem;
  user-select: none;
  background-image: linear-gradient(100deg, var(--violet) 0%, #4a9df0 54%, var(--cyan) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
}

.error-title {
  font-size: clamp(1.9rem, 4.5vw, 3.25rem);
  font-weight: 500;
  letter-spacing: -0.045em;
  line-height: 1.02;
  max-width: 20ch;
}

.error-text {
  margin-top: 1.1rem;
  max-width: 52ch;
  font-size: clamp(0.9375rem, 1.4vw, 1.0625rem);
  line-height: 1.65;
  color: var(--muted);
}

.error-detail {
  margin-top: 1rem;
  padding: 0.6rem 0.8rem;
  border: 1px solid var(--tone-line);
  border-radius: 8px;
  background: var(--surface);
  font-size: 0.625rem;
  color: var(--muted);
  display: inline-block;
}

.error-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 2rem;
}

.error-actions .btn--ghost {
  border-color: color-mix(in srgb, var(--tone) 36%, transparent);
  background: color-mix(in srgb, var(--surface) 60%, transparent);
}

.error-actions .btn--ghost:hover {
  border-color: var(--tone);
  background: var(--surface);
  color: var(--tone-ink);
}

.error-nav {
  margin-top: 2.75rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--tone-line);
}

.nav-label {
  margin-bottom: 0.75rem;
  font-size: 0.5625rem;
  color: var(--muted-2);
}

.error-nav ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 0.8125rem;
}

.error-footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 1.25rem var(--gutter);
  border-top: 1px solid var(--tone-line);
  color: var(--muted-2);
}

.error-footer .mono {
  font-size: 0.5625rem;
}
</style>
