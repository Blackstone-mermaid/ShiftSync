import * as React from 'react';
import { Briefcase, Send } from 'lucide-react';
import { PageHeader, StatusBadge, EmptyState, Skeleton, ProgressBar } from '../../components/ui/data-display';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { useFetch, apiPost } from '../../hooks/useFetch';

export function MyWorkPage() {
  const { data, loading, refetch } = useFetch<any>('/work/my-work');
  const items = data?.data ?? [];
  const [progressFor, setProgressFor] = React.useState<string | null>(null);
  const [progressValue, setProgressValue] = React.useState(0);
  const [comment, setComment] = React.useState('');
  const [saving, setSaving] = React.useState(false);

  const submitProgress = async (workItemId: string) => {
    setSaving(true);
    try {
      await apiPost('/progress', {
        workItemId,
        submittedProgress: progressValue,
        comments: comment,
      });
      setProgressFor(null);
      setProgressValue(0);
      setComment('');
      refetch();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to submit');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="My Work" description="Tasks assigned to you" />

      {loading ? (
        <div className="space-y-3">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-28 w-full" />)}</div>
      ) : items.length === 0 ? (
        <Card><CardContent><EmptyState title="No assigned tasks" description="When a scheduler assigns work to you, it will appear here." icon={Briefcase} /></CardContent></Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {items.map((w: any) => (
            <Card key={w._id}>
              <CardContent className="p-5 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-charcoal-900">{w.title}</p>
                    <p className="text-xs text-charcoal-500 mt-0.5">{w.projectId?.name ?? '—'}</p>
                  </div>
                  <Badge variant={w.priority === 'CRITICAL' ? 'danger' : w.priority === 'HIGH' ? 'warning' : 'outline'}>
                    {w.priority}
                  </Badge>
                </div>
                {w.description && <p className="text-sm text-charcoal-600">{w.description}</p>}
                <div className="text-xs text-charcoal-500 flex gap-4">
                  <span>Est: {w.estimatedDuration}h</span>
                  <span>Deadline: {w.deadline ? new Date(w.deadline).toLocaleDateString() : '—'}</span>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-charcoal-500 mb-1">
                    <span>Progress</span><span>{w.progress ?? 0}%</span>
                  </div>
                  <ProgressBar value={w.progress ?? 0} />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <StatusBadge status={w.status} />
                  <Button size="sm" variant="outline" onClick={() => { setProgressFor(w._id); setProgressValue(w.progress ?? 0); }}>
                    <Send className="mr-1.5 h-3.5 w-3.5" /> Submit progress
                  </Button>
                </div>

                {progressFor === w._id && (
                  <div className="rounded-lg border border-border bg-charcoal-50 p-3 space-y-2">
                    <label className="text-xs font-medium text-charcoal-600">
                      Progress: {progressValue}%
                    </label>
                    <input
                      type="range" min={0} max={100} value={progressValue}
                      onChange={(e) => setProgressValue(Number(e.target.value))}
                      className="w-full accent-primary"
                    />
                    <input
                      placeholder="Comment (optional)"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full rounded-md border border-charcoal-200 px-3 py-1.5 text-sm"
                    />
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => submitProgress(w._id)} disabled={saving}>
                        {saving ? 'Submitting…' : 'Submit'}
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => setProgressFor(null)}>Cancel</Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
