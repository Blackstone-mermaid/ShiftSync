import * as React from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  CalendarClock,
  Users,
  BarChart3,
  Sparkles,
  CheckCircle2,
  Zap,
  ShieldCheck,
  BellRing,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Logo } from '../../components/ui/logo';
import { Reveal, CountUp } from '../../components/ui/motion';

// ---------- Decorative animated SVG: shift timeline ----------
function HeroArt() {
  const bars = [42, 68, 55, 80, 62, 90, 74];
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  return (
    <svg viewBox="0 0 520 300" fill="none" className="h-auto w-full" aria-hidden="true">
      <defs>
        <linearGradient id="heroBar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2E9163" />
          <stop offset="100%" stopColor="#1B6B47" />
        </linearGradient>
        <linearGradient id="heroBarDim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7CC5A0" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#7CC5A0" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      {/* grid lines */}
      {[60, 110, 160, 210, 260].map((y) => (
        <line key={y} x1="20" x2="500" y1={y} y2={y} stroke="#E3EAE6" strokeWidth="1" strokeDasharray="3 5" />
      ))}

      {/* coverage area */}
      <motion.path
        d="M30 240 L30 200 C70 190 90 160 130 150 C170 140 190 120 230 110 C270 100 290 90 330 80 C370 70 400 90 440 70 L490 60 L490 240 Z"
        fill="url(#heroBarDim)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      />

      {/* bars */}
      {bars.map((h, i) => (
        <motion.rect
          key={i}
          x={52 + i * 62}
          width="30"
          rx="8"
          fill={i === 5 ? 'url(#heroBar)' : 'url(#heroBarDim)'}
          initial={{ height: 0, y: 240 }}
          animate={{ height: h * 1.6, y: 240 - h * 1.6 }}
          transition={{ delay: 0.3 + i * 0.08, type: 'spring', stiffness: 120, damping: 18 }}
        />
      ))}
      {days.map((d, i) => (
        <text key={i} x={67 + i * 62} y="262" textAnchor="middle" fontSize="11" fill="#5F6F66" fontFamily="Inter">
          {d}
        </text>
      ))}

      {/* floating shift chips */}
      <motion.g animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
        <rect x="360" y="18" width="130" height="42" rx="12" fill="#FFFFFF" stroke="#E3EAE6" />
        <circle cx="382" cy="39" r="9" fill="#E6F4EC" />
        <path d="M382 34v5l3.5 2" stroke="#1B6B47" strokeWidth="2" strokeLinecap="round" fill="none" />
        <text x="398" y="35" fontSize="11" fontWeight="600" fill="#111C16" fontFamily="Inter">Morning shift</text>
        <text x="398" y="48" fontSize="10" fill="#5F6F66" fontFamily="Inter">12 staff · on time</text>
      </motion.g>

      <motion.g animate={{ y: [0, 7, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}>
        <rect x="30" y="20" width="140" height="42" rx="12" fill="#0F3D2A" />
        <path d="M48 41l4 4 8-9" stroke="#7CC5A0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <text x="66" y="36" fontSize="11" fontWeight="600" fill="#FFFFFF" fontFamily="Inter">Coverage 96%</text>
        <text x="66" y="49" fontSize="10" fill="#A8DCC4" fontFamily="Inter">Week 03 · all green</text>
      </motion.g>
    </svg>
  );
}

// ---------- Feature illustrations (inline SVG) ----------
function FeatureArt({ kind }: { kind: 'schedule' | 'kanban' | 'analytics' | 'ai' }) {
  if (kind === 'schedule') {
    return (
      <svg viewBox="0 0 200 120" className="h-full w-full" fill="none" aria-hidden="true">
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            <rect x="10" y={14 + r * 26} width="180" height="18" rx="9" fill="#F2F9F5" />
            <motion.rect
              x={26 + r * 14}
              y={18 + r * 26}
              height="10"
              rx="5"
              fill="#1B6B47"
              initial={{ width: 0 }}
              whileInView={{ width: 60 + r * 26 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: r * 0.1 }}
            />
            <motion.rect
              x={96 + r * 8}
              y={18 + r * 26}
              height="10"
              rx="5"
              fill="#7CC5A0"
              initial={{ width: 0 }}
              whileInView={{ width: 40 + r * 14 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 + r * 0.1 }}
            />
          </g>
        ))}
      </svg>
    );
  }
  if (kind === 'kanban') {
    return (
      <svg viewBox="0 0 200 120" className="h-full w-full" fill="none" aria-hidden="true">
        {[0, 1, 2].map((c) => (
          <g key={c}>
            <rect x={8 + c * 64} y="8" width="56" height="104" rx="10" fill={c === 1 ? '#E6F4EC' : '#F7F9F8'} stroke="#E3EAE6" />
            <rect x={16 + c * 64} y="18" width="40" height="8" rx="4" fill="#CBD8D0" />
            {[0, 1].map((k) => (
              <motion.rect
                key={k}
                x={16 + c * 64}
                width="40"
                height="22"
                rx="6"
                fill="#FFFFFF"
                stroke="#E3EAE6"
                initial={{ y: -10, opacity: 0 }}
                whileInView={{ y: 32 + k * 30, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: c * 0.12 + k * 0.15 }}
              />
            ))}
          </g>
        ))}
      </svg>
    );
  }
  if (kind === 'analytics') {
    return (
      <svg viewBox="0 0 200 120" className="h-full w-full" fill="none" aria-hidden="true">
        <path d="M10 100 C40 90 55 60 85 55 C115 50 130 30 165 22 L190 15 L190 105 L10 105 Z" fill="#E6F4EC" />
        <motion.path
          d="M10 100 C40 90 55 60 85 55 C115 50 130 30 165 22 L190 15"
          stroke="#1B6B47"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 } as any}
          whileInView={{ pathLength: 1 } as any}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
        />
        {[30, 70, 110, 150].map((x, i) => (
          <motion.circle
            key={x}
            cx={x}
            cy={[85, 62, 44, 26][i]}
            r="4"
            fill="#2E9163"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 + i * 0.25 }}
          />
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full" fill="none" aria-hidden="true">
      <rect x="20" y="30" width="160" height="60" rx="14" fill="#F2F9F5" stroke="#E3EAE6" />
      {[0, 1, 2].map((i) => (
        <motion.rect
          key={i}
          x={36 + i * 44}
          y="52"
          width="28"
          height="10"
          rx="5"
          fill={i === 2 ? '#1B6B47' : '#7CC5A0'}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.2, duration: 0.5 }}
          style={{ transformOrigin: `${36 + i * 44 + 14}px 57px` }}
        />
      ))}
      <motion.circle cx="170" cy="30" r="14" fill="#0F3D2A" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.6, type: 'spring' }} />
      <path d="M164 30l4 4 8-8" stroke="#7CC5A0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const features = [
  {
    icon: CalendarClock,
    title: 'Smart scheduling',
    desc: 'Auto-assign shifts with constraint-aware optimization — coverage, skills, leave and contracts handled for you.',
    art: 'schedule' as const,
    span: 'md:col-span-2',
  },
  {
    icon: Users,
    title: 'Team board',
    desc: 'Drag-and-drop kanban for shifts, leave and coverage at a glance.',
    art: 'kanban' as const,
    span: '',
  },
  {
    icon: BarChart3,
    title: 'Live analytics',
    desc: 'Coverage trends, workload balance and capacity forecasts in one calm dashboard.',
    art: 'analytics' as const,
    span: '',
  },
  {
    icon: Sparkles,
    title: 'AI copilot',
    desc: 'Ask anything about your roster — the assistant answers with real schedule data.',
    art: 'ai' as const,
    span: 'md:col-span-2',
  },
];

const steps = [
  { n: '01', title: 'Create your workspace', desc: 'Spin up an organization in under a minute — no IT setup.' },
  { n: '02', title: 'Import your team', desc: 'CSV import or manual entry; departments and skills map themselves.' },
  { n: '03', title: 'Publish schedules', desc: 'One click generates optimized rosters. Employees see theirs instantly.' },
];

export function LandingPage() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const heroRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="min-h-screen bg-background text-charcoal-900 dark:bg-background-dark dark:text-charcoal-50">
      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-card/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" aria-label="ShiftSync home">
            <Logo size={34} subtitle="Workforce OS" />
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-medium text-charcoal-600 dark:text-charcoal-300 md:flex">
            {['Features', 'How it works', 'Analytics', 'Pricing'].map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(/\s/g, '-')}`} className="transition-colors hover:text-primary">
                {l}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            <Button variant="ghost" size="sm" className="rounded-full" asChild>
              <Link to="/login">Sign in</Link>
            </Button>
            <Button size="sm" className="rounded-full" asChild>
              <Link to="/signup">Get started <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
          <button className="rounded-lg p-2 md:hidden" onClick={() => setMenuOpen((o) => !o)} aria-label="Menu">
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-border bg-card px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium">
              {['Features', 'How it works', 'Analytics', 'Pricing'].map((l) => (
                <a key={l} href={`#${l.toLowerCase().replace(/\s/g, '-')}`} className="text-charcoal-600 dark:text-charcoal-300" onClick={() => setMenuOpen(false)}>{l}</a>
              ))}
              <div className="mt-2 flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 rounded-full" asChild><Link to="/login">Sign in</Link></Button>
                <Button size="sm" className="flex-1 rounded-full" asChild><Link to="/signup">Get started</Link></Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section ref={heroRef} className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
        {/* soft radial glows */}
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-pale/60 blur-3xl dark:bg-forest-800/30" />
        <div className="pointer-events-none absolute right-[-120px] top-40 h-72 w-72 rounded-full bg-mint/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <motion.div style={{ y: heroY, opacity: heroOpacity }}>
            <Reveal>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-pale px-3 py-1 text-xs font-semibold text-primary dark:border-mint/30 dark:bg-forest-800/50 dark:text-mint">
                <Zap className="h-3 w-3" /> New · AI scheduling engine
              </span>
            </Reveal>
            <Reveal i={1}>
              <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
                Rosters that schedule <span className="text-primary">themselves</span>
              </h1>
            </Reveal>
            <Reveal i={2}>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-charcoal-500 dark:text-charcoal-400 sm:text-lg">
                ShiftSync unifies shifts, leave, approvals and analytics into one calm workspace — so your team spends less time building rosters and more time running the business.
              </p>
            </Reveal>
            <Reveal i={3} className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" className="h-12 rounded-full px-7 text-[15px]" asChild>
                <Link to="/signup">Start free trial <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button size="lg" variant="outline" className="h-12 rounded-full border-charcoal-200 px-7 text-[15px] dark:border-charcoal-700" asChild>
                <Link to="/login">Sign in</Link>
              </Button>
            </Reveal>
            <Reveal i={4} className="mt-8 flex items-center gap-5 text-xs text-charcoal-500 dark:text-charcoal-400">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-primary" /> No credit card</span>
              <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-primary" /> SOC-ready</span>
              <span className="flex items-center gap-1.5"><BellRing className="h-4 w-4 text-primary" /> Live alerts</span>
            </Reveal>
          </motion.div>

          <Reveal i={2} className="relative">
            <div className="rounded-3xl border border-border bg-card p-4 shadow-elevated dark:bg-card-dark sm:p-6">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-danger/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-warning/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-success/60" />
                <span className="ml-3 text-xs font-medium text-charcoal-400">shiftsync.app/schedule</span>
              </div>
              <HeroArt />
            </div>
            {/* floating badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-5 -left-4 rounded-2xl border border-border bg-card px-4 py-3 shadow-elevated dark:bg-elevated sm:-left-8"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-pale text-primary">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Schedule published</p>
                  <p className="text-xs text-charcoal-500">58 employees notified</p>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-card/60 dark:bg-card-dark/40">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4">
          {[
            { v: 98, s: '%', label: 'Coverage accuracy' },
            { v: 12, s: 'k+', label: 'Shifts optimized / mo' },
            { v: 4.9, s: '/5', label: 'Team satisfaction', decimals: true },
            { v: 40, s: '%', label: 'Less scheduling time' },
          ].map((s, i) => (
            <Reveal key={s.label} i={i} className="text-center">
              <p className="text-3xl font-bold tracking-tight text-forest dark:text-mint sm:text-4xl">
                <CountUp value={s.v} suffix={s.s} />
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-charcoal-500">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Features</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Everything a roster needs, nothing it doesn't</h2>
          <p className="mt-4 text-charcoal-500 dark:text-charcoal-400">
            One workspace for scheduling, people and insight — designed to stay out of your way.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} i={i} className={f.span}>
              <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-elevated dark:bg-card-dark">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pale text-primary transition-transform duration-200 group-hover:scale-110 dark:bg-forest-800/60 dark:text-mint">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight">{f.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-500 dark:text-charcoal-400">{f.desc}</p>
                <div className="mt-5 h-28 flex-1 rounded-2xl bg-background/70 p-3 dark:bg-elevated/50">
                  <FeatureArt kind={f.art} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-y border-border bg-forest text-white dark:bg-forest-900">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-mint">How it works</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Live in minutes, not months</h2>
          </Reveal>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.n} i={i}>
                <div className="group">
                  <span className="text-5xl font-bold text-white/15 transition-colors group-hover:text-mint/40">{s.n}</span>
                  <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal i={3} className="mt-12">
            <Button size="lg" className="h-12 rounded-full bg-white px-7 text-[15px] font-semibold text-forest hover:bg-pale" asChild>
              <Link to="/signup">Create your workspace <ChevronRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Testimonial */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <Reveal className="mx-auto max-w-3xl">
          <div className="rounded-3xl border border-border bg-card p-8 text-center shadow-card dark:bg-card-dark sm:p-12">
            <div className="flex justify-center gap-1 text-warning">
              {[...Array(5)].map((_, i) => <span key={i} className="text-lg">★</span>)}
            </div>
            <blockquote className="mt-5 text-xl font-medium leading-relaxed tracking-tight text-charcoal-800 dark:text-charcoal-100 sm:text-2xl">
              "We cut roster-building from two days to twenty minutes. The coverage alerts alone paid for it in the first week."
            </blockquote>
            <div className="mt-6 flex items-center justify-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-sm font-bold text-white">RK</div>
              <div className="text-left">
                <p className="text-sm font-semibold">Rachel Kim</p>
                <p className="text-xs text-charcoal-500">Operations Director · Northline Logistics</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <Reveal>
          <div className="hero-gradient relative overflow-hidden rounded-3xl px-8 py-16 text-center text-white sm:py-20">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-mint/20 blur-2xl" />
            <h2 className="relative text-3xl font-bold tracking-tight sm:text-4xl">Your next roster is one click away</h2>
            <p className="relative mx-auto mt-4 max-w-md text-sm text-white/75 sm:text-base">
              Join teams that schedule smarter with ShiftSync. Free for up to 50 employees.
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3">
              <Button size="lg" className="h-12 rounded-full bg-white px-8 text-[15px] font-semibold text-forest hover:bg-pale" asChild>
                <Link to="/signup">Get started free</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-12 rounded-full border-white/30 bg-transparent px-8 text-[15px] text-white hover:bg-white/10" asChild>
                <Link to="/login">Sign in</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
          <Logo size={28} subtitle="Workforce OS" />
          <p className="text-xs text-charcoal-400">© {new Date().getFullYear()} ShiftSync. All rights reserved.</p>
          <div className="flex gap-5 text-xs text-charcoal-500">
            {['Privacy', 'Terms', 'Security'].map((l) => (
              <a key={l} href="#" className="transition-colors hover:text-primary">{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
