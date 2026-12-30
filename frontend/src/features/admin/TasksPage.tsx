import * as React from 'react';
import { CheckSquare, Plus } from 'lucide-react';
import { PageHeader, StatusBadge, EmptyState, Skeleton } from '../../components/ui/data-display';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { useFetch, apiPost } from '../../hooks/useFetch';

export function TasksPage() {
  const [showForm, setShowForm] = React.useState(false);
  const [form, setForm] = React.useState({
    title: '', description: '', projectId: '', priority: 'MEDIUM',
    estimatedDuration: '', deadline: '', requiredEmployees: '1',
  });
  const { data, loading, refetch } = useFetch<any>('/work?limit=50');
  const { data: projects } = useFetch<any>('/projects?limit=100');

  const items = data?.data ?? [];
  const projectList = projects?.data ?? [];

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiPost('/work', {
        ...form,
        estimatedDuration: Number(form.estimatedDuration) || 0,
        requiredEmployees: Number(form.requiredEmployees) || 1,
      });
      setShowForm(false);
      setForm({ title: '', description: '', projectId: '', priority: 'MEDIUM', estimatedDuration: '', deadline: '', requiredEmployees: '1' });
      refetch();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to create task');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tasks & Work"
        description="Manage work items across projects"
        actions={<Button size="sm" onClick={() => setShowForm(!showForm)}><Plus className="mr-2 h-4 w-4" />New Task</Button>}
      />

      {showForm && (
        <Card>
          <CardContent className="p-6">
            <form onSubmit={create} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input placeholder="Task title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="md:col-span-2" />
              <select className="h-10 rounded-md border border-charcoal-200 bg-white px-3 text-sm" value={form.projectId} onChange={(e) => setForm({ ...form, projectId: e.target.value })} required>
                <option value="">Project</option>
                {projectList.map((p: any) => <option key={p._id} value={p._id}>{p.name}</option>)}
              </select>
              <select className="h-10 rounded-md border border-charcoal-200 bg-white px-3 text-sm" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                {['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
              <Input type="number" placeholder="Est. hours" value={form.estimatedDuration} onChange={(e) => setForm({ ...form, estimatedDuration: e.target.value })} required />
              <Input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} required />
              <Input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              <div className="flex gap-2">
                <Button type="submit">Create</Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-6 space-y-3">{[...Array(5)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : items.length === 0 ? (
            <EmptyState title="No tasks yet" description="Create work items or generate them from projects." icon={CheckSquare} />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Task</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Est. Duration</TableHead>
                  <TableHead>Deadline</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((w: any) => (
                  <TableRow key={w._id}>
                    <TableCell>
                      <p className="font-medium text-charcoal-900">{w.title}</p>
                      {w.description && <p className="text-xs text-charcoal-500 truncate max-w-[280px]">{w.description}</p>}
                    </TableCell>
                    <TableCell>{w.projectId?.name ?? '—'}</TableCell>
                    <TableCell>
                      <Badge variant={w.priority === 'CRITICAL' ? 'danger' : w.priority === 'HIGH' ? 'warning' : 'outline'}>
                        {w.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>{w.estimatedDuration}h</TableCell>
                    <TableCell>{w.deadline ? new Date(w.deadline).toLocaleDateString() : '—'}</TableCell>
                    <TableCell><StatusBadge status={w.status} /></TableCell>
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
