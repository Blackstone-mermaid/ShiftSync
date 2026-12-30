import * as React from 'react';
import { cn } from '@/lib/utils';
import {
  GripVertical,
  Clock,
  User,
  AlertTriangle,
  CheckCircle2,
  CircleDashed,
  CalendarClock,
  Loader,
  Filter,
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import { Reveal } from '../../components/ui/motion';

// ---- Clearly labeled sample data ----
type ColumnId = 'unassigned' | 'scheduled' | 'in-progress' | 'completed';

interface KanbanCard {
  id: string;
  title: string;
  time: string;
  role: string;
  assignee: string;
  initials: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

interface Column {
  id: ColumnId;
  title: string;
  icon: React.ElementType;
  accent: string;
  dot: string;
}

const columns: Column[] = [
  { id: 'unassigned', title: 'Unassigned', icon: CircleDashed, accent: 'text-charcoal-400', dot: 'bg-charcoal-300' },
  { id: 'scheduled', title: 'Scheduled', icon: CalendarClock, accent: 'text-info', dot: 'bg-info' },
  { id: 'in-progress', title: 'In Progress', icon: Loader, accent: 'text-warning', dot: 'bg-warning' },
  { id: 'completed', title: 'Completed', icon: CheckCircle2, accent: 'text-primary', dot: 'bg-primary' },
];

const initialCards: Record<ColumnId, KanbanCard[]> = {
  unassigned: [
    { id: 'k1', title: 'Warehouse night shift', time: '22:00 – 06:00', role: 'Picker', assignee: 'Unassigned', initials: '—', priority: 'high' },
    { id: 'k2', title: 'Forklift certification', time: '08:00 – 12:00', role: 'Safety', assignee: 'Unassigned', initials: '—', priority: 'medium' },
    { id: 'k3', title: 'Inventory audit', time: '13:00 – 17:00', role: 'Auditor', assignee: 'Unassigned', initials: '—', priority: 'low' },
  ],
  scheduled: [
    { id: 'k4', title: 'Morning dispatch', time: '06:00 – 14:00', role: 'Driver', assignee: 'Sarah Chen', initials: 'SC', priority: 'medium' },
    { id: 'k5', title: 'Quality inspection', time: '09:00 – 17:00', role: 'Inspector', assignee: 'Mike Johnson', initials: 'MJ', priority: 'high' },
    { id: 'k6', title: 'Client onboarding', time: '10:00 – 12:00', role: 'Coordinator', assignee: 'Emily Davis', initials: 'ED', priority: 'low' },
  ],
  'in-progress': [
    { id: 'k7', title: 'Line maintenance', time: '07:00 – 15:00', role: 'Technician', assignee: 'Alex Turner', initials: 'AT', priority: 'critical' },
    { id: 'k8', title: 'Data entry — batch 4', time: '11:00 – 19:00', role: 'Clerk', assignee: 'Priya Nair', initials: 'PN', priority: 'medium' },
  ],
  completed: [
    { id: 'k9', title: 'Safety briefing', time: '08:30 – 09:00', role: 'All staff', assignee: 'Sarah Chen', initials: 'SC', priority: 'low' },
    { id: 'k10', title: 'Equipment check', time: '06:00 – 07:00', role: 'Lead', assignee: 'Mike Johnson', initials: 'MJ', priority: 'medium' },
  ],
};

const priorityMeta: Record<KanbanCard['priority'], { label: string; classes: string; icon?: React.ElementType }> = {
  low: { label: 'Low', classes: 'bg-charcoal-100 text-charcoal-500 dark:bg-elevated dark:text-charcoal-400' },
  medium: { label: 'Medium', classes: 'bg-info-light text-info' },
  high: { label: 'High', classes: 'bg-warning-light text-warning-dark' },
  critical: { label: 'Critical', classes: 'bg-danger-light text-danger', icon: AlertTriangle },
};

export function KanbanPage() {
  const [cards, setCards] = React.useState(initialCards);
  const [dragId, setDragId] = React.useState<string | null>(null);
  const [overCol, setOverCol] = React.useState<ColumnId | null>(null);
  const [priorityFilter, setPriorityFilter] = React.useState<'all' | KanbanCard['priority']>('all');

  const matchesFilter = (c: KanbanCard) => priorityFilter === 'all' || c.priority === priorityFilter;

  const onDragStart = (e: React.DragEvent, id: string) => {
    setDragId(id);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', id);
  };

  const onDrop = (e: React.DragEvent, colId: ColumnId) => {
    e.preventDefault();
    setOverCol(null);
    if (!dragId) return;
    setCards((prev) => {
      const next: Record<ColumnId, KanbanCard[]> = { ...prev };
      let card: KanbanCard | undefined;
      for (const col of columns) {
        const idx = next[col.id].findIndex((c) => c.id === dragId);
        if (idx >= 0) {
          card = next[col.id][idx];
          next[col.id] = next[col.id].filter((c) => c.id !== dragId);
          break;
        }
      }
      if (card) next[colId] = [...next[colId], card];
      return next;
    });
    setDragId(null);
  };

  return (
    <div className="flex h-full flex-col space-y-5">
      {/* Header */}
      <Reveal className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Operations</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-charcoal-900 dark:text-charcoal-50">Shift board</h1>
          <p className="mt-1 text-sm text-charcoal-500">
            Drag cards between columns to update shift status · sample data
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5">
            <Filter className="h-3.5 w-3.5 text-charcoal-400" />
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value as typeof priorityFilter)}
              className="bg-transparent text-xs font-medium text-charcoal-700 focus:outline-none dark:text-charcoal-300"
            >
              <option value="all">All priorities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
        </div>
      </Reveal>

      {/* Board */}
      <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {columns.map((col, ci) => {
          const colCards = cards[col.id].filter(matchesFilter);
          const isOver = overCol === col.id;
          const Icon = col.icon;
          return (
            <Reveal key={col.id} i={ci + 1} className="flex min-h-[420px] flex-col">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setOverCol(col.id);
                }}
                onDragLeave={() => setOverCol((o) => (o === col.id ? null : o))}
                onDrop={(e) => onDrop(e, col.id)}
                className={cn(
                  'flex flex-1 flex-col rounded-2xl border p-3 transition-all duration-150',
                  isOver
                    ? 'border-primary/50 bg-pale/60 ring-2 ring-primary/20 dark:bg-forest-800/30'
                    : 'border-border bg-charcoal-50/60 dark:bg-elevated/40'
                )}
              >
                {/* Column header */}
                <div className="mb-3 flex items-center gap-2 px-1.5 pt-1">
                  <span className={cn('h-2 w-2 rounded-full', col.dot)} />
                  <Icon className={cn('h-4 w-4', col.accent)} />
                  <h2 className="text-sm font-semibold text-charcoal-900 dark:text-charcoal-50">{col.title}</h2>
                  <span className="ml-auto rounded-full bg-card px-2 py-0.5 text-[11px] font-semibold text-charcoal-500 shadow-subtle dark:bg-elevated">
                    {colCards.length}
                  </span>
                </div>

                {/* Cards */}
                <div className="flex-1 space-y-2.5 overflow-y-auto">
                  {colCards.map((c) => {
                    const p = priorityMeta[c.priority];
                    const PIcon = p.icon;
                    const isDragging = dragId === c.id;
                    return (
                      <div
                        key={c.id}
                        draggable
                        onDragStart={(e) => onDragStart(e, c.id)}
                        onDragEnd={() => {
                          setDragId(null);
                          setOverCol(null);
                        }}
                        className={cn(
                          'group cursor-grab rounded-xl border border-border bg-card p-3.5 shadow-subtle transition-all duration-150',
                          'hover:-translate-y-0.5 hover:shadow-lift active:cursor-grabbing',
                          isDragging && '-rotate-2 scale-[1.02] opacity-60 shadow-elevated'
                        )}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-1.5 text-[11px] text-charcoal-400">
                            <GripVertical className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                            <Clock className="h-3 w-3" />
                            {c.time}
                          </div>
                          <Badge variant="default" className={cn('border-0 text-[10px] font-semibold', p.classes)}>
                            {PIcon && <PIcon className="mr-1 h-3 w-3" />}
                            {p.label}
                          </Badge>
                        </div>
                        <p className="mt-1.5 text-sm font-semibold leading-snug text-charcoal-900 dark:text-charcoal-50">
                          {c.title}
                        </p>
                        <div className="mt-2.5 flex items-center justify-between">
                          <span className="flex items-center gap-1 text-xs text-charcoal-500">
                            <User className="h-3 w-3" />
                            {c.role}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <Avatar className="h-6 w-6">
                              <AvatarFallback className="bg-forest text-[9px] font-bold text-white">
                                {c.initials}
                              </AvatarFallback>
                            </Avatar>
                            <span className="max-w-[90px] truncate text-[11px] text-charcoal-500">{c.assignee}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {colCards.length === 0 && (
                    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-charcoal-200 py-10 text-charcoal-400 dark:border-charcoal-700">
                      <col.icon className="h-6 w-6 opacity-50" />
                      <p className="text-xs font-medium">No shifts here</p>
                      <p className="text-[10px]">Drop a card to add</p>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Card className="border-dashed">
        <p className="px-4 py-3 text-center text-xs text-charcoal-400">
          Sample board — connect to <code className="rounded bg-charcoal-100 px-1 py-0.5 font-mono text-[10px] dark:bg-elevated">/api/work</code> and{' '}
          <code className="rounded bg-charcoal-100 px-1 py-0.5 font-mono text-[10px] dark:bg-elevated">/api/schedules</code> for live data.
        </p>
      </Card>
    </div>
  );
}
