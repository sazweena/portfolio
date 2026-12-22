import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Trophy,
  Medal,
  Star,
  Globe,
  Search,
  Workflow,
  ArrowRight,
  ArrowUpRight,
  Download,
  Linkedin,
  Mail,
  Menu,
  X,
  Play,
  Briefcase,
  Mic,
  Users,
  GraduationCap,
  Check,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

// Base path for files in /public ("/" locally and on Vercel, "/portfolio/" on GitHub Pages)
const B = import.meta.env.BASE_URL

/* ================================================================
   CONTENT: edit everything about the site here
================================================================ */
const PROFILE = {
  name: 'Nur Syazwina',
  short: 'Wina',
  email: 'syazwiiena@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nur-syazwina-ismahadi-178675369/',
  cv: B + 'Nur-Syazwina-CV.pdf',
  photo: B + 'me.jpg',
  cgpa: '3.90',
}

const NAV = [
  { label: 'Work', href: '#work' },
  { label: 'Wins', href: '#wins' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Journey', href: '#journey' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

const INTRO =
  'I’m Wina, an Entrepreneurship student at UKM who turns messy business problems into working systems: research first, then a prototype people can actually click. Case competition champion, campus ambassador and builder.'

const STATS = [
  { target: 20, suffix: '', label: 'Competitions joined', note: 'Since Sept 2025' },
  { target: 9, suffix: '', label: 'Systems built', note: 'Apps, tools and websites' },
  { target: 6, suffix: '', label: 'Placings', note: 'Champion, runner-ups & semi-finals' },
  { target: 90, suffix: 'k+', label: 'People reached', note: 'Econinja programmes & campaigns' },
]

const WINS = [
  { icon: Trophy, rank: 'Champion', event: 'Young CEO Challenge 2026', detail: 'Three rounds: live sourcing simulation, parliamentary debate and a final startup pitch at Mercu Maybank, with HalalLoop.', tone: 'gold' },
  { icon: Medal, rank: '1st Runner-Up', event: 'GoIT: TATA x AICB 2026', detail: '2nd out of 13 competing teams.', tone: 'silver' },
  { icon: Medal, rank: '2nd Runner-Up', event: 'LSE Economic Leadership Forum 2026', detail: 'Top 6 of 35 teams (~135 students).', tone: 'bronze' },
  { icon: Star, rank: 'Top 13 of 467', event: 'Sime Darby Property Universities Hackathon 2026', detail: 'Semi-finalist with Teduh, a shade and safe-crossing planner for township residents.', tone: 'green' },
  { icon: Star, rank: 'Top 40 of 400', event: 'Talentbank Boardroom Challenge 2025', detail: 'Semi-finalist; Top 40 Finalist certificate.', tone: 'green' },
  { icon: Star, rank: 'Semi-Finalist', event: 'Malaysian Public Policy Competition 2026', detail: 'National public policy competition.', tone: 'green' },
]

const PROGRAMMES = [
  'Bainworks 2026 · Bain & Company (1 of 29)',
  'SOCIAL Consult · mentored by BCG (1 of 20)',
  'Onn Leadership Accelerator · Fellow (1 of 20)',
  'Axiata ULDP 2026 · Top 25 of 94',
  'ADLP for Girls x Codex · 1 of 79 from 519',
  'Aspire Leaders Program 2026',
]

// status: 'live' (public link) | 'demo' (prototype) | 'building'
// video: YouTube id for the "Watch demo" button
const PROJECTS = [
  {
    name: 'HalalLoop',
    tagline: 'Shared halal-certified lorries for small exporters, with a verifiable Halal Passport.',
    from: 'Young CEO Challenge 2026 (Champion) → Shark Tank IIUM → Venture Grand Prix',
    image: B + 'projects/halalloop.jpg',
    url: 'https://sazweena.github.io/halalloop/',
    status: 'live',
    tags: ['Web app', '3D tracking', 'Unit economics'],
    featured: true,
  },
  {
    name: 'Teduh',
    tagline: 'Planner that shows developers which streets need shade and safe crossings first.',
    from: 'Sime Darby Property Hackathon 2026 · Top 13 of 467',
    image: B + 'projects/teduh.jpg',
    url: 'https://sazweena.github.io/teduh-demo/',
    video: 'pJb25ClTzSk',
    status: 'live',
    tags: ['Map', 'Urban data', 'Prototype'],
  },
  {
    name: 'Care Connect',
    tagline: 'One personal info pack for every disrupted passenger: told early, rebooked, cared for.',
    from: 'MAG Business Case Challenge 2026',
    image: B + 'projects/careconnect.jpg',
    video: '70B2W1h3X2w',
    status: 'demo',
    tags: ['Aviation', 'CX', 'App mock-up'],
  },
  {
    name: 'Honeypot: Factory Guardian',
    tagline: 'AI agents that slip known-fake certificates in to test whether factory checkers catch them.',
    from: 'Sunway x Kiro Cybersecurity Hackathon 2026',
    image: B + 'projects/honeypot.jpg',
    video: 'V6Fud2qAS-U',
    status: 'demo',
    tags: ['Cybersecurity', 'AI agents', 'Simulation'],
  },
  {
    name: 'Satu Langkah',
    tagline: 'KSSR word app with Cil si Kancil for autistic pupils, Standard 1–3.',
    from: 'Festival of Idea 2026 · Innovation Challenge',
    image: B + 'projects/satulangkah.jpg',
    url: 'https://sazweena.github.io/satu-langkah/',
    status: 'live',
    tags: ['Edutainment', 'Accessibility', 'App'],
  },
  {
    name: 'ScamBoo',
    tagline: 'Helps older adults recognise scam calls and reach family or NSRC 997.',
    from: 'Dormathon Hack 2026',
    image: B + 'projects/scamboo.jpg',
    status: 'demo',
    tags: ['Scam safety', 'Bilingual', 'Prototype'],
  },
  {
    name: 'shOpKU',
    tagline: 'Marketplace prototype for products and services from OKU entrepreneurs.',
    from: 'UKM course project',
    image: B + 'projects/shopku.jpg',
    url: 'https://sazweena.github.io/shopku/',
    status: 'live',
    tags: ['Marketplace', 'Inclusion', 'Web'],
  },
  {
    name: 'CityScape',
    tagline: 'Premium animated website for a landscaping company.',
    from: 'Client-style website build',
    image: B + 'projects/cityscape.jpg',
    url: 'https://cityscapers-omega.vercel.app/',
    status: 'live',
    tags: ['Website', 'React', 'GSAP'],
  },
  {
    name: 'Invoicer',
    tagline: 'Fill a form → preview the PDF invoice → approve → emailed and logged to Google Sheets.',
    from: 'My own business automation',
    status: 'building',
    tags: ['Automation', 'Gmail', 'Sheets'],
  },
]

const LEADERSHIP = [
  { kind: 'Ambassador', role: 'Campus Ambassador', org: 'RHB Banking Group', when: 'Feb 2026 – now', text: 'Leading Odyssey Money Fest at UKM for 300+ students; secured 100% of event funding from sponsors. Speaker at RHB Kewangan Pelajar 2026.' },
  { kind: 'Ambassador', role: 'Campus Champ', org: 'Ernst & Young (EY)', when: 'Jun 2026 – now', text: 'Launched a student engagement programme reaching 150+ students, preparing them for case competitions.' },
  { kind: 'Ambassador', role: 'Campus Ambassador', org: 'Hong Leong Bank', when: 'Jul 2026 – now', text: 'Leading UKM’s entry in the three-month Campus Impact Challenge and the bank’s campus events.' },
  { kind: 'Club', role: 'Vice President I', org: 'UNESCO UKM', when: 'Jun 2026 – now', text: 'Second-in-command: oversee the high committee, approve programme proposals, design an all-17-SDG flagship.' },
  { kind: 'Club', role: 'Research Director', org: 'iCube International', when: 'Dec 2025 – now', text: 'Wrote the Ignite 2026 case (360+ registrations, 80 submissions); lead a research series on 10+ companies and a podcast with 20+ leaders.' },
  { kind: 'Fellowship', role: 'National Leadership Fellow', org: 'Onn Leadership Accelerator, IDO', when: 'Aug 2025 – Aug 2026', text: '1 of 20 youth leaders nationwide; fully-funded fellowship worth RM47,000+ per participant.' },
  { kind: 'Consulting', role: 'Student Consultant', org: 'Malaysian SOCIAL Project (BCG-mentored)', when: 'Jul – Oct 2026', text: '9-week strategy engagement: diagnosed an NGO’s operational challenges and designed a tailored solution.' },
  { kind: 'Speaking', role: 'Invited Speaker', org: 'Kolej Matrikulasi Johor', when: '2026', text: 'Spoke to 800+ students about degree choices after matriculation.' },
]

const WORK = [
  { role: 'Operations Associate Intern', org: 'Axiata Foundation', when: 'Apr – Aug 2026', text: 'Turned a manual HR leave process into an automated tracker (8% faster) and merged a scattered legal database into one system.' },
  { role: 'Co-Founder & Programme Director', org: 'Econinja Sdn. Bhd.', when: 'Feb 2026 – now', text: 'Sustainability camps and campaigns reaching 20,000+ people; a digital campaign that drew 70,000+. Earth Hour 2026 speaker.' },
]

const JOURNEY = [
  { period: 'Sep 2025', items: [{ name: 'Talentbank Boardroom Challenge', result: 'Top 40 of 400 · Semi-Finals' }] },
  { period: 'Oct 2025', items: [{ name: 'Case4Impact 2025' }] },
  {
    period: 'Aug 2026',
    items: [
      { name: 'Malaysian Public Policy Competition (MPPC)', result: 'Semi-Finalist' },
      { name: 'LSE Economic Leadership Forum (ELF)', result: '2nd Runner-Up', win: true },
    ],
  },
  {
    period: 'Sep 2026',
    items: [
      { name: 'Shopee TH Ultimate Case Challenge' },
      { name: 'Mastercard Future Advisors Challenge' },
      { name: 'Young CEO Challenge (YCC)', result: 'Champion', win: true, built: 'HalalLoop' },
    ],
  },
  {
    period: 'Oct 2026',
    items: [
      { name: 'Dormathon Hack', built: 'ScamBoo' },
      { name: 'NextGen ESG Sprint' },
      { name: 'Sime Darby Property Universities Hackathon', result: 'Top 13 of 467', built: 'Teduh' },
      { name: 'Case4Impact 2026' },
      { name: 'TikTok Shop Regional Case Challenge' },
      { name: 'GoIT: TATA x AICB', result: '1st Runner-Up', win: true },
    ],
  },
  {
    period: 'Nov 2026',
    items: [
      { name: 'Festival of Idea · Innovation Challenge', built: 'Satu Langkah' },
      { name: 'Pitch Perfect 2026 · M&A' },
      { name: 'AMEU IRH x Next Gen Devil’s Advocate Stock Pitch' },
    ],
  },
  {
    period: 'Dec 2026',
    items: [
      { name: 'MAG Business Case Challenge · MY Chapter', built: 'Care Connect' },
      { name: 'Sunway x Kiro Cybersecurity Hackathon', built: 'Honeypot' },
      { name: 'Peakathon 2026' },
      { name: 'Venture Grand Prix', built: 'HalalLoop' },
    ],
  },
]

const MOMENTS = [
  { src: B + 'photos/sime-darby.jpg', caption: 'Sime Darby Property Universities Hackathon 2026 · Top 13 of 467' },
  { src: B + 'photos/lse-elf.jpg', caption: '2nd Runner-Up · LSE Economic Leadership Forum 2026' },
  { src: B + 'photos/mastercard.jpg', caption: 'Mastercard Future Advisors Challenge 2026' },
  { src: B + 'photos/team-selfie.jpg', caption: 'With the team', wide: true },
  { src: B + 'photos/axiata.jpg', caption: 'Axiata Foundation' },
  { src: B + 'photos/axiata-hq.jpg', caption: 'At Axiata HQ', wide: true },
  { src: B + 'photos/speaking.jpg', caption: 'On stage, speaking' },
  { src: B + 'photos/ey-cohort.jpg', caption: 'EY Campus Champ cohort' },
  { src: B + 'photos/case-day.jpg', caption: 'Competition day' },
  { src: B + 'photos/friends.jpg', caption: 'Case competition friends', wide: true },
]

const CERTS = [
  { src: B + 'certs/axiata-uldp-top25.jpg', title: 'Top 25 Performers · Axiata ULDP 2026' },
  { src: B + 'certs/talentbank-top40.jpg', title: 'Top 40 Finalist · Talentbank Boardroom Challenge 2025' },
  { src: B + 'certs/sls-achievement.jpg', title: 'Certificate of Achievement · Strategic Leadership Summit 2026' },
  { src: B + 'certs/umes-2026.jpg', title: 'UM Economics Summit 2026' },
  { src: B + 'certs/sunway-planetary-health.jpg', title: 'Rapporteur · Sunway Planetary Health Short Course' },
  { src: B + 'certs/asian-consulting-conference.jpg', title: 'Asian Consulting Conference 2025' },
]

const SERVICES = [
  { icon: Workflow, title: 'AI automation', text: 'Connect Gmail, Google Sheets, forms and your CRM so leads get answered and invoices get sent without copy-paste.', points: ['Workflow automation', 'AI assistants & chatbots', 'Trackers & dashboards'] },
  { icon: Globe, title: 'Websites & prototypes', text: 'Fast, modern landing pages and clickable prototypes that make an idea easy to test or pitch.', points: ['Landing pages', 'Interactive prototypes', 'Live demo links'] },
  { icon: Search, title: 'Research & pitch decks', text: 'Market research, competitor analysis and decks sharpened by 20 case competitions.', points: ['Market & competitor research', 'Business cases', 'Pitch decks'] },
]

/* ================================================================
   Helpers
================================================================ */
function useReveal(ref) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.batch('.reveal', {
        start: 'top 90%',
        once: true,
        onEnter: (els) => gsap.fromTo(els, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.07 }),
      })
    }, ref)
    return () => ctx.revert()
  }, [ref])
}

function SectionHead({ eyebrow, title, accent, text }) {
  return (
    <div className="reveal opacity-0 max-w-3xl mb-12 sm:mb-16">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="font-display font-semibold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.02] tracking-tight">
        {title}
        {accent && <span className="block text-primary">{accent}</span>}
      </h2>
      {text && <p className="text-muted text-lg mt-5 leading-relaxed">{text}</p>}
    </div>
  )
}

function CountUp({ target, duration = 1600 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    let started = false
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || started) return
        started = true
        const t0 = performance.now()
        const step = (now) => {
          const p = Math.min((now - t0) / duration, 1)
          setCount(Math.round(target * (1 - Math.pow(1 - p, 3))))
          if (p < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      },
      { threshold: 0.4 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [target, duration])
  return <span ref={ref}>{count}</span>
}

function Modal({ onClose, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])
  return (
    <div className="fixed inset-0 z-[80] bg-deep/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8" onClick={onClose} role="dialog" aria-modal="true">
      <button className="absolute top-5 right-5 p-2 bg-raised border border-divider text-ink hover:text-primary" aria-label="Close">
        <X className="h-5 w-5" />
      </button>
      <div onClick={(e) => e.stopPropagation()} className="w-full flex justify-center">
        {children}
      </div>
    </div>
  )
}

function TerminalBar({ label }) {
  return (
    <div className="flex items-center justify-between px-4 py-2.5 border-b border-divider">
      <span className="flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-primary" />
        <span className="h-2.5 w-2.5 rounded-full bg-divider" />
        <span className="h-2.5 w-2.5 rounded-full bg-divider" />
      </span>
      <span className="font-mono text-[11px] text-primary/80">{label}</span>
    </div>
  )
}

/* ================================================================
   Signature graphics
================================================================ */
// Animated field of ASCII characters, glowing green (hero background)
function AsciiField() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const chars = ' .,:-=+*xX%S#@0'
    const cell = 14
    let w, h, cols, rows, raf, last = 0, visible = true
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.font = `600 ${cell - 2}px "JetBrains Mono", monospace`
      ctx.textBaseline = 'top'
      cols = Math.ceil(w / (cell * 0.72))
      rows = Math.ceil(h / cell)
    }

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      const time = t / 1000
      const cw = cell * 0.72
      for (let y = 0; y < rows; y++) {
        const ny = y / rows
        // brightest at the top, fading down (like the reference)
        const fall = Math.max(0, 1 - ny * 1.35)
        if (fall <= 0) continue
        for (let x = 0; x < cols; x++) {
          const nx = x / cols
          const wave =
            Math.sin(nx * 9 + time * 0.6) * 0.5 +
            Math.sin(ny * 7 - time * 0.4 + nx * 3) * 0.5 +
            Math.sin((nx + ny) * 14 + time * 0.9) * 0.35
          const v = ((wave + 1.35) / 2.7) * fall
          if (v < 0.12) continue
          const ci = Math.min(chars.length - 1, Math.floor(v * chars.length))
          ctx.fillStyle = `rgba(${Math.round(120 + 80 * v)}, ${Math.round(200 + 55 * v)}, ${Math.round(90 + 40 * v)}, ${Math.min(0.85, v * 0.95)})`
          ctx.fillText(chars[ci], x * cw, y * cell)
        }
      }
    }

    const loop = (t) => {
      raf = requestAnimationFrame(loop)
      if (!visible || t - last < 50) return // ~20 fps
      last = t
      draw(t)
    }

    resize()
    window.addEventListener('resize', resize)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)
    if (reduce) draw(0)
    else raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      io.disconnect()
    }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />
}

// Pixel sparkle stars
const STAR_POS = [
  [6, 12], [14, 70], [22, 35], [31, 88], [40, 18], [48, 60], [57, 8], [63, 78], [71, 42], [79, 92], [86, 22], [93, 66], [10, 50], [36, 95], [67, 28], [90, 45],
]
function PixelStars() {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
      {STAR_POS.map(([x, y], i) => (
        <svg key={i} viewBox="0 0 7 7" className="absolute animate-twinkle text-primary" style={{ left: `${x}%`, top: `${y}%`, width: i % 3 ? 9 : 14, animationDelay: `${(i * 0.37) % 3}s` }} shapeRendering="crispEdges">
          <path fill="currentColor" d="M3 0h1v2H3zM3 5h1v2H3zM0 3h2v1H0zM5 3h2v1H5zM3 3h1v1H3z" />
        </svg>
      ))}
    </div>
  )
}

/* ================================================================
   Navbar
================================================================ */
function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl glass border border-divider px-4 sm:px-5 py-2.5">
        <div className="flex items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-2.5">
            <span className="relative h-6 w-6">
              <span className="absolute left-0 top-0 h-3 w-3 bg-primary" />
              <span className="absolute right-0 bottom-0 h-3 w-3 bg-ink" />
            </span>
            <span className="font-display font-semibold text-lg text-ink">{PROFILE.short.toLowerCase()}.builds</span>
          </a>
          <div className="hidden lg:flex items-center gap-7">
            {NAV.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-ink/70 hover:text-primary transition-colors">
                {l.label}
              </a>
            ))}
          </div>
          <a href={PROFILE.cv} download className="hidden lg:inline-flex btn-lime !px-4 !py-2 text-sm">
            <Download className="h-4 w-4" /> Download CV
          </a>
          <button onClick={() => setOpen(true)} className="lg:hidden p-2 text-ink" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      <div className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-deep/90 backdrop-blur-xl" onClick={() => setOpen(false)} />
        <div className={`absolute top-0 inset-x-0 bg-surface border-b border-divider px-6 pt-7 pb-10 transition-transform duration-300 ${open ? 'translate-y-0' : '-translate-y-full'}`}>
          <div className="flex items-center justify-between mb-8">
            <span className="font-display font-semibold text-xl">{PROFILE.name}</span>
            <button onClick={() => setOpen(false)} className="p-2 bg-raised border border-divider" aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>
          {NAV.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block font-display text-3xl py-3 border-b border-divider hover:text-primary">
              {l.label}
            </a>
          ))}
          <a href={PROFILE.cv} download className="mt-8 btn-lime w-full">
            <Download className="h-4 w-4" /> Download CV
          </a>
        </div>
      </div>
    </>
  )
}

/* ================================================================
   Hero
================================================================ */
const STATUS_WORDS = ['researching', 'prototyping', 'pitching', 'shipping']

function Hero() {
  const ref = useRef(null)
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % STATUS_WORDS.length), 2200)
    const ctx = gsap.context(() => {
      gsap.from('.hero-in', { y: 30, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 0.15 })
      gsap.from('.hero-card', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.15, delay: 0.4 })
    }, ref)
    return () => {
      clearInterval(t)
      ctx.revert()
    }
  }, [])

  return (
    <section id="home" ref={ref} className="relative min-h-[100dvh] overflow-hidden flex items-center">
      <div className="absolute inset-x-0 top-0 h-[75%]">
        <AsciiField />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_115%,rgba(34,197,94,0.35),transparent_55%)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-10 pt-32 pb-36 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <div className="hero-in inline-flex flex-wrap items-center gap-2 font-mono text-xs bg-deep/80 border border-divider px-3 py-1.5 text-primary">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Open to freelance & internships
            <span className="text-muted">· based in Malaysia</span>
          </div>
          <div className="hero-in flex flex-wrap gap-2 mt-3">
            <span className="tag border-primary/50 bg-primary/10 text-primary">Champion · YCC 2026</span>
            <span className="tag border-divider bg-deep/80 text-ink/85">UKM · CGPA {PROFILE.cgpa}</span>
            <span className="tag border-divider bg-deep/80 text-ink/85">Automation · Websites · Research</span>
          </div>
          <h1 className="font-display font-semibold tracking-tight leading-[0.95] mt-7 text-5xl sm:text-6xl md:text-7xl">
            <span className="hero-in block text-ink">Strategist</span>
            <span className="hero-in block text-ink">who <span className="text-primary">builds.</span></span>
          </h1>
          <p className="hero-in text-muted text-lg mt-7 max-w-xl leading-relaxed">{INTRO}</p>
          <div className="hero-in mt-9 flex flex-col sm:flex-row gap-3">
            <a href="#work" className="btn-lime group">
              See what I’ve built <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a href="#contact" className="btn-ghost">
              <Mail className="h-4 w-4" /> Work with me
            </a>
          </div>
          <div className="hero-in mt-3 flex gap-3">
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn-ghost !px-4 !py-2.5 text-sm"><Linkedin className="h-4 w-4" /> LinkedIn</a>
            <a href={`mailto:${PROFILE.email}`} className="btn-ghost !px-4 !py-2.5 text-sm"><Mail className="h-4 w-4" /> Email</a>
          </div>
        </div>

        <div className="lg:col-span-5 relative mx-auto w-full max-w-[380px]">
          <div className="hero-card bg-deep/95 border border-divider shadow-[0_0_60px_rgba(74,222,128,0.12)]">
            <TerminalBar label="~/wina/portrait.jpg" />
            <div className="relative aspect-[4/5] overflow-hidden">
              <img src={PROFILE.photo} alt={`Portrait of ${PROFILE.name}`} className="h-full w-full object-cover object-top" />
              <div className="absolute inset-x-0 h-14 animate-scan-y pointer-events-none" style={{ background: 'linear-gradient(180deg, transparent, rgba(74,222,128,0.22), transparent)' }}>
                <div className="absolute top-1/2 inset-x-0 h-px bg-primary/80 shadow-[0_0_10px_#4ADE80]" />
              </div>
            </div>
            <div className="flex items-center justify-between px-4 py-2.5 border-t border-divider font-mono text-[11px]">
              <span className="flex items-center gap-2 text-primary">
                <span className="h-2 w-2 rounded-full bg-primary" /> {STATUS_WORDS[i]}<span className="animate-blink">_</span>
              </span>
              <span className="text-muted">UKM · {PROFILE.cgpa}</span>
            </div>
          </div>
          <div className="hero-card absolute -bottom-28 -left-4 sm:-left-14 bg-deep/95 border border-divider w-[230px] shadow-[0_0_40px_rgba(74,222,128,0.1)]">
            <div className="px-4 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Since Sept 2025</div>
            <div className="px-4 pb-3 pt-1 flex items-end gap-4 font-display text-primary">
              <div><div className="text-4xl font-semibold leading-none">20</div><div className="font-mono text-[10px] text-ink/70 mt-1">competitions</div></div>
              <span className="text-3xl text-divider leading-none">:</span>
              <div><div className="text-4xl font-semibold leading-none">09</div><div className="font-mono text-[10px] text-ink/70 mt-1">systems</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ================================================================
   Stats
================================================================ */
function Stats() {
  const ref = useRef(null)
  useReveal(ref)
  return (
    <section ref={ref} className="relative px-6 sm:px-10 pt-10 pb-6">
      <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 border border-divider bg-surface">
        {STATS.map((s, i) => (
          <div key={s.label} className={`reveal opacity-0 p-6 sm:p-8 border-divider ${i % 2 ? 'border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-muted">{s.label}</p>
            <div className="font-display font-semibold text-5xl sm:text-6xl text-primary mt-3 tabular-nums">
              <CountUp target={s.target} />
              {s.suffix}
            </div>
            <p className="text-muted text-sm mt-2">{s.note}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ================================================================
   Work
================================================================ */
const STATUS = {
  live: { text: 'Live', cls: 'text-primary border-primary/50 bg-deep/80' },
  demo: { text: 'Prototype', cls: 'text-lime border-lime/40 bg-deep/80' },
  building: { text: 'In development', cls: 'text-gold border-gold/40 bg-deep/80' },
}

function ProjectCard({ p, onVideo }) {
  const s = STATUS[p.status]
  return (
    <article className={`reveal opacity-0 card group flex flex-col overflow-hidden ${p.featured ? 'lg:col-span-2' : ''}`}>
      <div className={`relative overflow-hidden bg-deep border-b border-divider ${p.featured ? 'aspect-[16/8]' : 'aspect-[16/10]'}`}>
        {p.image ? (
          <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" className="h-full w-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700" />
        ) : (
          <div className="h-full w-full grid-lines flex items-center justify-center">
            <pre className="font-mono text-[11px] sm:text-xs text-primary/80 leading-relaxed">{`form.submit()
  → pdf.preview()
  → await approve()
  → gmail.send(invoice)
  → sheets.log(row)`}</pre>
          </div>
        )}
        {p.video && (
          <button onClick={() => onVideo(p)} className="absolute inset-0 flex items-center justify-center bg-deep/10 hover:bg-deep/45 transition group/play" aria-label={`Watch ${p.name} demo`}>
            <span className="flex h-14 w-14 items-center justify-center bg-lime text-deep shadow-[0_0_30px_rgba(198,255,77,0.4)] group-hover/play:scale-110 transition">
              <Play className="h-6 w-6 fill-current" />
            </span>
          </button>
        )}
        <span className={`tag absolute top-3 left-3 pointer-events-none ${s.cls}`}>● {s.text}</span>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <p className="font-mono text-[11px] text-primary/80">{p.from}</p>
        <h3 className="font-display font-semibold text-2xl text-ink mt-2">{p.name}</h3>
        <p className="text-muted text-[15px] mt-2 leading-relaxed flex-1">{p.tagline}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {p.tags.map((t) => (
            <span key={t} className="tag border-divider text-ink/60">{t}</span>
          ))}
        </div>
        {(p.url || p.video) && (
          <div className="flex flex-wrap gap-5 mt-5 pt-4 border-t border-divider text-sm">
            {p.url && (
              <a href={p.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-primary hover:underline">
                Open live <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {p.video && (
              <button onClick={() => onVideo(p)} className="inline-flex items-center gap-1.5 text-lime hover:underline">
                <Play className="h-3.5 w-3.5 fill-current" /> Watch demo
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

function Work() {
  const ref = useRef(null)
  const [video, setVideo] = useState(null)
  useReveal(ref)
  return (
    <section id="work" ref={ref} className="relative py-24 sm:py-32 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto">
        <SectionHead eyebrow="Systems I've built" title="Not just slides." accent="Working prototypes." text="For most competitions I go past the deck and build the thing, win or not. Open the live ones, or watch the demo videos." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.name} p={p} onVideo={setVideo} />
          ))}
        </div>
      </div>
      {video && (
        <Modal onClose={() => setVideo(null)}>
          <div className="w-full max-w-4xl bg-deep border border-divider">
            <TerminalBar label={`${video.name} · demo`} />
            <div className="aspect-video">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${video.video}?autoplay=1&rel=0`}
                title={`${video.name} demo video`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </div>
          </div>
        </Modal>
      )}
    </section>
  )
}

/* ================================================================
   Wins
================================================================ */
const TONES = {
  gold: 'border-gold/50 text-gold bg-gold/[0.06]',
  silver: 'border-slate-300/40 text-slate-200 bg-slate-200/[0.04]',
  bronze: 'border-orange-400/40 text-orange-300 bg-orange-400/[0.05]',
  green: 'border-primary/30 text-primary bg-primary/[0.04]',
}

function Wins() {
  const ref = useRef(null)
  useReveal(ref)
  return (
    <section id="wins" ref={ref} className="relative py-24 sm:py-32 px-6 sm:px-10 bg-deep border-y border-divider overflow-hidden">
      <PixelStars />
      <div className="relative max-w-6xl mx-auto">
        <SectionHead eyebrow="Wins & placings" title="On the podium." accent="And in the finals." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WINS.map((w, i) => {
            const Icon = w.icon
            return (
              <article key={w.event} className={`reveal opacity-0 border p-6 ${TONES[w.tone]}`}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em]">{String(i + 1).padStart(2, '0')}</span>
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                </div>
                <div className="font-display font-semibold text-3xl mt-5">{w.rank}</div>
                <h3 className="text-ink font-medium mt-1">{w.event}</h3>
                <p className="text-muted text-sm mt-3 leading-relaxed">{w.detail}</p>
              </article>
            )
          })}
        </div>
        <div className="reveal opacity-0 mt-12 border border-divider bg-surface/80 p-6">
          <p className="eyebrow flex items-center gap-2 mb-4"><GraduationCap className="h-4 w-4" /> Selected for</p>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5">
            {PROGRAMMES.map((p) => (
              <li key={p} className="flex items-start gap-2 text-sm text-ink/85"><Check className="h-4 w-4 text-primary shrink-0 mt-0.5" /> {p}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ================================================================
   Leadership & ambassador
================================================================ */
const KIND_ICON = { Ambassador: Mic, Club: Users, Fellowship: GraduationCap, Consulting: Briefcase, Speaking: Mic }

function Leadership() {
  const ref = useRef(null)
  useReveal(ref)
  return (
    <section id="leadership" ref={ref} className="relative py-24 sm:py-32 px-6 sm:px-10 overflow-hidden">
      <div className="absolute -right-40 top-20 h-[30rem] w-[30rem] dither-glow opacity-40" />
      <div className="relative max-w-6xl mx-auto">
        <SectionHead eyebrow="Leadership & ambassador roles" title="Clubs I lead." accent="Brands I represent." text="Three campus ambassador roles, two club leadership posts, a national fellowship and a BCG-mentored consulting project." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LEADERSHIP.map((l, i) => {
            const Icon = KIND_ICON[l.kind]
            return (
              <article key={l.org} className="reveal opacity-0 card p-6 flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/50 font-mono text-xs text-primary">{String(i + 1).padStart(2, '0')}</span>
                  <span className="tag border-divider text-muted"><Icon className="h-3 w-3" /> {l.kind}</span>
                </div>
                <h3 className="font-display font-semibold text-xl text-ink mt-5 leading-snug">{l.org}</h3>
                <p className="text-primary text-sm mt-1">{l.role}</p>
                <p className="font-mono text-[11px] text-muted mt-1">{l.when}</p>
                <p className="text-muted text-sm mt-4 leading-relaxed">{l.text}</p>
              </article>
            )
          })}
        </div>

        <div className="reveal opacity-0 mt-14">
          <p className="eyebrow mb-5 flex items-center gap-2"><Briefcase className="h-4 w-4" /> Work & ventures</p>
          <div className="grid md:grid-cols-2 gap-4">
            {WORK.map((w) => (
              <article key={w.org} className="card p-6">
                <p className="font-mono text-[11px] text-muted">{w.when}</p>
                <h3 className="font-display font-semibold text-xl text-ink mt-1">{w.role}</h3>
                <p className="text-primary text-sm">{w.org}</p>
                <p className="text-muted text-sm mt-3 leading-relaxed">{w.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ================================================================
   Journey
================================================================ */
function Journey() {
  const ref = useRef(null)
  useReveal(ref)
  return (
    <section id="journey" ref={ref} className="relative py-24 sm:py-32 px-6 sm:px-10 bg-deep border-y border-divider">
      <div className="max-w-5xl mx-auto">
        <SectionHead eyebrow="Competition journey" title="20 competitions." accent="Every one taught me something." text="Case challenges, hackathons and pitch competitions since September 2025. Gold marks a placing; green marks where I built a system." />
        <div className="relative">
          <div className="absolute left-[7px] sm:left-[127px] top-2 bottom-2 w-px bg-divider" />
          <div className="space-y-10">
            {JOURNEY.map((j) => (
              <div key={j.period} className="reveal opacity-0 relative grid sm:grid-cols-[110px_1fr] gap-3 sm:gap-10 pl-8 sm:pl-0">
                <div className="sm:text-right">
                  <span className="absolute left-0 sm:left-[120px] top-1 h-[15px] w-[15px] bg-deep border-2 border-primary" />
                  <span className="font-mono text-sm uppercase tracking-[0.15em] text-primary">{j.period}</span>
                </div>
                <div className="grid gap-2.5">
                  {j.items.map((it) => (
                    <div key={it.name} className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 border px-5 py-3.5 ${it.win ? 'border-gold/40 bg-gold/[0.05]' : 'border-divider bg-surface'}`}>
                      <span className="font-medium text-ink">{it.name}</span>
                      <span className="flex flex-wrap gap-2">
                        {it.result && <span className={`tag ${it.win ? 'text-gold border-gold/40' : 'text-ink/80 border-divider'}`}>{it.win ? '🏆 ' : ''}{it.result}</span>}
                        {it.built && <span className="tag text-primary border-primary/40">⚙ Built {it.built}</span>}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ================================================================
   Moments (photos)
================================================================ */
function Moments() {
  const ref = useRef(null)
  const [open, setOpen] = useState(null)
  useReveal(ref)
  return (
    <section id="moments" ref={ref} className="relative py-24 sm:py-32 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto">
        <SectionHead eyebrow="Moments" title="Behind the" accent="pitches." />
        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[200px] sm:auto-rows-[240px] gap-3 grid-flow-dense">
          {MOMENTS.map((m) => (
            <button key={m.src} onClick={() => setOpen(m)} className={`reveal opacity-0 group relative overflow-hidden border border-divider bg-surface text-left ${m.wide ? 'col-span-2' : 'row-span-2'}`}>
              <img src={m.src} alt={m.caption} loading="lazy" className="h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-700" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep via-deep/70 to-transparent px-4 pb-3 pt-10 font-mono text-[11px] text-ink/90">{m.caption}</span>
            </button>
          ))}
        </div>
      </div>
      {open && (
        <Modal onClose={() => setOpen(null)}>
          <figure className="max-w-3xl">
            <img src={open.src} alt={open.caption} className="max-h-[80vh] w-auto mx-auto border border-divider" />
            <figcaption className="font-mono text-xs text-muted text-center mt-3">{open.caption}</figcaption>
          </figure>
        </Modal>
      )}
    </section>
  )
}

/* ================================================================
   Certificates
================================================================ */
function Certificates() {
  const ref = useRef(null)
  const [open, setOpen] = useState(null)
  useReveal(ref)
  return (
    <section ref={ref} className="relative py-24 sm:py-32 px-6 sm:px-10 bg-deep border-y border-divider">
      <div className="max-w-6xl mx-auto">
        <SectionHead eyebrow="Certificates" title="Recognition" accent="on paper." />
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {CERTS.map((c) => (
            <button key={c.src} onClick={() => setOpen(c)} className="reveal opacity-0 card group text-left overflow-hidden">
              <div className="aspect-[4/3] bg-white overflow-hidden">
                <img src={c.src} alt={c.title} loading="lazy" className="h-full w-full object-contain group-hover:scale-[1.03] transition-transform duration-500" />
              </div>
              <p className="p-4 text-sm text-ink/85 leading-snug">{c.title}</p>
            </button>
          ))}
        </div>
      </div>
      {open && (
        <Modal onClose={() => setOpen(null)}>
          <img src={open.src} alt={open.title} className="max-h-[85vh] max-w-full bg-white" />
        </Modal>
      )}
    </section>
  )
}

/* ================================================================
   Services
================================================================ */
function Services() {
  const ref = useRef(null)
  useReveal(ref)
  return (
    <section id="services" ref={ref} className="relative py-24 sm:py-32 px-6 sm:px-10 overflow-hidden">
      <div className="absolute -left-40 bottom-0 h-[28rem] w-[28rem] dither-glow opacity-40" />
      <div className="relative max-w-6xl mx-auto">
        <SectionHead eyebrow="What I can do for you" title="Hire me for" accent="three things." />
        <div className="grid md:grid-cols-3 gap-4">
          {SERVICES.map((s, i) => {
            const Icon = s.icon
            return (
              <article key={s.title} className="reveal opacity-0 card p-7 flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/50 font-mono text-xs text-primary">0{i + 1}</span>
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-2xl mt-6">{s.title}</h3>
                <p className="text-muted mt-3 leading-relaxed flex-1">{s.text}</p>
                <ul className="mt-6 space-y-2">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2 text-sm text-ink/85"><Check className="h-4 w-4 text-primary" /> {pt}</li>
                  ))}
                </ul>
                <a href="#contact" className="mt-6 inline-flex items-center gap-1.5 text-primary text-sm hover:underline">Start a project <ArrowRight className="h-4 w-4" /></a>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ================================================================
   Contact + Footer
================================================================ */
function Contact() {
  const ref = useRef(null)
  useReveal(ref)
  return (
    <section id="contact" ref={ref} className="relative py-24 sm:py-36 px-6 sm:px-10 overflow-hidden border-t border-divider">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[34rem] w-[50rem] max-w-full dither-glow opacity-50" />
      <div className="relative max-w-3xl mx-auto text-center">
        <div className="reveal opacity-0">
          <span className="eyebrow">Contact</span>
          <h2 className="font-display font-semibold text-5xl sm:text-7xl mt-5 leading-[0.95] tracking-tight">
            Got a problem <span className="block text-primary">worth solving?</span>
          </h2>
          <p className="text-muted text-lg mt-6 max-w-xl mx-auto leading-relaxed">Freelance projects, internships, competition teams or just a chat. Tell me what you’re working on.</p>
        </div>
        <div className="reveal opacity-0 mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <a href={`mailto:${PROFILE.email}`} className="btn-lime"><Mail className="h-4 w-4" /> {PROFILE.email}</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn-ghost"><Linkedin className="h-4 w-4" /> LinkedIn</a>
          <a href={PROFILE.cv} download className="btn-ghost"><Download className="h-4 w-4" /> CV (PDF)</a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-divider px-6 sm:px-10 py-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-muted">
        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary animate-pulse" /> Currently building · available for projects</span>
        <span className="flex items-center gap-5">
          <a href={`mailto:${PROFILE.email}`} className="hover:text-primary" aria-label="Email"><Mail className="h-4 w-4" /></a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-primary" aria-label="LinkedIn"><Linkedin className="h-4 w-4" /></a>
          © 2026 {PROFILE.name}
        </span>
      </div>
    </footer>
  )
}

/* ================================================================
   App
================================================================ */
export default function App() {
  useEffect(() => {
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 300)
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 1200)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Work />
        <Wins />
        <Leadership />
        <Journey />
        <Moments />
        <Certificates />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
