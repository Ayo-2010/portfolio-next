<script setup lang="ts">
import type { Role } from '~/data/experience'

defineProps<{ roles: Role[] }>()

const roleTones = ['violet', 'cyan', 'coral'] as const
</script>

<template>
  <ol class="timeline" v-reveal="{ stagger: 0.08 }">
    <li
      v-for="(role, index) in roles"
      :key="role.company"
      class="role"
      :class="`tone-${roleTones[index % roleTones.length]}`"
    >
      <div class="role-period">
        <span class="mono period">{{ role.period }}</span>
        <span v-if="role.current" class="current">
          <span class="current-dot" aria-hidden="true" />
          Current
        </span>
      </div>

      <div class="role-body">
        <div class="role-head">
          <h3 class="role-company">{{ role.company }}</h3>
          <span class="role-title">{{ role.role }}</span>
        </div>
        <p class="role-desc">{{ role.description }}</p>
        <ul class="role-stack" aria-label="Technologies">
          <li v-for="item in role.stack" :key="item" class="chip">{{ item }}</li>
        </ul>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.timeline {
  position: relative;
  list-style: none;
  margin: 0;
  padding: 0;
}

/* Each role carries its own coloured stretch of the spine and a node dot. */
.role {
  position: relative;
  display: grid;
  gap: 1rem;
  margin-left: 0.3rem;
  padding: 2rem 0 2rem 1.4rem;
  border-top: 1px solid var(--line);
  border-left: 2px solid var(--tone-line);
}

.role::before {
  content: "";
  position: absolute;
  top: 2.2rem;
  left: -6px;
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: var(--tone);
  box-shadow: 0 0 0 4px var(--tone-soft);
}

.role:first-child {
  border-top: 0;
  padding-top: 0;
}

.role:first-child::before {
  top: 0.3rem;
}

.role-period {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.period {
  color: var(--tone-ink);
  font-weight: 500;
}

.current {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.2rem 0.55rem;
  border: 1px solid var(--tone-line);
  border-radius: 999px;
  background: var(--tone-soft);
  font-family: var(--font-mono);
  font-size: 0.5625rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--tone-ink);
}

.current-dot {
  width: 4px;
  height: 4px;
  border-radius: 999px;
  background: var(--tone);
}

.role-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.5rem 0.9rem;
  margin-bottom: 0.75rem;
}

.role-company {
  font-size: clamp(1.25rem, 2vw, 1.5rem);
  font-weight: 500;
  letter-spacing: -0.032em;
}

.role-title {
  font-size: 0.8125rem;
  color: var(--muted);
}

.role-desc {
  font-size: 0.9375rem;
  line-height: 1.68;
  color: var(--ink-soft);
  max-width: 68ch;
}

.role-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  list-style: none;
  margin: 1.1rem 0 0;
  padding: 0;
}

@media (min-width: 840px) {
  .role {
    grid-template-columns: 12rem minmax(0, 1fr);
    gap: 2.5rem;
    padding: 2.75rem 0 2.75rem 2rem;
  }

  .role::before {
    top: 3rem;
  }

  .role:first-child::before {
    top: 0.35rem;
  }

  .role-period {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.6rem;
    padding-top: 0.2rem;
  }
}
</style>
