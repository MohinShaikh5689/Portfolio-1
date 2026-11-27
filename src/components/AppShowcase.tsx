import type { AppProject } from '../data'
import { Screens } from './Screens'

function Notification() {
  return (
    <div className="notif" role="img" aria-label="Example push notification: episode 3 of Tokyo Revengers just aired">
      <div className="notif__icon" aria-hidden="true">続</div>
      <div className="notif__body" aria-hidden="true">
        <p className="notif__app">TSUZUKU <span>now</span></p>
        <p className="notif__title">Episode 3 just aired</p>
        <p className="notif__text">Tokyo Revengers: War of the Three Titans Arc. Tap to log it.</p>
      </div>
    </div>
  )
}

export function AppShowcase({ app }: { app: AppProject }) {
  return (
    <section className={`app app--${app.id}`} id={app.id} data-zone={app.id} aria-labelledby={`${app.id}-title`}>
      <div className="app__head wrap">
        <div>
          <p className="app__kicker">{app.kicker}</p>
          <h2 className="app__title" id={`${app.id}-title`} translate="no">
            {app.name}
            {app.jp && <span className="app__jp" lang="ja">{app.jp}</span>}
          </h2>
          <p className="app__pitch">{app.pitch}</p>
        </div>
        <div className="app__side">
          {app.id === 'tsuzuku' && <Notification />}
          <dl className="facts">
            {app.facts.map((f) => (
              <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
            ))}
          </dl>
        </div>
      </div>
      <Screens app={app} />
      <div className="app__foot wrap">
        <ul className="stackline" aria-label={`${app.name} tech stack`}>
          {app.stack.map((s) => <li key={s} translate="no">{s}</li>)}
        </ul>
        {app.links && (
          <div className="card__links">
            {app.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener" aria-label={`${app.name}: ${l.label}`}>
                {l.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
