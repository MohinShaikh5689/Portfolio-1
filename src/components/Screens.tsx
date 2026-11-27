import { useEffect, useRef, useState } from 'react'
import type { AppProject } from '../data'
import { prefersReducedMotion } from '../hooks'

function useMedia(query: string) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

const pad = (n: number) => String(n).padStart(2, '0')

/** Desktop: feature list on the left, one pinned phone on the right that follows the list. */
function Pinned({ app, w, h }: { app: AppProject; w: number; h: number }) {
  const [active, setActive] = useState(0)
  const items = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i))
        }
      },
      { rootMargin: '-48% 0px -48% 0px' },
    )
    items.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const go = (i: number) =>
    items.current[i]?.scrollIntoView({ block: 'center', behavior: prefersReducedMotion() ? 'auto' : 'smooth' })

  const total = app.shots.length
  return (
    <div className="pin wrap">
      <ol className="pin__list" style={{ '--p': (active + 1) / total } as React.CSSProperties}>
        {app.shots.map((s, i) => (
          <li key={s.src} ref={(el) => { items.current[i] = el }} data-i={i} className={i === active ? 'is-active' : undefined}>
            <button type="button" className="pin__item" onClick={() => go(i)} aria-current={i === active ? 'step' : undefined}>
              <span className="pin__n">{pad(i + 1)}</span>
              <span className="pin__text">
                <span className="pin__title">{s.title}</span>
                <span className="pin__cap">{s.caption}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div className="pin__stage">
        <div className="pin__sticky">
          <div className="stack">
            {app.shots.map((s, i) => {
              const o = Math.max(-2, Math.min(2, i - active))
              return (
                <div className="stack__item" data-o={o} key={s.src} aria-hidden={o === 0 ? undefined : true}>
                  {Math.abs(o) === 1 && (
                    <button type="button" className="stack__hit" tabIndex={-1} onClick={() => go(i)} aria-label={`Show ${s.title}`} />
                  )}
                  <div className="phone">
                    <img
                      src={s.src}
                      alt={o === 0 ? s.alt : ''}
                      width={w}
                      height={h}
                      loading={Math.abs(i - active) <= 2 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </div>
                </div>
              )
            })}
          </div>
          <p className="pin__count" aria-live="polite"><b>{pad(active + 1)}</b> / {pad(total)} · {app.shots[active].title}</p>
        </div>
      </div>
    </div>
  )
}

/** Phone: a snap gallery with the next screen peeking in, dots and a counter. */
function Swipe({ app, w, h }: { app: AppProject; w: number; h: number }) {
  const [active, setActive] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const root = track.current
    if (!root) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i))
        }
      },
      { root, threshold: 0.6 },
    )
    cards.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const go = (i: number) => {
    const el = cards.current[i]
    const root = track.current
    if (!el || !root) return
    const gutter = parseFloat(getComputedStyle(root).paddingLeft) || 0
    const delta = el.getBoundingClientRect().left - root.getBoundingClientRect().left - gutter
    root.scrollBy({ left: delta, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }

  const s = app.shots[active]
  return (
    <div className="swipe">
      <div className="swipe__track" ref={track} tabIndex={0} role="region" aria-label={`${app.name} screens, swipe sideways`}>
        {app.shots.map((shot, i) => (
          <figure className="swipe__card" key={shot.src} data-i={i} ref={(el) => { cards.current[i] = el }}>
            <div className="phone">
              <img src={shot.src} alt={shot.alt} width={w} height={h} loading={i < 2 ? 'eager' : 'lazy'} decoding="async" />
            </div>
          </figure>
        ))}
      </div>
      <div className="swipe__meta wrap">
        <p className="swipe__text" aria-live="polite">
          <span className="pin__n">{pad(active + 1)} / {pad(app.shots.length)}</span>
          <b>{s.title}</b> {s.caption}
        </p>
        <div className="swipe__dots">
          {app.shots.map((shot, i) => (
            <button
              key={shot.src}
              type="button"
              className={i === active ? 'is-active' : undefined}
              aria-label={`Show screen ${i + 1}: ${shot.title}`}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export function Screens({ app }: { app: AppProject }) {
  const wide = useMedia('(min-width: 901px)')
  const [w, h] = app.aspect.split('/').map((n) => Number(n.trim()))
  return (
    <div className="screens" style={{ '--ar': app.aspect } as React.CSSProperties}>
      {wide ? <Pinned app={app} w={w} h={h} /> : <Swipe app={app} w={w} h={h} />}
    </div>
  )
}
