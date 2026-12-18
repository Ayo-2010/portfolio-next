import type { Directive } from 'vue'

interface RevealOptions {
  delay?: number
  stagger?: number
  y?: number
  duration?: number
}

/**
 * v-reveal — scroll-triggered fade/slide reveal.
 *
 * SSR renders a `data-reveal` attribute so the element is hidden before
 * hydration; once the animation completes the attribute is removed.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const directive: Directive<HTMLElement, RevealOptions | undefined> = {
    getSSRProps() {
      return { 'data-reveal': '' }
    },

    async mounted(el, binding) {
      if (!import.meta.client) return

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        el.removeAttribute('data-reveal')
        return
      }

      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      const { delay = 0, stagger = 0, y = 20, duration = 0.85 } = binding.value ?? {}
      const targets = stagger > 0 ? Array.from(el.children) : el

      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          stagger,
          ease: 'power3.out',
          overwrite: true,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true
          },
          onComplete: () => {
            el.removeAttribute('data-reveal')
            gsap.set(el, { clearProps: 'transform,opacity,will-change' })
          }
        }
      )
    }
  }

  nuxtApp.vueApp.directive('reveal', directive)
})
