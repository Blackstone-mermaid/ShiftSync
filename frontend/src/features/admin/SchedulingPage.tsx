import * as React from 'react';
import { Clock, Play, CheckCircle } from 'lucide-react';
import { PageHeader, StatusBadge, EmptyState, Skeleton } from '../../components/ui/data-display';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { useFetch, apiPost, apiPatch } from '../../hooks/useFetch';

export function SchedulingPage() {
  const [startDate, setStartDate] = React.useState('');
  const [endDate, setEndDate] = React.useState('');
  const [algorithm, setAlgorithm] = React.useState('GREEDY');
  const [generating, setGenerating] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const { data, loading, refetch } = useFetch<any>('/schedules');
  const schedules = data?.data ?? [];

  const generate = async () => {
    setGenerating(true);
    setError(null);
    try {
      await apiPost('/schedules/generate', {
        startDate,
        endDate,
        algorithm,
        constraints: { maxWorkingHours: 8, minRestHours: 8, maxConsecutiveDays: 5 },
      });
      refetch();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to generate schedule');
    } finally {
      setGenerating(false);
    }
  };

  const publish = async (id: string) => {
    try {
      await apiPatch(`/schedules/${id}/publish`, {});
      refetch();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to publish');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Scheduling"
        description="Generate and manage workforce schedules"
      />

      <Card>
        <CardHeader>
          <CardTitle>Generate Schedule</CardTitle>
          <CardDescription>Choose a period and optimization algorithm</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-sm font-medium text-charcoal-700 mb-1">Start date</label>
              <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal-700 mb-1">End date</label>
              <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal-700 mb-1">Algorithm</label>
              <select
                className="h-10 w-full rounded-md border border-charcoal-200 bg-white px-3 text-sm"
                value={algorithm}
                onChange={(e) => setAlgorithm(e.target.value)}
              >
                <option value="RANDOM">Random baseline</option>
                <option value="GREEDY">Greedy</option>
                <option value="ORTOOLS">OR-Tools CP-SAT</option>
              </select>
            </div>
            <Button onClick={generate} disabled={generating || !startDate || !endDate}>
              <Play className="mr-2 h-4 w-4" />
              {generating ? 'Generating…' : 'Generate'}
            </Button>
          </div>
          {error && <p className="mt-3 text-sm text-danger">{error}</p>}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Schedule Versions</CardTitle>
          <CardDescription>Generated schedule proposals</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-6 space-y-3">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : schedules.length === 0 ? (
            <EmptyState title="No schedules yet" description="Generate a schedule to see proposals here." icon={Clock} />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Algorithm</TableHead>
                  <TableHead>Period</TableHead>
                  <TableHead>Coverage</TableHead>
                  <TableHead>Assignments</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead />
                </TableRow>
              </TableHeader>
              <TableBody>
                {schedules.map((s: any) => (
                  <TableRow key={s._id}>
                    <TableCell className="font-medium text-charcoal-900">{s.name}</TableCell>
                    <TableCell><Badge variant="outline">{s.algorithm}</Badge></TableCell>
                    <TableCell>
                      {new Date(s.startDate).toLocaleDateString()} – {new Date(s.endDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>{s.metrics?.coverage?.toFixed(0) ?? 0}%</TableCell>
                    <TableCell>{s.metrics?.totalAssignments ?? 0}</TableCell>
                    <TableCell><StatusBadge status={s.status} /></TableCell>
                    <TableCell>
                      {s.status === 'DRAFT' && (
                        <Button size="sm" variant="outline" onClick={() => publish(s._id)}>
                          <CheckCircle className="mr-1.5 h-3.5 w-3.5" /> Publish
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
