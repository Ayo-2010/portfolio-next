<script setup lang="ts">
import { navItems } from '~/data/site'

const route = useRoute()
const scrolled = ref(false)
const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)

function isActive(href: string) {
  if (href === '/') return route.path === '/'
  return route.path === href || route.path.startsWith(`${href}/`)
}

// At the very top of the home page the header floats over the violet hero.
const overHero = computed(() => route.path === '/' && !scrolled.value && !menuOpen.value)

function onScroll() {
  scrolled.value = window.scrollY > 10
}

async function closeMenu(restoreFocus = false) {
  menuOpen.value = false
  if (restoreFocus) {
    await nextTick()
    menuButton.value?.focus({ preventScroll: true })
  }
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

const desktopQuery = ref<MediaQueryList | null>(null)

function onDesktopChange(event: MediaQueryListEvent) {
  // The panel is hidden at desktop widths; close it so the body scroll lock
  // does not survive a resize from mobile to desktop.
  if (event.matches && menuOpen.value) closeMenu()
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  desktopQuery.value = window.matchMedia('(min-width: 900px)')
  desktopQuery.value.addEventListener('change', onDesktopChange)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  desktopQuery.value?.removeEventListener('change', onDesktopChange)
})
</script>

<template>
  <header
    class="site-header"
    :class="{ 'is-scrolled': scrolled, 'is-open': menuOpen, 'is-over-hero': overHero }"
  >
    <div class="shell header-row">
      <NuxtLink to="/" class="brand">
        <span class="brand-mark" aria-hidden="true">AA</span>
        <span class="brand-name">Abdullah<span class="brand-dot">.</span><span class="sr-only"> — home</span></span>
      </NuxtLink>

      <nav class="desktop-nav" aria-label="Primary">
        <NuxtLink
          v-for="item in navItems"
          :key="item.href"
          :to="item.href"
          class="nav-link"
          :class="{ 'is-active': isActive(item.href) }"
          :aria-current="isActive(item.href) ? 'page' : undefined"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="header-actions">
        <NuxtLink to="/contact" class="availability" title="Availability">
          <span class="dot" aria-hidden="true" />
          <span class="availability-text">Available</span>
        </NuxtLink>
        <ThemeToggle />
        <button
          ref="menuButton"
          type="button"
          class="menu-button"
          :class="{ 'is-open': menuOpen }"
          :aria-expanded="menuOpen"
          :aria-controls="menuOpen ? 'mobile-navigation' : undefined"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          @click="toggleMenu"
        >
          <span class="menu-line" />
          <span class="menu-line" />
        </button>
      </div>
    </div>

    <MobileNav :open="menuOpen" @close="closeMenu" />
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 70;
  border-bottom: 1px solid transparent;
  transition: background-color 0.3s var(--ease-out), border-color 0.3s var(--ease-out);
}

.site-header.is-scrolled,
.site-header.is-open {
  background: color-mix(in srgb, var(--bg) 88%, transparent);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom-color: var(--line);
}

.header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  height: 72px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  min-width: 0;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: 1px solid transparent;
  border-radius: 9px;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.04em;
  color: #ffffff;
  background: linear-gradient(135deg, #5b53fb 0%, #443cd4 100%);
  box-shadow: 0 8px 16px -8px rgba(91, 83, 251, 0.75);
  transition: background-color 0.25s, box-shadow 0.25s, transform 0.25s var(--ease-out);
}

.brand:hover .brand-mark {
  transform: translateY(-1px);
  box-shadow: 0 10px 20px -8px rgba(91, 83, 251, 0.9);
}

.brand-name {
  font-size: 0.9375rem;
  font-weight: 500;
  letter-spacing: -0.02em;
}

.brand-dot {
  color: var(--accent);
}

.desktop-nav {
  display: none;
  align-items: center;
  gap: 1.6rem;
}

.nav-link {
  position: relative;
  padding: 0.35rem 0;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--muted);
  transition: color 0.2s;
}

.nav-link::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1.5px;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--accent) 0%, var(--cyan) 100%);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s var(--ease-out);
}

.nav-link:hover {
  color: var(--ink);
}

.nav-link.is-active {
  color: var(--ink);
}

.nav-link.is-active::after {
  transform: scaleX(1);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.availability {
  display: none;
  align-items: center;
  gap: 0.45rem;
  font-family: var(--font-mono);
  font-size: 0.625rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
  transition: color 0.2s;
}

.availability:hover {
  color: var(--ink);
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--cyan);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--cyan) 22%, transparent);
  animation: availPulse 2.6s var(--ease-out) infinite;
}

@keyframes availPulse {
  0% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--cyan) 55%, transparent);
  }
  70%,
  100% {
    box-shadow: 0 0 0 7px transparent;
  }
}

.menu-button {
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 38px;
  height: 34px;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: var(--surface);
  cursor: pointer;
  transition: border-color 0.2s, background-color 0.2s;
}

.menu-button:hover {
  border-color: var(--accent);
}

/* --- Over the home hero: light-on-violet header --------------------------- */
.site-header.is-over-hero .brand {
  color: #ffffff;
}

.site-header.is-over-hero .brand-mark {
  border-color: #ffffff;
  background: #ffffff;
  color: #2a23a6;
  box-shadow: 0 10px 22px -10px rgba(5, 4, 25, 0.7);
}

.site-header.is-over-hero .brand:hover .brand-mark {
  background: #ffcb6b;
  border-color: #ffcb6b;
  color: #1b1666;
}

.site-header.is-over-hero .brand-dot {
  color: #ffb224;
}

.site-header.is-over-hero .nav-link {
  color: #cfccf2;
}

.site-header.is-over-hero .nav-link:hover,
.site-header.is-over-hero .nav-link.is-active {
  color: #ffffff;
}

.site-header.is-over-hero .nav-link::after {
  background: linear-gradient(90deg, #ffcb6b 0%, #ff6b4a 100%);
}

.site-header.is-over-hero .availability {
  color: #d9d6ff;
}

.site-header.is-over-hero .availability:hover {
  color: #ffffff;
}

.site-header.is-over-hero .dot {
  background: #ffb224;
  box-shadow: 0 0 0 3px rgba(255, 178, 36, 0.26);
  animation-name: availPulseHero;
}

@keyframes availPulseHero {
  0% {
    box-shadow: 0 0 0 0 rgba(255, 178, 36, 0.6);
  }
  70%,
  100% {
    box-shadow: 0 0 0 7px rgba(255, 178, 36, 0);
  }
}

.site-header.is-over-hero .menu-button {
  border-color: rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.1);
}

.site-header.is-over-hero .menu-button:hover {
  border-color: #ffffff;
  background: rgba(255, 255, 255, 0.18);
}

.site-header.is-over-hero .menu-line {
  background: #ffffff;
}

.site-header.is-over-hero :deep(.theme-toggle:focus-visible .track) {
  outline-color: #ffd166;
}

.site-header.is-over-hero :deep(.track) {
  border-color: rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.12);
}

.site-header.is-over-hero :deep(.theme-toggle:hover .track) {
  border-color: rgba(255, 255, 255, 0.55);
}

.site-header.is-over-hero :deep(.icon) {
  color: #d9d6ff;
}

.site-header.is-over-hero :deep(.knob) {
  border-color: transparent;
  background: #ffffff;
  box-shadow: 0 2px 6px rgba(5, 4, 25, 0.45);
}

.menu-line {
  width: 15px;
  height: 1.5px;
  background: var(--ink);
  border-radius: 2px;
  transition: transform 0.3s var(--ease-out), opacity 0.2s;
}

.menu-button.is-open .menu-line:first-child {
  transform: translateY(3.25px) rotate(45deg);
}

.menu-button.is-open .menu-line:last-child {
  transform: translateY(-3.25px) rotate(-45deg);
}

@media (min-width: 900px) {
  .desktop-nav {
    display: flex;
  }

  .menu-button {
    display: none;
  }
}

@media (min-width: 1080px) {
  .availability {
    display: inline-flex;
  }
}
</style>
