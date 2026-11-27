import { createElement, useEffect, useRef, useState } from 'react'

const TABLEAU = 'https://public.tableau.com/views'
const EMBED_SCRIPT = 'https://public.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js'

type Dash = { set: 'Anime' | 'Airbnb'; view: string; title: string; poster: string; blurb: string }

const DASHES: Dash[] = [
  { set: 'Anime', view: 'Anime-Dashboard-1/Dashboard1', title: 'Popularity & ratings', poster: 'dash-anime-dashboard-1', blurb: 'Audience ratings, top-ranked titles, format performance and average score by genre.' },
  { set: 'Anime', view: 'Anime-Dashboard-2/Dashboard2', title: 'Favourites & taste', poster: 'dash-anime-dashboard-2', blurb: 'The most favourited shows, score by theme and source, members against favourites by genre.' },
  { set: 'Anime', view: 'Anime-Dashboard-3/Dashboard3', title: 'Studios & scores', poster: 'dash-anime-dashboard-3', blurb: 'Which studios pull the biggest audiences, and which ones score best.' },
  { set: 'Airbnb', view: 'AirBNB-Dashboard-1/Dashboard1', title: 'Revenue & property', poster: 'dash-airbnb-dashboard-1', blurb: 'Average price by bedrooms, a zip-code map and price over time.' },
  { set: 'Airbnb', view: 'AirBNB-Dashboard-2/Dashboard2', title: 'Pricing & listings', poster: 'dash-airbnb-dashboard-2', blurb: 'Listings by price band, price by room type, and review scores against price.' },
]

/** Loads Tableau's embedding web component once, the first time it is needed. */
function loadTableau() {
  if (document.querySelector(`script[src="${EMBED_SCRIPT}"]`)) return
  const s = document.createElement('script')
  s.type = 'module'
  s.src = EMBED_SCRIPT
  document.head.appendChild(s)
}

function LiveViz({ dash, onReady }: { dash: Dash; onReady: () => void }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.addEventListener('firstinteractive', onReady)
    return () => el.removeEventListener('firstinteractive', onReady)
  }, [onReady])
  return createElement('tableau-viz', {
    ref,
    class: 'dash__viz',
    src: `${TABLEAU}/${dash.view}`,
    toolbar: 'bottom',
    'hide-tabs': '',
    width: '100%',
  })
}

export function Dashboards() {
  const section = useRef<HTMLElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const [active, setActive] = useState(0)
  const [near, setNear] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = section.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setNear(true)
        loadTableau()
        io.disconnect()
      }
    }, { rootMargin: '600px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const select = (i: number) => {
    if (i === active) return
    setReady(false)
    setActive(i)
  }
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const next = (i + dir + DASHES.length) % DASHES.length
    select(next)
    tabs.current[next]?.focus()
  }

  const dash = DASHES[active]
  return (
    <section className="dash wrap" id="dashboards" data-zone="data" aria-labelledby="dash-title" ref={section}>
      <p className="eyebrow">06 — Data &amp; dashboards</p>
      <h2 className="display" id="dash-title">I read the numbers <em>before I build.</em></h2>
      <p className="dash__lede">Five live Tableau dashboards built from raw public datasets. Filter them, hover them, dig in.</p>

      <div className="dash__tabs" role="tablist" aria-label="Dashboards">
        {DASHES.map((d, i) => (
          <button
            key={d.view}
            ref={(b) => { tabs.current[i] = b }}
            type="button"
            role="tab"
            id={`dash-tab-${i}`}
            aria-selected={i === active}
            aria-controls="dash-panel"
            tabIndex={i === active ? 0 : -1}
            className="dash__tab"
            onClick={() => select(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="dash__tab-set" translate="no">{d.set}</span>
            {d.title}
          </button>
        ))}
      </div>

      <div className="dash__panel" id="dash-panel" role="tabpanel" aria-labelledby={`dash-tab-${active}`}>
        <div className="dash__bar">
          <p>{dash.blurb}</p>
          <a href={`${TABLEAU}/${dash.view}`} target="_blank" rel="noopener">Open on Tableau Public ↗</a>
        </div>
        <div className="dash__viewer" aria-busy={!ready}>
          {!ready && (
            <img className="dash__poster" src={`/img/${dash.poster}.webp`} alt="" aria-hidden="true" loading="lazy" decoding="async" />
          )}
          {!ready && near && <span className="dash__loading" role="status">Loading live dashboard…</span>}
          {near && <LiveViz key={dash.view} dash={dash} onReady={() => setReady(true)} />}
        </div>
      </div>
    </section>
  )
}
