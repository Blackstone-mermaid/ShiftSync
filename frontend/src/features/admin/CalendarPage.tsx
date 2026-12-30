import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { PageHeader } from '../../components/ui/data-display';
import { Card, CardContent } from '../../components/ui/card';
import { useFetch } from '../../hooks/useFetch';

export function CalendarPage() {
  const { data: work } = useFetch<any>('/work?limit=200');
  const { data: leaves } = useFetch<any>('/leaves?status=APPROVED&limit=200');
  const { data: schedules } = useFetch<any>('/schedules');

  const items = work?.data ?? [];
  const leaveList = leaves?.data ?? [];
  const published = (schedules?.data ?? []).filter((s: any) => s.status === 'PUBLISHED');

  const events = [
    ...items
      .filter((w: any) => w.deadline)
      .map((w: any) => ({
        title: `Task: ${w.title}`,
        date: w.deadline,
        color: '#20845F',
      })),
    ...leaveList.flatMap((l: any) => {
      const events = [];
      const start = new Date(l.startDate);
      const end = new Date(l.endDate);
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        events.push({
          title: `Leave: ${l.employeeId?.firstName ?? ''}`,
          date: new Date(d).toISOString().slice(0, 10),
          color: '#EF4444',
        });
      }
      return events;
    }),
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Calendar" description="Deadlines, leave and schedule overview" />
      <Card>
        <CardContent className="p-4">
          <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            initialView="dayGridMonth"
            events={events}
            headerToolbar={{ left: 'prev,next today', center: 'title', right: 'dayGridMonth,timeGridWeek' }}
            height="auto"
          />
        </CardContent>
      </Card>
      <p className="text-xs text-charcoal-500">
        Green = task deadlines · Red = approved leave · {published.length} published schedule{published.length === 1 ? '' : 's'}
      </p>
    </div>
  );
}
