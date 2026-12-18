<script setup lang="ts">
import type { Post } from '~/data/posts'

const props = withDefaults(
  defineProps<{
    post: Post
    /** Cards are links: hide the diagram from assistive tech so the link name stays short. */
    decorative?: boolean
  }>(),
  { decorative: false }
)

type CoverKind = 'tokens' | 'focus' | 'loop' | 'budget' | 'handoff'

const covers: Record<string, CoverKind> = {
  'design-systems-second-redesign': 'tokens',
  'focus-states-are-not-decoration': 'focus',
  'mechatronics-and-frontend-state': 'loop',
  'nuxt-on-a-3g-connection': 'budget',
  'reading-a-design-handoff': 'handoff'
}

const kind = computed<CoverKind>(() => covers[props.post.slug] ?? 'tokens')
</script>

<template>
  <svg
    class="post-cover"
    :class="`cover--${kind}`"
    viewBox="0 0 640 400"
    :role="decorative ? undefined : 'img'"
    :aria-label="decorative ? undefined : post.coverAlt"
    :aria-hidden="decorative ? 'true' : undefined"
    focusable="false"
  >
    <!-- Registration marks shared by every figure -->
    <path
      class="pc-mark"
      d="M20 14v12M14 20h12M620 14v12M614 20h12M20 374v12M14 380h12M620 374v12M614 380h12"
    />

    <!-- 01 · Design systems — token layers -->
    <g v-if="kind === 'tokens'">
      <text x="30" y="38" class="pc-label">FIG. 01 — <tspan class="pc-accent">TOKEN LAYERS</tspan></text>

      <text x="30" y="94" class="pc-label">01</text>
      <text x="30" y="112" class="pc-side">Primitives</text>
      <text x="30" y="188" class="pc-label">02</text>
      <text x="30" y="206" class="pc-side">Semantic</text>
      <text x="30" y="282" class="pc-label">03</text>
      <text x="30" y="300" class="pc-side">Components</text>

      <!-- wires: primitives → semantic -->
      <g class="pc-wire">
        <path class="pc-accent" d="M229 106v56" />
        <path d="M379 106v56M529 106v56" />
      </g>
      <g class="pc-wire">
        <path class="pc-accent" d="M229 200v56" />
        <path d="M379 200v56M529 200v56" />
      </g>

      <!-- primitives -->
      <g>
        <rect x="160" y="68" width="138" height="38" rx="9" class="pc-box" />
        <rect x="310" y="68" width="138" height="38" rx="9" class="pc-box" />
        <rect x="460" y="68" width="138" height="38" rx="9" class="pc-box" />
        <text x="229" y="92" text-anchor="middle" class="pc-mono">blue-500</text>
        <text x="379" y="92" text-anchor="middle" class="pc-mono">slate-900</text>
        <text x="529" y="92" text-anchor="middle" class="pc-mono">space-4</text>
      </g>

      <!-- semantic -->
      <g>
        <rect x="160" y="162" width="138" height="38" rx="9" class="pc-box pc-box-accent" />
        <rect x="310" y="162" width="138" height="38" rx="9" class="pc-box" />
        <rect x="460" y="162" width="138" height="38" rx="9" class="pc-box" />
        <text x="229" y="186" text-anchor="middle" class="pc-mono pc-on-accent">--color-accent</text>
        <text x="379" y="186" text-anchor="middle" class="pc-mono">--color-text</text>
        <text x="529" y="186" text-anchor="middle" class="pc-mono">--space-md</text>
      </g>

      <!-- components -->
      <g>
        <rect x="160" y="256" width="138" height="82" rx="12" class="pc-box pc-box-accent" />
        <text x="229" y="303" text-anchor="middle" class="pc-sans">Button</text>

        <rect x="310" y="256" width="138" height="82" rx="12" class="pc-box" />
        <rect x="324" y="272" width="54" height="7" rx="3.5" class="pc-fill-strong" />
        <rect x="324" y="286" width="92" height="6" rx="3" class="pc-fill" />
        <rect x="324" y="297" width="70" height="6" rx="3" class="pc-fill" />
        <text x="324" y="325" class="pc-tag">Card</text>

        <rect x="460" y="256" width="138" height="82" rx="12" class="pc-box" />
        <rect x="474" y="270" width="110" height="26" rx="7" class="pc-input" />
        <path class="pc-caret" d="M488 277v12" />
        <text x="474" y="325" class="pc-tag">Input</text>
      </g>

      <text x="610" y="376" text-anchor="end" class="pc-label">VALUES → ROLES → INTERFACES</text>
    </g>

    <!-- 02 · Focus states — the ring -->
    <g v-else-if="kind === 'focus'">
      <text x="30" y="38" class="pc-label">FIG. 02 — <tspan class="pc-accent">FOCUS STATE</tspan></text>

      <!-- keycap -->
      <rect x="64" y="172" width="92" height="46" rx="10" class="pc-key-edge" />
      <rect x="64" y="164" width="92" height="46" rx="10" class="pc-box" />
      <text x="110" y="193" text-anchor="middle" class="pc-sans">Tab</text>

      <!-- key → button -->
      <path class="pc-arrow" d="M170 187h48" />
      <path class="pc-arrow" d="M213 182l6 5-6 5" />
      <text x="197" y="216" text-anchor="middle" class="pc-label">Key</text>

      <!-- ring + button -->
      <rect x="230" y="142" width="266" height="98" rx="28" class="pc-halo" />
      <rect x="240" y="152" width="246" height="78" rx="21" class="pc-ring" />
      <rect x="254" y="166" width="218" height="50" rx="12" class="pc-btn-ink" />
      <text x="363" y="197" text-anchor="middle" class="pc-btn-text">Save changes</text>

      <!-- callout -->
      <path class="pc-leader" d="M492 152l20-24" />
      <text x="520" y="116" class="pc-label pc-accent">FOCUS-VISIBLE</text>

      <!-- state set -->
      <g>
        <rect x="54" y="284" width="124" height="44" rx="10" class="pc-box" />
        <text x="116" y="311" text-anchor="middle" class="pc-label">Default</text>

        <rect x="190" y="284" width="124" height="44" rx="10" class="pc-box" />
        <text x="252" y="311" text-anchor="middle" class="pc-label">Hover</text>

        <rect x="326" y="284" width="124" height="44" rx="10" class="pc-box pc-box-soft" />
        <text x="388" y="311" text-anchor="middle" class="pc-label pc-accent">Focus</text>

        <rect x="462" y="284" width="124" height="44" rx="10" class="pc-box pc-box-dim" />
        <text x="524" y="311" text-anchor="middle" class="pc-label">Disabled</text>
      </g>

      <text x="30" y="376" class="pc-label">THE RING IS PART OF THE COMPONENT</text>
    </g>

    <!-- 03 · Mechatronics — the loop -->
    <g v-else-if="kind === 'loop'">
      <text x="30" y="38" class="pc-label">FIG. 03 — <tspan class="pc-accent">FEEDBACK LOOP</tspan></text>

      <!-- ring -->
      <circle cx="320" cy="206" r="150" class="pc-ring-path" />
      <path class="pc-fill-accent" d="M316 49l12 7-12 7zM463 202l7 12 7-12zM324 349l-12 7 12 7zM163 210l7-12 7 12z" />

      <!-- centre -->
      <circle cx="320" cy="206" r="54" class="pc-core" />
      <text x="320" y="203" text-anchor="middle" class="pc-label pc-accent">SINGLE</text>
      <text x="320" y="219" text-anchor="middle" class="pc-label pc-accent">OWNER</text>

      <!-- nodes -->
      <g>
        <rect x="150" y="78" width="128" height="44" rx="12" class="pc-box" />
        <text x="214" y="105" text-anchor="middle" class="pc-mono"><tspan class="pc-index">01 </tspan>INPUT</text>

        <rect x="362" y="78" width="128" height="44" rx="12" class="pc-box" />
        <text x="426" y="105" text-anchor="middle" class="pc-mono"><tspan class="pc-index">02 </tspan>STATE</text>

        <rect x="362" y="290" width="128" height="44" rx="12" class="pc-box" />
        <text x="426" y="317" text-anchor="middle" class="pc-mono"><tspan class="pc-index">03 </tspan>VIEW</text>

        <rect x="150" y="290" width="128" height="44" rx="12" class="pc-box" />
        <text x="214" y="317" text-anchor="middle" class="pc-mono"><tspan class="pc-index">04 </tspan>FEEDBACK</text>
      </g>

      <text x="30" y="376" class="pc-label">ONE LOOP, ONE OWNER</text>
    </g>

    <!-- 04 · Performance — payload budget -->
    <g v-else-if="kind === 'budget'">
      <text x="30" y="38" class="pc-label">FIG. 04 — <tspan class="pc-accent">PAYLOAD BUDGET</tspan></text>
      <text x="610" y="38" text-anchor="end" class="pc-label pc-accent">FAST 3G</text>

      <!-- budget bar -->
      <g>
        <rect x="36" y="112" width="86" height="50" rx="8" class="pc-box pc-box-dim" />
        <rect x="126" y="112" width="78" height="50" rx="8" class="pc-box" />
        <rect x="208" y="112" width="84" height="50" rx="8" class="pc-box" />
        <rect x="296" y="112" width="186" height="50" rx="8" class="pc-box pc-box-accent" />
        <rect x="486" y="112" width="118" height="50" rx="8" class="pc-box pc-box-dashed" />

        <text x="79" y="142" text-anchor="middle" class="pc-bar-label">HTML</text>
        <text x="165" y="142" text-anchor="middle" class="pc-bar-label">CSS</text>
        <text x="250" y="142" text-anchor="middle" class="pc-bar-label">FONTS</text>
        <text x="389" y="142" text-anchor="middle" class="pc-bar-label pc-on-accent">JS</text>
        <text x="545" y="142" text-anchor="middle" class="pc-bar-label">IMAGES</text>
      </g>

      <path class="pc-cap" d="M604 100v76" />
      <text x="36" y="190" class="pc-label">BEFORE INTERACTION</text>
      <text x="596" y="190" text-anchor="end" class="pc-label">BUDGET, NOT A SCORE</text>

      <!-- notes -->
      <g>
        <circle cx="48" cy="250" r="11" class="pc-core" />
        <path class="pc-check" d="M43 250l3.5 3.5 6.5-7" />
        <text x="68" y="255" class="pc-note">Two font families</text>
        <text x="68" y="276" class="pc-label">DISPLAY: SWAP</text>

        <circle cx="240" cy="250" r="11" class="pc-core" />
        <path class="pc-check" d="M235 250l3.5 3.5 6.5-7" />
        <text x="260" y="255" class="pc-note">Lazy-loaded images</text>
        <text x="260" y="276" class="pc-label">WIDTH &amp; HEIGHT SET</text>

        <circle cx="432" cy="250" r="11" class="pc-core" />
        <path class="pc-check" d="M427 250l3.5 3.5 6.5-7" />
        <text x="452" y="255" class="pc-note">Per-route JavaScript</text>
        <text x="452" y="276" class="pc-label">NO GLOBAL BUNDLE</text>
      </g>

      <text x="30" y="376" class="pc-label">WHAT YOU REFUSE TO SEND</text>
    </g>

    <!-- 05 · Handoff — specified vs missing states -->
    <g v-else>
      <text x="30" y="38" class="pc-label">FIG. 05 — <tspan class="pc-accent">MISSING STATES</tspan></text>

      <!-- the one mockup that exists -->
      <rect x="36" y="78" width="250" height="250" rx="12" class="pc-box" />
      <path class="pc-divider" d="M36 106h250" />
      <circle cx="54" cy="92" r="3" class="pc-fill-strong" />
      <circle cx="68" cy="92" r="3" class="pc-fill-strong" />
      <circle cx="82" cy="92" r="3" class="pc-fill-strong" />

      <rect x="58" y="132" width="152" height="13" rx="4" class="pc-fill-strong" />
      <rect x="58" y="160" width="196" height="8" rx="4" class="pc-fill" />
      <rect x="58" y="176" width="164" height="8" rx="4" class="pc-fill" />
      <rect x="58" y="198" width="110" height="64" rx="8" class="pc-box pc-box-dim" />
      <rect x="182" y="204" width="72" height="8" rx="4" class="pc-fill" />
      <rect x="182" y="220" width="54" height="8" rx="4" class="pc-fill" />
      <rect x="182" y="236" width="64" height="8" rx="4" class="pc-fill" />
      <rect x="58" y="282" width="92" height="30" rx="8" class="pc-box pc-box-accent" />
      <text x="104" y="301" text-anchor="middle" class="pc-btn-small">Action</text>

      <text x="36" y="350" class="pc-label">DEFAULT — SPECIFIED</text>

      <!-- connector -->
      <path class="pc-wire-dashed" d="M292 204h32" />
      <path class="pc-arrow-muted" d="M318 199l6 5-6 5" />

      <!-- what the file does not say -->
      <text x="332" y="66" class="pc-label pc-accent">NOT IN THE FILE</text>

      <g>
        <rect x="332" y="80" width="272" height="62" rx="12" class="pc-box pc-box-dashed" />
        <circle cx="362" cy="111" r="15" class="pc-box pc-box-dim" />
        <path class="pc-spinner" d="M362 104a7 7 0 1 1-7 7" />
        <text x="390" y="108" class="pc-sans">Loading</text>
        <text x="390" y="126" class="pc-tag">what replaces the button?</text>

        <rect x="332" y="156" width="272" height="62" rx="12" class="pc-box pc-box-dashed" />
        <circle cx="362" cy="187" r="15" class="pc-box pc-box-dim" />
        <rect x="355" y="181" width="14" height="12" rx="2" class="pc-icon-stroke" />
        <text x="390" y="184" class="pc-sans">Empty</text>
        <text x="390" y="202" class="pc-tag">what if there are no records?</text>

        <rect x="332" y="232" width="272" height="62" rx="12" class="pc-box pc-box-dashed" />
        <circle cx="362" cy="263" r="15" class="pc-box pc-box-dim" />
        <path class="pc-icon-stroke" d="M362 256l7 12h-14z" />
        <path class="pc-icon-stroke" d="M362 261v3M362 266.5v.5" />
        <text x="390" y="260" class="pc-sans">Error</text>
        <text x="390" y="278" class="pc-tag">how does the user recover?</text>
      </g>

      <text x="610" y="376" text-anchor="end" class="pc-label">A HANDOFF IS A SET OF CLAIMS</text>
    </g>
  </svg>
</template>

<style scoped>
/* Five full-bleed cover palettes. Each cover is its own colour world, fixed in
   both themes; the scattered "missing" tiles in the handoff cover stay
   transparent so the indigo ground shows through them. */
.post-cover {
  --cv-grid: rgba(255, 255, 255, 0.085);
  --cv-border: rgba(255, 255, 255, 0.18);
  --cv-line: rgba(255, 255, 255, 0.45);
  --cv-stroke: rgba(255, 255, 255, 0.42);
  --cv-strong: rgba(255, 255, 255, 0.72);
  --cv-accent-soft: rgba(255, 209, 102, 0.15);
  --cv-accent-line: rgba(255, 209, 102, 0.42);
  --cv-btn: #372fb4;
  --cv-btn-ink: #ffffff;
  --cv-shadow: rgba(38, 30, 170, 0.42);
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  border: 1px solid var(--cv-border);
  border-radius: var(--radius);
  background-color: var(--cv-bg);
  background-image: linear-gradient(to right, var(--cv-grid) 1px, transparent 1px),
    linear-gradient(to bottom, var(--cv-grid) 1px, transparent 1px);
  background-size: 28px 28px;
  box-shadow: 14px 18px 34px -24px var(--cv-shadow);
  overflow: hidden;
  transition: border-color 0.25s var(--ease-out);
}

.cover--tokens {
  --cv-bg: #453dd6;
  --cv-ink: #ffffff;
  --cv-muted: #f3f1ff;
  --cv-box: #5f58ec;
  --cv-box-dim: #514ade;
  --cv-grid: rgba(255, 255, 255, 0.085);
  --cv-border: rgba(255, 255, 255, 0.18);
  --cv-line: rgba(255, 255, 255, 0.45);
  --cv-stroke: rgba(255, 255, 255, 0.42);
  --cv-strong: rgba(255, 255, 255, 0.72);
  --cv-accent: #ffd166;
  --cv-accent-ink: #1b1400;
  --cv-accent-soft: rgba(255, 209, 102, 0.15);
  --cv-accent-line: rgba(255, 209, 102, 0.42);
  --cv-btn: #372fb4;
  --cv-btn-ink: #ffffff;
  --cv-shadow: rgba(38, 30, 170, 0.42);
}

.cover--focus {
  --cv-bg: #00708b;
  --cv-ink: #ffffff;
  --cv-muted: #e6f8fc;
  --cv-box: #005a70;
  --cv-box-dim: #004c60;
  --cv-grid: rgba(255, 255, 255, 0.075);
  --cv-border: rgba(255, 255, 255, 0.2);
  --cv-line: rgba(230, 248, 252, 0.5);
  --cv-stroke: rgba(230, 248, 252, 0.45);
  --cv-strong: rgba(230, 248, 252, 0.72);
  --cv-accent: #fff0b8;
  --cv-accent-ink: #241a00;
  --cv-accent-soft: rgba(255, 240, 184, 0.2);
  --cv-accent-line: rgba(255, 240, 184, 0.45);
  --cv-btn: #0b1f27;
  --cv-btn-ink: #ffffff;
  --cv-shadow: rgba(0, 74, 98, 0.42);
}

.cover--loop {
  --cv-bg: #ff6b4a;
  --cv-ink: #1b0f26;
  --cv-muted: #3e1524;
  --cv-box: #ffe6de;
  --cv-box-dim: #ffd3c8;
  --cv-grid: rgba(27, 15, 38, 0.08);
  --cv-border: rgba(27, 15, 38, 0.18);
  --cv-line: rgba(27, 15, 38, 0.45);
  --cv-stroke: rgba(27, 15, 38, 0.5);
  --cv-strong: rgba(27, 15, 38, 0.55);
  --cv-accent: #1b0f26;
  --cv-accent-ink: #ffe6de;
  --cv-accent-soft: rgba(27, 15, 38, 0.08);
  --cv-accent-line: rgba(27, 15, 38, 0.3);
  --cv-btn: #1b0f26;
  --cv-btn-ink: #ffe6de;
  --cv-shadow: rgba(170, 50, 25, 0.38);
}

.cover--budget {
  --cv-bg: #ffb224;
  --cv-ink: #241600;
  --cv-muted: #3f2900;
  --cv-box: #ffe0a6;
  --cv-box-dim: #ffd48a;
  --cv-grid: rgba(36, 22, 0, 0.08);
  --cv-border: rgba(36, 22, 0, 0.18);
  --cv-line: rgba(36, 22, 0, 0.45);
  --cv-stroke: rgba(36, 22, 0, 0.5);
  --cv-strong: rgba(36, 22, 0, 0.55);
  --cv-accent: #241600;
  --cv-accent-ink: #ffb224;
  --cv-accent-soft: rgba(36, 22, 0, 0.1);
  --cv-accent-line: rgba(36, 22, 0, 0.35);
  --cv-btn: #241600;
  --cv-btn-ink: #ffb224;
  --cv-shadow: rgba(160, 95, 0, 0.34);
}

.cover--handoff {
  --cv-bg: #1e1a5c;
  --cv-ink: #f4f3ff;
  --cv-muted: #c0bde6;
  --cv-box: #2e2978;
  --cv-box-dim: #27226a;
  --cv-grid: rgba(244, 243, 255, 0.06);
  --cv-border: rgba(244, 243, 255, 0.16);
  --cv-line: rgba(244, 243, 255, 0.28);
  --cv-stroke: rgba(244, 243, 255, 0.4);
  --cv-strong: rgba(244, 243, 255, 0.6);
  --cv-accent: #5bd8f0;
  --cv-accent-ink: #0b0b14;
  --cv-accent-soft: rgba(91, 216, 240, 0.14);
  --cv-accent-line: rgba(91, 216, 240, 0.45);
  --cv-btn: #0b0b14;
  --cv-btn-ink: #f4f3ff;
  --cv-shadow: rgba(8, 6, 36, 0.5);
}

/* ---- shared drawing language ---- */
.post-cover text {
  font-family: var(--font-mono);
  font-feature-settings: "ss01" 1;
}

.pc-mark {
  fill: none;
  stroke: var(--cv-line);
  stroke-width: 1.2;
}

.pc-label {
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  fill: var(--cv-muted);
}

.pc-accent {
  fill: var(--cv-accent);
}

.pc-side {
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.01em;
  fill: var(--cv-ink);
}

.pc-mono {
  font-size: 12px;
  letter-spacing: 0.02em;
  fill: var(--cv-ink);
}

.pc-index {
  fill: var(--cv-muted);
}

.pc-sans {
  font-family: var(--font-sans);
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.015em;
  fill: var(--cv-ink);
}

.pc-tag {
  font-family: var(--font-sans);
  font-size: 11px;
  letter-spacing: 0;
  fill: var(--cv-muted);
}

.pc-box {
  fill: var(--cv-box);
  stroke: var(--cv-stroke);
  stroke-width: 1.3;
}

.pc-box-dim {
  fill: var(--cv-box-dim);
}

.pc-box-dashed {
  fill: none;
  stroke-dasharray: 5 5;
}

.pc-box-accent {
  fill: var(--cv-accent);
  stroke: var(--cv-accent);
}

.pc-box-accent + .pc-sans {
  fill: var(--cv-accent-ink);
}

.pc-box-soft {
  fill: var(--cv-accent-soft);
  stroke: var(--cv-accent);
  stroke-width: 1.6;
}

.cover--focus .pc-box-soft {
  fill: var(--cv-accent);
}

.cover--focus .pc-box-soft + .pc-label {
  fill: var(--cv-accent-ink);
}

.pc-on-accent {
  fill: var(--cv-accent-ink);
}

.pc-fill {
  fill: var(--cv-strong);
}

.pc-fill-strong {
  fill: var(--cv-ink);
}

.pc-fill-accent {
  fill: var(--cv-accent);
}

.pc-wire path {
  fill: none;
  stroke: var(--cv-line);
  stroke-width: 1.4;
}

.pc-wire path.pc-accent {
  stroke: var(--cv-accent);
}

.pc-input {
  fill: var(--cv-box-dim);
  stroke: var(--cv-accent-line);
  stroke-width: 1.3;
}

.pc-caret {
  fill: none;
  stroke: var(--cv-accent);
  stroke-width: 1.8;
  stroke-linecap: round;
}

/* focus */
.pc-key-edge {
  fill: var(--cv-box-dim);
  stroke: var(--cv-box-dim);
}

.pc-arrow {
  fill: none;
  stroke: var(--cv-accent);
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.pc-halo {
  fill: none;
  stroke: var(--cv-accent-line);
  stroke-width: 1.2;
}

.pc-ring {
  fill: none;
  stroke: var(--cv-accent);
  stroke-width: 2.4;
}

.pc-btn-ink {
  fill: var(--cv-btn);
}

.pc-btn-text {
  font-family: var(--font-sans);
  font-size: 16px;
  font-weight: 500;
  letter-spacing: -0.015em;
  fill: var(--cv-btn-ink);
}

.pc-leader {
  fill: none;
  stroke: var(--cv-accent-line);
  stroke-width: 1.2;
}

/* loop */
.pc-ring-path {
  fill: none;
  stroke: var(--cv-accent-line);
  stroke-width: 1.8;
}

.pc-core {
  fill: var(--cv-accent-soft);
  stroke: var(--cv-accent-line);
  stroke-width: 1.3;
}

/* budget */
.pc-bar-label {
  font-size: 11px;
  letter-spacing: 0.1em;
  fill: var(--cv-ink);
}

.pc-bar-label.pc-on-accent {
  fill: var(--cv-accent-ink);
}

.pc-cap {
  fill: none;
  stroke: var(--cv-accent-line);
  stroke-width: 1.3;
  stroke-dasharray: 4 4;
}

.pc-check {
  fill: none;
  stroke: var(--cv-accent);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.pc-note {
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.015em;
  fill: var(--cv-ink);
}

/* handoff */
.pc-divider {
  fill: none;
  stroke: var(--cv-line);
  stroke-width: 1.2;
}

.pc-btn-small {
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 500;
  fill: var(--cv-accent-ink);
}

.pc-wire-dashed {
  fill: none;
  stroke: var(--cv-line);
  stroke-width: 1.4;
  stroke-dasharray: 4 5;
}

.pc-arrow-muted {
  fill: none;
  stroke: var(--cv-line);
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.pc-spinner {
  fill: none;
  stroke: var(--cv-accent);
  stroke-width: 1.8;
  stroke-linecap: round;
}

.pc-icon-stroke {
  fill: none;
  stroke: var(--cv-muted);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

@media (prefers-reduced-motion: reduce) {
  .post-cover {
    transition: none;
  }
}
</style>
