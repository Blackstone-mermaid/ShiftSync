import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  Users,
  Clock,
  CalendarCheck,
  FileClock,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  CalendarPlus,
  UserPlus,
  BarChart3,
  BellRing,
  CircleDot,
  AlarmClock,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import { Reveal, CountUp } from '../../components/ui/motion';
import { Link } from 'react-router-dom';

// ---- Sample data (labeled illustrative) ----
const coverageData = [
  { day: 'Mon', scheduled: 86, required: 80 },
  { day: 'Tue', scheduled: 92, required: 85 },
  { day: 'Wed', scheduled: 78, required: 85 },
  { day: 'Thu', scheduled: 95, required: 85 },
  { day: 'Fri', scheduled: 88, required: 80 },
  { day: 'Sat', scheduled: 64, required: 60 },
  { day: 'Sun', scheduled: 41, required: 40 },
];

const timeline = [
  { time: '06:00', label: 'Shift A starts', staff: 12, type: 'work' },
  { time: '09:00', label: 'Shift B starts', staff: 18, type: 'work' },
  { time: '12:00', label: 'Lunch rotation', staff: 6, type: 'break' },
  { time: '14:00', label: 'Shift C starts', staff: 14, type: 'work' },
  { time: '18:00', label: 'Shift D ends', staff: 10, type: 'work' },
  { time: '22:00', label: 'Night shift', staff: 8, type: 'work' },
];

const availability = [
  { name: 'Sarah Chen', role: 'UI Designer', status: 'On shift', time: '09:00 – 17:00', initials: 'SC', color: 'bg-primary' },
  { name: 'Mike Johnson', role: 'Developer', status: 'Remote', time: '10:00 – 18:00', initials: 'MJ', color: 'bg-mint-dark' },
  { name: 'Emily Davis', role: 'Backend Dev', status: 'On leave', time: '—', initials: 'ED', color: 'bg-warning' },
  { name: 'Alex Turner', role: 'DevOps', status: 'On shift', time: '08:00 – 16:00', initials: 'AT', color: 'bg-info' },
];

const reminders = [
  { icon: FileClock, text: '3 leave requests awaiting approval', tone: 'text-warning', time: 'Today' },
  { icon: AlarmClock, text: 'Warehouse coverage −2 on Jan 13', tone: 'text-danger', time: 'Tomorrow' },
  { icon: CalendarCheck, text: 'Week 03 schedule review due Friday', tone: 'text-primary', time: 'Fri' },
  { icon: UserPlus, text: '2 new hires start onboarding Monday', tone: 'text-mint-dark', time: 'Mon' },
];

const quickActions = [
  { label: 'Publish schedule', icon: CalendarPlus, href: '/admin/scheduling' },
  { label: 'Add employee', icon: UserPlus, href: '/admin/employees' },
  { label: 'New project', icon: Plus, href: '/admin/projects' },
  { label: 'View analytics', icon: BarChart3, href: '/admin/analytics' },
];

const kpis = [
  {
    title: 'Staff on shift',
    value: 42,
    suffix: '',
    delta: '+4',
    deltaUp: true,
    sub: 'of 58 scheduled today',
    icon: Users,
    iconBg: 'bg-pale text-primary',
  },
  {
    title: 'Open shifts',
    value: 7,
    suffix: '',
    delta: '-2',
    deltaUp: false,
    sub: 'needing assignment',
    icon: Clock,
    iconBg: 'bg-mint/20 text-mint-dark',
  },
  {
    title: 'Shift coverage',
    value: 92,
    suffix: '%',
    delta: '+3%',
    deltaUp: true,
    sub: 'vs last week',
    icon: CalendarCheck,
    iconBg: 'bg-pale text-primary',
  },
  {
    title: 'Pending leave',
    value: 11,
    suffix: '',
    delta: '+5',
    deltaUp: false,
    sub: 'requests to review',
    icon: FileClock,
    iconBg: 'bg-warning-light text-warning-dark',
  },
];

export function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Overview</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-charcoal-900 dark:text-charcoal-50">
            Good morning, Alex
          </h1>
          <p className="mt-1 text-sm text-charcoal-500">
            Here's what's happening across your workforce today.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="rounded-full">
            <BellRing className="mr-1.5 h-4 w-4" />
            Remind team
          </Button>
          <Button size="sm" className="rounded-full" asChild>
            <Link to="/admin/scheduling">
              <Plus className="mr-1.5 h-4 w-4" />
              New schedule
            </Link>
          </Button>
        </div>
      </Reveal>

      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k, i) => (
          <Reveal key={k.title} i={i}>
            <Card className="group relative overflow-hidden">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${k.iconBg}`}>
                    <k.icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      k.deltaUp ? 'bg-pale text-primary' : 'bg-danger-light text-danger'
                    }`}
                  >
                    {k.deltaUp ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                    {k.delta}
                  </span>
                </div>
                <p className="mt-4 text-[13px] font-medium text-charcoal-500 dark:text-charcoal-400">
                  {k.title}
                </p>
                <p className="mt-1 text-3xl font-bold tracking-tight text-charcoal-900 dark:text-charcoal-50">
                  <CountUp value={k.value} suffix={k.suffix} />
                </p>
                <p className="mt-1 text-xs text-charcoal-400">{k.sub}</p>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>

      {/* Coverage chart + timeline */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Reveal i={4} className="xl:col-span-2">
          <Card className="h-full">
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
              <div>
                <CardTitle className="text-base">Weekly coverage</CardTitle>
                <p className="mt-0.5 text-xs text-charcoal-500">Scheduled vs required headcount</p>
              </div>
              <div className="flex gap-3 text-xs text-charcoal-500">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-primary" /> Scheduled
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-mint" /> Required
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={coverageData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                    <defs>
                      <linearGradient id="covScheduled" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#1B6B47" stopOpacity={0.28} />
                        <stop offset="100%" stopColor="#1B6B47" stopOpacity={0.02} />
                      </linearGradient>
                      <linearGradient id="covRequired" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#7CC5A0" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#7CC5A0" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E3EAE6" vertical={false} />
                    <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#5F6F66' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: '#93A69B' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 12,
                        border: '1px solid #E3EAE6',
                        fontSize: 12,
                        boxShadow: '0 8px 24px -6px rgba(15,61,42,0.15)',
                      }}
                    />
                    <Area type="monotone" dataKey="required" stroke="#7CC5A0" strokeWidth={2} fill="url(#covRequired)" />
                    <Area type="monotone" dataKey="scheduled" stroke="#1B6B47" strokeWidth={2.5} fill="url(#covScheduled)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal i={5}>
          <Card className="flex h-full flex-col">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Today's timeline</CardTitle>
              <p className="mt-0.5 text-xs text-charcoal-500">Shift events & coverage</p>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="relative space-y-4 pl-4">
                <div className="absolute bottom-2 left-[7px] top-1 w-px bg-charcoal-200 dark:bg-charcoal-700" />
                {timeline.map((t) => (
                  <div key={t.time} className="relative flex gap-3">
                    <span
                      className={`absolute -left-4 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-card ${
                        t.type === 'break' ? 'bg-warning' : 'bg-primary'
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="truncate text-sm font-medium text-charcoal-900 dark:text-charcoal-50">{t.label}</p>
                        <span className="shrink-0 font-mono text-[11px] text-charcoal-400">{t.time}</span>
                      </div>
                      <p className="text-xs text-charcoal-500">
                        {t.staff} staff{t.type === 'break' ? ' · break' : ''}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </Reveal>
      </div>

      {/* Availability + reminders + quick actions */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Reveal i={6}>
          <Card className="h-full">
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
              <div>
                <CardTitle className="text-base">Team availability</CardTitle>
                <p className="mt-0.5 text-xs text-charcoal-500">Right now</p>
              </div>
              <Button variant="ghost" size="sm" className="rounded-full text-xs" asChild>
                <Link to="/admin/employees">View all</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-1">
              {availability.map((m) => (
                <div key={m.name} className="flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-charcoal-50 dark:hover:bg-elevated">
                  <Avatar className="h-9 w-9">
                    <AvatarFallback className={`${m.color} text-[11px] font-semibold text-white`}>{m.initials}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-charcoal-900 dark:text-charcoal-50">{m.name}</p>
                    <p className="truncate text-xs text-charcoal-500">{m.role}</p>
                  </div>
                  <div className="text-right">
                    <Badge
                      variant={m.status === 'On leave' ? 'warning' : m.status === 'Remote' ? 'info' : 'success'}
                      className="text-[10px]"
                    >
                      {m.status}
                    </Badge>
                    <p className="mt-0.5 text-[10px] text-charcoal-400">{m.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </Reveal>

        <Reveal i={7}>
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Upcoming reminders</CardTitle>
              <p className="mt-0.5 text-xs text-charcoal-500">Needs your attention</p>
            </CardHeader>
            <CardContent className="space-y-1">
              {reminders.map((r) => (
                <div key={r.text} className="flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-charcoal-50 dark:hover:bg-elevated">
                  <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-charcoal-50 dark:bg-elevated`}>
                    <r.icon className={`h-4 w-4 ${r.tone}`} />
                  </div>
                  <p className="min-w-0 flex-1 text-sm text-charcoal-700 dark:text-charcoal-300">{r.text}</p>
                  <span className="shrink-0 rounded-full bg-charcoal-100 px-2 py-0.5 text-[10px] font-medium text-charcoal-500 dark:bg-elevated dark:text-charcoal-400">
                    {r.time}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </Reveal>

        <Reveal i={8}>
          <Card className="hero-gradient flex h-full flex-col text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-base text-white">Quick actions</CardTitle>
              <p className="mt-0.5 text-xs text-white/70">Common tasks, one click away</p>
            </CardHeader>
            <CardContent className="grid flex-1 grid-cols-2 gap-2">
              {quickActions.map((a) => (
                <Link
                  key={a.label}
                  to={a.href}
                  className="group flex flex-col items-start gap-2 rounded-2xl border border-white/15 bg-white/10 p-3.5 transition-all duration-150 hover:bg-white/20 active:scale-[0.98]"
                >
                  <a.icon className="h-5 w-5 text-mint" />
                  <span className="text-[13px] font-medium leading-tight">{a.label}</span>
                </Link>
              ))}
              <Link
                to="/admin/kanban"
                className="group flex flex-col items-start gap-2 rounded-2xl border border-dashed border-white/30 p-3.5 transition-all duration-150 hover:bg-white/10 active:scale-[0.98]"
              >
                <CircleDot className="h-5 w-5 text-mint" />
                <span className="text-[13px] font-medium leading-tight">Open kanban</span>
              </Link>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </div>
  );
}
