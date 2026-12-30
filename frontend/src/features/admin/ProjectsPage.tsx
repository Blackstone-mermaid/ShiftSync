import * as React from 'react';
import { FolderKanban, Plus } from 'lucide-react';
import { PageHeader, StatusBadge, EmptyState, Skeleton, ProgressBar } from '../../components/ui/data-display';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { useFetch, apiPost } from '../../hooks/useFetch';

export function ProjectsPage() {
  const [showForm, setShowForm] = React.useState(false);
  const [form, setForm] = React.useState({
    name: '', code: '', description: '', departmentId: '', managerId: '',
    priority: 'MEDIUM', startDate: '', endDate: '',
  });
  const { data, loading, refetch } = useFetch<any>('/projects?limit=50');
  const { data: depts } = useFetch<any>('/departments');
  const { data: emps } = useFetch<any>('/employees?limit=100');

  const projects = data?.data ?? [];
  const departments = depts?.data ?? [];
  const employees = emps?.data ?? [];

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiPost('/projects', form);
      setShowForm(false);
      setForm({ name: '', code: '', description: '', departmentId: '', managerId: '', priority: 'MEDIUM', startDate: '', endDate: '' });
      refetch();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to create project');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Projects"
        description="Project lifecycle and progress tracking"
        actions={<Button size="sm" onClick={() => setShowForm(!showForm)}><Plus className="mr-2 h-4 w-4" />New Project</Button>}
      />

      {showForm && (
        <Card>
          <CardContent className="p-6">
            <form onSubmit={create} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input placeholder="Project name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              <Input placeholder="Code (e.g. PRJ-001)" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} required />
              <select className="h-10 rounded-md border border-charcoal-200 bg-white px-3 text-sm" value={form.departmentId} onChange={(e) => setForm({ ...form, departmentId: e.target.value })} required>
                <option value="">Department</option>
                {departments.map((d: any) => <option key={d._id} value={d._id}>{d.name}</option>)}
              </select>
              <select className="h-10 rounded-md border border-charcoal-200 bg-white px-3 text-sm" value={form.managerId} onChange={(e) => setForm({ ...form, managerId: e.target.value })} required>
                <option value="">Manager</option>
                {employees.map((e2: any) => <option key={e2._id} value={e2._id}>{e2.firstName} {e2.lastName}</option>)}
              </select>
              <select className="h-10 rounded-md border border-charcoal-200 bg-white px-3 text-sm" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                {['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
              <Input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} required />
              <Input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} required />
              <Input placeholder="Description" className="md:col-span-2" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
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
            <div className="p-6 space-y-3">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : projects.length === 0 ? (
            <EmptyState title="No projects yet" description="Create a project to start organizing work." icon={FolderKanban} />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Project</TableHead>
                  <TableHead>Manager</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Deadline</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {projects.map((p: any) => (
                  <TableRow key={p._id}>
                    <TableCell>
                      <p className="font-medium text-charcoal-900">{p.name}</p>
                      <p className="text-xs text-charcoal-500">{p.code}</p>
                    </TableCell>
                    <TableCell>{p.managerId ? `${p.managerId.firstName} ${p.managerId.lastName}` : '—'}</TableCell>
                    <TableCell>{p.departmentId?.name ?? '—'}</TableCell>
                    <TableCell className="min-w-[140px]">
                      <div className="flex items-center gap-2">
                        <ProgressBar value={p.progress ?? 0} className="flex-1" />
                        <span className="text-xs text-charcoal-500">{p.progress ?? 0}%</span>
                      </div>
                    </TableCell>
                    <TableCell>{p.endDate ? new Date(p.endDate).toLocaleDateString() : '—'}</TableCell>
                    <TableCell>
                      <Badge variant={p.priority === 'CRITICAL' ? 'danger' : p.priority === 'HIGH' ? 'warning' : 'outline'}>
                        {p.priority}
                      </Badge>
                    </TableCell>
                    <TableCell><StatusBadge status={p.status} /></TableCell>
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
