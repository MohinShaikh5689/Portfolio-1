import { useEffect, useRef, useState } from 'react'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Watches every [data-zone] section and sets <body data-theme> to the one in the middle of the viewport. */
export function useThemeZones() {
  useEffect(() => {
    const zones = Array.from(document.querySelectorAll<HTMLElement>('[data-zone]'))
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          document.body.dataset.theme = (e.target as HTMLElement).dataset.zone
          if (meta) meta.content = THEME_BG[document.body.dataset.theme ?? 'base'] ?? THEME_BG.base
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    zones.forEach((z) => io.observe(z))
    return () => io.disconnect()
  }, [])
}

const THEME_BG: Record<string, string> = {
  base: '#0b0b0c', tactus: '#17060d', tsuzuku: '#0b0a1d', readverse: '#06101f', olympus: '#130906', data: '#071012', ai: '#090c0a',
}

const fmt = new Intl.NumberFormat('en-US')
export const formatNumber = (n: number) => fmt.format(n)

/** Counts from 0 to `to` once the element is visible. */
export function useCountUp(to: number, duration = 1400) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(prefersReducedMotion() ? to : 0)
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / duration)
        setValue(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to, duration])
  return { ref, value }
}
