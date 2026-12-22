<script setup lang="ts">
import { formatDate, getAdjacentPosts, getPost } from '~/data/posts'
import { renderMarkdown } from '~/utils/markdown'

const route = useRoute()
const found = getPost(String(route.params.slug))

if (!found) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Essay not found',
    fatal: true
  })
}

const post = found
const { html, headings } = renderMarkdown(post.body)
const { previous, next } = getAdjacentPosts(post.slug)

// Each essay inherits the accent world of its cover illustration.
const postTones: Record<string, 'violet' | 'cyan' | 'coral' | 'amber'> = {
  'design-systems-second-redesign': 'violet',
  'focus-states-are-not-decoration': 'cyan',
  'mechatronics-and-frontend-state': 'coral',
  'nuxt-on-a-3g-connection': 'amber',
  'reading-a-design-handoff': 'violet',
  'robotics-from-software-to-hardware': 'violet',
  'iot-connected-devices-and-the-web': 'cyan',
  'software-engineering-is-not-just-coding': 'violet',
  'agile-framework-that-ships': 'amber',
  'component-driven-development': 'violet',
  'testing-frontend-with-real-users': 'cyan',
  'design-tokens-as-decisions': 'violet',
  'accessibility-is-not-a-checklist': 'cyan'
}
const postTone = postTones[post.slug] ?? 'cyan'

const config = useRuntimeConfig()
const base = String(config.public.siteUrl || 'http://localhost:3000').replace(/\/$/, '')
const shareUrl = `${base}/writing/${post.slug}`

usePageSeo({
  title: `${post.title} — Writing`,
  description: post.excerpt,
  path: `/writing/${post.slug}`,
  type: 'article',
  publishedTime: post.date
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        datePublished: post.date,
        dateModified: post.date,
        url: shareUrl,
        mainEntityOfPage: shareUrl,
        articleSection: post.category,
        author: {
          '@type': 'Person',
          name: 'Abdullah Abdulwahab Ayomide',
          url: base
        },
        publisher: {
          '@type': 'Person',
          name: 'Abdullah Abdulwahab Ayomide',
          url: base
        }
      })
    }
  ]
})

const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | undefined

async function copyLink() {
  try {
    await navigator.clipboard.writeText(shareUrl)
    copied.value = true
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = setTimeout(() => (copied.value = false), 2200)
  } catch {
    copied.value = false
  }
}

async function share() {
  if (navigator.share) {
    try {
      await navigator.share({ title: post.title, text: post.excerpt, url: shareUrl })
    } catch {
      // Dismissing the share sheet is not an error worth reporting.
    }
    return
  }
  await copyLink()
}

onBeforeUnmount(() => {
  if (copyTimer) clearTimeout(copyTimer)
})
</script>

<template>
  <div :class="`tone-${postTone}`">
    <header class="article-head blueprint">
      <div class="shell">
        <Breadcrumbs
          :items="[
            { label: 'Home', href: '/' },
            { label: 'Writing', href: '/writing' },
            { label: post.title }
          ]"
          class="article-crumbs"
        />

        <div class="article-head-grid">
          <div class="article-head-copy">
            <p class="eyebrow article-label">
              <span class="label-dot" aria-hidden="true" />
              {{ post.category }}
            </p>

            <h1 class="article-title">{{ post.title }}</h1>
            <p class="article-excerpt">{{ post.excerpt }}</p>

            <div class="article-meta">
              <span class="meta-author">Abdullah Abdulwahab</span>
              <span class="meta-sep" aria-hidden="true" />
              <time class="mono" :datetime="post.date">{{ formatDate(post.date) }}</time>
              <span class="meta-sep" aria-hidden="true" />
              <span class="mono">{{ post.readingTime }}</span>
            </div>
          </div>

          <PostCover :post="post" class="article-cover" />
        </div>
      </div>
    </header>

    <div class="shell article-layout">
      <aside class="article-aside">
        <nav v-if="headings.length" class="aside-block" aria-label="On this page">
          <p class="mono aside-label">On this page</p>
          <ol class="toc">
            <li v-for="heading in headings" :key="heading.id">
              <a :href="`#${heading.id}`">{{ heading.text }}</a>
            </li>
          </ol>
        </nav>

        <div class="aside-block">
          <p class="mono aside-label">Share</p>
          <div class="share">
            <button type="button" class="share-button mono" @click="copyLink">
              {{ copied ? 'Link copied' : 'Copy link' }}
            </button>
            <button type="button" class="share-button mono" @click="share">Share</button>
          </div>
          <a :href="shareUrl" class="share-url mono">{{ shareUrl.replace('https://', '').replace('http://', '') }}</a>
        </div>
      </aside>

      <article class="article-body">
        <div class="prose" v-html="html" />

        <footer class="article-foot">
          <div class="author">
            <span class="author-mark mono" aria-hidden="true">AA</span>
            <div>
              <p class="author-name">Abdullah Abdulwahab Ayomide</p>
              <p class="author-bio">
                Frontend developer in Nigeria. Writes about interfaces, systems and the work between a design file
                and a shipped page.
              </p>
            </div>
          </div>

          <div class="foot-links">
            <NuxtLink to="/work" class="link">Selected work</NuxtLink>
            <NuxtLink to="/writing" class="link">All essays</NuxtLink>
            <NuxtLink to="/contact" class="link">Get in touch</NuxtLink>
          </div>
        </footer>
      </article>
    </div>

    <nav class="shell article-nav" aria-label="Essay navigation">
      <NuxtLink v-if="previous" :to="`/writing/${previous.slug}`" class="nav-item">
        <span class="mono nav-label">← Previous essay</span>
        <span class="nav-title">{{ previous.title }}</span>
      </NuxtLink>
      <span v-else />
      <NuxtLink v-if="next" :to="`/writing/${next.slug}`" class="nav-item next">
        <span class="mono nav-label">Next essay →</span>
        <span class="nav-title">{{ next.title }}</span>
      </NuxtLink>
    </nav>

    <ContactCta />
  </div>
</template>

<style scoped>
/* The article header takes its wash from the essay's cover palette, so the
   saturated cover sits on a pale echo of the same hue. */
.article-head {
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

.article-crumbs {
  margin-bottom: clamp(1.75rem, 3vw, 2.5rem);
}

.article-head-grid {
  display: grid;
  gap: clamp(2rem, 4vw, 3rem);
  align-items: end;
}

.article-head-copy {
  min-width: 0;
}

.article-cover {
  width: 100%;
  box-shadow: 16px 20px 42px -22px var(--cv-shadow, rgba(38, 30, 170, 0.42));
}

.article-label {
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

.article-title {
  font-size: clamp(2.1rem, 5vw, 3.6rem);
  font-weight: 500;
  letter-spacing: -0.048em;
  line-height: 1.02;
  max-width: 20ch;
}

.article-excerpt {
  margin-top: 1.3rem;
  max-width: 58ch;
  font-size: clamp(1rem, 1.5vw, 1.125rem);
  line-height: 1.62;
  color: var(--ink-soft);
}

.article-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-top: 1.75rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--tone-line);
  font-size: 0.8125rem;
  color: var(--muted);
}

.meta-author {
  color: var(--ink-soft);
  font-weight: 500;
}

.meta-sep {
  width: 3px;
  height: 3px;
  border-radius: 999px;
  background: var(--line-strong);
}

.article-layout {
  display: grid;
  gap: 2.5rem;
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

.article-aside {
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

.toc {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
  counter-reset: toc;
}

.toc li {
  counter-increment: toc;
}

.toc a {
  display: flex;
  gap: 0.55rem;
  font-size: 0.8125rem;
  line-height: 1.45;
  color: var(--muted);
  transition: color 0.2s;
}

.toc a::before {
  content: counter(toc, decimal-leading-zero);
  font-family: var(--font-mono);
  font-size: 0.5625rem;
  color: var(--muted-2);
  padding-top: 0.2rem;
  transition: color 0.2s;
}

.toc a:hover {
  color: var(--tone-ink);
}

.toc a:hover::before {
  color: var(--tone-ink);
}

.share {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.share-button {
  padding: 0.4rem 0.7rem;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink-soft);
  font-size: 0.5625rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s, background-color 0.2s;
}

.share-button:hover,
.share-button:focus-visible {
  border-color: var(--tone);
  background: var(--tone-soft);
  color: var(--tone-ink);
}

.share-url {
  display: block;
  margin-top: 0.85rem;
  font-size: 0.5625rem;
  letter-spacing: 0.02em;
  color: var(--muted-2);
  word-break: break-all;
}

.article-body {
  min-width: 0;
}

/* Prose accents follow the essay's tone rather than the global violet. */
.article-body :deep(.prose a) {
  text-decoration-color: color-mix(in srgb, var(--tone) 62%, transparent);
}

.article-body :deep(.prose a:hover) {
  color: var(--tone-ink);
  text-decoration-color: var(--tone);
}

.article-body :deep(.prose li::marker) {
  color: var(--tone-ink);
}

.article-body :deep(.prose blockquote) {
  border-left-color: var(--tone);
  background: color-mix(in srgb, var(--tone-wash) 72%, var(--surface));
}

.article-body :deep(.prose pre) {
  border-left-color: var(--tone);
}

.article-foot {
  margin-top: clamp(3rem, 6vw, 4.5rem);
  padding-top: 1.75rem;
  border-top: 1px solid var(--tone-line);
}

.author {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.author-mark {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  flex: 0 0 auto;
  border: 1px solid transparent;
  border-radius: 9px;
  background: linear-gradient(135deg, #5b53fb 0%, #443cd4 100%);
  color: #ffffff;
  box-shadow: 0 8px 16px -10px rgba(91, 83, 251, 0.8);
  font-size: 0.625rem;
}

.author-name {
  font-size: 0.9375rem;
  font-weight: 500;
  letter-spacing: -0.015em;
}

.author-bio {
  margin-top: 0.35rem;
  max-width: 54ch;
  font-size: 0.8125rem;
  line-height: 1.6;
  color: var(--muted);
}

.foot-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
  margin-top: 1.5rem;
  font-size: 0.8125rem;
}

.article-nav {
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
  max-width: 32ch;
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

@media (min-width: 1000px) {
  .article-head-grid {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    gap: clamp(2.5rem, 5vw, 4.5rem);
  }

  .article-layout {
    grid-template-columns: minmax(13rem, 0.28fr) minmax(0, 0.72fr);
    gap: clamp(2.5rem, 5vw, 5rem);
  }

  .article-aside {
    position: sticky;
    top: 104px;
    align-self: start;
  }
}
</style>
