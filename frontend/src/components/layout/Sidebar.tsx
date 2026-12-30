import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Users,
  Building2,
  FolderKanban,
  CheckSquare,
  Calendar,
  Clock,
  FileText,
  CheckCircle,
  BarChart3,
  Sparkles,
  Settings,
  HelpCircle,
  LogOut,
  Briefcase,
  CalendarDays,
  Award,
  Bell,
  MessageSquare,
  KanbanSquare,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { useAuth } from '@/store/auth';
import { useUIStore } from '@/store/ui';
import { LogoMark } from '../ui/logo';

export interface NavItem {
  name: string;
  icon: React.ElementType;
  href: string;
}

const adminNav: NavItem[] = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/admin/dashboard' },
  { name: 'Schedule', icon: Clock, href: '/admin/scheduling' },
  { name: 'Kanban', icon: KanbanSquare, href: '/admin/kanban' },
  { name: 'Team', icon: Users, href: '/admin/employees' },
  { name: 'Leave', icon: FileText, href: '/admin/leave' },
  { name: 'Analytics', icon: BarChart3, href: '/admin/analytics' },
];

const adminNavSecondary: NavItem[] = [
  { name: 'Projects', icon: FolderKanban, href: '/admin/projects' },
  { name: 'Tasks', icon: CheckSquare, href: '/admin/tasks' },
  { name: 'Calendar', icon: Calendar, href: '/admin/calendar' },
  { name: 'Approvals', icon: CheckCircle, href: '/admin/approvals' },
  { name: 'Departments', icon: Building2, href: '/admin/departments' },
  { name: 'AI Insights', icon: Sparkles, href: '/admin/ai-insights' },
];

const employeeNav: NavItem[] = [
  { name: 'My Dashboard', icon: LayoutDashboard, href: '/employee/dashboard' },
  { name: 'My Work', icon: Briefcase, href: '/employee/work' },
  { name: 'My Schedule', icon: CalendarDays, href: '/employee/schedule' },
  { name: 'Leave & Attendance', icon: FileText, href: '/employee/leave' },
  { name: 'My Performance', icon: Award, href: '/employee/performance' },
  { name: 'Notifications', icon: Bell, href: '/employee/notifications' },
  { name: 'AI Assistant', icon: MessageSquare, href: '/employee/assistant' },
];

interface SidebarProps {
  className?: string;
  variant?: 'admin' | 'employee';
}

export function Sidebar({ className, variant = 'admin' }: SidebarProps) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();

  const navItems = variant === 'employee' ? employeeNav : adminNav;
  const secondaryItems = variant === 'admin' ? adminNavSecondary : [];

  const isActive = (href: string) => location.pathname.startsWith(href);

  const displayName = user?.email?.split('@')[0] ?? 'User';
  const initials = displayName.slice(0, 2).toUpperCase();
  const roleLabel = user?.role?.replace(/_/g, ' ') ?? 'User';

  const renderItem = (item: NavItem) => {
    const Icon = item.icon;
    const active = isActive(item.href);
    const link = (
      <Link
        key={item.name}
        to={item.href}
        className={cn(
          'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-150',
          sidebarCollapsed && 'justify-center px-2',
          active
            ? 'text-forest-700 dark:text-mint'
            : 'text-charcoal-500 hover:text-charcoal-900 dark:text-charcoal-400 dark:hover:text-charcoal-100'
        )}
      >
        {active && (
          <motion.span
            layoutId="sidebar-active"
            className="absolute inset-0 rounded-xl bg-pale dark:bg-forest-800/60"
            transition={{ type: 'spring', stiffness: 500, damping: 40 }}
          />
        )}
        <Icon
          className={cn(
            'relative h-[18px] w-[18px] shrink-0 transition-colors',
            active ? 'text-primary' : 'text-charcoal-400 group-hover:text-charcoal-600 dark:text-charcoal-500'
          )}
        />
        <AnimatePresence initial={false}>
          {!sidebarCollapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.18 }}
              className="relative truncate whitespace-nowrap"
            >
              {item.name}
            </motion.span>
          )}
        </AnimatePresence>
        {active && !sidebarCollapsed && (
          <motion.span
            layoutId="sidebar-active-dot"
            className="relative ml-auto h-1.5 w-1.5 rounded-full bg-primary"
          />
        )}
      </Link>
    );

    if (sidebarCollapsed) {
      return (
        <div key={item.name} className="relative">
          {link}
          <div className="pointer-events-none absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2 whitespace-nowrap rounded-lg bg-forest-800 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-elevated transition-opacity duration-150 group-hover:opacity-100 dark:bg-elevated">
            {item.name}
          </div>
        </div>
      );
    }
    return link;
  };

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 76 : 264 }}
      transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
      className={cn(
        'fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-border bg-card/90 backdrop-blur',
        className
      )}
    >
      {/* Logo */}
      <div className={cn('flex h-16 items-center border-b border-border', sidebarCollapsed ? 'justify-center px-0' : 'px-5')}>
        <div className={cn('flex items-center gap-2.5', sidebarCollapsed && 'justify-center')}>
          <LogoMark size={sidebarCollapsed ? 34 : 38} className="shrink-0" />
          <AnimatePresence initial={false}>
            {!sidebarCollapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="text-[17px] font-bold tracking-tight text-charcoal-900 dark:text-charcoal-50"
              >
                Shift<span className="text-primary">Sync</span>
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-4 no-scrollbar">
        <div className={cn('space-y-1', sidebarCollapsed && 'flex flex-col items-center')}>
          {navItems.map(renderItem)}
        </div>

        {secondaryItems.length > 0 && (
          <>
            <div className={cn('my-4 border-t border-border', sidebarCollapsed && 'mx-2')} />
            <div className={cn('space-y-1', sidebarCollapsed && 'flex flex-col items-center')}>
              {secondaryItems.map(renderItem)}
            </div>
          </>
        )}
      </nav>

      {/* Bottom */}
      <div className="space-y-1 border-t border-border px-3 py-3">
        {[
          { name: 'Settings', icon: Settings, href: variant === 'admin' ? '/admin/settings' : '#' },
          { name: 'Help', icon: HelpCircle, href: '#' },
        ].map((item) => {
          const Icon = item.icon;
          const active = item.href !== '#' && isActive(item.href);
          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-150',
                sidebarCollapsed && 'justify-center px-2',
                active
                  ? 'bg-pale text-forest-700 dark:bg-forest-800/60 dark:text-mint'
                  : 'text-charcoal-500 hover:bg-charcoal-50 hover:text-charcoal-900 dark:text-charcoal-400 dark:hover:bg-elevated dark:hover:text-charcoal-100'
              )}
            >
              <Icon className={cn('h-[18px] w-[18px] shrink-0', active ? 'text-primary' : 'text-charcoal-400')} />
              {!sidebarCollapsed && <span className="truncate">{item.name}</span>}
            </Link>
          );
        })}

        {/* Collapse toggle */}
        <button
          onClick={toggleSidebar}
          className={cn(
            'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-charcoal-500 transition-colors hover:bg-charcoal-50 hover:text-charcoal-900 dark:text-charcoal-400 dark:hover:bg-elevated dark:hover:text-charcoal-100',
            sidebarCollapsed && 'justify-center px-2'
          )}
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {sidebarCollapsed ? (
            <PanelLeftOpen className="h-[18px] w-[18px]" />
          ) : (
            <PanelLeftClose className="h-[18px] w-[18px]" />
          )}
          {!sidebarCollapsed && <span>Collapse</span>}
        </button>

        {/* User */}
        <div className={cn('mt-2 flex items-center gap-3 rounded-xl border border-border bg-background/60 p-2.5', sidebarCollapsed && 'justify-center border-0 bg-transparent p-0')}>
          <div className="hero-gradient flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white">
            {initials}
          </div>
          {!sidebarCollapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-charcoal-900 dark:text-charcoal-50">{displayName}</p>
              <p className="truncate text-xs text-charcoal-500">{roleLabel}</p>
            </div>
          )}
          <button
            onClick={logout}
            className={cn('rounded-lg p-1.5 text-charcoal-400 transition-colors hover:bg-danger-light hover:text-danger', sidebarCollapsed && 'hidden')}
            title="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.aside>
  );
}
