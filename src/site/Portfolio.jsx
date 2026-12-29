import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { apiFetch } from '../lib/api.js'
import { education, experience, profile, projects, stack } from '../data/resume.js'

const THEMES = ['orange', 'blue', 'green', 'violet', 'red', 'teal']

// A random accent color on every page load. ?theme=blue still forces one.
const forced = new URLSearchParams(window.location.search).get('theme')
const THEME = THEMES.includes(forced) ? forced : THEMES[Math.floor(Math.random() * THEMES.length)]

const NAV = [
  ['Work', '#work'],
  ['Experience', '#experience'],
  ['Skills', '#stack'],
  ['Contact', '#contact'],
]

function Label({ children }) {
  return <p className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">{children}</p>
}

function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: 'easeOut', delay }}
    >
      {children}
    </motion.div>
  )
}

function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const ids = NAV.map(([, h]) => h.slice(1))
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])
  return active
}

function Header() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection()
  return (
    <header className="sticky top-0 z-30 border-b-2 border-black bg-[#f7f7f7]/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-display text-lg font-bold tracking-tight">
          {profile.name}
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className="nav-link" data-active={active === href.slice(1)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="#contact" className="btn-solid hidden text-sm sm:inline-flex">
            Get in touch
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="rounded-md border-2 border-black p-2 md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t-2 border-black bg-[#f7f7f7] md:hidden">
          {[...NAV, ['Get in touch', '#contact']].map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="block border-b border-neutral-300 px-5 py-4 font-display text-lg font-bold last:border-b-0"
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

const STATS = [
  ['8+', 'production apps shipped'],
  ['2+', 'concurrent client products'],
  ['Jan 2025', 'freelancing full time'],
  ['AI + ML', 'LLM chatbot, drowsy-driver model'],
]

function Marquee() {
  const items = ['React', 'Next.js', 'React Native', 'Node.js', 'Python', 'SQL', 'Power BI', 'PostgreSQL', 'Supabase', 'Firebase', 'LLM APIs', 'TypeScript']
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden border-y-2 border-black bg-black py-4" aria-hidden="true">
      <div className="marquee">
        {row.map((t, i) => (
          <span key={i} className="mx-6 flex items-center gap-12 font-display text-2xl font-bold uppercase tracking-tight text-white">
            {t}
            <span className="text-[var(--accent)]">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pt-24">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
        <Label>{profile.title}</Label>
      </div>
      <h1 className="mt-8 max-w-4xl font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
        I ship complete products, <span className="highlight">from database to AI.</span>
      </h1>
      <p className="mt-8 max-w-3xl text-lg leading-relaxed text-neutral-700">{profile.summary}</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <a href="#work" className="btn-solid">
          See my work
        </a>
        <a href={`mailto:${profile.email}`} className="btn-outline">
          {profile.email}
        </a>
      </div>
      <p className="mt-8 flex items-center gap-2 text-sm text-neutral-600">
        <MapPin className="h-4 w-4" /> {profile.location}
      </p>
      <dl className="mt-14 grid grid-cols-2 border-2 border-black bg-white lg:grid-cols-4" style={{ boxShadow: '6px 6px 0 var(--accent)' }}>
        {STATS.map(([num, label], i) => (
          <div key={label} className={`p-5 ${i % 2 === 1 ? 'border-l-2 border-black' : ''} ${i > 1 ? 'border-t-2 border-black lg:border-t-0' : ''} ${i > 0 ? 'lg:border-l-2 lg:border-black' : ''}`}>
            <dt className="font-display text-3xl font-extrabold tracking-tight">{num}</dt>
            <dd className="mt-1 text-sm text-neutral-600">{label}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Work() {
  return (
    <section id="work" className="border-y-2 border-black bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <Label>Selected projects</Label>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">Work</h2>
          </div>
          <span className="font-mono text-sm text-neutral-500">{String(projects.length).padStart(2, '0')} entries</span>
        </div>

        <ol className="mt-12 border-t-2 border-black">
          {projects.map((p, i) => (
            <motion.li
              key={p.name}
              className="border-b-2 border-black"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <article className="project-row grid gap-6 px-2 py-8 md:grid-cols-12 md:px-4">
                <div className="row-num font-mono text-sm text-neutral-500 transition-colors md:col-span-1">{String(i + 1).padStart(2, '0')}</div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-2xl font-bold tracking-tight">{p.name}</h3>
                  <p className="mt-1 text-sm text-neutral-600">{p.tagline}</p>
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="link-arrow mt-5 text-sm font-semibold"
                    >
                      {p.liveUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')} <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
                <div className="md:col-span-7">
                  <ul className="space-y-2 leading-relaxed text-neutral-800">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[color:var(--accent)]" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <li key={t} className="tag">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <Reveal className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <Label>Experience</Label>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight">Where I've been working</h2>
        </div>
        <div className="md:col-span-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-2xl font-bold">{experience.role}</h3>
            <span className="font-mono text-sm text-neutral-500">{experience.period}</span>
          </div>
          <p className="mt-1 text-neutral-600">{experience.company}</p>
          <ul className="mt-6 space-y-3 text-lg leading-relaxed text-neutral-800">
            {experience.points.map((pt) => (
              <li key={pt} className="flex gap-3">
                <span className="mt-3 h-1.5 w-1.5 shrink-0 bg-[color:var(--accent)]" />
                {pt}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal className="mt-16 border-t-2 border-black pt-10">
        <Label>Education</Label>
        <ul className="mt-6 divide-y divide-neutral-300">
          {education.map((e) => (
            <li key={e.degree} className="grid gap-1 py-5 md:grid-cols-12 md:gap-6">
              <h3 className="font-display text-xl font-bold md:col-span-5">{e.degree}</h3>
              <p className="text-neutral-700 md:col-span-5">{e.school}</p>
              <p className="font-mono text-sm text-neutral-500 md:col-span-2 md:text-right">
                {e.year} · CGPA {e.cgpa}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}

function Stack() {
  return (
    <section id="stack" className="border-y-2 border-black bg-[color:var(--accent)]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-black/70">Skills</p>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight">Tools I use</h2>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map(([group, items]) => (
            <div key={group}>
              <h3 className="border-b-2 border-black pb-2 font-display text-lg font-bold">{group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((i) => (
                  <li key={i} className="chip">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const initial = { name: '', email: '', message: '' }

function Contact() {
  const [form, setForm] = useState(initial)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState(null)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setStatus(null)
    try {
      await apiFetch('/api/contact', { method: 'POST', body: JSON.stringify(form) })
      setForm(initial)
      setStatus({ ok: true, text: 'Message sent. I will reply by email.' })
    } catch (err) {
      setStatus({ ok: false, text: err?.message || 'Could not send the message. Please email me directly.' })
    } finally {
      setBusy(false)
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Label>Contact</Label>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">Have something to build?</h2>
          <p className="mt-5 text-neutral-700">
            Tell me what the business does and what is slowing it down. I reply to every message.
          </p>
          <ul className="mt-8 space-y-3 text-[15px] font-medium">
            <li>
              <a className="link-arrow" href={`mailto:${profile.email}`}>
                <Mail className="h-4 w-4" /> {profile.email}
              </a>
            </li>
            <li>
              <a className="link-arrow" href="tel:+918053317489">
                <Phone className="h-4 w-4" /> {profile.phone}
              </a>
            </li>
            <li>
              <a className="link-arrow" href="https://www.linkedin.com/in/azad-gupta-6619692ba/" target="_blank" rel="noreferrer">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </li>
            <li>
              <a className="link-arrow" href="https://github.com/azadgupta1010" target="_blank" rel="noreferrer">
                <Github className="h-4 w-4" /> github.com/azadgupta1010
              </a>
            </li>
          </ul>
        </div>

        <form onSubmit={submit} className="space-y-5 md:col-span-7">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="field-label">Name</span>
              <input className="field" value={form.name} onChange={set('name')} autoComplete="name" required minLength={2} />
            </label>
            <label className="block">
              <span className="field-label">Email</span>
              <input className="field" type="email" value={form.email} onChange={set('email')} autoComplete="email" required />
            </label>
          </div>
          <label className="block">
            <span className="field-label">Project details</span>
            <textarea className="field min-h-[160px] resize-y" value={form.message} onChange={set('message')} required minLength={10} />
          </label>
          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" disabled={busy} className="btn-solid disabled:opacity-50">
              {busy ? 'Sending…' : 'Send message'}
            </button>
            {status && (
              <p role="status" className={`text-sm font-medium ${status.ok ? 'text-emerald-700' : 'text-red-700'}`}>
                {status.text}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}

export default function Portfolio() {
  return (
    <div data-theme={THEME} className="min-h-screen bg-[#f7f7f7] font-sans text-black">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Experience />
        <Stack />
        <Contact />
      </main>
      <footer className="border-t-2 border-black">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-neutral-600 sm:px-8">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <a href="#top" className="font-medium text-black hover:underline">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  )
}

