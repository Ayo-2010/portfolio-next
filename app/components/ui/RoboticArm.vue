<script setup lang="ts">
const shoulder = ref<SVGGElement | null>(null)
const elbow = ref<SVGGElement | null>(null)
const rig = ref<SVGGElement | null>(null)

let frame = 0
let current = { s: 0, e: 0, x: 0, y: 0 }
let target = { s: 0, e: 0, x: 0, y: 0 }

function onPointerMove(event: PointerEvent) {
  const nx = (event.clientX / window.innerWidth - 0.5) * 2
  const ny = (event.clientY / window.innerHeight - 0.5) * 2
  target = {
    s: nx * 9,
    e: Math.max(-26, Math.min(26, nx * -15 + ny * 7)),
    x: nx * 4,
    y: ny * 3
  }
}

function loop() {
  current = {
    s: current.s + (target.s - current.s) * 0.075,
    e: current.e + (target.e - current.e) * 0.075,
    x: current.x + (target.x - current.x) * 0.075,
    y: current.y + (target.y - current.y) * 0.075
  }
  shoulder.value?.setAttribute('transform', `rotate(${current.s.toFixed(2)} 160 196)`)
  elbow.value?.setAttribute('transform', `rotate(${current.e.toFixed(2)} 160 116)`)
  rig.value?.setAttribute('transform', `translate(${current.x.toFixed(2)} ${current.y.toFixed(2)})`)
  frame = requestAnimationFrame(loop)
}

onMounted(() => {
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!fine || reduced) return

  window.addEventListener('pointermove', onPointerMove, { passive: true })
  frame = requestAnimationFrame(loop)
})

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onPointerMove)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <div class="arm-wrap" aria-hidden="true">
    <svg class="arm" viewBox="0 0 300 300" fill="none" role="presentation">
      <!-- floor -->
      <ellipse cx="160" cy="272" rx="72" ry="9" class="floor" />

      <!-- pedestal -->
      <path d="M126 250h68l-7 16h-54l-7-16Z" class="pedestal" />
      <rect x="118" y="242" width="84" height="9" rx="4.5" class="base-plate" />
      <path d="M136 273h48" class="shadow-line" />

      <!-- measurement marks -->
      <path d="M232 70v168" class="measure" stroke-dasharray="2 6" />
      <path d="M228 70h8M228 154h8M228 238h8" class="measure" />
      <path d="M242 60v26" class="measure" />
      <circle cx="242" cy="52" r="2" class="node" />

      <g ref="rig">
        <g ref="shoulder">
          <!-- upper arm -->
          <rect x="150" y="104" width="20" height="96" rx="10" class="segment" />
          <rect x="156" y="120" width="8" height="62" rx="4" class="segment-core" />
          <circle cx="160" cy="196" r="14" class="joint" />
          <circle cx="160" cy="196" r="4.5" class="joint-pin" />

          <g ref="elbow">
            <!-- forearm -->
            <rect x="152" y="62" width="16" height="58" rx="8" class="segment" />
            <circle cx="160" cy="116" r="11.5" class="joint" />
            <circle cx="160" cy="116" r="3.5" class="joint-pin" />

            <!-- gripper -->
            <path d="M160 62v-9" class="stem" />
            <path d="M155 54c-6 0-10-6-10-12" class="finger" />
            <path d="M165 54c6 0 10-6 10-12" class="finger" />
            <path d="M145 42l-2 5M175 42l2 5" class="finger-tip" />
            <circle cx="160" cy="60" r="3" class="node" />
          </g>
        </g>
      </g>

      <!-- base coordinates -->
      <path d="M118 242h-24" class="measure" />
      <path d="M118 242v-6" class="measure" />
    </svg>
  </div>
</template>

<style scoped>
.arm-wrap {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.arm {
  width: min(100%, 340px);
  height: auto;
  overflow: visible;
}

.floor {
  fill: var(--arm-floor, var(--line));
  opacity: 0.6;
}

.pedestal {
  fill: var(--arm-base, var(--surface-2));
  stroke: var(--arm-base-stroke, var(--line-strong));
  stroke-width: 1.2;
}

.base-plate {
  fill: var(--arm-plate, var(--surface));
  stroke: var(--arm-base-stroke, var(--line-strong));
  stroke-width: 1.2;
}

.shadow-line {
  stroke: var(--arm-base-stroke, var(--line-strong));
  stroke-width: 1.2;
  stroke-linecap: round;
}

.measure {
  stroke: var(--arm-measure, var(--line-strong));
  stroke-width: 1;
}

.node {
  fill: var(--arm-node, var(--accent));
}

.segment {
  fill: var(--arm-segment, var(--surface));
  stroke: var(--arm-stroke, var(--ink-soft));
  stroke-width: 1.4;
}

.segment-core {
  fill: var(--arm-core, var(--accent-soft));
  stroke: var(--arm-core-line, var(--accent-line));
  stroke-width: 1;
}

.joint {
  fill: var(--arm-segment, var(--surface));
  stroke: var(--arm-stroke, var(--ink-soft));
  stroke-width: 1.4;
}

.joint-pin {
  fill: var(--arm-pin, var(--accent));
}

.stem,
.finger {
  stroke: var(--arm-stroke, var(--ink-soft));
  stroke-width: 2;
  stroke-linecap: round;
}

.finger-tip {
  stroke: var(--arm-node, var(--accent));
  stroke-width: 1.6;
  stroke-linecap: round;
}
</style>
