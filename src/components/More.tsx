import { GITHUB } from '../data'

const gh = (repo: string) => `${GITHUB}/${repo}`

type Link = { label: string; href: string }
type Build = {
  name: string
  text: string
  tags: string[]
  links: Link[]
  wide?: boolean
  wip?: boolean
  media: React.ReactNode
}

/* Small HTML previews of UIs that live behind a login or on a phone. */
function AgentMock() {
  return (
    <div className="mock mock--agent" aria-hidden="true">
      <div className="mock__chip">On device · llama.cpp · no server</div>
      <div className="bubble bubble--me">Move my 3pm to 4pm</div>
      <div className="approve">
        <p className="approve__k">Update event</p>
        <p className="approve__t">Design review</p>
        <p className="approve__d"><s>3:00 – 3:30 pm</s> → <b>4:00 – 4:30 pm</b></p>
        <div className="approve__row">
          <span className="approve__btn">Edit</span>
          <span className="approve__btn approve__btn--go">Update event</span>
          <span className="approve__btn">Cancel</span>
        </div>
      </div>
      <div className="graph">
        {['router', 'calendar', 'propose', 'approve', 'execute'].map((n, i) => (
          <span key={n} className={i === 3 ? 'graph__n graph__n--on' : 'graph__n'}>{n}</span>
        ))}
      </div>
    </div>
  )
}

function AegisMock() {
  return (
    <div className="mock mock--aegis" aria-hidden="true">
      <div className="ticket">
        <p className="ticket__k">Ticket · Billing</p>
        <p className="ticket__t">Refund hasn’t reached my account</p>
        <p className="ticket__b">I cancelled last week and was told 3–5 days…</p>
      </div>
      <div className="copilot">
        <p className="copilot__k">AI copilot · Gemini</p>
        <div className="copilot__tags"><span>Priority: high</span><span>Sentiment: frustrated</span><span>Category: refunds</span></div>
        <p className="copilot__s">Suggested reply ready · assign to Billing team</p>
      </div>
    </div>
  )
}

function AdminMock() {
  return (
    <div className="mock" aria-hidden="true">
      <div className="feed">
        <div className="feed__row"><span className="pill pill--auto">auto</span><span>Electricity bill · ₹2,140 · due 12 Dec</span></div>
        <div className="feed__row"><span className="pill pill--auto">auto</span><span>Dentist · Tue 4:30&nbsp;pm → calendar</span></div>
        <div className="feed__row"><span className="pill pill--ask">needs you</span><span>Reply to landlord about rent</span></div>
        <div className="feed__row"><span className="pill pill--flag">flagged</span><span>Receipt total unclear</span></div>
      </div>
    </div>
  )
}

function EnterpriseMock() {
  return (
    <div className="mock mock--arch" aria-hidden="true">
      {[['React 19', 'Dashboard · Chart.js'], ['NestJS API', 'JWT auth · REST'], ['Prisma', 'Typed queries'], ['Database', 'Employees · tasks']].map(([t, s], i) => (
        <div className="arch__row" key={t}>
          <div className="arch__box"><b>{t}</b><small>{s}</small></div>
          {i < 3 && <span className="arch__line" />}
        </div>
      ))}
    </div>
  )
}

const BUILDS: Build[] = [
  {
    name: 'Mobile Agent',
    text: 'A personal agent built to run entirely on the phone. A LangGraph graph with a router, specialists and a planner answers across Gmail, Drive and Calendar using a local llama.cpp model. It drafts emails and moves events only after you approve a card, and checkpoints every step to on-device SQLite.',
    tags: ['React Native', 'Expo', 'LangGraph.js', 'llama.rn', 'SQLite', 'Google APIs'],
    links: [{ label: 'Code', href: gh('Mobile-Agent') }],
    wide: true,
    wip: true,
    media: <AgentMock />,
  },
  {
    name: 'Aegis Support Hub',
    text: 'A support-ticket command centre. Gemini reads each ticket and returns structured triage, an AI copilot panel suggests the reply, and teams are provisioned behind Supabase auth.',
    tags: ['React 19', 'Fastify', 'Prisma', 'Supabase Auth', 'Gemini'],
    links: [
      { label: 'Frontend', href: gh('ticket-frontend') },
      { label: 'API', href: gh('ticket-backend') },
    ],
    media: <AegisMock />,
  },
  {
    name: 'Spend Sensei',
    text: 'A personal finance app: log income and expenses, see where the money goes in charts, set budgets and ask an AI assistant about your spending.',
    tags: ['React', 'TypeScript', 'Node.js', 'AI assistant'],
    links: [
      { label: 'Frontend', href: gh('Spend_sensei_frontend') },
      { label: 'API', href: gh('spend_sensei_backend') },
    ],
    media: <img src="/img/spend-sensei.webp" alt="Spend Sensei landing page: Master your finances with Spend Sensei" width={1600} height={1000} loading="lazy" decoding="async" />,
  },
  {
    name: 'Nexus Game Launcher',
    text: 'A native desktop launcher with achievement tracking, a controller-friendly Big Picture mode and cloud backup.',
    tags: ['Tauri', 'React', 'Supabase'],
    links: [{ label: 'Landing page', href: gh('nexus_launcher_landing_page') }],
    wide: true,
    media: <img src="/img/nexus-library.webp" alt="Nexus game launcher library with a game preview and achievement progress" width={1600} height={900} loading="lazy" decoding="async" />,
  },
  {
    name: 'Personal Admin Agent',
    text: 'Reads email and messages and files bills and receipts into a ledger. Low-risk actions run on their own; replies wait for my approval.',
    tags: ['Python', 'FastAPI', 'LangGraph', 'OpenAI SDK'],
    links: [],
    wip: true,
    media: <AdminMock />,
  },
  {
    name: 'Enterprise Management System',
    text: 'Employee and task management with an admin dashboard, JWT auth and a typed REST API.',
    tags: ['React 19', 'NestJS', 'Prisma', 'Tailwind CSS'],
    links: [{ label: 'Code', href: gh('enterprise-management-system') }],
    media: <EnterpriseMock />,
  },
]

export function More() {
  return (
    <section className="more wrap" id="more" data-zone="base" aria-labelledby="more-title">
      <p className="eyebrow">07 — On GitHub</p>
      <div className="more__head">
        <h2 className="display" id="more-title">More builds, <em>all public.</em></h2>
        <a className="btn btn--ghost" href={GITHUB} target="_blank" rel="noopener">46 public repos on GitHub ↗</a>
      </div>

      <div className="cards">
        {BUILDS.map((b) => (
          <article className={`card${b.wide ? ' card--wide' : ''}`} key={b.name}>
            <div className="card__media">{b.media}</div>
            <div className="card__body">
              <div className="card__title">
                <h3>{b.name}</h3>
                {b.wip && <span className="wip">In development</span>}
              </div>
              <p>{b.text}</p>
              <ul className="tags">{b.tags.map((t) => <li key={t} translate="no">{t}</li>)}</ul>
              {b.links.length > 0 && (
                <div className="card__links">
                  {b.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener" aria-label={`${b.name}: ${l.label}`}>
                      {l.label} <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
