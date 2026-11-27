import { Nav } from './components/Nav'
import { Hero, Proof } from './components/Hero'
import { AppShowcase } from './components/AppShowcase'
import { Olympus } from './components/Olympus'
import { AiWork } from './components/AiWork'
import { More } from './components/More'
import { Dashboards } from './components/Dashboards'
import { Contact, Experience, Skills } from './components/About'
import { READVERSE, TACTUS, TSUZUKU } from './data'
import { useThemeZones } from './hooks'

export default function App() {
  useThemeZones()
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="glow" aria-hidden="true"><span className="glow__a" /><span className="glow__b" /></div>
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main id="main">
        <Hero />
        <Proof />
        <AiWork />
        <Experience />
        <section className="intro wrap" id="apps" data-zone="base" aria-labelledby="apps-title">
          <p className="eyebrow">03 — Apps I shipped</p>
          <h2 className="display" id="apps-title">Three apps. <em>Three moods.</em><br />All on iOS and Android.</h2>
        </section>
        <AppShowcase app={TACTUS} />
        <AppShowcase app={TSUZUKU} />
        <AppShowcase app={READVERSE} />
        <Olympus />
        <Skills />
        <Dashboards />
        <More />
        <Contact />
      </main>
    </>
  )
}
