/**
 * Tracks which section is currently in the middle of the viewport,
 * so the header can show an accurate active state.
 */
export function useActiveSection(ids: string[]) {
  const active = ref(ids[0] ?? '')

  onMounted(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!sections.length) return

    const visible = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }

        let best = active.value
        let bestRatio = 0
        for (const [id, ratio] of visible) {
          if (ratio > bestRatio) {
            best = id
            bestRatio = ratio
          }
        }

        if (bestRatio > 0) active.value = best
      },
      {
        rootMargin: '-40% 0px -45% 0px',
        threshold: [0, 0.15, 0.4, 0.75, 1]
      }
    )

    sections.forEach((section) => observer.observe(section))

    function syncFromHash() {
      const hash = window.location.hash.replace('#', '')
      if (ids.includes(hash)) active.value = hash
    }

    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)

    onBeforeUnmount(() => {
      observer.disconnect()
      window.removeEventListener('hashchange', syncFromHash)
    })
  })

  return active
}
