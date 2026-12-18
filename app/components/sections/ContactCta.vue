<script setup lang="ts">
import { profile } from '~/data/site'
</script>

<template>
  <section class="cta-section">
    <div class="shell">
      <div class="cta blueprint">
        <div class="cta-main">
          <p class="eyebrow cta-label"><span class="dot" aria-hidden="true" />Next step</p>
          <h2 class="cta-title">
            Have a project in mind?<br />
            <span class="cta-accent">Let's talk.</span>
          </h2>
        </div>

        <div class="cta-side">
          <p class="cta-text">
            I'm open to interesting opportunities, collaborations and projects where I can contribute my frontend
            development skills.
          </p>
          <div class="cta-actions">
            <AppButton href="/contact" variant="ink" arrow>Start a conversation</AppButton>
            <a :href="`mailto:${profile.email}`" class="cta-email">{{ profile.email }}</a>
          </div>
          <p class="mono cta-note">Usually replies within two working days</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta-section {
  padding-block: clamp(2.5rem, 5vw, 4rem);
}

/* The CTA is a coral block in both themes, with its own warm ink palette. */
.cta {
  --ink: #21101c;
  --ink-soft: #35151f;
  --muted: #35151f;
  --line: rgba(33, 16, 28, 0.14);
  --line-strong: rgba(33, 16, 28, 0.28);
  --accent: #fff4ef;
  --accent-deep: #ffffff;
  --grid-line: rgba(33, 16, 28, 0.1);

  display: grid;
  gap: clamp(1.75rem, 4vw, 3.5rem);
  padding: clamp(1.75rem, 5vw, 3.5rem);
  border: 0;
  border-radius: clamp(20px, 3vw, 30px);
  background-color: #ff6b4a;
  background-image: radial-gradient(46% 74% at 100% 0%, rgba(255, 178, 36, 0.42) 0%, transparent 70%),
    radial-gradient(44% 72% at 0% 100%, rgba(160, 40, 70, 0.3) 0%, transparent 70%);
  color: #21101c;
  overflow: hidden;
}

.cta-label {
  margin-bottom: 1.25rem;
  color: #35151f;
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: #21101c;
  box-shadow: 0 0 0 3px rgba(33, 16, 28, 0.18);
}

.cta-title {
  font-size: clamp(1.9rem, 4.4vw, 3.25rem);
  font-weight: 500;
  letter-spacing: -0.045em;
  line-height: 1.04;
  color: #21101c;
}

/* Highlight pill: dark ink on a warm off-white chip, tilted like a sticker. */
.cta-accent {
  display: inline-block;
  margin-top: 0.16em;
  padding: 0 0.24em 0.05em;
  border-radius: 0.16em;
  background: #fff4ef;
  color: #21101c;
  box-shadow: 0 14px 28px -16px rgba(80, 20, 10, 0.55);
  transform: rotate(-1.6deg);
  transform-origin: left center;
}

.cta-side {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.25rem;
}

.cta-text {
  font-size: 0.9375rem;
  line-height: 1.65;
  color: #35151f;
  max-width: 42ch;
}

.cta-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.5rem;
}

.cta-email {
  position: relative;
  padding-bottom: 3px;
  font-size: 0.875rem;
  font-weight: 500;
  color: #21101c;
}

.cta-email::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1.5px;
  background: currentColor;
  transition: background-color 0.2s;
}

.cta-email:hover::after {
  background: #fff4ef;
}

.cta-note {
  font-size: 0.5625rem;
  color: #35151f;
}

@media (min-width: 880px) {
  .cta {
    grid-template-columns: minmax(0, 1.15fr) minmax(18rem, 0.85fr);
    align-items: end;
  }

  .cta-side {
    padding-bottom: 0.25rem;
  }
}
</style>
