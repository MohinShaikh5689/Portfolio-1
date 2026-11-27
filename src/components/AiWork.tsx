import { VOICE_FLOW } from '../data'

export function AiWork() {
  return (
    <section className="ai wrap" id="ai" data-zone="ai" aria-labelledby="ai-title">
      <p className="eyebrow">01 — Now · AttoWorks AI Solutions</p>
      <h2 className="display" id="ai-title">
        AI that <em>answers the phone</em><br />and <em>reads the paperwork.</em>
      </h2>

      <article className="pipe">
        <div className="pipe__meta">
          <h3>Real-time voice agent</h3>
          <p>
            Customers call, and the agent books, cancels and reschedules appointments through tool calls.
            Streaming end to end, with smart turn detection so it doesn’t talk over people, and it follows callers
            who switch between English and Hindi mid-sentence.
          </p>
          <ul className="tags">
            {['Pipecat', 'LangChain', 'OpenAI SDK', 'Silero VAD', 'Smart Turn v3.2', 'Soniox', 'ElevenLabs'].map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
        <ol className="flow" aria-label="Voice agent pipeline, in order">
          {VOICE_FLOW.map((n, i) => (
            <li key={n.title} className={`flow__node${n.brain ? ' flow__node--brain' : ''}`} style={{ '--i': i } as React.CSSProperties}>
              <span className="flow__step">{String(i + 1).padStart(2, '0')}</span>
              <b>{n.title}</b>
              <small>{n.note}</small>
            </li>
          ))}
        </ol>
        <div className="trial">
          <p className="trial__k">In testing · Sep – Nov 2026</p>
          <dl className="trial__stats">
            <div><dt>Calls handled end to end</dt><dd>223</dd></div>
            <div><dt>Tool calls made</dt><dd>1,497</dd></div>
            <div><dt>Bookings completed by voice</dt><dd>106</dd></div>
            <div><dt>Cancellations completed</dt><dd>84</dd></div>
          </dl>
          <p className="trial__guard">
            <b>Check before write.</b> Nothing is booked, cancelled or hung up until every id is resolved to the real
            record and confirmed with the caller. That check held 133 writes for confirmation during testing.
          </p>
        </div>
      </article>

      <article className="pipe pipe--idp">
        <div className="pipe__meta">
          <h3>Intelligent document processing</h3>
          <p>
            Physical documents in, structured data out, with the original layout preserved. It pulls from
            Drive folders and Gmail attachments, then writes to Sheets and raises purchase orders and invoices in Tally.
          </p>
          <p className="big-stat"><span>16,000+</span> scans a month</p>
        </div>
        <div className="idp">
          <div className="idp__col">
            <span className="idp__label">In</span>
            <div className="chip">Google Drive folders</div>
            <div className="chip">Gmail attachments</div>
          </div>
          <div className="idp__arrow" aria-hidden="true" />
          <div className="idp__core"><b>AI extraction</b><small>layout preserved</small></div>
          <div className="idp__arrow" aria-hidden="true" />
          <div className="idp__col">
            <span className="idp__label">Out</span>
            <div className="chip">Google Sheets</div>
            <div className="chip">Tally POs &amp; invoices</div>
          </div>
        </div>
      </article>
    </section>
  )
}
