import { PageHeader } from '../../components/ui/data-display';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { useAuth } from '../../store/auth';
import { useTheme } from '../../components/ui/theme-provider';

export function SettingsPage() {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader title="Settings" description="Organization and account preferences" />

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>Choose your preferred theme</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <button
              onClick={() => setTheme('light')}
              className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                theme === 'light' ? 'border-forest bg-pale text-forest' : 'border-border text-charcoal-600'
              }`}
            >
              Light
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                theme === 'dark' ? 'border-forest bg-pale text-forest' : 'border-border text-charcoal-600'
              }`}
            >
              Dark
            </button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
          <CardDescription>Your signed-in identity</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p><span className="text-charcoal-500">Email:</span> {user?.email}</p>
          <p><span className="text-charcoal-500">Role:</span> {user?.role?.replace(/_/g, ' ')}</p>
          <p><span className="text-charcoal-500">Organization ID:</span> {user?.organizationId}</p>
        </CardContent>
      </Card>
    </div>
  );
}
