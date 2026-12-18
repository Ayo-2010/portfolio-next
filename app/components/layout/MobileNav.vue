<script setup lang="ts">
import { navItems, profile } from '~/data/site'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [restoreFocus?: boolean] }>()

const route = useRoute()
const panel = ref<HTMLElement | null>(null)
const linkTones = ['violet', 'cyan', 'coral', 'amber'] as const

function close(restoreFocus = false) {
  emit('close', restoreFocus)
}

function isActive(href: string) {
  if (href === '/') return route.path === '/'
  return route.path === href || route.path.startsWith(`${href}/`)
}

function focusables() {
  return Array.from(
    panel.value?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []
  )
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault()
    close(true)
    return
  }

  if (event.key !== 'Tab') return

  // The panel is a modal dialog, so Tab cycles inside it rather than
  // drifting into the page behind.
  const items = focusables()
  if (!items.length) return

  const first = items[0]
  const last = items[items.length - 1]
  const active = document.activeElement as HTMLElement | null
  const inside = Boolean(active && panel.value?.contains(active))

  if (event.shiftKey && (active === first || !inside)) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && (active === last || !inside)) {
    event.preventDefault()
    first.focus()
  }
}

watch(
  () => props.open,
  async (isOpen) => {
    if (!import.meta.client) return

    document.body.style.overflow = isOpen ? 'hidden' : ''
    if (isOpen) {
      await nextTick()
      const first = panel.value?.querySelector<HTMLElement>('a, button')
      first?.focus({ preventScroll: true })
    }
  }
)

watch(
  () => route.fullPath,
  () => {
    if (props.open) close()
  }
)

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="menu">
      <div
        v-if="open"
        id="mobile-navigation"
        ref="panel"
        class="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
      >
        <nav class="mobile-links" aria-label="Primary mobile">
          <NuxtLink
            v-for="(item, index) in navItems"
            :key="item.href"
            :to="item.href"
            class="mobile-link"
            :class="[`tone-${linkTones[index % linkTones.length]}`, { 'is-active': isActive(item.href) }]"
            :aria-current="isActive(item.href) ? 'page' : undefined"
            @click="close()"
          >
            <span class="mobile-index mono">{{ String(index + 1).padStart(2, '0') }}</span>
            <span class="mobile-label">{{ item.label }}</span>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
              <path d="M5 15 15 5M7 5h8v8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </NuxtLink>
        </nav>

        <div class="mobile-foot">
          <div>
            <p class="mono foot-label">Direct</p>
            <a :href="`mailto:${profile.email}`" class="mobile-email">{{ profile.email }}</a>
          </div>
          <div class="mobile-meta">
            <p class="mono">{{ profile.location }} · {{ profile.timezone }}</p>
            <p class="mono availability"><span class="dot" />{{ profile.availability }}</p>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.mobile-nav {
  position: fixed;
  inset: 0;
  z-index: 65;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 3rem;
  padding: 104px var(--gutter) 2.5rem;
  background-color: var(--bg);
  background-image: radial-gradient(70% 42% at 100% 0%, color-mix(in srgb, var(--accent) 20%, transparent) 0%, transparent 72%),
    radial-gradient(62% 40% at 0% 100%, color-mix(in srgb, var(--cyan) 18%, transparent) 0%, transparent 72%);
  overflow-y: auto;
  overscroll-behavior: contain;
}

.mobile-links {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--line);
}

.mobile-link {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 0.75rem;
  border-bottom: 1px solid var(--line);
  border-left: 3px solid transparent;
  color: var(--ink);
  transition: background-color 0.25s, border-color 0.25s, padding-left 0.3s var(--ease-out);
}

.mobile-index {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  flex: 0 0 auto;
  border: 1px solid var(--tone-line);
  border-radius: 8px;
  background: var(--tone-soft);
  color: var(--tone-ink);
  font-size: 0.625rem;
}

.mobile-label {
  flex: 1;
  font-size: clamp(1.75rem, 7vw, 2.5rem);
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 1.1;
  transition: color 0.2s;
}

.mobile-link svg {
  width: 18px;
  height: 18px;
  color: var(--tone-ink);
  transition: transform 0.25s var(--ease-out), color 0.2s;
}

.mobile-link:hover,
.mobile-link:focus-visible {
  padding-left: 1.1rem;
  border-left-color: var(--tone);
  background: var(--tone-soft);
}

.mobile-link:hover .mobile-label,
.mobile-link:focus-visible .mobile-label,
.mobile-link.is-active .mobile-label {
  color: var(--tone-ink);
}

.mobile-link:hover svg,
.mobile-link:focus-visible svg {
  transform: translate(2px, -2px);
}

.mobile-link.is-active {
  border-left-color: var(--tone);
  background: var(--tone-soft);
}

.mobile-foot {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  padding-top: 2rem;
  padding-bottom: env(safe-area-inset-bottom, 0);
}

.foot-label {
  margin-bottom: 0.5rem;
}

.mobile-email {
  font-size: 1.0625rem;
  font-weight: 500;
  border-bottom: 1px solid var(--cyan);
  padding-bottom: 2px;
  transition: color 0.2s, border-color 0.2s;
}

.mobile-email:hover {
  color: var(--accent-deep);
  border-color: var(--accent);
}

.mobile-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
  color: var(--muted);
}

.availability {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: var(--ink-soft);
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--cyan);
  animation: navDot 2.6s var(--ease-out) infinite;
}

@keyframes navDot {
  0% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--cyan) 55%, transparent);
  }
  70%,
  100% {
    box-shadow: 0 0 0 7px transparent;
  }
}

.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.3s var(--ease-out), transform 0.35s var(--ease-out);
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (prefers-reduced-motion: reduce) {
  .menu-enter-active,
  .menu-leave-active {
    transition: opacity 0.15s linear;
  }
}

@media (min-width: 900px) {
  .mobile-nav {
    display: none;
  }
}
</style>
