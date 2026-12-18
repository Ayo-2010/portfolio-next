<script setup lang="ts">
import { skillGroups, type SkillLevel } from '~/data/skills'

function levelLabel(level: SkillLevel) {
  return level === 'production' ? 'Used in production work' : 'Working knowledge'
}

const groupTones = ['violet', 'cyan', 'coral', 'amber'] as const
</script>

<template>
  <div class="skills">
    <div class="legend">
      <span class="legend-item"><span class="dot is-production" aria-hidden="true" />Production use</span>
      <span class="legend-item"><span class="dot is-working" aria-hidden="true" />Working knowledge</span>
    </div>

    <div class="groups" v-reveal="{ stagger: 0.06 }">
      <section
        v-for="(group, index) in skillGroups"
        :key="group.id"
        class="group"
        :class="`tone-${groupTones[index % groupTones.length]}`"
      >
        <header class="group-head">
          <h3 class="group-title">{{ group.label }}</h3>
          <p class="mono group-caption">{{ group.caption }}</p>
        </header>

        <ul class="skill-list">
          <li v-for="skill in group.skills" :key="skill.name" class="skill">
            <span class="tile mono" aria-hidden="true">{{ skill.abbr }}</span>
            <span class="skill-name">{{ skill.name }}</span>
            <span
              class="dot"
              :class="skill.level === 'production' ? 'is-production' : 'is-working'"
              :title="levelLabel(skill.level)"
              role="img"
              :aria-label="levelLabel(skill.level)"
            />
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style scoped>
.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding-bottom: 1.5rem;
  margin-bottom: 2rem;
  border-bottom: 1px solid var(--line);
}

.legend-item {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.625rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  flex: 0 0 auto;
}

.dot.is-production {
  background: var(--tone, var(--accent));
}

.dot.is-working {
  border: 1px solid var(--muted-2);
  background: transparent;
}

.groups {
  display: grid;
  gap: 1.5rem;
}

/* Each group is a tinted card in its own accent family. */
.group {
  min-width: 0;
  padding: 1.15rem 1.15rem 0.85rem;
  border: 1px solid var(--tone-line);
  border-radius: var(--radius);
  background: color-mix(in srgb, var(--tone-wash) 64%, var(--surface));
}

.group-head {
  margin-bottom: 0.9rem;
}

.group-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--tone-ink);
}

.group-title::before {
  content: "";
  width: 7px;
  height: 7px;
  flex: 0 0 auto;
  border-radius: 2px;
  background: var(--tone);
  transform: rotate(45deg);
}

.group-caption {
  margin-top: 0.4rem;
  padding-left: 1.05rem;
  font-size: 0.625rem;
  letter-spacing: 0.08em;
  text-transform: none;
  color: var(--muted);
}

.skill-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--tone-line);
}

.skill {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0.35rem;
  margin-inline: -0.35rem;
  border-bottom: 1px solid var(--tone-line);
  border-radius: 8px;
  transition: background-color 0.2s;
}

.skill:last-child {
  border-bottom: 0;
}

.skill:hover {
  background: var(--tone-soft);
}

.tile {
  display: grid;
  place-items: center;
  width: 27px;
  height: 25px;
  flex: 0 0 auto;
  border: 1px solid var(--tone-line);
  border-radius: 5px;
  background: var(--tone-soft);
  color: var(--tone-ink);
  font-size: 0.5rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  text-transform: none;
  transition: border-color 0.2s, background-color 0.2s;
}

.skill:hover .tile {
  border-color: var(--tone);
  background: var(--surface);
}

.skill-name {
  flex: 1;
  font-size: 0.8125rem;
  color: var(--ink-soft);
  transition: color 0.2s;
}

.skill:hover .skill-name {
  color: var(--tone-ink);
}

@media (min-width: 640px) {
  .groups {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
  }
}

@media (min-width: 1080px) {
  .groups {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.25rem;
  }

  .group {
    padding: 1.05rem 1rem 0.8rem;
  }
}
</style>
