import { Bell, CheckCheck } from 'lucide-react';
import { PageHeader, EmptyState } from '../../components/ui/data-display';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { useFetch, apiPost, apiPatch } from '../../hooks/useFetch';

export function NotificationsPage() {
  const { data, loading, refetch } = useFetch<any>('/notifications');
  const notifications = data?.data ?? [];

  const markAll = async () => {
    await apiPost('/notifications/read-all', {});
    refetch();
  };

  const markRead = async (id: string) => {
    await apiPatch(`/notifications/${id}/read`, {});
    refetch();
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader
        title="Notifications"
        description="Your alerts and updates"
        actions={
          <Button size="sm" variant="outline" onClick={markAll}>
            <CheckCheck className="mr-2 h-4 w-4" /> Mark all read
          </Button>
        }
      />

      <Card>
        <CardContent className="p-0">
          {loading ? (
            <p className="p-6 text-sm text-charcoal-500">Loading…</p>
          ) : notifications.length === 0 ? (
            <EmptyState title="No notifications" description="You're all caught up." icon={Bell} />
          ) : (
            notifications.map((n: any) => (
              <button
                key={n._id}
                onClick={() => markRead(n._id)}
                className="w-full flex items-start gap-3 border-b border-border px-5 py-4 text-left hover:bg-charcoal-50 transition-colors"
              >
                <div className="mt-1 h-2 w-2 rounded-full bg-primary shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-charcoal-900">{n.title}</p>
                    <Badge variant="outline" className="text-xs">{n.type}</Badge>
                  </div>
                  <p className="text-sm text-charcoal-600 mt-0.5">{n.message}</p>
                  <p className="text-xs text-charcoal-400 mt-1">{new Date(n.createdAt).toLocaleString()}</p>
                </div>
              </button>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
