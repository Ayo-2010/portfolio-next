<script setup lang="ts">
const { isDark, toggle } = useTheme()
const label = computed(() => (isDark.value ? 'Switch to light theme' : 'Switch to dark theme'))
</script>

<template>
  <button type="button" class="theme-toggle" :aria-label="label" :title="label" @click="toggle">
    <span class="track" aria-hidden="true">
      <svg class="icon icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke-linecap="round" />
      </svg>
      <svg class="icon icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
        <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" stroke-linejoin="round" />
      </svg>
      <span class="knob" :class="{ 'is-dark': isDark }" />
    </span>
  </button>
</template>

<style scoped>
.theme-toggle {
  display: inline-flex;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  border-radius: 999px;
}

.track {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  width: 58px;
  height: 30px;
  padding: 0 7px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface-2);
  transition: border-color 0.2s, background-color 0.3s;
}

.theme-toggle:hover .track {
  border-color: var(--line-strong);
}

.icon {
  width: 12px;
  height: 12px;
  color: var(--muted);
  transition: color 0.25s, opacity 0.25s;
  z-index: 1;
}

.knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 24px;
  height: 24px;
  border-radius: 999px;
  background: var(--surface);
  border: 1px solid var(--line);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.14);
  transition: transform 0.35s var(--ease-out), background-color 0.3s, border-color 0.3s;
  z-index: 2;
}

.knob.is-dark {
  transform: translateX(28px);
}

.theme-toggle:focus-visible .track {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}
</style>
