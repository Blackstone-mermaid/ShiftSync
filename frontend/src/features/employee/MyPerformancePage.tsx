import { Award, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { PageHeader, StatCard, ProgressBar } from '../../components/ui/data-display';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { useFetch } from '../../hooks/useFetch';

export function MyPerformancePage() {
  const { data: work } = useFetch<any>('/work/my-work');
  const { data: attendance } = useFetch<any>('/attendance?limit=30');

  const items = work?.data ?? [];
  const records = attendance?.data ?? [];

  const completed = items.filter((w: any) => w.status === 'COMPLETED').length;
  const totalProgress = items.reduce((sum: number, w: any) => sum + (w.progress ?? 0), 0);
  const avgProgress = items.length ? Math.round(totalProgress / items.length) : 0;
  const presentDays = records.filter((r: any) => r.status === 'PRESENT').length;

  return (
    <div className="space-y-6">
      <PageHeader title="My Performance" description="Transparent metrics about your work" />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Assigned Tasks" value={items.length} icon={Clock} accent="primary" />
        <StatCard title="Completed" value={completed} icon={CheckCircle} accent="success" />
        <StatCard title="Avg. Progress" value={`${avgProgress}%`} icon={TrendingUp} accent="forest" />
        <StatCard title="Days Present" value={presentDays} icon={Award} accent="pale" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Task Completion</CardTitle>
            <CardDescription>Your work item status breakdown</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {items.length === 0 ? (
              <p className="text-sm text-charcoal-500">No tasks yet.</p>
            ) : (
              items.map((w: any) => (
                <div key={w._id} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-charcoal-700 truncate">{w.title}</span>
                    <span className="text-charcoal-500">{w.progress ?? 0}%</span>
                  </div>
                  <ProgressBar value={w.progress ?? 0} />
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Attendance</CardTitle>
            <CardDescription>Last 30 days</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {records.length === 0 ? (
              <p className="text-sm text-charcoal-500">No attendance records. Clock in from My Schedule.</p>
            ) : (
              records.slice(0, 10).map((r: any) => (
                <div key={r._id} className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-sm">
                  <span className="text-charcoal-700">{new Date(r.date).toLocaleDateString()}</span>
                  <span className="text-charcoal-500">
                    {r.clockIn ? new Date(r.clockIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—'}
                    {' – '}
                    {r.clockOut ? new Date(r.clockOut).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—'}
                  </span>
                  <span className={`text-xs font-medium ${r.status === 'PRESENT' ? 'text-success' : 'text-warning'}`}>
                    {r.status}
                  </span>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
