import * as React from 'react';
import { FileText, Plus } from 'lucide-react';
import { PageHeader, StatusBadge, EmptyState, Skeleton } from '../../components/ui/data-display';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { useFetch, apiPost, apiPatch } from '../../hooks/useFetch';

export function MyLeavePage() {
  const { data, loading, refetch } = useFetch<any>('/leaves?limit=50');
  const [showForm, setShowForm] = React.useState(false);
  const [form, setForm] = React.useState({ leaveType: 'ANNUAL', startDate: '', endDate: '', reason: '' });
  const [saving, setSaving] = React.useState(false);

  const requests = data?.data ?? [];

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiPost('/leaves', form);
      setShowForm(false);
      setForm({ leaveType: 'ANNUAL', startDate: '', endDate: '', reason: '' });
      refetch();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to submit request');
    } finally {
      setSaving(false);
    }
  };

  const cancel = async (id: string) => {
    try {
      await apiPatch(`/leaves/${id}/cancel`, {});
      refetch();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to cancel');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Leave & Attendance"
        description="Your leave requests and attendance"
        actions={<Button size="sm" onClick={() => setShowForm(!showForm)}><Plus className="mr-2 h-4 w-4" />Request Leave</Button>}
      />

      {showForm && (
        <Card>
          <CardContent className="p-6">
            <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div>
                <label className="block text-sm font-medium text-charcoal-700 mb-1">Type</label>
                <select
                  className="h-10 w-full rounded-md border border-charcoal-200 bg-white px-3 text-sm"
                  value={form.leaveType}
                  onChange={(e) => setForm({ ...form, leaveType: e.target.value })}
                >
                  {['ANNUAL', 'SICK', 'PERSONAL', 'MATERNITY', 'PATERNITY', 'UNPAID'].map((t) => (
                    <option key={t} value={t}>{t.replace(/_/g, ' ')}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal-700 mb-1">From</label>
                <Input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal-700 mb-1">To</label>
                <Input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} required />
              </div>
              <div className="flex gap-2">
                <Button type="submit" disabled={saving}>{saving ? 'Submitting…' : 'Submit'}</Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
              </div>
              <Input placeholder="Reason (optional)" className="md:col-span-4" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-6 space-y-3">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : requests.length === 0 ? (
            <EmptyState title="No leave requests" description="Submit a request to take time off." icon={FileText} />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Period</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Review</TableHead>
                  <TableHead />
                </TableRow>
              </TableHeader>
              <TableBody>
                {requests.map((r: any) => (
                  <TableRow key={r._id}>
                    <TableCell className="font-medium">{r.leaveType}</TableCell>
                    <TableCell>{new Date(r.startDate).toLocaleDateString()} – {new Date(r.endDate).toLocaleDateString()}</TableCell>
                    <TableCell className="text-charcoal-500 max-w-[200px] truncate">{r.reason || '—'}</TableCell>
                    <TableCell><StatusBadge status={r.status} /></TableCell>
                    <TableCell className="text-xs text-charcoal-500">{r.reviewComment || '—'}</TableCell>
                    <TableCell>
                      {r.status === 'PENDING' && (
                        <Button size="sm" variant="ghost" onClick={() => cancel(r._id)}>Cancel</Button>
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
