import * as React from 'react';
import { FileText, Check, X } from 'lucide-react';
import { PageHeader, StatusBadge, EmptyState, Skeleton } from '../../components/ui/data-display';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { useFetch, apiPatch } from '../../hooks/useFetch';

export function LeavePage() {
  const [statusFilter, setStatusFilter] = React.useState('PENDING');
  const { data, loading, refetch } = useFetch<any>(`/leaves?status=${statusFilter}&limit=50`);
  const requests = data?.data ?? [];

  const act = async (id: string, action: 'approve' | 'reject') => {
    try {
      await apiPatch(`/leaves/${id}/${action}`, { comment: '' });
      refetch();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Action failed');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Leave Management" description="Review and manage employee leave requests" />

      <div className="flex gap-2">
        {['PENDING', 'APPROVED', 'REJECTED', ''].map((s) => (
          <Button
            key={s || 'all'}
            size="sm"
            variant={statusFilter === s ? 'default' : 'outline'}
            onClick={() => setStatusFilter(s)}
          >
            {s || 'All'}
          </Button>
        ))}
      </div>

      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-6 space-y-3">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : requests.length === 0 ? (
            <EmptyState title="No leave requests" description="Requests will appear here when employees apply." icon={FileText} />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Period</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {requests.map((r: any) => (
                  <TableRow key={r._id}>
                    <TableCell>
                      <p className="font-medium text-charcoal-900">
                        {r.employeeId?.firstName} {r.employeeId?.lastName}
                      </p>
                      <p className="text-xs text-charcoal-500">{r.employeeId?.employeeCode}</p>
                    </TableCell>
                    <TableCell>{r.leaveType}</TableCell>
                    <TableCell>
                      {new Date(r.startDate).toLocaleDateString()} – {new Date(r.endDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="max-w-[220px] truncate text-charcoal-500">{r.reason || '—'}</TableCell>
                    <TableCell><StatusBadge status={r.status} /></TableCell>
                    <TableCell>
                      {r.status === 'PENDING' ? (
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => act(r._id, 'approve')}>
                            <Check className="mr-1 h-3.5 w-3.5 text-success" /> Approve
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => act(r._id, 'reject')}>
                            <X className="mr-1 h-3.5 w-3.5 text-danger" /> Reject
                          </Button>
                        </div>
                      ) : r.reviewComment ? (
                        <span className="text-xs text-charcoal-500">{r.reviewComment}</span>
                      ) : null}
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
