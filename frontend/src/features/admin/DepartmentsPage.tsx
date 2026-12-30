import * as React from 'react';
import { Building2, Plus } from 'lucide-react';
import { PageHeader, StatusBadge, EmptyState, Skeleton } from '../../components/ui/data-display';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { useFetch, apiPost } from '../../hooks/useFetch';

export function DepartmentsPage() {
  const [showForm, setShowForm] = React.useState(false);
  const [form, setForm] = React.useState({ name: '', code: '', description: '' });
  const { data, loading, refetch } = useFetch<any>('/departments');
  const departments = data?.data ?? [];

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiPost('/departments', form);
      setShowForm(false);
      setForm({ name: '', code: '', description: '' });
      refetch();
    } catch {}
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Departments"
        description="Organization structure and teams"
        actions={<Button size="sm" onClick={() => setShowForm(!showForm)}><Plus className="mr-2 h-4 w-4" />Add Department</Button>}
      />

      {showForm && (
        <Card>
          <CardContent className="p-6">
            <form onSubmit={create} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              <Input placeholder="Code (e.g. ENG)" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} required />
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
            <div className="p-6 space-y-3">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : departments.length === 0 ? (
            <EmptyState title="No departments yet" description="Create your first department to organize employees." icon={Building2} />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Head</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {departments.map((d: any) => (
                  <TableRow key={d._id}>
                    <TableCell className="font-medium text-charcoal-900">{d.name}</TableCell>
                    <TableCell>{d.code}</TableCell>
                    <TableCell className="text-charcoal-500">{d.description || '—'}</TableCell>
                    <TableCell>
                      {d.headId ? `${d.headId.firstName} ${d.headId.lastName}` : '—'}
                    </TableCell>
                    <TableCell><StatusBadge status={d.status} /></TableCell>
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
