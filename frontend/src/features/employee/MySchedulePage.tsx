import * as React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { Clock, LogIn, LogOut } from 'lucide-react';
import { PageHeader } from '../../components/ui/data-display';
import { Button } from '../../components/ui/button';
import { Card as UI_Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { useFetch, apiPost } from '../../hooks/useFetch';

export function MySchedulePage() {
  const { data: work } = useFetch<any>('/work/my-work');
  const { data: availability } = useFetch<any>('/availability');
  const [now, setNow] = React.useState(new Date());
  

  React.useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  const items = work?.data ?? [];
  const avail = availability?.data ?? [];

  const events = [
    ...items
      .filter((w: any) => w.deadline)
      .map((w: any) => ({
        title: `⏰ ${w.title}`,
        date: w.deadline,
        color: '#F59E0B',
      })),
    ...avail
      .filter((a: any) => a.status === 'ON_LEAVE')
      .map((a: any) => ({
        title: 'Leave',
        date: a.date,
        color: '#EF4444',
      })),
    ...avail
      .filter((a: any) => a.status === 'AVAILABLE')
      .map((a: any) => ({
        title: 'Available',
        date: a.date,
        color: '#20845F',
      })),
  ];

  const clock = async (type: 'clock-in' | 'clock-out') => {
    try {
      await apiPost(`/attendance/${type}`, {});
      
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Schedule"
        description={now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
        actions={
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => clock('clock-in')}>
              <LogIn className="mr-1.5 h-3.5 w-3.5" /> Clock in
            </Button>
            <Button size="sm" variant="outline" onClick={() => clock('clock-out')}>
              <LogOut className="mr-1.5 h-3.5 w-3.5" /> Clock out
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <UI_Card className="lg:col-span-2">
          <CardContent className="p-4">
            <FullCalendar
              plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
              initialView="dayGridMonth"
              events={events}
              headerToolbar={{ left: 'prev,next today', center: 'title', right: 'dayGridMonth,timeGridWeek' }}
              height="auto"
            />
          </CardContent>
        </UI_Card>

        <div className="space-y-4">
          <UI_Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" /> Upcoming deadlines
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {items.length === 0 ? (
                <p className="text-sm text-charcoal-500">No tasks scheduled.</p>
              ) : (
                items
                  .filter((w: any) => w.deadline)
                  .slice(0, 6)
                  .map((w: any) => (
                    <div key={w._id} className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-charcoal-900 truncate">{w.title}</p>
                        <p className="text-xs text-charcoal-500">{w.projectId?.name}</p>
                      </div>
                      <span className="text-xs text-charcoal-500 whitespace-nowrap ml-2">
                        {new Date(w.deadline).toLocaleDateString()}
                      </span>
                    </div>
                  ))
              )}
            </CardContent>
          </UI_Card>

          <UI_Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Legend</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex items-center gap-2"><span className="h-3 w-3 rounded bg-[#F59E0B]" /> Deadline</div>
              <div className="flex items-center gap-2"><span className="h-3 w-3 rounded bg-[#20845F]" /> Available</div>
              <div className="flex items-center gap-2"><span className="h-3 w-3 rounded bg-[#EF4444]" /> Leave</div>
            </CardContent>
          </UI_Card>
        </div>
      </div>
    </div>
  );
}
