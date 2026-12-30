import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import {
  Search,
  Bell,
  Moon,
  Sun,
  CheckCheck,
  FileCheck,
  AlertTriangle,
  Info,
  X,
  ChevronRight,
} from 'lucide-react';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Button } from '../ui/button';
import { useAuth } from '@/store/auth';
import { useTheme } from '../ui/theme-provider';

interface HeaderProps {
  className?: string;
}

type NotifType = 'approval' | 'alert' | 'info';
type NotifTab = 'all' | 'unread' | 'approvals' | 'alerts';

interface Notification {
  id: string;
  type: NotifType;
  title: string;
  body: string;
  time: string;
  group: 'today' | 'earlier';
  read: boolean;
}

const sampleNotifications: Notification[] = [
  { id: '1', type: 'approval', title: 'Leave request', body: 'Sarah Chen requested 2 days off (Jan 14–15)', time: '12 min ago', group: 'today', read: false },
  { id: '2', type: 'alert', title: 'Shift conflict', body: 'Mike Johnson is double-booked on Jan 12, 09:00', time: '38 min ago', group: 'today', read: false },
  { id: '3', type: 'approval', title: 'Progress update', body: 'Emily Davis submitted progress for "API Migration"', time: '1 hr ago', group: 'today', read: false },
  { id: '4', type: 'info', title: 'Schedule published', body: 'Week 03 schedule was published to all employees', time: '3 hrs ago', group: 'today', read: true },
  { id: '5', type: 'alert', title: 'Coverage gap', body: 'Warehouse shift is 2 staff short on Jan 13', time: 'Yesterday', group: 'earlier', read: false },
  { id: '6', type: 'info', title: 'New employee', body: 'Alex Turner joined the Engineering department', time: 'Yesterday', group: 'earlier', read: true },
  { id: '7', type: 'approval', title: 'Overtime request', body: 'DevOps team requested Saturday overtime', time: '2 days ago', group: 'earlier', read: true },
];

const typeMeta: Record<NotifType, { icon: React.ElementType; classes: string }> = {
  approval: { icon: FileCheck, classes: 'bg-pale text-primary' },
  alert: { icon: AlertTriangle, classes: 'bg-danger-light text-danger' },
  info: { icon: Info, classes: 'bg-info-light text-info' },
};

export function Header({ className }: HeaderProps) {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();

  const [notifOpen, setNotifOpen] = React.useState(false);
  const [tab, setTab] = React.useState<NotifTab>('all');
  const [notifications, setNotifications] = React.useState(sampleNotifications);
  const [toast, setToast] = React.useState<string | null>(null);
  const [bellShake, setBellShake] = React.useState(false);

  const displayName = user?.email?.split('@')[0] ?? 'User';
  const initials = displayName.slice(0, 2).toUpperCase();
  const roleLabel = user?.role?.replace(/_/g, ' ') ?? 'User';

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filtered = notifications.filter((n) => {
    if (tab === 'unread') return !n.read;
    if (tab === 'approvals') return n.type === 'approval';
    if (tab === 'alerts') return n.type === 'alert';
    return true;
  });
  const today = filtered.filter((n) => n.group === 'today');
  const earlier = filtered.filter((n) => n.group === 'earlier');

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const markAllRead = () => {
    setNotifications((ns) => ns.map((n) => ({ ...n, read: true })));
    showToast('All notifications marked as read');
  };

  const markRead = (id: string) =>
    setNotifications((ns) => ns.map((n) => (n.id === id ? { ...n, read: true } : n)));

  const approve = (n: Notification) => {
    markRead(n.id);
    showToast(`Approved: ${n.title}`);
  };
  const decline = (n: Notification) => {
    markRead(n.id);
    showToast(`Declined: ${n.title}`);
  };

  // Gentle bell shake when a new alert arrives (simulated on open)
  React.useEffect(() => {
    if (unreadCount > 0) {
      setBellShake(true);
      const t = window.setTimeout(() => setBellShake(false), 700);
      return () => window.clearTimeout(t);
    }
  }, [unreadCount]);

  const tabs: { id: NotifTab; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'unread', label: 'Unread' },
    { id: 'approvals', label: 'Approvals' },
    { id: 'alerts', label: 'Alerts' },
  ];

  const renderGroup = (label: string, items: Notification[]) =>
    items.length === 0 ? null : (
      <div key={label}>
        <p className="px-4 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wider text-charcoal-400">
          {label}
        </p>
        <div className="space-y-1 px-2">
          {items.map((n) => {
            const meta = typeMeta[n.type];
            const Icon = meta.icon;
            return (
              <div
                key={n.id}
                className={cn(
                  'group rounded-xl p-3 transition-colors hover:bg-charcoal-50 dark:hover:bg-elevated',
                  !n.read && 'bg-pale/50 dark:bg-forest-800/30'
                )}
              >
                <div className="flex items-start gap-3">
                  <div className={cn('mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg', meta.classes)}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-medium text-charcoal-900 dark:text-charcoal-50">{n.title}</p>
                      {!n.read && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />}
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-xs text-charcoal-500 dark:text-charcoal-400">{n.body}</p>
                    <p className="mt-1 text-[11px] text-charcoal-400">{n.time}</p>
                    {n.type === 'approval' && !n.read && (
                      <div className="mt-2 flex gap-2">
                        <button
                          onClick={() => approve(n)}
                          className="rounded-full bg-forest px-3 py-1 text-[11px] font-semibold text-white transition-all hover:bg-forest-600 active:scale-95"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => decline(n)}
                          className="rounded-full border border-charcoal-200 px-3 py-1 text-[11px] font-semibold text-charcoal-600 transition-all hover:bg-charcoal-50 active:scale-95 dark:border-charcoal-700 dark:text-charcoal-300"
                        >
                          Decline
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-card/80 px-4 backdrop-blur-md sm:px-6',
          className
        )}
      >
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-400" />
          <input
            type="search"
            placeholder="Search employees, projects, tasks..."
            className="h-10 w-full rounded-full border border-border bg-background/70 pl-10 pr-16 text-sm text-charcoal-900 placeholder:text-charcoal-400 focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20 dark:bg-elevated/60 dark:text-charcoal-50"
          />
          <kbd className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-border bg-card px-1.5 py-0.5 text-[10px] font-medium text-charcoal-400 sm:block">
            ⌘K
          </kbd>
        </div>

        <div className="ml-auto flex items-center gap-1.5">
          {/* Theme toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            title="Toggle theme"
            className="rounded-full"
          >
            {theme === 'dark' ? (
              <Sun className="h-[18px] w-[18px] text-charcoal-500" />
            ) : (
              <Moon className="h-[18px] w-[18px] text-charcoal-500" />
            )}
          </Button>

          {/* Notification bell */}
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setNotifOpen((o) => !o)}
              title="Notifications"
              className="relative rounded-full"
            >
              <Bell className={cn('h-[18px] w-[18px] text-charcoal-500', bellShake && 'animate-bell-ring')} />
              {unreadCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[9px] font-bold text-white">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </Button>
          </div>

          {/* Profile */}
          <div className="ml-1 flex items-center gap-2.5 border-l border-border pl-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium leading-tight text-charcoal-900 dark:text-charcoal-50">{displayName}</p>
              <p className="text-[11px] leading-tight text-charcoal-500">{roleLabel}</p>
            </div>
            <Avatar className="h-9 w-9 ring-2 ring-pale">
              <AvatarFallback className="bg-forest text-xs font-semibold text-white">{initials}</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      {/* Notification panel */}
      <AnimatePresence>
        {notifOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 z-40 bg-charcoal-900/20 backdrop-blur-[2px]"
              onClick={() => setNotifOpen(false)}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 38 }}
              className="fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col border-l border-border bg-card shadow-elevated"
            >
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <div>
                  <h2 className="text-base font-semibold text-charcoal-900 dark:text-charcoal-50">Notifications</h2>
                  <p className="text-xs text-charcoal-500">{unreadCount} unread</p>
                </div>
                <div className="flex items-center gap-1">
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllRead}
                      className="flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-pale"
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                      Mark all read
                    </button>
                  )}
                  <button
                    onClick={() => setNotifOpen(false)}
                    className="rounded-full p-1.5 text-charcoal-400 transition-colors hover:bg-charcoal-100 hover:text-charcoal-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-1 border-b border-border px-4 py-2">
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className={cn(
                      'relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                      tab === t.id
                        ? 'text-white'
                        : 'text-charcoal-500 hover:bg-charcoal-100 dark:text-charcoal-400 dark:hover:bg-elevated'
                    )}
                  >
                    {tab === t.id && (
                      <motion.span
                        layoutId="notif-tab"
                        className="absolute inset-0 rounded-full bg-forest"
                        transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                      />
                    )}
                    <span className="relative">{t.label}</span>
                  </button>
                ))}
              </div>

              {/* List */}
              <div className="flex-1 overflow-y-auto py-2">
                {filtered.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center gap-2 text-charcoal-400">
                    <Bell className="h-8 w-8 opacity-40" />
                    <p className="text-sm">No notifications</p>
                  </div>
                ) : (
                  <>
                    {renderGroup('Today', today)}
                    {renderGroup('Earlier', earlier)}
                  </>
                )}
              </div>

              <button className="flex items-center justify-center gap-1 border-t border-border py-3 text-xs font-medium text-primary transition-colors hover:bg-pale/50">
                View all notifications
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-full bg-forest-800 px-4 py-2.5 text-sm font-medium text-white shadow-elevated"
          >
            <CheckCheck className="h-4 w-4 text-mint" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
