import * as React from 'react';
import { Card, CardContent } from './card';
import { Progress } from './progress';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold text-charcoal-900">{title}</h1>
        {description && (
          <p className="text-sm text-charcoal-500 mt-1">{description}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

export function StatCard({
  title,
  value,
  label,
  icon: Icon,
  accent = 'forest',
  trend,
  trendDirection,
}: {
  title: string;
  value: string | number;
  label?: string;
  icon?: React.ElementType;
  accent?: 'forest' | 'primary' | 'pale' | 'warning' | 'info' | 'danger' | 'success';
  trend?: string;
  trendDirection?: 'up' | 'down' | 'flat';
}) {
  const accentClasses: Record<string, string> = {
    forest: 'bg-forest text-white',
    primary: 'bg-primary text-white',
    pale: 'bg-pale text-forest',
    warning: 'bg-warning text-white',
    info: 'bg-info text-white',
    danger: 'bg-danger text-white',
    success: 'bg-success text-white',
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-charcoal-600">{title}</p>
            <h3 className="text-3xl font-bold text-charcoal-900 mt-2">{value}</h3>
            {label && <p className="text-xs text-charcoal-500 mt-1">{label}</p>}
            {trend && (
              <div className="flex items-center gap-1.5 mt-2">
                {trendDirection === 'up' && <TrendingUp className="h-3.5 w-3.5 text-success" />}
                {trendDirection === 'down' && <TrendingDown className="h-3.5 w-3.5 text-danger" />}
                {(!trendDirection || trendDirection === 'flat') && <Minus className="h-3.5 w-3.5 text-charcoal-400" />}
                <span className="text-xs font-medium text-charcoal-600">{trend}</span>
              </div>
            )}
          </div>
          {Icon && (
            <div className={cn('p-3 rounded-lg', accentClasses[accent])}>
              <Icon className="h-6 w-6" />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, 'success' | 'warning' | 'danger' | 'info' | 'default'> = {
    ACTIVE: 'success',
    APPROVED: 'success',
    COMPLETED: 'success',
    PRESENT: 'success',
    PUBLISHED: 'success',
    PENDING: 'warning',
    IN_PROGRESS: 'info',
    ASSIGNED: 'info',
    ON_LEAVE: 'info',
    PART_TIME: 'info',
    CONTRACT: 'info',
    INACTIVE: 'default',
    REJECTED: 'danger',
    CANCELLED: 'danger',
    TERMINATED: 'danger',
    ABSENT: 'danger',
    SUSPENDED: 'danger',
    DRAFT: 'default',
    PLANNING: 'default',
    ON_HOLD: 'warning',
    ARCHIVED: 'default',
  };
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        map[status] === 'success' && 'bg-success/10 text-success',
        map[status] === 'warning' && 'bg-warning/10 text-warning',
        map[status] === 'danger' && 'bg-danger/10 text-danger',
        map[status] === 'info' && 'bg-info/10 text-info',
        (!map[status] || map[status] === 'default') && 'bg-charcoal-100 text-charcoal-700'
      )}
    >
      {status.replace(/_/g, ' ')}
    </span>
  );
}

export function ProgressRing({
  value,
  size = 120,
  stroke = 10,
  label,
}: {
  value: number;
  size?: number;
  stroke?: number;
  label?: string;
}) {
  const radius = (size - stroke) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} stroke="currentColor" strokeWidth={stroke} fill="none" className="text-charcoal-100" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="text-primary transition-all duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl font-bold text-charcoal-900">{value}%</span>
        {label && <span className="text-xs text-charcoal-500">{label}</span>}
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description?: string;
  icon?: React.ElementType;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      {Icon && <Icon className="h-10 w-10 text-charcoal-300 mb-3" />}
      <p className="text-sm font-medium text-charcoal-700">{title}</p>
      {description && <p className="text-xs text-charcoal-500 mt-1 max-w-sm">{description}</p>}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-md bg-charcoal-100', className)} />;
}

export function ProgressBar({ value, className }: { value: number; className?: string }) {
  return <Progress value={value} className={className} />;
}
