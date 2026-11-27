import {
  siAndroid, siElevenlabs, siExpo, siExpress, siFastapi, siFastify, siFlask, siGit, siGithub, siGithubactions,
  siGmail, siGoogledrive, siGooglesheets, siIos, siJavascript, siJsonwebtokens, siLangchain, siLanggraph,
  siMongodb, siMui, siMysql, siNextdotjs, siNodedotjs, siPostgresql, siPrisma, siPython, siReact, siRender,
  siSqlite, siSupabase, siTauri, siTypescript, siVercel, siVulkan, siCplusplus, siNestjs, siGooglegemini,
  siTailwindcss, siVite,
} from 'simple-icons'
import type { SimpleIcon } from 'simple-icons'

export const EMAIL = 'mohin.shaikh5689@gmail.com'
export const GITHUB = 'https://github.com/MohinShaikh5689'
export const LINKEDIN = 'https://www.linkedin.com/in/mohin-shaikh-2560133b6'
export const RESUME = '/Mohin_Shaikh_Resume.pdf'
export const GOW3_REPO = 'https://github.com/MohinShaikh5689/god-of-war-3-ios'

export type Shot = { src: string; alt: string; title: string; caption: string }

export type AppProject = {
  id: 'tactus' | 'tsuzuku' | 'readverse'
  name: string
  jp?: string
  kicker: string
  pitch: string
  facts: { label: string; value: string }[]
  shots: Shot[]
  stack: string[]
  /** width / height of the screenshots */
  aspect: string
  links?: { label: string; href: string }[]
}

export const TACTUS: AppProject = {
  id: 'tactus',
  name: 'Tactus',
  kicker: 'Music streaming · iOS + Android',
  pitch:
    'A music player that feels native on both platforms: liquid-glass surfaces, synced karaoke lyrics with live translation, and your whole library available offline.',
  facts: [
    { label: 'Streaming', value: 'InnerTube' },
    { label: 'Auth & playlists', value: 'Supabase' },
    { label: 'Offline', value: 'Downloads to device' },
    { label: 'UI', value: 'Material + liquid glass' },
  ],
  aspect: '588 / 1280',
  shots: [
    { src: '/img/tactus-player.webp', alt: 'Tactus now playing screen with blurred album art and liquid-glass controls', title: 'Now playing', caption: 'Album art bleeds into a liquid-glass player.' },
    { src: '/img/tactus-lyrics.webp', alt: 'Tactus synced Japanese lyrics with an English translation under each line', title: 'Karaoke + translation', caption: 'Synced lyrics, original and English, line by line.' },
    { src: '/img/tactus-home.webp', alt: 'Tactus home with playlists, recently played and downloaded albums', title: 'Offline first', caption: 'Downloaded albums sit right on the home screen.' },
    { src: '/img/tactus-onboarding.webp', alt: 'Tactus onboarding where you pick artists you like', title: 'Your taste, day one', caption: 'Pick artists and the home page builds itself.' },
    { src: '/img/tactus-menu.webp', alt: 'Tactus track menu with autoplay, shuffle, sleep timer, karaoke and share as card', title: 'The little things', caption: 'Sleep timer, haptics, share a track as a card.' },
    { src: '/img/tactus-artist.webp', alt: 'Tactus artist page with latest release and top songs', title: 'Artist pages', caption: 'Latest release, top songs, one tap to shuffle.' },
    { src: '/img/tactus-explore.webp', alt: 'Tactus explore tab with new albums and mood playlists', title: 'Explore', caption: 'New releases, moods and moments.' },
    { src: '/img/tactus-library.webp', alt: 'Tactus library listing playlists', title: 'Playlists', caption: 'Synced to your account through Supabase.' },
  ],
  stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'InnerTube', 'Material UI', 'Liquid Glass'],
}

export const TSUZUKU: AppProject = {
  id: 'tsuzuku',
  name: 'Tsuzuku',
  jp: '続く',
  kicker: 'Anime, manga & manhwa tracker · iOS + Android',
  pitch:
    'Track every episode and chapter in one place. Tsuzuku pings you the moment a new episode airs or a new chapter drops, so you never have to check.',
  facts: [
    { label: 'Data', value: 'Jikan + more APIs' },
    { label: 'Alerts', value: 'Expo Notifications' },
    { label: 'Tracks', value: 'Anime · manga · manhwa' },
    { label: 'Auth & sync', value: 'Supabase' },
  ],
  aspect: '588 / 1280',
  shots: [
    { src: '/img/tsuzuku-home.webp', alt: 'Tsuzuku home with a featured anime and a Log Episode button', title: 'One-tap logging', caption: 'Continue watching, log the next episode.' },
    { src: '/img/tsuzuku-top10.webp', alt: 'Tsuzuku Top 10 Today and recommendations based on a liked anime', title: 'Top 10 today', caption: 'Plus picks based on what you loved.' },
    { src: '/img/tsuzuku-reading.webp', alt: 'Tsuzuku manga mode with a Log Chapter button', title: 'Manga mode', caption: 'The whole app re-themes for reading.' },
    { src: '/img/tsuzuku-library.webp', alt: 'Tsuzuku library with stats and watching, wishlist and watched filters', title: 'Library', caption: 'Watching, wishlist, watched, dropped.' },
    { src: '/img/tsuzuku-profile.webp', alt: 'Tsuzuku profile stats: 4,892 episodes watched, 1,957 hours of anime, 301 chapters read, 143 titles finished', title: 'Your stats', caption: '4,892 episodes. 1,957 hours. No judgement.' },
    { src: '/img/tsuzuku-detail.webp', alt: 'Tsuzuku manhwa detail page with chapter list', title: 'Every chapter', caption: '201 of 201 read, tracked one by one.' },
    { src: '/img/tsuzuku-episodes.webp', alt: 'Tsuzuku anime detail with episode tracker, list status and rating', title: 'Caught up?', caption: 'Knows when the next episode lands.' },
    { src: '/img/tsuzuku-search.webp', alt: 'Tsuzuku search results across manga', title: 'Search', caption: 'Anime, manga and manhwa in one box.' },
  ],
  stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'Jikan API', 'Expo Notifications', 'Material UI', 'Liquid Glass'],
}

export const READVERSE: AppProject = {
  id: 'readverse',
  name: 'ReadVerse',
  kicker: 'Books, manga & manhwa · iOS + Android',
  pitch:
    'A multilingual reading platform: book summaries split into parts, a manga and manhwa reader, author translations, bookmarks and progress that follows you between devices.',
  facts: [
    { label: 'API', value: 'Fastify + TypeScript' },
    { label: 'Database', value: 'PostgreSQL + Prisma' },
    { label: 'Auth', value: 'Supabase OAuth' },
    { label: 'Extras', value: 'Translations · admin panel' },
  ],
  aspect: '765 / 1600',
  shots: [
    { src: '/img/readverse-home.webp', alt: 'ReadVerse home with recently visited books and top books', title: 'Pick up where you left off', caption: 'Recently visited books, one tap to resume.' },
    { src: '/img/readverse-book.webp', alt: 'ReadVerse book detail for Whereabouts with reading time and key parts', title: 'Books in parts', caption: 'Reading time, parts and key ideas up front.' },
    { src: '/img/readverse-reader.webp', alt: 'ReadVerse reading view of a book introduction', title: 'The reader', caption: 'Clean type, part by part.' },
    { src: '/img/readverse-reading-summary.webp', alt: 'ReadVerse key-point summary of a book part', title: 'Key points', caption: 'Each part boiled down to what matters.' },
    { src: '/img/readverse-reading-settings.webp', alt: 'ReadVerse reading settings for font size and line spacing', title: 'Read your way', caption: 'Font size, spacing and layout presets.' },
    { src: '/img/readverse-manga.webp', alt: 'ReadVerse manga browse page with action and romance rows', title: 'Manga & webtoons', caption: 'Browse by genre in the same app.' },
    { src: '/img/readverse-manhwa-detail.webp', alt: 'ReadVerse manhwa detail with synopsis, genres and chapters', title: 'Every chapter', caption: 'Synopsis, genres and the full chapter list.' },
    { src: '/img/readverse-manhwa-reader.webp', alt: 'ReadVerse manhwa reader showing a full-colour chapter page', title: 'Vertical reader', caption: 'Full-bleed pages with chapter controls.' },
    { src: '/img/readverse-search-manga.webp', alt: 'ReadVerse search across books, manga and manhwa', title: 'One search', caption: 'Books, manga and manhwa in one box.' },
    { src: '/img/readverse-profile.webp', alt: 'ReadVerse profile with theme, language and notification settings', title: 'Make it yours', caption: 'Theme, language and notifications.' },
  ],
  stack: ['React Native', 'Fastify', 'TypeScript', 'PostgreSQL', 'Prisma', 'Supabase', 'OAuth'],
  links: [
    { label: 'App code', href: 'https://github.com/MohinShaikh5689/Readverse-mobile-app' },
    { label: 'API code', href: 'https://github.com/MohinShaikh5689/Read-Verse-backend' },
    { label: 'Live API', href: 'https://read-verse-backend.vercel.app' },
    { label: 'Admin panel', href: 'https://read-verse-admin-panel.vercel.app' },
  ],
}

export const VOICE_FLOW = [
  { title: 'Caller audio', note: 'live stream' },
  { title: 'Silero VAD', note: 'is anyone talking?' },
  { title: 'Smart Turn v3.2', note: 'are they done?' },
  { title: 'Soniox STT', note: 'speech → text' },
  { title: 'LLM + tools', note: 'book · cancel · reschedule', brain: true },
  { title: 'ElevenLabs / Soniox', note: 'text → voice' },
]

export type Job = {
  when: string
  role: string
  org: string
  where: string
  current?: boolean
  points: string[]
  tags: string[]
}

export const JOBS: Job[] = [
  {
    when: 'Jun 2026 — Present',
    role: 'Full-Stack AI Engineer',
    org: 'AttoWorks AI Solutions',
    where: 'Thane · On-site · Full-time',
    current: true,
    points: [
      'Built a real-time customer-service voice agent that books, cancels and reschedules appointments through tool calls.',
      'Wrote the agent’s tool-calling logic with LangChain and the OpenAI SDK.',
      'Built the streaming pipeline on Pipecat: Silero VAD and Smart Turn v3.2 for turn detection, Soniox and ElevenLabs for speech.',
      'Worked on the IDP pipeline that digitizes 16,000+ scans a month while keeping the original layout.',
      'The pipeline pulls documents from Google Drive and Gmail, exports to Google Sheets, and raises purchase orders and invoices in Tally.',
    ],
    tags: ['Pipecat', 'LangChain', 'OpenAI SDK', 'Python', 'Google APIs', 'Tally'],
  },
  {
    when: 'Jun 2025 — Dec 2025',
    role: 'Full-Stack Developer Intern',
    org: 'Nosis',
    where: 'UAE · Remote · Internship',
    points: [
      'Migrated the backend from Firebase to PostgreSQL with Prisma ORM.',
      'Rebuilt the APIs in Fastify and TypeScript.',
      'Built the admin panel in React and TypeScript.',
      'Integrated text-to-speech pipelines.',
    ],
    tags: ['React Native', 'React', 'Fastify', 'TypeScript', 'PostgreSQL', 'Prisma'],
  },
  {
    when: 'Aug 2024 — Sep 2024',
    role: 'Web Developer Intern',
    org: 'Starting Core',
    where: 'Remote · Internship',
    points: ['Built front-end features in JavaScript and React.'],
    tags: ['JavaScript', 'React'],
  },
]

export const EDUCATION = {
  when: 'Jul 2023 — Apr 2026',
  degree: 'BSc Information Technology',
  school: 'Somaiya Vidyavihar University',
  grade: 'CGPA 8.77 · Grade A',
}

export type Skill = { name: string; icon?: SimpleIcon }
export type SkillGroup = { group: string; blurb: string; skills: Skill[]; wide?: boolean }

export const SKILLS: SkillGroup[] = [
  {
    group: 'AI & agents',
    blurb: 'Agents that call tools, read documents and know when to ask.',
    wide: true,
    skills: [
      { name: 'LangChain', icon: siLangchain }, { name: 'LangGraph', icon: siLanggraph }, { name: 'OpenAI SDK' },
      { name: 'Gemini', icon: siGooglegemini }, { name: 'llama.cpp (on-device)' }, { name: 'Tool calling' },
      { name: 'Prompt design' }, { name: 'Document AI (IDP)' },
    ],
  },
  {
    group: 'Voice',
    blurb: 'Real-time speech pipelines.',
    skills: [
      { name: 'Pipecat' }, { name: 'Silero VAD' }, { name: 'Smart Turn v3.2' }, { name: 'Soniox' },
      { name: 'ElevenLabs', icon: siElevenlabs },
    ],
  },
  {
    group: 'Languages',
    blurb: 'What I write every day.',
    skills: [
      { name: 'Python', icon: siPython }, { name: 'TypeScript', icon: siTypescript },
      { name: 'JavaScript', icon: siJavascript }, { name: 'SQL' }, { name: 'C++', icon: siCplusplus },
    ],
  },
  {
    group: 'Mobile',
    blurb: 'One codebase, both stores.',
    wide: true,
    skills: [
      { name: 'React Native', icon: siReact }, { name: 'Expo', icon: siExpo }, { name: 'Expo Notifications', icon: siExpo },
      { name: 'Material UI', icon: siMui }, { name: 'iOS', icon: siIos }, { name: 'Android', icon: siAndroid },
    ],
  },
  {
    group: 'Backend',
    blurb: 'Fast APIs with typed data.',
    wide: true,
    skills: [
      { name: 'FastAPI', icon: siFastapi }, { name: 'Flask', icon: siFlask }, { name: 'Node.js', icon: siNodedotjs },
      { name: 'Fastify', icon: siFastify }, { name: 'NestJS', icon: siNestjs }, { name: 'Express', icon: siExpress }, { name: 'Prisma', icon: siPrisma },
      { name: 'JWT', icon: siJsonwebtokens }, { name: 'REST APIs' },
    ],
  },
  {
    group: 'Frontend & desktop',
    blurb: 'Web and native shells.',
    skills: [
      { name: 'React', icon: siReact }, { name: 'Next.js', icon: siNextdotjs }, { name: 'Tailwind CSS', icon: siTailwindcss },
      { name: 'Vite', icon: siVite }, { name: 'Tauri', icon: siTauri },
    ],
  },
  {
    group: 'Databases',
    blurb: 'Relational first.',
    skills: [
      { name: 'PostgreSQL', icon: siPostgresql }, { name: 'Supabase', icon: siSupabase }, { name: 'MongoDB', icon: siMongodb },
      { name: 'MySQL', icon: siMysql }, { name: 'SQLite', icon: siSqlite },
    ],
  },
  {
    group: 'Integrations',
    blurb: 'Where the documents live.',
    skills: [
      { name: 'Google Drive API', icon: siGoogledrive }, { name: 'Google Sheets API', icon: siGooglesheets },
      { name: 'Gmail API', icon: siGmail }, { name: 'Tally' },
    ],
  },
  {
    group: 'Data & BI',
    blurb: 'From raw dataset to dashboard.',
    skills: [{ name: 'Tableau' }, { name: 'SQL' }, { name: 'Data cleaning' }, { name: 'Data visualisation' }],
  },
  {
    group: 'Systems & graphics',
    blurb: 'Below the framework line.',
    skills: [{ name: 'Vulkan', icon: siVulkan }, { name: 'MoltenVK' }, { name: 'FEXCore JIT' }, { name: 'shadPS4' }],
  },
  {
    group: 'Cloud & tools',
    blurb: 'Ship it, then keep it running.',
    wide: true,
    skills: [
      { name: 'AWS EC2' }, { name: 'AWS App Runner' }, { name: 'AWS Amplify' }, { name: 'Vercel', icon: siVercel },
      { name: 'Render', icon: siRender }, { name: 'Git', icon: siGit }, { name: 'GitHub', icon: siGithub },
      { name: 'GitHub Actions', icon: siGithubactions },
    ],
  },
]
