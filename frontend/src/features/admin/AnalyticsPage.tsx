import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { PageHeader, Skeleton } from '../../components/ui/data-display';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { ProgressRing } from '../../components/ui/data-display';
import { useFetch } from '../../hooks/useFetch';

const COLORS = ['#20845F', '#145C43', '#A2CCAC', '#83BA8E', '#DDF1E6', '#3B82F6'];

export function AnalyticsPage() {
  const { data: overview } = useFetch<any>('/analytics/overview');
  const { data: deptDist } = useFetch<any>('/analytics/workforce-distribution');
  const { data: workload } = useFetch<any>('/analytics/workload-distribution');
  const { data: projProgress } = useFetch<any>('/analytics/project-progress');
  const { data: leaveTrends } = useFetch<any>('/analytics/leave-trends?months=6');
  const { data: completion } = useFetch<any>('/analytics/task-completion-trends?months=6');
  const { data: capacity } = useFetch<any>('/analytics/department-capacity');

  const ov = overview?.data;

  return (
    <div className="space-y-6">
      <PageHeader title="Analytics" description="Workforce intelligence and trends" />

      {/* Top metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <MetricCard label="Employees" value={ov?.totalEmployees ?? '—'} />
        <MetricCard label="Active Projects" value={ov?.activeProjects ?? '—'} />
        <MetricCard label="Active Tasks" value={ov?.activeTasks ?? '—'} />
        <MetricCard label="Pending Approvals" value={ov?.pendingApprovals ?? '—'} highlight />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Workforce distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Workforce Distribution</CardTitle>
            <CardDescription>Employees by department</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            {!deptDist?.data ? <Skeleton className="h-full w-full" /> : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={deptDist.data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="department" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#20845F" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Workload distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Workload Distribution</CardTitle>
            <CardDescription>Assignments per employee band</CardDescription>
          </CardHeader>
          <CardContent className="h-72 flex items-center justify-center">
            {!workload?.data ? <Skeleton className="h-full w-full" /> : (
              <div className="flex items-center gap-8">
                <ProgressRing value={Math.round((workload.data.high ?? 0) * 100)} label="High load" size={130} />
                <ProgressRing value={Math.round((workload.data.moderate ?? 0) * 100)} label="Moderate" size={130} />
                <ProgressRing value={Math.round((workload.data.low ?? 0) * 100)} label="Low load" size={130} />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Project progress */}
        <Card>
          <CardHeader>
            <CardTitle>Project Progress</CardTitle>
            <CardDescription>Overall completion breakdown</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            {!projProgress?.data ? <Skeleton className="h-full w-full" /> : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Completed', value: Math.round((projProgress.data.completed ?? 0) * 100) },
                      { name: 'In Progress', value: Math.round((projProgress.data.inProgress ?? 0) * 100) },
                      { name: 'Not Started', value: Math.round((projProgress.data.notStarted ?? 0) * 100) },
                    ]}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={3}
                  >
                    {COLORS.map((_, i) => <Cell key={i} fill={i === 0 ? '#20845F' : i === 1 ? '#145C43' : '#A2CCAC'} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Leave trends */}
        <Card>
          <CardHeader>
            <CardTitle>Leave Trends</CardTitle>
            <CardDescription>Requests over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            {!leaveTrends?.data ? <Skeleton className="h-full w-full" /> : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={leaveTrends.data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="approved" stroke="#20845F" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="pending" stroke="#F59E0B" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="rejected" stroke="#EF4444" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Task completion trends */}
        <Card>
          <CardHeader>
            <CardTitle>Task Completion Trends</CardTitle>
            <CardDescription>Completed work items per month</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            {!completion?.data ? <Skeleton className="h-full w-full" /> : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={completion.data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="completed" fill="#145C43" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Department capacity */}
        <Card>
          <CardHeader>
            <CardTitle>Department Capacity</CardTitle>
            <CardDescription>Utilization by department</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            {!capacity?.data ? <Skeleton className="h-full w-full" /> : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={capacity.data} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} />
                  <YAxis type="category" dataKey="department" width={110} tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(v: any) => `${v}%`} />
                  <Bar dataKey="utilization" fill="#20845F" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function MetricCard({ label, value, highlight }: { label: string; value: any; highlight?: boolean }) {
  return (
    <Card className={highlight ? 'border-warning/40 bg-warning/5' : ''}>
      <CardContent className="p-5">
        <p className="text-sm text-charcoal-500">{label}</p>
        <p className={`text-3xl font-bold mt-1 ${highlight ? 'text-warning' : 'text-charcoal-900'}`}>{value}</p>
      </CardContent>
    </Card>
  );
}
