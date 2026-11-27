import { GOW3_REPO } from '../data'

const LAYERS = [
  { n: 'CPU', title: 'FEXCore JIT', text: 'x86-64 → ARM64 on device, with an in-app JIT pairing helper.' },
  { n: 'GPU', title: 'shadPS4 video core', text: 'GCN shader recompiler, Vulkan on Metal through MoltenVK.' },
  { n: 'OS', title: 'Custom PS4 runtime', text: 'Kernel, memory, files, threads and saves, written for this game.' },
  { n: 'I/O', title: 'Audio, video, input', text: 'CoreAudio via SDL3, FFmpeg cutscenes, DualSense, Xbox and touch.' },
]

const STATS = [
  { v: '60', l: 'FPS in menus' },
  { v: '28–30', l: 'FPS in gameplay' },
  { v: '8 GB', l: 'iPhone, via file-backed guest memory' },
  { v: '0', l: 'Macs needed to build it' },
]

export function Olympus() {
  return (
    <section className="olympus" id="olympus" data-zone="olympus" aria-labelledby="olympus-title">
      <div className="wrap">
        <p className="eyebrow">04 — The hard one · Project Olympus</p>
        <h2 className="olympus__title" id="olympus-title">
          God of War <span className="roman">III</span><br /><em>on an iPhone.</em>
        </h2>
        <p className="olympus__pitch">
          A native iOS port of the PS4 game. Not an emulator: the game’s own x86-64 code is translated to ARM64
          at runtime, a custom runtime stands in for the PS4 system libraries, and the renderer runs Vulkan on
          top of Metal. No jailbreak, sideloaded, and built entirely in the cloud.
        </p>
      </div>

      <div className="olympus__shot wrap">
        <div className="landscape">
          <img src="/img/gow3-gameplay.webp" alt="God of War III running on an iPhone 17 with on-screen PlayStation controls and a 30 FPS overlay" width={1800} height={828} loading="lazy" decoding="async" />
        </div>
      </div>

      <div className="wrap">
        <ol className="layers" aria-label="How the port works">
          {LAYERS.map((l, i) => (
            <li className="layer" key={l.n} style={{ '--i': i } as React.CSSProperties}>
              <span className="layer__n">{l.n}</span>
              <b>{l.title}</b>
              <p>{l.text}</p>
            </li>
          ))}
        </ol>

        <div className="olympus__stats">
          {STATS.map((s) => (
            <div key={s.l}><span>{s.v}</span>{s.l}</div>
          ))}
        </div>

        <div className="olympus__links">
          <a className="btn btn--solid" href={GOW3_REPO} target="_blank" rel="noopener">Source on GitHub ↗</a>
          <a className="btn btn--ghost" href={`${GOW3_REPO}/blob/main/docs/media/gameplay.mp4`} target="_blank" rel="noopener">Watch gameplay ↗</a>
        </div>
        <ul className="stackline" aria-label="Olympus tech stack">
          {['C++', 'FEXCore', 'shadPS4', 'MoltenVK', 'Vulkan', 'Metal', 'SDL3', 'FFmpeg', 'Expo shell', 'GitHub Actions'].map((s) => <li key={s}>{s}</li>)}
        </ul>
      </div>
    </section>
  )
}
