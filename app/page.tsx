'use client'

import { useEffect, useRef, useState } from 'react'

/* ── Typewriter ─────────────────────────────── */
const PHRASES = [
  'full stack developer.',
  'product manager.',
  'builder of things people love.',
  'engineer with a PM mindset.',
  'based in new york city.',
]

function useTypewriter() {
  const [display, setDisplay] = useState('')
  const state = useRef({ pi: 0, ci: 0, deleting: false })
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    function tick() {
      const { pi, ci, deleting } = state.current
      const phrase = PHRASES[pi]
      if (!deleting) {
        const next = ci + 1
        state.current.ci = next
        setDisplay(phrase.slice(0, next))
        if (next === phrase.length) { state.current.deleting = true; timer = setTimeout(tick, 1800); return }
      } else {
        const next = ci - 1
        state.current.ci = next
        setDisplay(phrase.slice(0, next))
        if (next === 0) { state.current.deleting = false; state.current.pi = (pi + 1) % PHRASES.length }
      }
      timer = setTimeout(tick, state.current.deleting ? 42 : 68)
    }
    timer = setTimeout(tick, 68)
    return () => clearTimeout(timer)
  }, [])
  return display
}

/* ── Magnetic button ────────────────────────── */
function useMagnetic(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      el.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.28}px,${(e.clientY - (r.top + r.height / 2)) * 0.28}px)`
    }
    const onLeave = () => { el.style.transform = '' }
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => { el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave) }
  }, [ref])
}

/* ── Data ───────────────────────────────────── */

// ─────────────────────────────────────────────
// SPOTIFY: replace each `url` value with the
// direct Spotify track/playlist share link,
// e.g. "https://open.spotify.com/track/xxxx"
// ─────────────────────────────────────────────
const TRACKS = [
  { title: 'FYA', artist: 'BTS', url: 'https://open.spotify.com/track/0KmrKOdScRDVYwWS8hkkdv?si=7c1bf0c8c7ae403d' },
  { title: 'like JENNIE', artist: 'JENNIE', url: 'https://open.spotify.com/track/0fK7ie6XwGxQTIkpFoWkd1?si=a2c62e27bac84585' },
  { title: 'Good Luck, Babe!', artist: 'Chappell Roan', url: 'https://open.spotify.com/track/0WbMK4wrZ1wFSty9F7FCgu' },
  { title: 'Girl, so confusing', artist: 'Charli xcx', url: 'https://open.spotify.com/track/6PXmCVBRLr2HgkIJjmLCn5' },
  { title: 'Stargazing', artist: 'Myles Smith', url: 'https://open.spotify.com/track/5cgnIVGSCkgnshUFsNUbil' },
  { title: 'Here With Me', artist: 'd4vd', url: 'https://open.spotify.com/track/6vTnMFsc1516oDFCMYLBLw' },
]

const CURRENTLY_CARDS = [
  { icon: '☕', label: 'Building', value: 'Luminary', sub: 'An AI review aggregator — because opinions are everywhere and signal is rare.' },
  { icon: '🎵', label: 'Listening to', value: 'Sabrina Carpenter', sub: 'Short n\' Sweet on loop. no notes.' },
  { icon: '📍', label: 'Based in', value: 'New York, NY', sub: 'Always scouting the next great café. Current fave: Blank Street.' },
  { icon: '🍵', label: 'Obsessing over', value: 'Matcha everything', sub: 'Making matcha content, perfecting the ratio, evangelizing to friends.' },
  { icon: '🌐', label: 'Co-creating', value: 'Nhau Culture', sub: 'Vietnamese cocktail pop-ups in NYC with the most talented people.' },
  { icon: '📖', label: 'Reading', value: 'The Creative Act', sub: 'Rick Rubin on creativity. Genuinely changed how I think about building.' },
]

const LIFE_CARDS = [
  { emoji: '☕', caption: 'café hopping in the west village' },
  { emoji: '🍵', caption: 'my matcha setup at home ✨' },
  { emoji: '🍸', caption: 'nhau culture pop-up night' },
  { emoji: '💻', caption: 'late night building sessions' },
  { emoji: '🌃', caption: 'nyc from my window' },
  { emoji: '🎧', caption: 'playlist for coding at 2am' },
  { emoji: '🌸', caption: 'spring walks in central park' },
]

const PROJECTS = [
  { num: '01 — Web App', status: 'Live', name: 'Nhau Culture', desc: 'Built the full website for a Vietnamese cocktail pop-up series in NYC. Coordinated with partner organizations including Asian Creatives Club, Jiaba Supper Club, and Fuzhou Sisters.', stack: ['Next.js', 'TypeScript', 'Vercel'], url: 'https://nhauculture.com' },
  { num: '02 — AI Platform', status: 'In Progress', name: 'Luminary', desc: 'A review aggregator that uses AI to synthesize opinions across platforms. Designed to cut through noise and surface what people actually think, not just what they post.', stack: ['Next.js', 'Python', 'PostgreSQL', 'LLM'], url: '#' },
  { num: '03 — Data Viz', status: 'Shipped', name: 'Prism', desc: 'High-performance data visualization modules for complex datasets — interactive charts and maps built for a Generative UI system streaming LLM responses into pixel-perfect slide decks.', stack: ['TypeScript', 'React', 'Supabase', 'D3.js'], url: '#' },
  { num: '04 — Mobile · Web', status: 'Shipped', name: 'Vela', desc: 'Cross-platform accessibility feature for DocuSign Forms — inline status messages with full internationalization in 10+ languages, built with TypeScript + React across mobile and web.', stack: ['TypeScript', 'React', 'CSS3', 'i18n'], url: '#' },
]

const SKILL_GROUPS = [
  { title: 'Frontend', skills: [{ name: 'React / Next.js', w: 0.93 }, { name: 'TypeScript', w: 0.88 }, { name: 'JavaScript', w: 0.95 }, { name: 'HTML / CSS', w: 0.96 }, { name: 'Redux', w: 0.78 }] },
  { title: 'Backend & Data', skills: [{ name: 'Node.js', w: 0.85 }, { name: 'Python', w: 0.80 }, { name: 'PostgreSQL', w: 0.72 }, { name: 'MongoDB', w: 0.75 }, { name: 'Supabase', w: 0.82 }] },
  { title: 'Platform & PM', skills: [{ name: 'AWS', w: 0.65 }, { name: 'Java / C#', w: 0.68 }, { name: 'Cypress / QA', w: 0.76 }, { name: 'Agile / Sprints', w: 0.90 }, { name: 'ML / AI tools', w: 0.70 }] },
]

const EXPERIENCES = [
  { company: 'NHAU Culture', role: 'Web Developer + Co-Creator', date: '2025 – Present', body: 'Designed and built nhauculture.com in Next.js and TypeScript for a Vietnamese cocktail pop-up series in NYC. Coordinated with partner organizations including Asian Creatives Club, Jiaba Supper Club, Fuzhou Sisters, Nin Hao.', tags: ['Next.js', 'TypeScript'] },
  { company: 'iDASH360', role: 'Software Engineer', date: '2024 – 2025', body: 'Engineered a Generative UI system using Next.js and TypeScript that streams LLM responses into pixel-perfect, interactive slide decks. Built high-performance data visualization modules handling complex datasets. Architected internal agentic workflows to automate QA testing, reducing manual review cycles by 40%. Led cross-functional sprints and automated release pipelines cutting deployment time by 30%.', tags: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Cypress'] },
  { company: 'SAP', role: 'Software Engineer Intern', date: '2021 – 2023', body: 'Built a full-stack feature in React, JavaScript, Java, and Oracle DBMS enabling customers to modify sales claims. Analyzed interaction patterns driving a 7% engagement increase. Partnered with design and PM to define product specs, streamlining dev cycles by 15%.', tags: ['React', 'Java', 'Oracle', 'JavaScript'] },
  { company: 'DocuSign', role: 'Software Engineer Intern', date: 'May–Aug 2022', body: 'Developed a front-end component enhancing accessibility with inline status messages. Internationalized DocuSign Forms across 10+ languages with cross-platform compatibility (mobile/web, dark/light modes).', tags: ['TypeScript', 'React', 'HTML5', 'CSS3'] },
  { company: 'Amazon Web Services', role: 'Software Dev Engineer Intern', date: 'Jun–Aug 2021', body: 'Built frontend features in React, Redux, JavaScript to improve cloud resource management — decreasing render time by 7%. Worked on backend functions in Python and Ruby to update CloudWatch Synthetics metrics.', tags: ['React', 'Redux', 'Python', 'Ruby', 'AWS'] },
  { company: 'Intel Corporation', role: 'Software Engineer Intern', date: 'Jan–May 2021', body: 'Built two web applications using C# and Python to optimize and extract large data for 4 different teams. Helped engineers perform software tests, debugging issues, and developing software test content.', tags: ['C#', 'Python', 'JavaScript'] },
  { company: 'NASA', role: 'Computer Engineer Intern', date: 'Aug–Dec 2020', body: 'Collaborated with NASA scientists to create an automated system detecting anomalies in satellite imagery. Reduced false positives by 30% through systems engineering and cross-functional scientific collaboration.', tags: ['Python', 'Java', 'Systems Eng'] },
]

/* ── Shared label ───────────────────────────── */
function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className="font-dm-mono text-[10px] tracking-[0.26em] uppercase mb-5 flex items-center gap-3" style={{ color: light ? 'var(--lavender)' : 'var(--lavender-dim)' }}>
      <span className="inline-block w-[22px] h-px flex-shrink-0" style={{ background: light ? 'var(--lavender)' : 'var(--lavender-dim)' }} />
      {children}
    </div>
  )
}

/* ── Now Playing strip ──────────────────────── */
function NowPlaying() {
  const [idx, setIdx] = useState(0)
  const [fade, setFade] = useState(true)
  const track = TRACKS[idx]

  const cycle = () => {
    setFade(false)
    setTimeout(() => {
      setIdx(i => (i + 1) % TRACKS.length)
      setFade(true)
    }, 200)
  }

  return (
    <a
      href={track.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-3 mt-8 px-4 py-[0.6rem] no-underline transition-colors duration-200 max-w-fit cursor-pointer"
      style={{ border: '1px solid var(--border-color)', background: 'rgba(197,191,220,0.08)' }}
      onClick={e => { e.preventDefault(); cycle(); window.open(track.url, '_blank') }}
      title="click to cycle · opens in Spotify"
    >
      <span className="w-[7px] h-[7px] rounded-full flex-shrink-0" style={{ background: 'var(--lavender-mid)', animation: 'pulse-dot 1.4s ease-in-out infinite' }} />
      <span className="font-dm-mono text-[9px] tracking-[0.16em] uppercase" style={{ color: 'var(--lavender-dim)' }}>listening to</span>
      <span
        className="font-dm-mono text-[10px]"
        style={{ color: 'var(--text-muted)', opacity: fade ? 1 : 0, transition: 'opacity 0.2s' }}
      >
        {track.title} — {track.artist}
      </span>
    </a>
  )
}

/* ── Currently section ──────────────────────── */
function CurrentlySection() {
  return (
    <section style={{ borderTop: '1px solid var(--border-color)' }}>
      <div className="px-6 md:px-20 py-16 md:py-24 mx-auto max-w-[1200px] fade-up">
        <SectionLabel>Right Now</SectionLabel>
        <h2 className="font-cormorant font-semibold text-[36px] md:text-[40px] mb-10" style={{ color: 'var(--burg)' }}>Currently</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CURRENTLY_CARDS.map((card, i) => (
            <div
              key={i}
              className={`p-7 fade-up${i % 3 === 1 ? ' delay-1' : i % 3 === 2 ? ' delay-2' : ''} transition-all duration-200 cursor-default`}
              style={{ border: '1px solid var(--border-color)' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '3px 3px 0 var(--lavender)'; e.currentTarget.style.transform = 'translate(-1px,-1px)' }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = ''; e.currentTarget.style.transform = '' }}
            >
              <span className="text-[20px] block mb-4 leading-none">{card.icon}</span>
              <div className="font-dm-mono text-[9px] tracking-[0.2em] uppercase mb-2" style={{ color: 'var(--lavender-dim)' }}>{card.label}</div>
              <div className="font-cormorant font-semibold text-[18px] leading-[1.3] mb-1" style={{ color: 'var(--burg)' }}>{card.value}</div>
              <div className="text-[12px] leading-[1.6]" style={{ color: 'var(--text-muted)' }}>{card.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Life gallery ───────────────────────────── */
function LifeGallery() {
  return (
    <section style={{ borderTop: '1px solid var(--border-color)' }}>
      <div className="px-6 md:px-20 pb-16 md:pb-24 mx-auto max-w-[1200px] fade-up pt-10 md:pt-14">
        <SectionLabel>A Little Glimpse</SectionLabel>
        <div className="life-scroll">
          {LIFE_CARDS.map((card, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[180px] md:w-[200px] transition-shadow duration-200"
              style={{ border: '1px solid var(--border-color)', overflow: 'hidden' }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = '3px 3px 0 var(--lavender-mid)')}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = '')}
            >
              <div
                className="w-full h-[150px] flex items-center justify-center text-[36px]"
                style={{ background: 'var(--cream-dim)', borderBottom: '1px solid var(--border-color)' }}
              >
                {card.emoji}
              </div>
              <div className="px-3 py-[0.7rem] text-[11px] italic leading-[1.5]" style={{ color: 'var(--text-muted)' }}>
                {card.caption}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Chat widget ────────────────────────────── */
const CHAT_REPLIES = [
  "that's so cool, tell me more! 👀",
  "i love that. let's connect → natalieqpham5@gmail.com",
  "omg yes! shoot me an email :)",
  "i'm always down to collaborate ✨",
  "sounds amazing — what's the stack?",
]

function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    { from: 'nat', text: 'hi! thanks for stopping by ✨' },
    { from: 'nat', text: "i'd love to hear from you — what are you building?" },
  ])
  const msgsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight
  }, [messages])

  const send = () => {
    const val = input.trim()
    if (!val) return
    setMessages(m => [...m, { from: 'user', text: val }])
    setInput('')
    setTimeout(() => {
      setMessages(m => [...m, { from: 'nat', text: CHAT_REPLIES[Math.floor(Math.random() * CHAT_REPLIES.length)] }])
    }, 900)
  }

  return (
    <div className="fixed bottom-8 right-8 z-[500]">
      {open && (
        <div
          className="absolute bottom-16 right-0 w-[300px] flex flex-col overflow-hidden"
          style={{ background: 'var(--cream)', border: '1px solid var(--border-color)', boxShadow: '4px 4px 0 var(--burg)' }}
        >
          <div className="px-5 py-4 flex items-center gap-3" style={{ background: 'var(--burg-dim)' }}>
            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: 'var(--lavender)', animation: 'pulse-dot 1.4s ease infinite' }} />
            <div className="flex-1">
              <div className="font-cormorant font-semibold text-[16px]" style={{ color: 'var(--cream)' }}>Natalie</div>
              <div className="font-dm-mono text-[9px] tracking-[0.14em] uppercase mt-[1px]" style={{ color: 'var(--lavender)' }}>say hello ↓</div>
            </div>
          </div>
          <div ref={msgsRef} className="p-4 flex flex-col gap-2 overflow-y-auto" style={{ minHeight: '120px', maxHeight: '200px' }}>
            {messages.map((m, i) => (
              <div
                key={i}
                className="px-3 py-2 text-[12px] leading-[1.6] max-w-[85%]"
                style={m.from === 'nat'
                  ? { background: 'var(--burg-dim)', color: 'var(--cream)', alignSelf: 'flex-start' }
                  : { background: 'var(--cream-dim)', color: 'var(--text)', alignSelf: 'flex-end', border: '1px solid var(--border-color)' }
                }
              >
                {m.text}
              </div>
            ))}
          </div>
          <div className="flex" style={{ borderTop: '1px solid var(--border-color)' }}>
            <input
              type="text"
              placeholder="say something..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              className="flex-1 px-4 py-3 bg-transparent outline-none text-[12px]"
              style={{ color: 'var(--text)', fontFamily: 'var(--font-dm-sans)' }}
            />
            <button
              onClick={send}
              className="px-4 py-3 font-dm-mono text-[10px] tracking-[0.1em] transition-colors duration-200"
              style={{ background: 'var(--burg)', color: 'var(--cream)' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--burg-light)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'var(--burg)')}
            >
              send
            </button>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen(o => !o)}
        className="w-[52px] h-[52px] rounded-full flex items-center justify-center text-[20px] border-none cursor-pointer transition-all duration-200"
        style={{ background: 'var(--burg)', boxShadow: '0 4px 20px rgba(107,39,55,0.35)' }}
        onMouseEnter={e => { e.currentTarget.style.background = 'var(--burg-light)'; e.currentTarget.style.transform = 'scale(1.08)' }}
        onMouseLeave={e => { e.currentTarget.style.background = 'var(--burg)'; e.currentTarget.style.transform = '' }}
        title="say hi :)"
      >
        {open ? '✕' : '💬'}
      </button>
    </div>
  )
}

/* ── Project card ───────────────────────────── */
function ProjectCard({ project, delay }: { project: typeof PROJECTS[0]; delay: number }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      className={`p-8 md:p-10 cursor-pointer relative overflow-hidden transition-all duration-300 fade-up${delay > 0 ? ` delay-${delay}` : ''}`}
      style={{ border: '1px solid var(--border-color)', background: 'var(--cream)', boxShadow: hovered ? '5px 5px 0 var(--burg)' : 'none', transform: hovered ? 'translate(-2px,-2px)' : 'none' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="absolute inset-0 transition-opacity duration-300" style={{ background: 'linear-gradient(135deg, rgba(107,39,55,0.03) 0%, transparent 60%)', opacity: hovered ? 1 : 0 }} />
      <div className="flex justify-between items-start mb-5">
        <div className="font-dm-mono text-[9px] tracking-[0.2em]" style={{ color: 'var(--lavender-dim)' }}>{project.num}</div>
        <div className="font-dm-mono text-[8px] tracking-[0.14em] uppercase px-2 py-[2px]" style={{ color: 'var(--burg)', border: '1px solid var(--border-color)' }}>{project.status}</div>
      </div>
      <div className="font-cormorant font-semibold text-[26px] md:text-[28px] leading-[1.1] mb-2" style={{ color: 'var(--text)' }}>{project.name}</div>
      <p className="text-[13px] leading-[1.85] mb-6" style={{ color: 'var(--text-muted)' }}>{project.desc}</p>
      <div className="flex flex-wrap gap-1">
        {project.stack.map(t => <span key={t} className="font-dm-mono text-[8px] tracking-[0.1em] uppercase px-2 py-[2px]" style={{ color: 'var(--lavender-dim)', border: '1px solid rgba(145,135,179,0.3)', background: 'rgba(197,191,220,0.08)' }}>{t}</span>)}
      </div>
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="absolute bottom-7 right-8 font-dm-mono text-[11px] no-underline transition-all duration-200" style={{ color: 'var(--burg)', opacity: hovered ? 1 : 0, transform: hovered ? 'translateX(4px)' : 'translateX(0)' }}>→ View Project</a>
    </div>
  )
}

/* ── Contact form ───────────────────────────── */
function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const inputStyle = { border: '1px solid var(--border-color)', color: 'var(--text)', fontFamily: 'var(--font-dm-sans)' }
  const focusStyle = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => { e.currentTarget.style.borderColor = 'var(--burg)' }
  const blurStyle = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => { e.currentTarget.style.borderColor = 'var(--border-color)' }

  return (
    <form className="flex flex-col gap-5 fade-up delay-1" onSubmit={e => { e.preventDefault(); window.location.href = `mailto:natalieqpham5@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}` }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1">
          <label className="font-dm-mono text-[9px] tracking-[0.2em] uppercase" style={{ color: 'var(--lavender-dim)' }}>Name</label>
          <input type="text" placeholder="Your name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="bg-transparent px-4 py-3 text-[14px] font-light outline-none w-full" style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
        </div>
        <div className="flex flex-col gap-1">
          <label className="font-dm-mono text-[9px] tracking-[0.2em] uppercase" style={{ color: 'var(--lavender-dim)' }}>Email</label>
          <input type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="bg-transparent px-4 py-3 text-[14px] font-light outline-none w-full" style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <label className="font-dm-mono text-[9px] tracking-[0.2em] uppercase" style={{ color: 'var(--lavender-dim)' }}>Subject</label>
        <input type="text" placeholder="What's this about?" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} className="bg-transparent px-4 py-3 text-[14px] font-light outline-none w-full" style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
      </div>
      <div className="flex flex-col gap-1">
        <label className="font-dm-mono text-[9px] tracking-[0.2em] uppercase" style={{ color: 'var(--lavender-dim)' }}>Message</label>
        <textarea placeholder="Tell me what you're building..." value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} rows={5} className="bg-transparent px-4 py-3 text-[14px] font-light outline-none w-full resize-y" style={{ ...inputStyle, minHeight: '120px' }} onFocus={focusStyle} onBlur={blurStyle} />
      </div>
      <button type="submit" className="font-dm-mono text-[10px] tracking-[0.14em] uppercase px-[1.6rem] py-[0.7rem] self-start transition-colors duration-200 cursor-pointer w-full sm:w-auto" style={{ background: 'var(--burg)', color: 'var(--cream)', border: '1px solid var(--burg)' }} onMouseEnter={e => (e.currentTarget.style.background = 'var(--burg-light)')} onMouseLeave={e => (e.currentTarget.style.background = 'var(--burg)')}>Send Message →</button>
    </form>
  )
}

/* ── Main page ──────────────────────────────── */
export default function Portfolio() {
  const typedText = useTypewriter()
  const [scrollPct, setScrollPct] = useState(0)
  const [openExp, setOpenExp] = useState<number | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const btnView = useRef<HTMLAnchorElement>(null)
  const btnTouch = useRef<HTMLAnchorElement>(null)
  useMagnetic(btnView)
  useMagnetic(btnTouch)

  useEffect(() => {
    const onScroll = () => setScrollPct((window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          e.target.querySelectorAll<HTMLElement>('.skill-bar[data-width]').forEach(bar => { if (bar.dataset.width) bar.style.width = `${parseFloat(bar.dataset.width) * 100}%` })
        }
      })
    }, { threshold: 0.08 })
    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => {
      let cur = ''
      document.querySelectorAll<HTMLElement>('section[id]').forEach(s => { if (window.scrollY >= s.offsetTop - 120) cur = s.id })
      document.querySelectorAll<HTMLAnchorElement>('.nav-link').forEach(a => { a.style.color = a.getAttribute('href') === `#${cur}` ? 'var(--burg)' : '' })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = ['about', 'projects', 'skills', 'experience', 'contact']

  return (
    <div style={{ background: 'var(--cream)', color: 'var(--text)' }}>

      {/* Scroll progress */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[300]">
        <div className="h-full" style={{ width: `${scrollPct}%`, background: 'var(--lavender-mid)', transition: 'width 0.1s linear' }} />
      </div>

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-[200] flex items-center justify-between px-5 md:px-12 py-[1.1rem]" style={{ background: 'rgba(245,240,232,0.94)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="font-cormorant text-[20px] font-semibold" style={{ color: 'var(--burg)', letterSpacing: '-0.01em' }}>
          Natalie <em className="font-light not-italic" style={{ color: 'var(--lavender-dim)' }}>Pham</em>
        </div>
        <ul className="hidden md:flex gap-10 list-none m-0 p-0">
          {navLinks.map(s => <li key={s}><a href={`#${s}`} className="nav-link font-dm-mono text-[10px] tracking-[0.18em] uppercase no-underline transition-colors duration-200" style={{ color: 'var(--text-muted)' }}>{s}</a></li>)}
        </ul>
        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden sm:inline-block font-dm-mono text-[10px] tracking-[0.14em] uppercase no-underline px-[1.4rem] py-[0.55rem] transition-colors duration-200" style={{ background: 'var(--burg)', color: 'var(--cream)' }} onMouseEnter={e => (e.currentTarget.style.background = 'var(--burg-light)')} onMouseLeave={e => (e.currentTarget.style.background = 'var(--burg)')}>Let&apos;s Talk</a>
          <button className="md:hidden flex flex-col gap-[5px] p-1" onClick={() => setMobileMenuOpen(o => !o)} aria-label="Toggle menu">
            <span className="block w-6 h-px transition-all duration-300" style={{ background: 'var(--burg)', transform: mobileMenuOpen ? 'translateY(7px) rotate(45deg)' : '' }} />
            <span className="block w-6 h-px transition-all duration-300" style={{ background: 'var(--burg)', opacity: mobileMenuOpen ? 0 : 1 }} />
            <span className="block w-6 h-px transition-all duration-300" style={{ background: 'var(--burg)', transform: mobileMenuOpen ? 'translateY(-7px) rotate(-45deg)' : '' }} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="fixed top-[57px] left-0 right-0 z-[190] md:hidden px-5 py-6 flex flex-col gap-5" style={{ background: 'rgba(245,240,232,0.97)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border-color)' }}>
          {navLinks.map(s => <a key={s} href={`#${s}`} className="font-dm-mono text-[11px] tracking-[0.18em] uppercase no-underline" style={{ color: 'var(--text-muted)' }} onClick={() => setMobileMenuOpen(false)}>{s}</a>)}
          <a href="#contact" className="sm:hidden font-dm-mono text-[10px] tracking-[0.14em] uppercase no-underline px-[1.4rem] py-[0.55rem] text-center mt-1" style={{ background: 'var(--burg)', color: 'var(--cream)' }} onClick={() => setMobileMenuOpen(false)}>Let&apos;s Talk</a>
        </div>
      )}

      {/* Hero */}
      <section id="home" className="hero-grid">
        <div className="flex flex-col justify-center px-6 md:px-20 py-20 md:py-28">
          <div className="font-dm-mono text-[10px] tracking-[0.28em] uppercase mb-8 flex items-center gap-3" style={{ color: 'var(--lavender-dim)' }}>
            <span className="inline-block w-7 h-px" style={{ background: 'var(--lavender-dim)' }} />
            New York, NY · Available for work
          </div>
          <div className="font-cormorant font-bold leading-[0.9] mb-1" style={{ fontSize: 'clamp(56px, 7.5vw, 108px)', color: 'var(--burg)', letterSpacing: '-0.02em' }}>Natalie</div>
          <span className="font-cormorant font-light italic leading-[0.9] block mb-9" style={{ fontSize: 'clamp(56px, 7.5vw, 108px)', color: 'var(--dark)', letterSpacing: '-0.02em' }}>Pham</span>
          <div className="w-full h-px mb-7" style={{ background: 'var(--border-strong)' }} />
          <div className="font-dm-mono text-[13px] mb-11 min-h-[1.6em]" style={{ color: 'var(--text-muted)', letterSpacing: '0.03em' }}>
            <span style={{ color: 'var(--burg)' }}>{typedText}</span>
            <span className="cursor-blink" />
          </div>
          <div className="flex gap-3 flex-wrap">
            <a ref={btnView} href="#projects" className="font-dm-mono text-[10px] tracking-[0.14em] uppercase no-underline px-[1.6rem] py-[0.7rem] transition-colors duration-200 inline-block" style={{ background: 'var(--burg)', color: 'var(--cream)', border: '1px solid var(--burg)' }} onMouseEnter={e => (e.currentTarget.style.background = 'var(--burg-light)')} onMouseLeave={e => (e.currentTarget.style.background = 'var(--burg)')}>View My Work</a>
            <a ref={btnTouch} href="#contact" className="font-dm-mono text-[10px] tracking-[0.14em] uppercase no-underline px-[1.6rem] py-[0.7rem] transition-all duration-200 inline-block" style={{ background: 'transparent', color: 'var(--burg)', border: '1px solid var(--border-strong)' }} onMouseEnter={e => (e.currentTarget.style.background = 'rgba(107,39,55,0.06)')} onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>Get in Touch</a>
          </div>
          {/* ── NOW PLAYING: Spotify links are in the TRACKS array at the top of this file ── */}
          <NowPlaying />
        </div>

        <div className="hero-right-panel" style={{ background: 'var(--burg-dim)', minHeight: '100%' }}>
          <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(circle, var(--cream) 1.5px, transparent 1.5px)', backgroundSize: '30px 30px' }} />
          <div className="relative z-10 p-14 max-w-xs" style={{ border: '1px solid rgba(245,240,232,0.12)' }}>
            <div className="absolute top-[-8px] right-[-8px] w-12 h-12 opacity-40" style={{ borderTop: '1px solid var(--lavender)', borderRight: '1px solid var(--lavender)' }} />
            <div className="font-dm-mono text-[9px] tracking-[0.24em] uppercase mb-6" style={{ color: 'var(--lavender)' }}>At a Glance</div>
            {[{ num: '6+', desc: 'years of experience' }, { num: '7', desc: 'companies shipped for' }, { num: 'NYC', desc: 'based, full-stack dev' }].map((stat, i) => (
              <div key={i} className="mb-7 pb-7" style={i < 2 ? { borderBottom: '1px solid rgba(245,240,232,0.08)' } : { marginBottom: 0, paddingBottom: 0 }}>
                <div className="font-cormorant font-bold leading-none mb-1" style={{ fontSize: '48px', color: 'var(--cream)', letterSpacing: '-0.03em' }}>{stat.num}</div>
                <div className="font-dm-mono text-[10px] tracking-[0.12em] uppercase mt-1" style={{ color: 'rgba(245,240,232,0.45)' }}>{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" style={{ paddingTop: '1px' }}>
        <div className="two-col-grid items-center px-6 md:px-20 py-16 md:py-28 mx-auto max-w-[1200px] fade-up">
          <div>
            <SectionLabel>About Me</SectionLabel>
            <h2 className="font-cormorant font-semibold leading-[1.1] mb-6" style={{ fontSize: 'clamp(30px,3.5vw,48px)', color: 'var(--burg)' }}>
              Building things <em className="font-light not-italic" style={{ color: 'var(--text)' }}>people actually love</em> to use.
            </h2>
            <p className="text-[15px] leading-[2] mb-4" style={{ color: 'var(--text-muted)' }}>I&apos;m a full-stack developer and product manager with a passion for engineering experiences that are both technically sound and deeply human. From NASA to Amazon to early-stage startups, I&apos;ve shipped across the stack — always with a product mindset.</p>
            <p className="text-[15px] leading-[2] mb-8" style={{ color: 'var(--text-muted)' }}>Currently building a review aggregator and co-creating <a href="https://nhauculture.com" className="no-underline" style={{ color: 'var(--burg)', borderBottom: '1px solid var(--border-color)' }}>nhauculture.com</a>, a Vietnamese cocktail pop-up in NYC.</p>
            <div className="flex flex-wrap gap-2">
              {['Full-Stack Dev', 'Product Management', 'Machine Learning', 'NYC-based', 'Open to opportunities'].map(t => <span key={t} className="font-dm-mono text-[9px] tracking-[0.12em] uppercase px-3 py-1 transition-colors duration-200 cursor-default" style={{ color: 'var(--burg)', border: '1px solid var(--border-color)', background: 'rgba(107,39,55,0.04)' }} onMouseEnter={e => (e.currentTarget.style.background = 'rgba(107,39,55,0.09)')} onMouseLeave={e => (e.currentTarget.style.background = 'rgba(107,39,55,0.04)')}>{t}</span>)}
            </div>
          </div>
          <div className="fade-up delay-1">
            <div className="relative p-8 md:p-12" style={{ background: 'var(--burg-dim)', color: 'var(--cream)' }}>
              <div className="absolute top-[-8px] right-[-8px] w-[52px] h-[52px] opacity-35" style={{ borderTop: '1px solid var(--lavender)', borderRight: '1px solid var(--lavender)' }} />
              <p className="font-cormorant font-light italic leading-[1.7] mb-8" style={{ fontSize: '21px', color: 'rgba(245,240,232,0.88)' }}>&ldquo;I write code like a PM and manage products like an engineer — which is exactly how I like it.&rdquo;</p>
              <div className="w-7 h-px mb-4" style={{ background: 'var(--lavender)' }} />
              <div className="font-dm-mono text-[9px] tracking-[0.18em] uppercase" style={{ color: 'var(--lavender)' }}>— Natalie Pham</div>
              <div className="mt-6 p-5 flex flex-col gap-2" style={{ border: '1px solid rgba(245,240,232,0.08)' }}>
                {['Exploring new cafés in NYC', 'Making matcha & coffee content', 'Building a review aggregator', 'Mindlessly scrolling Twitter'].map(item => (
                  <div key={item} className="text-[12px] flex items-start gap-2" style={{ color: 'rgba(245,240,232,0.5)' }}>
                    <span className="font-dm-mono text-[11px] flex-shrink-0" style={{ color: 'var(--lavender)' }}>→</span>{item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Currently */}
      <CurrentlySection />

      {/* Life gallery */}
      <LifeGallery />

      {/* Divider */}
      <div className="flex items-center gap-6 px-6 md:px-20 mx-auto max-w-[1200px]">
        <div className="flex-1 h-px" style={{ background: 'var(--border-color)' }} />
        <div className="w-1 h-1 rounded-full opacity-45" style={{ background: 'var(--lavender)' }} />
        <div className="flex-1 h-px" style={{ background: 'var(--border-color)' }} />
      </div>

      {/* Projects */}
      <section id="projects" className="py-16 md:py-24 px-6 md:px-20 fade-up" style={{ background: 'var(--cream-dim)' }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-wrap justify-between items-end gap-4 mb-10 md:mb-12">
            <div>
              <SectionLabel>Selected Work</SectionLabel>
              <h2 className="font-cormorant font-semibold text-[40px]" style={{ color: 'var(--burg)' }}>Projects</h2>
            </div>
            <a href="https://github.com/nataliepham25" target="_blank" rel="noopener noreferrer" className="font-dm-mono text-[10px] tracking-[0.14em] uppercase no-underline px-[1.6rem] py-[0.7rem] transition-all duration-200" style={{ color: 'var(--burg)', border: '1px solid var(--border-strong)', background: 'transparent' }} onMouseEnter={e => (e.currentTarget.style.background = 'rgba(107,39,55,0.06)')} onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>All Projects →</a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.map((p, i) => <ProjectCard key={i} project={p} delay={i} />)}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="flex items-center gap-6 px-6 md:px-20 mx-auto max-w-[1200px]">
        <div className="flex-1 h-px" style={{ background: 'var(--border-color)' }} />
        <div className="w-1 h-1 rounded-full opacity-45" style={{ background: 'var(--lavender)' }} />
        <div className="flex-1 h-px" style={{ background: 'var(--border-color)' }} />
      </div>

      {/* Skills */}
      <section id="skills" className="py-16 md:py-28 px-6 md:px-20 mx-auto max-w-[1200px]">
        <div className="fade-up"><SectionLabel>Technical Toolkit</SectionLabel></div>
        <h2 className="font-cormorant font-semibold text-[36px] md:text-[40px] mb-10 md:mb-12 fade-up" style={{ color: 'var(--burg)' }}>Skills &amp; Technologies</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SKILL_GROUPS.map((group, gi) => (
            <div key={gi} className={`p-6 md:p-8 relative fade-up${gi > 0 ? ` delay-${gi}` : ''}`} style={{ border: '1px solid var(--border-color)', transition: 'box-shadow 250ms ease' }} onMouseEnter={e => (e.currentTarget.style.boxShadow = '3px 3px 0 var(--lavender)')} onMouseLeave={e => (e.currentTarget.style.boxShadow = '')}>
              <h3 className="font-cormorant font-semibold text-[22px] mb-5 pb-3" style={{ color: 'var(--burg)', borderBottom: '1px solid var(--border-color)' }}>{group.title}</h3>
              <div className="flex flex-col gap-2">
                {group.skills.map(sk => (
                  <div key={sk.name} className="flex items-center justify-between text-[13px]" style={{ color: 'var(--text-muted)' }}>
                    <span>{sk.name}</span>
                    <div className="w-20 h-[3px] relative overflow-hidden" style={{ background: 'var(--border-color)' }}>
                      <div className="skill-bar" data-width={String(sk.w)} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-16 md:py-28 px-6 md:px-20 fade-up" style={{ background: 'var(--dark)' }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-wrap justify-between items-end gap-4 mb-10 md:mb-14">
            <div>
              <SectionLabel light>Work Experience</SectionLabel>
              <h2 className="font-cormorant font-semibold text-[36px] md:text-[40px]" style={{ color: 'var(--cream)' }}>Where I&apos;ve shipped</h2>
            </div>
            {/*
              ── RESUME LINK ────────────────────────────────────────────────
              Replace `href="#"` with the path to your resume PDF.
              Put your resume file in the `public/` folder, e.g. public/resume.pdf,
              then set href="/resume.pdf" and add download="Natalie_Pham_Resume.pdf"
              ─────────────────────────────────────────────────────────────── */}
            <a href="#" className="font-dm-mono text-[10px] tracking-[0.14em] uppercase no-underline px-[1.6rem] py-[0.7rem] transition-all duration-200 self-end" style={{ color: 'var(--cream)', border: '1px solid rgba(245,240,232,0.3)', background: 'transparent' }} onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(245,240,232,0.7)')} onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(245,240,232,0.3)')}>Download CV →</a>
          </div>
          <div className="flex flex-col">
            {EXPERIENCES.map((exp, i) => (
              <div key={i} className={`exp-row${openExp === i ? ' exp-item-open' : ''}`} style={{ borderBottom: i === EXPERIENCES.length - 1 ? '1px solid rgba(245,240,232,0.07)' : undefined }} onClick={() => setOpenExp(openExp === i ? null : i)} onMouseEnter={e => (e.currentTarget.style.background = 'rgba(245,240,232,0.02)')} onMouseLeave={e => (e.currentTarget.style.background = openExp === i ? 'rgba(245,240,232,0.02)' : '')}>
                <div>
                  <div className="font-cormorant font-semibold text-[18px] md:text-[20px] leading-[1.2] mb-1" style={{ color: 'var(--cream)' }}>{exp.company}</div>
                  <div className="text-[11px] md:text-[12px] tracking-[0.02em]" style={{ color: 'rgba(245,240,232,0.45)' }}>{exp.role}</div>
                  <div className={`exp-body-mobile exp-body text-[12px] leading-[1.85] mt-1${openExp === i ? ' open' : ''}`} style={{ color: 'rgba(245,240,232,0.5)' }}>
                    {exp.body}
                    <div className="flex flex-wrap gap-1 mt-3">{exp.tags.map(tag => <span key={tag} className="font-dm-mono text-[8px] tracking-[0.1em] uppercase px-2 py-[2px]" style={{ color: 'var(--lavender)', border: '1px solid rgba(197,191,220,0.2)' }}>{tag}</span>)}</div>
                  </div>
                </div>
                <div className="exp-mid-col">
                  <div className={`exp-body text-[13px] leading-[1.85]${openExp === i ? ' open' : ''}`} style={{ color: 'rgba(245,240,232,0.5)' }}>
                    {exp.body}
                    <div className="flex flex-wrap gap-1 mt-3">{exp.tags.map(tag => <span key={tag} className="font-dm-mono text-[8px] tracking-[0.1em] uppercase px-2 py-[2px]" style={{ color: 'var(--lavender)', border: '1px solid rgba(197,191,220,0.2)' }}>{tag}</span>)}</div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="font-dm-mono text-[9px] tracking-[0.14em] whitespace-nowrap pt-[3px]" style={{ color: 'rgba(245,240,232,0.3)' }}>{exp.date}</div>
                  <div className="font-dm-mono text-[16px] leading-none exp-toggle" style={{ color: openExp === i ? 'var(--lavender)' : 'rgba(245,240,232,0.2)' }}>+</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={{ borderTop: '1px solid var(--border-color)' }}>
        <div className="two-col-grid items-start px-6 md:px-20 py-16 md:py-28 mx-auto max-w-[1200px]">
          <div className="fade-up">
            <SectionLabel>Get In Touch</SectionLabel>
            <h2 className="font-cormorant font-semibold leading-[1.1] mb-5" style={{ fontSize: 'clamp(34px,4vw,56px)', color: 'var(--burg)' }}>Let&apos;s build something <em className="font-light not-italic" style={{ color: 'var(--text)' }}>together.</em></h2>
            <p className="text-[14px] leading-[1.9] mb-10" style={{ color: 'var(--text-muted)' }}>I&apos;m always open to new opportunities, exciting projects, and conversations about the future of the web. Whether you want to collaborate or just say hello — I&apos;d love to hear from you.</p>
            <div className="flex flex-col gap-4">
              {[
                { label: 'Email', value: 'natalieqpham5@gmail.com', href: 'mailto:natalieqpham5@gmail.com' },
                { label: 'Location', value: 'New York, NY', href: null },
                { label: 'LinkedIn', value: 'linkedin.com/in/nataliepham25', href: 'https://www.linkedin.com/in/nataliepham25/' },
                { label: 'GitHub', value: 'github.com/nataliepham25', href: 'https://github.com/nataliepham25' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-4 text-[13px]" style={{ color: 'var(--text-muted)' }}>
                  <span className="font-dm-mono text-[9px] tracking-[0.18em] uppercase min-w-[64px]" style={{ color: 'var(--lavender-dim)' }}>{item.label}</span>
                  {item.href ? <a href={item.href} className="no-underline" style={{ color: 'var(--burg)' }}>{item.value}</a> : <span>{item.value}</span>}
                </div>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="flex flex-wrap items-center justify-between gap-4 px-6 md:px-20 py-7" style={{ background: '#130809', borderTop: '1px solid rgba(245,240,232,0.05)' }}>
        <div className="font-cormorant text-[16px] font-semibold" style={{ color: 'rgba(245,240,232,0.5)' }}>Natalie <em className="font-light not-italic" style={{ color: 'var(--lavender-dim)' }}>Pham</em></div>
        <ul className="flex flex-wrap gap-5 md:gap-7 list-none m-0 p-0">
          {['about', 'projects', 'experience', 'contact'].map(s => <li key={s}><a href={`#${s}`} className="font-dm-mono text-[9px] tracking-[0.16em] uppercase no-underline transition-colors duration-200" style={{ color: 'rgba(245,240,232,0.25)' }} onMouseEnter={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.6)')} onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.25)')}>{s}</a></li>)}
        </ul>
        <div className="font-dm-mono text-[9px] tracking-[0.08em]" style={{ color: 'rgba(245,240,232,0.18)' }}>Full Stack Developer &amp; PM · NYC · © 2026</div>
      </footer>

      {/* Chat widget */}
      <ChatWidget />

    </div>
  )
}
