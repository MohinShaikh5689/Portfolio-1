import { EMAIL, RESUME } from '../data'
import { formatNumber, useCountUp } from '../hooks'

export function Hero() {
  return (
    <section className="hero wrap" id="top" data-zone="base" data-enter>
      <div className="hero__copy">
        <p className="eyebrow"><span className="dot" /> Full-Stack AI Engineer at AttoWorks · Mumbai</p>
        <h1 className="hero__name">
          <span className="hero__line"><span>Mohin</span></span>
          <span className="hero__line hero__line--indent"><span>Shaikh</span></span>
        </h1>
        <p className="hero__lede">
          I build voice agents that pick up the phone and work on document AI that reads{' '}
          <strong>16,000+&nbsp;scans a month</strong>. After hours I ship my own apps for iOS and Android,
          and once put God of War III on an iPhone.
        </p>
        <div className="hero__ctas">
          <a className="btn btn--solid" href={`mailto:${EMAIL}`}>Email me</a>
          <a className="btn btn--ghost" href={RESUME} target="_blank" rel="noopener">Download resume (PDF)</a>
        </div>
      </div>

      <div className="hero__stage" aria-hidden="true">
        <figure className="phone hero__phone hero__phone--l">
          <img src="/img/tsuzuku-home.webp" alt="" width={588} height={1280} fetchPriority="high" />
        </figure>
        <figure className="phone hero__phone hero__phone--r">
          <img src="/img/readverse-book.webp" alt="" width={600} height={1255} />
        </figure>
        <figure className="phone hero__phone hero__phone--c">
          <img src="/img/tactus-player.webp" alt="" width={588} height={1280} fetchPriority="high" />
        </figure>
      </div>
    </section>
  )
}

export function Proof() {
  const scans = useCountUp(16000)
  return (
    <section className="proof wrap" aria-label="Highlights" data-zone="base">
      <div className="proof__item">
        <span className="proof__num" ref={scans.ref}>{formatNumber(scans.value)}+</span>
        <span className="proof__label">documents a month through the IDP pipeline I work on</span>
      </div>
      <div className="proof__item">
        <span className="proof__num">3</span>
        <span className="proof__label">apps of my own on iOS and Android</span>
      </div>
      <div className="proof__item">
        <span className="proof__num">30<small>fps</small></span>
        <span className="proof__label">God of War III running natively on an iPhone 17</span>
      </div>
      <div className="proof__item">
        <span className="proof__num">8.77</span>
        <span className="proof__label">CGPA, BSc IT, Somaiya Vidyavihar</span>
      </div>
    </section>
  )
}
