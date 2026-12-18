<script setup lang="ts">
interface Crumb {
  label: string
  href?: string
}

defineProps<{ items: Crumb[] }>()
</script>

<template>
  <nav class="crumbs" aria-label="Breadcrumb">
    <ol>
      <li v-for="(item, index) in items" :key="item.label">
        <NuxtLink v-if="item.href" :to="item.href" class="crumb-link">{{ item.label }}</NuxtLink>
        <span v-else class="crumb-current" aria-current="page">{{ item.label }}</span>
        <span v-if="index < items.length - 1" class="crumb-sep" aria-hidden="true">/</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.crumbs ol {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.crumbs li {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.crumb-link,
.crumb-current,
.crumb-sep {
  font-family: var(--font-mono);
  font-size: 0.625rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.crumb-link {
  color: var(--muted);
  transition: color 0.2s;
}

.crumb-link:hover {
  color: var(--ink);
}

.crumb-current {
  color: var(--ink-soft);
}

.crumb-sep {
  color: var(--line-strong);
}
</style>
