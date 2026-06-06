import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Phone,
  MapPin,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Award,
  Clock,
  Menu,
  X,
  Upload,
  Zap,
  Layers,
  Activity,
  AlignJustify,
  Sparkles,
  Crown,
  Baby,
  Leaf,
  Star,
  MessageCircle,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

const SERVICES_FULL = [
  {
    icon: Zap,
    title: 'Laser Dentistry',
    text: 'Minimally invasive laser treatments with reduced pain and faster recovery — no drills, no sutures, precision healing.',
  },
  {
    icon: Layers,
    title: 'Dental Implants',
    text: 'Titanium implants that look, feel, and function like natural teeth — a permanent solution for a confident smile.',
  },
  {
    icon: Activity,
    title: 'Root Canal (RCT)',
    text: 'Modern pain-free techniques preserve your natural tooth and eliminate infection in just 1–3 sittings.',
  },
  {
    icon: AlignJustify,
    title: 'Braces & Orthodontics',
    text: 'Metal, ceramic, and clear aligner options for all ages. Straighten your smile with expert orthodontic care.',
  },
  {
    icon: Sparkles,
    title: 'Smile Makeover',
    text: 'Professional whitening, porcelain veneers, and cosmetic bonding for a radiant, photo-ready smile.',
  },
  {
    icon: Crown,
    title: 'Crowns & Bridges',
    text: 'Precision-crafted ceramic restorations that blend seamlessly with your natural teeth for lasting protection.',
  },
  {
    icon: Baby,
    title: 'Paediatric Dentistry',
    text: 'Dr. Nilofer — specialist in Paedodontics — makes dental visits fun and stress-free for children of all ages.',
  },
  {
    icon: Leaf,
    title: 'Gum Treatment',
    text: 'From scaling and polishing to advanced periodontal therapy — restore gum health and prevent tooth loss.',
  },
]

/* ----------------------------------------------------------------
   Navbar
---------------------------------------------------------------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
          scrolled ? 'glass shadow-lg shadow-primary/10' : 'bg-transparent'
        } rounded-full px-4 sm:px-6 py-2.5 w-[calc(100%-2rem)] max-w-5xl`}
      >
        <div className="flex items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-2 group">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-primary">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C9.5 2 7.5 3.5 6.5 5.5C5.5 3.5 3.5 2 2 4C0.5 6 1.5 9 3 11C4 12.5 5.5 14 7 14.5C7.2 17 7.5 20 9 21.5C9.8 22.3 11 22 11.5 21C12 20 12 18.5 12 17C12 18.5 12 20 12.5 21C13 22 14.2 22.3 15 21.5C16.5 20 16.8 17 17 14.5C18.5 14 20 12.5 21 11C22.5 9 23.5 6 22 4C20.5 2 18.5 3.5 17.5 5.5C16.5 3.5 14.5 2 12 2Z"/>
              </svg>
              <span className="absolute inset-0 rounded-full ring-2 ring-primary/30 group-hover:ring-primary/50 transition" />
            </span>
            <span className={`font-display font-bold tracking-tight text-lg ${scrolled ? 'text-ink' : 'text-white'} transition-colors`}>
              Bliss Dental
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-tight lift-on-hover ${
                  scrolled ? 'text-ink/70 hover:text-primary' : 'text-white/90 hover:text-white'
                } transition-colors`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden lg:inline-flex magnetic-btn items-center gap-1.5 bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg shadow-primary/30"
          >
            Book Appointment
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
          </a>

          <button
            onClick={() => setOpen(true)}
            className={`lg:hidden p-2 rounded-full ${scrolled ? 'text-ink' : 'text-white'}`}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-[60] transition-all duration-500 lg:hidden ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-deep/90 backdrop-blur-2xl" onClick={() => setOpen(false)} />
        <div
          className={`absolute top-0 left-0 right-0 bg-background rounded-b-5xl px-6 pt-8 pb-12 transition-transform duration-500 ${
            open ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <div className="flex items-center justify-between mb-10">
            <span className="font-display font-bold text-xl text-ink">Bliss Dental Care</span>
            <button onClick={() => setOpen(false)} className="p-2 rounded-full bg-divider/40">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-3xl font-semibold text-ink py-3 border-b border-divider"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="magnetic-btn flex items-center justify-center gap-2 bg-primary text-white px-6 py-4 rounded-full font-semibold w-full"
            >
              Book Appointment <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://wa.me/919311289955"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 bg-emerald-500 text-white px-6 py-4 rounded-full font-semibold w-full"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </>
  )
}

/* ----------------------------------------------------------------
   Hero
---------------------------------------------------------------- */
function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line-1', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.3 })
      gsap.from('.hero-line-2', { y: 60, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.5 })
      gsap.from('.hero-cta, .hero-meta', { y: 24, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.8, stagger: 0.12 })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" ref={heroRef} className="relative min-h-[100dvh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=2400&q=80"
          alt="Modern dental clinic"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-deep/90 via-deep/55 to-primary/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/20 to-transparent" />
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-[18%] h-2 w-2 rounded-full bg-primary/70 animate-float" style={{ animationDelay: '0s' }} />
        <div className="absolute top-[55%] right-[10%] h-1.5 w-1.5 rounded-full bg-white/40 animate-float" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-[40%] right-[26%] h-1 w-1 rounded-full bg-primary-light/60 animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute top-[30%] right-[8%] h-1 w-1 rounded-full bg-accent/50 animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="absolute top-24 right-6 sm:right-12 z-10 hidden sm:flex items-center gap-2 glass rounded-full px-4 py-2">
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />)}
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-white/80">4.9 · 958+ Reviews</span>
      </div>

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="relative z-10 flex min-h-[100dvh] flex-col justify-end pb-16">
        <div className="px-6 sm:px-10 lg:px-16 max-w-5xl">
          <p className="hero-meta font-mono text-xs uppercase tracking-[0.25em] text-white/60 mb-6">
            ╱ Noida, Sector 61 · Est. 2010
          </p>
          <h1 className="font-display font-extrabold text-white leading-[0.95] tracking-tight">
            <span className="hero-line-1 block text-4xl sm:text-6xl md:text-7xl lg:text-8xl">
              Your Perfect Smile
            </span>
            <span
              className="hero-line-2 block font-serif italic font-medium text-primary-light text-5xl sm:text-7xl md:text-8xl lg:text-9xl mt-2"
              style={{ lineHeight: '0.92' }}
            >
              Starts Here.
            </span>
          </h1>

          <p className="hero-meta mt-8 max-w-xl text-white/70 text-base sm:text-lg leading-relaxed">
            Expert dental care under <span className="text-white font-medium">Dr. Nilofer Hossain</span> (BDS, MDS) — combining advanced laser dentistry with a gentle, pain-free approach that 10,000+ patients love.
          </p>

          <div className="hero-cta mt-10 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="magnetic-btn group inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-4 rounded-full shadow-2xl shadow-primary/40"
            >
              Book Free Consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="tel:+919311289955"
              className="lift-on-hover inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/20 font-medium px-7 py-4 rounded-full"
            >
              <Phone className="h-4 w-4" />
              +91 93112 89955
            </a>
            <a
              href="https://wa.me/919311289955"
              target="_blank"
              rel="noopener noreferrer"
              className="lift-on-hover inline-flex items-center gap-2 bg-emerald-500/90 backdrop-blur-md text-white border border-emerald-400/30 font-medium px-5 py-4 rounded-full"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>

          <div className="hero-meta mt-12 flex flex-wrap gap-6 sm:gap-10">
            {[
              { n: '15+', label: 'Years Experience' },
              { n: '10K+', label: 'Happy Patients' },
              { n: '4.9★', label: 'Google Rating' },
              { n: 'NABH', label: 'Accredited Clinic' },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display font-bold text-xl sm:text-2xl text-white">{s.n}</div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-white/50 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-6 sm:right-12 hidden md:flex flex-col items-center gap-2 text-white/40">
        <span className="font-mono uppercase text-[10px] tracking-[0.3em]">Scroll</span>
        <div className="h-8 w-px bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Feature Card 1 — Treatment Shuffler
---------------------------------------------------------------- */
function TreatmentShuffler() {
  const items = [
    { tag: 'Laser', label: 'Painless laser gum treatment', metric: '0 stitches' },
    { tag: 'Implants', label: 'Same-day dental implant planning', metric: '98% success' },
    { tag: 'Aligners', label: 'Clear aligner fitting & tracking', metric: '8–14 months' },
  ]
  const [stack, setStack] = useState(items)

  useEffect(() => {
    const interval = setInterval(() => {
      setStack((prev) => {
        const next = [...prev]
        next.unshift(next.pop())
        return next
      })
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative h-44 w-full">
      {stack.map((item, i) => {
        const offset = i
        const total = stack.length
        return (
          <div
            key={item.tag}
            style={{
              transform: `translate(${offset * 14}px, ${offset * 14}px) scale(${1 - offset * 0.05})`,
              zIndex: total - offset,
              opacity: 1 - offset * 0.25,
              transition: 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.6s ease',
            }}
            className="absolute inset-0 bg-white border border-divider rounded-3xl p-5 shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/10 px-2 py-1 rounded-full">
                {item.tag}
              </span>
              <span className="font-mono text-xs text-muted">{item.metric}</span>
            </div>
            <div className="mt-4 font-display text-lg font-semibold text-ink leading-tight">{item.label}</div>
            <div className="mt-3 flex items-center gap-1">
              {Array.from({ length: 24 }).map((_, idx) => (
                <span
                  key={idx}
                  className="h-1 w-1 rounded-full"
                  style={{ background: idx < 24 - offset * 6 ? '#0891b2' : '#e2e8f0' }}
                />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ----------------------------------------------------------------
   Feature Card 2 — Dental Sparkle (signature animation)
---------------------------------------------------------------- */
function DentalSparkle() {
  const [statusIdx, setStatusIdx] = useState(0)
  const [count, setCount] = useState(12)

  const statuses = [
    { text: 'Smile analysis complete', label: 'Ready', tone: 'emerald' },
    { text: 'Laser treatment active · zone 3', label: 'Active', tone: 'primary' },
    { text: 'Polishing & finishing', label: 'Polish', tone: 'accent' },
    { text: 'Perfect smile achieved', label: 'Done', tone: 'emerald' },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIdx((idx) => {
        const next = (idx + 1) % statuses.length
        if (statuses[next].label === 'Done') setCount((c) => c + 1)
        return next
      })
    }, 2300)
    return () => clearInterval(interval)
  }, [])

  const sparkles = [
    { left: '12%', delay: '0.0s', dur: '2.6s', size: 14 },
    { left: '24%', delay: '1.2s', dur: '3.0s', size: 11 },
    { left: '37%', delay: '0.5s', dur: '2.8s', size: 16 },
    { left: '50%', delay: '1.7s', dur: '2.4s', size: 12 },
    { left: '63%', delay: '0.8s', dur: '3.1s', size: 15 },
    { left: '76%', delay: '1.9s', dur: '2.7s', size: 11 },
    { left: '88%', delay: '0.3s', dur: '2.9s', size: 14 },
  ]

  const ripples = [
    { left: '22%', delay: '0.2s' },
    { left: '50%', delay: '1.0s' },
    { left: '78%', delay: '1.8s' },
  ]

  const status = statuses[statusIdx]
  const toneText = status.tone === 'emerald' ? 'text-emerald-600' : status.tone === 'accent' ? 'text-cyan-600' : 'text-primary-dark'
  const toneDot = status.tone === 'emerald' ? 'bg-emerald-500' : status.tone === 'accent' ? 'bg-cyan-400' : 'bg-primary'

  return (
    <div
      className="relative h-44 w-full rounded-3xl overflow-hidden border border-primary/15"
      style={{ background: 'linear-gradient(180deg, #e0f7fa 0%, #b2ebf2 60%, #80deea 100%)' }}
    >
      <div className="absolute -top-6 -left-4 h-16 w-28 rounded-full bg-white/60 blur-2xl" />
      <div className="absolute top-1 right-8 h-12 w-20 rounded-full bg-white/50 blur-xl" />

      <div className="absolute top-3 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <svg className="h-3.5 w-3.5 text-primary-dark fill-current" viewBox="0 0 24 24">
            <path d="M12 2C9.5 2 7.5 3.5 6.5 5.5C5.5 3.5 3.5 2 2 4C0.5 6 1.5 9 3 11C4 12.5 5.5 14 7 14.5C7.2 17 7.5 20 9 21.5C9.8 22.3 11 22 11.5 21C12 20 12 18.5 12 17C12 18.5 12 20 12.5 21C13 22 14.2 22.3 15 21.5C16.5 20 16.8 17 17 14.5C18.5 14 20 12.5 21 11C22.5 9 23.5 6 22 4C20.5 2 18.5 3.5 17.5 5.5C16.5 3.5 14.5 2 12 2Z"/>
          </svg>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary-dark">Smile Monitor</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="font-display font-bold text-sm text-ink tabular-nums">{String(count).padStart(2, '0')}</span>
          <span className="font-mono text-[9px] uppercase tracking-widest text-muted">today</span>
        </div>
      </div>

      <svg className="absolute left-3 right-3 top-9 h-5" viewBox="0 0 400 20" preserveAspectRatio="none">
        <rect x="0" y="7" width="400" height="6" rx="3" fill="#0891b2" fillOpacity="0.2" />
        <rect x="0" y="8" width="400" height="2" fill="#0e7490" fillOpacity="0.35" />
        <rect x="0" y="5" width="6" height="10" rx="1.5" fill="#0e7490" fillOpacity="0.45" />
        <rect x="394" y="5" width="6" height="10" rx="1.5" fill="#0e7490" fillOpacity="0.45" />
        {[60, 152, 248, 340].map((x) => (
          <g key={x}>
            <circle cx={x} cy="5" r="3" fill="#0e7490" fillOpacity="0.6" />
            <circle cx={x} cy="15" r="2" fill="#0e7490" fillOpacity="0.4" />
          </g>
        ))}
      </svg>

      <div className="absolute inset-x-0 top-14 bottom-11 overflow-hidden">
        {sparkles.map((s, i) => (
          <svg
            key={i}
            className="absolute top-0"
            style={{
              left: s.left,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animation: `rain-fall ${s.dur} cubic-bezier(0.55,0.05,0.7,0.45) ${s.delay} infinite`,
              filter: 'drop-shadow(0 1px 3px rgba(8,145,178,0.4))',
              transform: 'translateX(-50%)',
            }}
            viewBox="0 0 24 24"
          >
            <defs>
              <linearGradient id={`sp-${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#67e8f9" />
                <stop offset="50%" stopColor="#0891b2" />
                <stop offset="100%" stopColor="#0e7490" />
              </linearGradient>
            </defs>
            <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z" fill={`url(#sp-${i})`} />
            <ellipse cx="10" cy="10" rx="1.5" ry="2" fill="white" fillOpacity="0.6" />
          </svg>
        ))}
      </div>

      <svg className="absolute bottom-9 left-3 right-3 h-4" viewBox="0 0 200 16" preserveAspectRatio="none">
        <path d="M 0,4 Q 50,14 100,4 T 200,4" fill="none" stroke="#0891b2" strokeOpacity="0.45" strokeWidth="1.5" />
        <path d="M 0,7 Q 50,17 100,7 T 200,7" fill="none" stroke="#22d3ee" strokeOpacity="0.25" strokeWidth="1" />
      </svg>

      <div className="absolute bottom-[34px] left-3 right-3 h-2">
        {ripples.map((r, i) => (
          <span
            key={i}
            className="absolute top-0 -translate-x-1/2 rounded-full border border-primary-dark/40"
            style={{ left: r.left, width: '4px', height: '4px', animation: `rain-ripple 2.4s ease-out ${r.delay} infinite` }}
          />
        ))}
      </div>

      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`relative h-2 w-2 rounded-full ${toneDot}`}>
            {status.tone === 'primary' && <span className={`absolute inset-0 rounded-full ${toneDot} animate-ping`} />}
          </span>
          <span
            key={status.text}
            className={`font-mono text-[10px] truncate ${toneText}`}
            style={{ animation: 'rain-fadein 0.35s ease-out' }}
          >
            {status.text}
          </span>
        </div>
        <span className={`font-mono text-[9px] uppercase tracking-[0.2em] whitespace-nowrap pl-2 ${toneText}`}>
          {status.label}
        </span>
      </div>

      <style>{`
        @keyframes rain-fall {
          0%   { transform: translate(-50%, -10px); opacity: 0; }
          12%  { opacity: 1; }
          82%  { opacity: 1; }
          100% { transform: translate(-50%, 95px); opacity: 0; }
        }
        @keyframes rain-ripple {
          0%   { transform: translateX(-50%) scale(0.4); opacity: 0.9; }
          80%  { transform: translateX(-50%) scale(3.5); opacity: 0; }
          100% { transform: translateX(-50%) scale(3.5); opacity: 0; }
        }
        @keyframes rain-fadein {
          from { opacity: 0; transform: translateY(2px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

/* ----------------------------------------------------------------
   Feature Card 3 — Appointment Scheduler
---------------------------------------------------------------- */
function AppointmentScheduler() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const [step, setStep] = useState(0)
  const activeDay = 3

  useEffect(() => {
    const interval = setInterval(() => setStep((prev) => (prev + 1) % 5), 1400)
    return () => clearInterval(interval)
  }, [])

  const cursorPos = (() => {
    switch (step) {
      case 0: return { x: 8, y: 110, opacity: 0 }
      case 1: return { x: 55, y: 55, opacity: 1 }
      case 2: return { x: 55 + activeDay * 40, y: 55, opacity: 1 }
      case 3: return { x: 55 + activeDay * 40, y: 55, opacity: 1 }
      case 4: return { x: 120, y: 125, opacity: 1 }
      default: return { x: 8, y: 110, opacity: 0 }
    }
  })()

  return (
    <div className="relative h-44 w-full bg-white border border-divider rounded-3xl p-4 overflow-hidden">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted">June · Week 2</span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/10 px-2 py-0.5 rounded-full">Booking</span>
      </div>
      <div className="grid grid-cols-6 gap-1.5 mb-3">
        {days.map((d, idx) => (
          <div
            key={idx}
            className={`flex flex-col items-center justify-center h-10 rounded-xl text-xs font-medium transition-all duration-300 ${
              step >= 3 && idx === activeDay
                ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/30'
                : 'bg-background text-ink'
            }`}
          >
            <span className="font-mono text-[9px] text-muted">{d}</span>
            <span className="font-display font-semibold text-sm">{idx + 9}</span>
          </div>
        ))}
      </div>
      <button
        className={`w-full py-2.5 rounded-2xl font-medium text-xs transition-all duration-300 ${
          step === 4 ? 'bg-primary text-white scale-[1.02] shadow-md shadow-primary/30' : 'bg-divider/40 text-muted'
        }`}
      >
        {step >= 3 ? '✓ Appointment confirmed' : 'Select a day'}
      </button>
      <div
        className="absolute pointer-events-none transition-all duration-500 ease-out"
        style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px`, opacity: cursorPos.opacity, transform: step === 3 ? 'scale(0.85)' : 'scale(1)' }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M5 3L19 12L12 13L9 20L5 3Z" fill="#0f172a" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------
   Features Section
---------------------------------------------------------------- */
function Features() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 90%', once: true },
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.15,
      })
      gsap.from('.feature-heading > *', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 95%', once: true },
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08,
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const cards = [
    {
      eyebrow: '01 / Precision',
      heading: 'Advanced Treatments',
      sub: 'Technology-first dentistry',
      text: 'From laser procedures to clear aligners — our clinic is equipped with cutting-edge technology that makes treatment faster, safer, and virtually pain-free.',
      Component: TreatmentShuffler,
    },
    {
      eyebrow: '02 / Care',
      heading: 'Smile Monitoring',
      sub: 'Every step, tracked',
      text: 'We monitor your treatment progress at every stage. Our precision approach ensures your smile transformation is on track, from first consultation to final polish.',
      Component: DentalSparkle,
    },
    {
      eyebrow: '03 / Convenience',
      heading: 'Easy Booking',
      sub: 'Same-day appointments',
      text: 'Book your slot in seconds. We offer flexible hours 6 days a week — Monday to Saturday — so quality dental care fits around your schedule.',
      Component: AppointmentScheduler,
    },
  ]

  return (
    <section id="services" ref={sectionRef} className="relative py-28 sm:py-40 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="feature-heading max-w-3xl mb-16 sm:mb-24">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Why patients choose us</span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight">
            Three pillars.
            <span className="block font-serif italic font-medium text-primary-dark mt-1">One clinic.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <article
              key={idx}
              className="feature-card group relative bg-surface border border-divider rounded-5xl p-7 hover:border-primary/40 transition-colors duration-500 shadow-sm hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{card.eyebrow}</span>
                <ArrowUpRight className="h-5 w-5 text-ink/30 group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" strokeWidth={1.8} />
              </div>
              <card.Component />
              <div className="mt-6">
                <h3 className="font-display font-bold text-2xl text-ink leading-tight">{card.heading}</h3>
                <p className="font-serif italic text-primary-dark text-sm mt-1">{card.sub}</p>
                <p className="text-muted text-[15px] mt-4 leading-relaxed">{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   CountUp
---------------------------------------------------------------- */
function CountUp({ target, duration = 1800 }) {
  const [count, setCount] = useState(0)
  const elemRef = useRef(null)
  const startedRef = useRef(false)

  useEffect(() => {
    const el = elemRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true
            const startTime = performance.now()
            const animate = (now) => {
              const elapsed = now - startTime
              const progress = Math.min(elapsed / duration, 1)
              const eased = 1 - Math.pow(1 - progress, 3)
              setCount(Math.floor(target * eased))
              if (progress < 1) requestAnimationFrame(animate)
              else setCount(target)
            }
            requestAnimationFrame(animate)
          }
        })
      },
      { threshold: 0.35 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return <span ref={elemRef}>{count}</span>
}

/* ----------------------------------------------------------------
   Pillars
---------------------------------------------------------------- */
function Pillars() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const pillars = [
    {
      n: '01',
      title: 'Experience',
      target: 14,
      suffix: '+',
      label: 'years of clinical practice',
      desc: 'Dr. Nilofer Hossain has dedicated over a decade to mastering dental care — from complex restorations to gentle paediatric treatments.',
    },
    {
      n: '02',
      title: 'Patients',
      target: 10,
      suffix: 'K+',
      label: 'smiles transformed',
      desc: '10,000 patients trust Bliss Dental Care. Each smile is a testament to our precision, care, and commitment to results that last.',
    },
    {
      n: '03',
      title: 'Rating',
      target: 958,
      suffix: '+',
      label: 'verified reviews · avg 4.9★',
      desc: 'Rated 4.9 across Google, Practo and JustDial. Our patients recommend us because we deliver exactly what we promise.',
    },
  ]

  return (
    <section id="about" ref={ref} className="relative py-28 sm:py-40 px-6 sm:px-10 lg:px-16 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[44rem] rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent/8 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 sm:mb-24 transition-all duration-1000 ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="max-w-2xl">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.3em] text-primary-dark mb-5">╱ Our numbers</span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.05] tracking-tight">
              The numbers behind
              <span className="block font-serif italic font-medium text-primary-dark">the trust.</span>
            </h2>
          </div>
          <p className="text-muted text-lg leading-relaxed max-w-md lg:text-right">
            Not marketing claims — just the measurable results of 14+ years of putting patients first.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-divider rounded-5xl overflow-hidden border border-divider shadow-xl shadow-primary/5">
          {pillars.map((p, i) => (
            <article
              key={i}
              style={{ transitionDelay: visible ? `${i * 150}ms` : '0ms' }}
              className={`relative bg-surface p-9 sm:p-12 group overflow-hidden transition-all duration-1000 ease-out ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="flex items-center justify-between mb-10">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">{p.n} / {p.title}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-primary/40 group-hover:bg-primary group-hover:scale-150 transition-all duration-500" />
              </div>
              <div className="flex items-end gap-1 leading-none">
                <span className="font-display font-extrabold text-[5rem] sm:text-[7rem] md:text-[8rem] leading-[0.85] text-ink tabular-nums tracking-tight">
                  <CountUp target={p.target} duration={1800 + i * 200} />
                </span>
                <span className="font-serif italic font-medium text-3xl sm:text-4xl md:text-5xl text-primary-dark mb-3">{p.suffix}</span>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary-dark mt-5">{p.label}</p>
              <p className="text-muted text-[15px] mt-6 leading-relaxed max-w-xs">{p.desc}</p>
              <div className="absolute bottom-0 left-9 right-9 sm:left-12 sm:right-12 h-px bg-divider overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-transparent via-primary to-transparent"
                  style={{ animation: `pillar-sweep 4s ease-in-out ${i * 0.4}s infinite` }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pillar-sweep {
          0%   { transform: translateX(-100%); }
          50%  { transform: translateX(100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  )
}

/* ----------------------------------------------------------------
   Protocol — Sticky Stack
---------------------------------------------------------------- */
function Protocol() {
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card')
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return
        gsap.to(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top top+=100',
            endTrigger: cards[cards.length - 1],
            end: 'top top+=120',
            scrub: 1,
          },
          scale: 0.92,
          filter: 'blur(6px) saturate(0.7)',
          opacity: 0.5,
          ease: 'none',
        })
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  const steps = [
    {
      num: '01',
      title: 'Free Consultation',
      tagline: 'We listen first.',
      text: 'Your first visit is a conversation. Dr. Nilofer takes the time to understand your concerns, examine your teeth, and explain every option in plain language — no jargon, no pressure.',
      image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=80',
      alt: 'Dentist consultation',
      meta: 'Step 1 / Consult',
    },
    {
      num: '02',
      title: 'Precision Diagnosis',
      tagline: 'We find the root.',
      text: 'Advanced digital imaging and laser diagnostics identify the problem precisely. We present a personalised treatment plan with clear options, timelines, and transparent pricing — before a single procedure begins.',
      image: 'https://images.unsplash.com/photo-1588776814546-ec7c8a5edaba?auto=format&fit=crop&w=1200&q=80',
      alt: 'Dental diagnosis',
      meta: 'Step 2 / Diagnose',
    },
    {
      num: '03',
      title: 'Painless Treatment',
      tagline: 'We care beyond the chair.',
      text: 'State-of-the-art laser technology and gentle techniques ensure every procedure is pain-free. After treatment, we stay available — follow-up care is built into every plan, not an afterthought.',
      image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=80',
      alt: 'Dental treatment',
      meta: 'Step 3 / Treat',
    },
  ]

  return (
    <section id="process" ref={containerRef} className="relative px-4 sm:px-6 py-20">
      <div className="max-w-7xl mx-auto mb-16 px-2 sm:px-10">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Our approach</span>
        <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight max-w-3xl">
          Three steps.
          <span className="block font-serif italic font-medium text-primary-dark">No surprises.</span>
        </h2>
      </div>
      <div className="space-y-8">
        {steps.map((step, idx) => (
          <article
            key={idx}
            className="protocol-card sticky top-24 sm:top-28 mx-auto max-w-6xl bg-gradient-to-br from-surface to-background border border-divider rounded-6xl overflow-hidden shadow-2xl shadow-primary/5"
          >
            <div className="grid lg:grid-cols-5 gap-0 min-h-[60vh] lg:min-h-[70vh]">
              <div className="lg:col-span-3 p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted">{step.meta}</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/10 px-2.5 py-1 rounded-full">Bliss Protocol</span>
                </div>
                <div className="my-12">
                  <span className="font-display font-extrabold text-[7rem] sm:text-[10rem] leading-none text-primary/10 -mb-4 block">{step.num}</span>
                  <h3 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.02] tracking-tight">{step.title}</h3>
                  <p className="font-serif italic text-primary-dark text-2xl sm:text-3xl mt-3">{step.tagline}</p>
                </div>
                <p className="text-muted text-base sm:text-lg leading-relaxed max-w-lg">{step.text}</p>
              </div>
              <div className="lg:col-span-2 relative overflow-hidden min-h-[300px] lg:min-h-full bg-deep">
                <img src={step.image} alt={step.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/60 via-transparent to-deep/15" />
                <div className="absolute top-5 left-5 flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full pl-3 pr-4 py-1.5 shadow-lg">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink">Step {step.num}</span>
                </div>
                <div className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-widest text-white/60">
                  {step.num} / Bliss Dental
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Services Grid
---------------------------------------------------------------- */
function ServicesGrid() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svc-tile', {
        scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
        y: 30, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.06,
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative py-24 px-6 sm:px-10 lg:px-16 bg-deep text-white overflow-hidden rounded-t-6xl">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-14">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">╱ All services</span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl mt-4 leading-[1.05] tracking-tight">
              Complete dental care,
              <span className="block font-serif italic font-medium text-primary">under one roof.</span>
            </h2>
          </div>
          <p className="text-white/60 max-w-md text-base leading-relaxed">
            From a child's first check-up to complex implant surgery — Bliss Dental Care handles it all.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-4xl overflow-hidden">
          {SERVICES_FULL.map((svc, i) => {
            const Icon = svc.icon
            return (
              <div key={i} className="svc-tile group bg-deep p-7 sm:p-8 hover:bg-white/[0.03] transition-colors duration-500 relative">
                <div className="flex items-start justify-between mb-5">
                  <div className="h-11 w-11 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-500">
                    <Icon className="h-5 w-5 text-primary group-hover:text-white" strokeWidth={2} />
                  </div>
                  <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="font-display font-bold text-lg sm:text-xl mb-2">{svc.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{svc.text}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#contact"
            className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-full shadow-xl shadow-primary/30"
          >
            Book Free Consultation <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Reviews
---------------------------------------------------------------- */
function Reviews() {
  const reviews = [
    { initials: 'PS', name: 'Priya Sharma', service: 'Dental Implants', date: 'Jan 2025', text: 'Absolutely world-class experience! Dr. Nilofer is incredibly skilled and patient. My implant procedure was painless and the clinic is spotlessly clean. I was terrified of dentists before — now I actually look forward to my appointments.' },
    { initials: 'RM', name: 'Rahul Mehta', service: 'Root Canal', date: 'Dec 2024', text: 'Had a root canal done here and I was shocked at how painless it was! The doctor explained every step and made me feel completely at ease. Very modern, very hygienic. Prices are reasonable for the quality you get.' },
    { initials: 'KN', name: 'Kavya Nair', service: 'Laser Dentistry', date: 'Sep 2024', text: 'I had laser treatment for gum issues and the difference is night and day. No pain during or after, recovery was so fast. The clinic has genuinely state-of-the-art equipment. Dr. Nilofer is brilliant — knowledgeable, caring, professional.' },
  ]

  return (
    <section className="relative py-24 px-6 sm:px-10 lg:px-16 bg-deep rounded-b-6xl">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">╱ Patient stories</span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white mt-4 tracking-tight">
            What our patients
            <span className="block font-serif italic font-medium text-primary">say about us.</span>
          </h2>
          <div className="flex items-center justify-center gap-8 mt-6">
            {[
              { platform: 'Google', rating: '4.9' },
              { platform: 'Practo', rating: '5.0' },
              { platform: 'JustDial', rating: '4.9' },
            ].map((r) => (
              <div key={r.platform} className="text-center">
                <div className="font-display font-bold text-2xl text-amber-400">{r.rating}★</div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-white/40 mt-0.5">{r.platform}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-4xl p-7 hover:border-primary/30 hover:bg-white/[0.07] transition-all duration-500">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-10 w-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                  <span className="font-display font-bold text-sm text-primary">{r.initials}</span>
                </div>
                <div>
                  <div className="font-display font-semibold text-white text-sm">{r.name}</div>
                  <div className="font-mono text-[9px] uppercase tracking-widest text-primary">{r.service}</div>
                </div>
                <div className="ml-auto font-mono text-[9px] text-white/30">{r.date}</div>
              </div>
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, j) => <Star key={j} className="h-3 w-3 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-white/60 text-sm leading-relaxed">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Trust Signals
---------------------------------------------------------------- */
function TrustSignals() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const badges = [
    {
      Icon: ShieldCheck,
      title: 'NABH Standards',
      text: 'Bliss Dental Care follows NABH accreditation guidelines — the gold standard for healthcare quality and patient safety in India.',
    },
    {
      Icon: Award,
      title: 'Rated #1 in Sector 61',
      text: 'Consistently ranked the top dental clinic in Sector 61, Noida — by independent patient reviews across Google, Practo, and JustDial.',
    },
    {
      Icon: Clock,
      title: '15+ Years Expertise',
      text: 'Dr. Nilofer Hossain (BDS, MDS) brings 15+ years of specialist experience in Paedodontics, laser dentistry, and advanced restorative care.',
    },
  ]

  return (
    <section ref={ref} className="relative py-14 sm:py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Why trust us</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-ink mt-3 tracking-tight">
            More than a clinic.
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {badges.map(({ Icon, title, text }, i) => (
            <div
              key={i}
              style={{ transitionDelay: visible ? `${i * 120}ms` : '0ms' }}
              className={`bg-surface border border-divider rounded-4xl p-6 hover:border-primary/40 transition-all duration-700 ease-out shadow-sm ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <Icon className="h-6 w-6 text-primary mb-3" strokeWidth={1.8} />
              <h3 className="font-display font-bold text-lg text-ink mb-1.5">{title}</h3>
              <p className="text-muted text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
        <div className="text-center">
          <a
            href="#contact"
            className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full shadow-xl shadow-primary/30"
          >
            Book Free Consultation <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Contact Form
---------------------------------------------------------------- */
function Field({ label, type = 'text', required, value, onChange, placeholder }) {
  return (
    <div>
      <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">
        {label} {required && '*'}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-background border border-divider rounded-2xl px-4 py-3.5 text-ink placeholder-muted/50 focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition font-body text-sm"
      />
    </div>
  )
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [files, setFiles] = useState([])
  const [status, setStatus] = useState('idle')
  const dropRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.phone) return
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1200)
  }

  const handleFiles = (newFiles) => {
    setFiles((prev) => [...prev, ...Array.from(newFiles)].slice(0, 5))
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Contact</span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight">
              Book your
              <span className="block font-serif italic font-medium text-primary-dark">free consultation.</span>
            </h2>
            <p className="text-muted text-lg mt-6 leading-relaxed max-w-md">
              Fill in your details and we'll call you back to confirm your appointment. Or reach us directly.
            </p>

            <div className="mt-10 space-y-4">
              <a href="tel:+919311289955" className="lift-on-hover flex items-center gap-4 group">
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition">
                  <Phone className="h-5 w-5 text-primary group-hover:text-white" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Call / WhatsApp</span>
                  <span className="font-display font-semibold text-ink text-lg">+91 93112 89955</span>
                </span>
              </a>

              <div className="flex items-center gap-4">
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-primary" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Address</span>
                  <span className="font-display font-semibold text-ink">C-101, Basement, Sector 61, Noida</span>
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-primary" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Hours</span>
                  <span className="font-display font-semibold text-ink text-sm">Mon–Fri 10AM–8PM · Sat 9AM–6PM · Sun 10AM–2PM</span>
                </span>
              </div>
            </div>

            <a
              href="https://wa.me/919311289955"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 magnetic-btn flex items-center justify-center gap-2 bg-emerald-500 text-white font-semibold px-6 py-4 rounded-full w-full sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
            </a>

            <div className="mt-6 p-5 rounded-3xl bg-primary/5 border border-primary/15">
              <p className="font-mono text-[10px] uppercase tracking-widest text-primary-dark mb-2">Free Consultation</p>
              <p className="text-sm text-muted leading-relaxed">
                Your first consultation is completely free. No obligation, no hidden charges. Just honest advice from Dr. Nilofer.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="bg-surface border border-divider rounded-5xl p-7 sm:p-10 shadow-xl shadow-primary/5">
              {status !== 'sent' ? (
                <>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Full Name" required value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="Your name" />
                    <Field label="Phone Number" type="tel" required value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="+91 XXXXX XXXXX" />
                    <Field label="Email Address" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="your@email.com" />
                    <div>
                      <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">Service Needed</label>
                      <select
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full bg-background border border-divider rounded-2xl px-4 py-3.5 text-ink focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition font-body text-sm"
                      >
                        <option value="">Select service...</option>
                        {SERVICES_FULL.map((s) => <option key={s.title} value={s.title}>{s.title}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="mt-5">
                    <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">Message (optional)</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={4}
                      placeholder="Tell us about your dental concerns..."
                      className="w-full bg-background border border-divider rounded-2xl px-4 py-3.5 text-ink placeholder-muted/50 focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition resize-none font-body text-sm"
                    />
                  </div>

                  <div
                    ref={dropRef}
                    onDragOver={(e) => { e.preventDefault(); dropRef.current?.classList.add('!border-primary', '!bg-primary/5') }}
                    onDragLeave={() => dropRef.current?.classList.remove('!border-primary', '!bg-primary/5')}
                    onDrop={(e) => {
                      e.preventDefault()
                      dropRef.current?.classList.remove('!border-primary', '!bg-primary/5')
                      handleFiles(e.dataTransfer.files)
                    }}
                    className="mt-5 border-2 border-dashed border-divider rounded-3xl p-5 text-center hover:border-primary/50 transition-colors cursor-pointer"
                  >
                    <input type="file" multiple id="file-up" className="hidden" onChange={(e) => handleFiles(e.target.files)} accept="image/*" />
                    <label htmlFor="file-up" className="cursor-pointer block">
                      <Upload className="h-5 w-5 mx-auto text-primary-dark mb-2" />
                      <p className="font-display font-semibold text-ink text-sm">Attach dental X-rays or photos</p>
                      <p className="text-xs text-muted mt-1">Click or drag images here (max 5)</p>
                      {files.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2 justify-center">
                          {files.map((f, i) => (
                            <span key={i} className="inline-flex items-center gap-1.5 bg-primary/10 text-primary-dark text-xs px-3 py-1 rounded-full font-mono">
                              <CheckCircle2 className="h-3 w-3" />
                              {f.name.length > 22 ? f.name.slice(0, 22) + '…' : f.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </label>
                  </div>

                  <div className="mt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <p className="text-xs text-muted">We'll call back within 2 hours. Fields with * are required.</p>
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-primary/30 disabled:opacity-50"
                    >
                      {status === 'sending' ? 'Sending...' : 'Book Consultation'}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="h-16 w-16 mx-auto rounded-full bg-primary/15 flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-8 w-8 text-primary-dark" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-ink mb-3">Booking Request Received!</h3>
                  <p className="text-muted max-w-md mx-auto">
                    Dr. Nilofer's team will call you back within 2 hours to confirm your appointment. See you soon at Bliss Dental Care!
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Footer
---------------------------------------------------------------- */
function Footer() {
  return (
    <footer className="relative bg-deep text-white rounded-t-6xl mt-4 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[40rem] rounded-full bg-primary/20 blur-3xl" />

      <div className="relative px-6 sm:px-10 lg:px-16 pt-20 pb-10 max-w-7xl mx-auto">
        <div className="border-b border-white/10 pb-12 mb-12">
          <h2 className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl leading-[0.92] tracking-tight">
            Your smile,
            <span className="font-serif italic font-medium text-primary block">in expert hands.</span>
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mt-8 gap-6">
            <p className="text-white/50 max-w-md">
              Bliss Dental Care — Noida's most trusted dental clinic since 2010. Under Dr. Nilofer Hossain (BDS, MDS).
            </p>
            <a
              href="#contact"
              className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full self-start sm:self-auto"
            >
              Book Free Consultation <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="h-9 w-9 rounded-full bg-primary flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C9.5 2 7.5 3.5 6.5 5.5C5.5 3.5 3.5 2 2 4C0.5 6 1.5 9 3 11C4 12.5 5.5 14 7 14.5C7.2 17 7.5 20 9 21.5C9.8 22.3 11 22 11.5 21C12 20 12 18.5 12 17C12 18.5 12 20 12.5 21C13 22 14.2 22.3 15 21.5C16.5 20 16.8 17 17 14.5C18.5 14 20 12.5 21 11C22.5 9 23.5 6 22 4C20.5 2 18.5 3.5 17.5 5.5C16.5 3.5 14.5 2 12 2Z"/>
                </svg>
              </span>
              <span className="font-display font-bold text-lg">Bliss Dental</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              Expert dental care under Dr. Nilofer Hossain (BDS, MDS) — Specialist in Paedodontics & Preventive Dentistry.
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-4">Services</p>
            <ul className="space-y-2.5">
              {SERVICES_FULL.slice(0, 5).map((s, i) => (
                <li key={i}>
                  <a href="#services" className="text-white/65 hover:text-primary transition text-sm">{s.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-4">Clinic</p>
            <ul className="space-y-2.5">
              <li><a href="#about" className="text-white/65 hover:text-primary transition text-sm">About Dr. Nilofer</a></li>
              <li><a href="#process" className="text-white/65 hover:text-primary transition text-sm">Our Process</a></li>
              <li><a href="#contact" className="text-white/65 hover:text-primary transition text-sm">Book Appointment</a></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-4">Contact</p>
            <ul className="space-y-2.5">
              <li><a href="tel:+919311289955" className="text-white/65 hover:text-primary transition text-sm">+91 93112 89955</a></li>
              <li><a href="https://wa.me/919311289955" target="_blank" rel="noopener noreferrer" className="text-white/65 hover:text-primary transition text-sm">WhatsApp</a></li>
              <li className="text-white/65 text-sm">C-101 Basement, Sector 61</li>
              <li className="text-white/65 text-sm">Noida, UP 201307</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/60">
              Clinic Open · Mon–Sat · Appointments Available
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-white/50 text-xs font-mono">
            <span className="hover:text-primary transition cursor-pointer">Privacy Policy</span>
            <span className="hover:text-primary transition cursor-pointer">Terms</span>
            <span>© 2025 Bliss Dental Care</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ----------------------------------------------------------------
   App
---------------------------------------------------------------- */
export default function App() {
  useEffect(() => {
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 200)
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 1000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Pillars />
        <Protocol />
        <ServicesGrid />
        <Reviews />
        <TrustSignals />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
