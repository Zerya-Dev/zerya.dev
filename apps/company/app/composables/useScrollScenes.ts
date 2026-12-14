// Writes scroll progress to CSS variables, so scrolling never re-renders:
// `--s` on <html>: page progress, 0 → 1.
// `--p` on each `[data-scene]`: 0 when its top reaches the viewport top, 1 when its bottom reaches the viewport bottom.
// `--v` on each `[data-scene]`: viewport heights scrolled into it.
export function useScrollScenes() {
  let frame = 0
  let scenes: HTMLElement[] = []

  function update() {
    frame = 0
    const root = document.documentElement
    // eslint-disable-next-line @nustack/vueuse/prefer-usewindow-size -- read synchronously in the same frame as the rects
    const vh = window.innerHeight
    root.style.setProperty('--s', Math.min(Math.max(window.scrollY / Math.max(root.scrollHeight - vh, 1), 0), 1).toFixed(4))
    for (const el of scenes) {
      const rect = el.getBoundingClientRect()
      const p = -rect.top / Math.max(rect.height - vh, 1)
      el.style.setProperty('--p', Math.min(Math.max(p, 0), 1).toFixed(4))
      el.style.setProperty('--v', Math.max(-rect.top / vh, 0).toFixed(4))
    }
  }

  function request() {
    if (!frame)
      frame = requestAnimationFrame(update)
  }

  onMounted(() => {
    scenes = [...document.querySelectorAll<HTMLElement>('[data-scene]')]
    update()
  })
  useEventListener('scroll', request, { passive: true })
  useEventListener('resize', request, { passive: true })
  onBeforeUnmount(() => cancelAnimationFrame(frame))
}
