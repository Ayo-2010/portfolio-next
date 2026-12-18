<script setup lang="ts">
import { profile } from '~/data/site'
</script>

<template>
  <section id="home" class="home-hero hero blueprint">
    <div class="shell hero-grid">
      <div class="hero-main">
        <p class="eyebrow hero-fade" style="--d: 0.05s">
          <span class="dot" aria-hidden="true" />
          Hello, I'm Abdullah
        </p>

        <h1 class="hero-title">
          <span class="line" data-line style="--i: 0"><span>Building digital</span></span>
          <span class="line" data-line style="--i: 1"><span>experiences that</span></span>
          <span class="line" data-line style="--i: 2"><span>make an <span class="hl">impact</span><span class="period">.</span></span></span>
        </h1>

        <p class="hero-lede hero-fade" style="--d: 0.55s">
          I'm a frontend developer specialising in modern web technologies, creating responsive interfaces and
          scalable applications that solve real-world problems.
        </p>

        <div class="hero-actions hero-fade" style="--d: 0.65s">
          <AppButton href="/work" variant="coral" arrow>Explore my work</AppButton>
          <AppButton href="/contact" variant="ghost">Get in touch</AppButton>
        </div>

        <div class="hero-foot hero-fade" style="--d: 0.75s">
          <SocialLinks />
          <span class="mono hero-loc">{{ profile.location }} · {{ profile.timezone }} · {{ profile.coordinates }}</span>
        </div>
      </div>

      <aside class="hero-aside hero-fade" style="--d: 0.35s" aria-label="Profile summary">
        <div class="instrument">
          <div class="inst-head">
            <span class="mono">Unit / AA-01</span>
            <span class="mono inst-state"><span class="dot" aria-hidden="true" />online</span>
          </div>

          <RoboticArm />

          <div class="inst-readouts">
            <div class="readout">
              <span class="mono readout-label">Focus</span>
              <span class="readout-value">Interfaces &amp; systems</span>
            </div>
            <div class="readout">
              <span class="mono readout-label">Stack</span>
              <span class="readout-value">Vue · Nuxt · React · TS</span>
            </div>
            <div class="readout">
              <span class="mono readout-label">Loc</span>
              <span class="readout-value">{{ profile.coordinates }}</span>
            </div>
          </div>

          <div class="inst-foot">
            <span class="mono">Status</span>
            <NuxtLink to="/contact" class="inst-status">
              <span class="dot" aria-hidden="true" />
              {{ profile.availability }}
            </NuxtLink>
          </div>
        </div>

        <p class="mono hero-caption">Fig. 01 — software, with a machine curiosity</p>
      </aside>
    </div>

    <div class="shell hero-scroll hero-fade" style="--d: 0.9s" aria-hidden="true">
      <span class="mono">Scroll</span>
      <span class="scroll-track"><span class="scroll-thumb" /></span>
    </div>
  </section>
</template>

<style scoped>
/* The header sits on top of the hero at the top of the page, so the hero
   pulls up behind it and pads its own content back down by the header height. */
.hero {
  position: relative;
  overflow: hidden;
  margin-top: -72px;
  padding-top: calc(72px + clamp(2.5rem, 6vw, 5rem));
  padding-bottom: clamp(1.75rem, 3.5vw, 3rem);
  border-radius: 0 0 clamp(20px, 3vw, 34px) clamp(20px, 3vw, 34px);
  color: #ffffff;
  background-color: #14103f;
  background-image: radial-gradient(46% 58% at 88% 6%, rgba(0, 180, 216, 0.4) 0%, rgba(0, 180, 216, 0) 72%),
    radial-gradient(42% 56% at 4% 98%, rgba(255, 107, 74, 0.36) 0%, rgba(255, 107, 74, 0) 72%),
    linear-gradient(135deg, #2a23a6 0%, #1b1666 48%, #0f0c2e 100%);
  --grid-line: rgba(255, 255, 255, 0.075);
}

.hero-grid {
  display: grid;
  gap: clamp(2.5rem, 5vw, 4.5rem);
  align-items: center;
  min-height: min(66svh, 640px);
}

.hero-main {
  min-width: 0;
}

.eyebrow {
  margin-bottom: 1.4rem;
  color: #d9d6ff;
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: #ffb224;
  box-shadow: 0 0 0 3px rgba(255, 178, 36, 0.24);
  flex: 0 0 auto;
}

.hero-title {
  font-size: clamp(2.1rem, 6.4vw, 4.55rem);
  font-weight: 500;
  letter-spacing: -0.052em;
  line-height: 0.97;
  margin: 0;
  color: #ffffff;
}

.line {
  display: block;
  white-space: nowrap;
}

/* One accent phrase per page, marked like a highlighter swash under the word. */
.hl {
  color: #ffcb6b;
  background-image: linear-gradient(90deg, #ff6b4a 0%, #ffb224 100%);
  background-repeat: no-repeat;
  background-size: 100% 0.09em;
  background-position: 0 91%;
}

.period {
  color: #ff6b4a;
}

.hero-lede {
  margin-top: 1.5rem;
  max-width: 46ch;
  font-size: clamp(0.9375rem, 1.35vw, 1.0625rem);
  line-height: 1.65;
  color: #dcd9fa;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 1.9rem;
}

.hero-actions :deep(.btn--ghost) {
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.36);
  background: rgba(255, 255, 255, 0.06);
}

.hero-actions :deep(.btn--ghost:hover) {
  color: #ffffff;
  border-color: #ffffff;
  background: rgba(255, 255, 255, 0.15);
}

.hero-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.75rem;
  margin-top: 2.4rem;
  padding-top: 1.25rem;
  border-top: 1px solid rgba(255, 255, 255, 0.16);
}

.hero-foot :deep(.social) {
  color: #d9d6ff;
}

.hero-foot :deep(.social:hover) {
  color: #ffffff;
}

.hero-loc {
  font-size: 0.5625rem;
  color: #cfccf2;
  white-space: nowrap;
}

.hero-aside {
  position: relative;
  width: 100%;
  max-width: 400px;
  margin-left: auto;
}

.instrument {
  position: relative;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 18px;
  background: rgba(10, 8, 38, 0.62);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  padding: 1rem 1.1rem 1.1rem;
  box-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  color: #f4f3ff;

  /* Palette consumed by RoboticArm.vue */
  --arm-segment: #f1efff;
  --arm-stroke: #bdb7ff;
  --arm-core: #5b53fb;
  --arm-core-line: rgba(255, 255, 255, 0.28);
  --arm-pin: #ff6b4a;
  --arm-node: #ffb224;
  --arm-measure: rgba(201, 197, 255, 0.55);
  --arm-floor: rgba(201, 197, 255, 0.16);
  --arm-base: #2b2480;
  --arm-plate: #3a32a3;
  --arm-base-stroke: rgba(201, 197, 255, 0.45);
}

.instrument::before,
.instrument::after {
  content: "";
  position: absolute;
  width: 9px;
  height: 9px;
  border-color: rgba(255, 255, 255, 0.34);
  border-style: solid;
}

.instrument::before {
  top: -1px;
  left: -1px;
  border-width: 1px 0 0 1px;
  border-top-left-radius: 6px;
}

.instrument::after {
  right: -1px;
  bottom: -1px;
  border-width: 0 1px 1px 0;
  border-bottom-right-radius: 6px;
}

.inst-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
  color: #c9c5f5;
}

.inst-state {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: #c9c5f5;
}

.inst-state .dot {
  width: 4px;
  height: 4px;
  background: #5fd8f0;
  box-shadow: 0 0 0 3px rgba(95, 216, 240, 0.22);
}

.inst-readouts {
  margin-top: 0.5rem;
}

.readout {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.55rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}

.readout:first-child {
  border-top: 0;
}

.readout-label {
  font-size: 0.5625rem;
  color: #c9c5f5;
}

.readout-value {
  font-size: 0.75rem;
  color: #f4f3ff;
  text-align: right;
}

.inst-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 0.35rem;
  padding-top: 0.9rem;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
}

.inst-foot > .mono {
  color: #c9c5f5;
}

.inst-status {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.75rem;
  font-weight: 500;
  color: #ffffff;
  transition: color 0.2s;
}

.inst-status:hover {
  color: #ffcb6b;
}

.inst-status .dot {
  width: 5px;
  height: 5px;
  background: #ffb224;
  box-shadow: 0 0 0 3px rgba(255, 178, 36, 0.22);
}

.hero-caption {
  margin-top: 0.75rem;
  font-size: 0.5rem;
  letter-spacing: 0.1em;
  color: #c9c5f5;
  text-align: right;
}

.hero-scroll {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: clamp(1.5rem, 3vw, 2.5rem);
}

.hero-scroll .mono {
  font-size: 0.5rem;
  color: #c9c5f5;
}

.scroll-track {
  position: relative;
  width: 64px;
  height: 1px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.2);
}

.scroll-thumb {
  position: absolute;
  inset: 0;
  width: 40%;
  background: #ffb224;
  animation: scrollTrack 2.4s var(--ease-inout) infinite;
}

@keyframes scrollTrack {
  0% {
    transform: translateX(-100%);
  }
  60%,
  100% {
    transform: translateX(260%);
  }
}

/* Entrance motion lives in the global stylesheet (see .home-hero rules). */

@media (prefers-reduced-motion: reduce) {
  .scroll-thumb {
    animation: none;
    width: 100%;
    opacity: 0.4;
  }
}

@media (min-width: 980px) {
  .hero-grid {
    grid-template-columns: minmax(0, 1.12fr) minmax(19rem, 0.88fr);
    gap: clamp(2rem, 5vw, 5rem);
  }

  .hero-aside {
    justify-self: end;
  }
}

@media (max-width: 520px) {
  .line {
    white-space: normal;
  }

  .hero-aside {
    max-width: 100%;
  }

  .hero-actions :deep(.btn) {
    flex: 1 1 auto;
  }
}
</style>
