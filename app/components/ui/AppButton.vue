<script setup lang="ts">
withDefaults(
  defineProps<{
    href?: string
    variant?: 'solid' | 'ghost' | 'accent' | 'coral' | 'ink'
    arrow?: boolean
    external?: boolean
    type?: 'button' | 'submit'
    disabled?: boolean
  }>(),
  {
    variant: 'solid',
    arrow: false,
    external: false,
    type: 'button',
    disabled: false
  }
)
</script>

<template>
  <a
    v-if="href"
    :href="href"
    class="btn"
    :class="`btn--${variant}`"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
  >
    <slot />
    <svg
      v-if="arrow"
      class="btn-arrow"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
    >
      <path d="M4 12 12 4M6 4h6v6" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </a>
  <button v-else :type="type" :disabled="disabled" class="btn" :class="`btn--${variant}`">
    <slot />
    <svg
      v-if="arrow"
      class="btn-arrow"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
    >
      <path d="M4 12 12 4M6 4h6v6" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </button>
</template>
