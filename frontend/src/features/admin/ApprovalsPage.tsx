import { CheckCircle, FileText, MessageSquare } from 'lucide-react';
import { PageHeader, StatusBadge, EmptyState } from '../../components/ui/data-display';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { useFetch, apiPatch } from '../../hooks/useFetch';

export function ApprovalsPage() {
  const { data, loading, refetch } = useFetch<any>('/approvals/pending');
  const approvals = data?.data;
  const leaveRequests = approvals?.leaveRequests ?? [];
  const progressSubs = approvals?.progressSubmissions ?? [];

  const act = async (type: 'leave' | 'progress', id: string, action: string) => {
    const url = type === 'leave' ? `/leaves/${id}/${action}` : `/progress/${id}/${action}`;
    try {
      await apiPatch(url, { comment: '' });
      refetch();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Action failed');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Approvals" description="Items awaiting your review" />

      {loading ? (
        <p className="text-sm text-charcoal-500">Loading…</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Leave requests */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-warning" /> Leave Requests
                <Badge variant="warning">{leaveRequests.length}</Badge>
              </CardTitle>
              <CardDescription>Pending HR review</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {leaveRequests.length === 0 ? (
                <EmptyState title="No pending leave requests" />
              ) : (
                leaveRequests.map((r: any) => (
                  <div key={r._id} className="rounded-lg border border-border p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-charcoal-900">
                          {r.employeeId?.firstName} {r.employeeId?.lastName}
                        </p>
                        <p className="text-xs text-charcoal-500">{r.leaveType} · {new Date(r.startDate).toLocaleDateString()} – {new Date(r.endDate).toLocaleDateString()}</p>
                      </div>
                      <StatusBadge status={r.status} />
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => act('leave', r._id, 'approve')}><CheckCircle className="mr-1 h-3.5 w-3.5" />Approve</Button>
                      <Button size="sm" variant="outline" onClick={() => act('leave', r._id, 'reject')}>Reject</Button>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Progress submissions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-info" /> Progress Submissions
                <Badge variant="info">{progressSubs.length}</Badge>
              </CardTitle>
              <CardDescription>Awaiting manager approval</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {progressSubs.length === 0 ? (
                <EmptyState title="No pending submissions" />
              ) : (
                progressSubs.map((s: any) => (
                  <div key={s._id} className="rounded-lg border border-border p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-charcoal-900">{s.workItemId?.title}</p>
                        <p className="text-xs text-charcoal-500">
                          {s.employeeId?.firstName} {s.employeeId?.lastName} · {s.previousApprovedProgress}% → {s.submittedProgress}%
                        </p>
                      </div>
                      <StatusBadge status={s.status} />
                    </div>
                    {s.comments && <p className="text-xs text-charcoal-600 italic">"{s.comments}"</p>}
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => act('progress', s._id, 'approve')}><CheckCircle className="mr-1 h-3.5 w-3.5" />Approve</Button>
                      <Button size="sm" variant="outline" onClick={() => act('progress', s._id, 'reject')}>Reject</Button>
                      <Button size="sm" variant="ghost" onClick={() => act('progress', s._id, 'clarification')}>Ask</Button>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
