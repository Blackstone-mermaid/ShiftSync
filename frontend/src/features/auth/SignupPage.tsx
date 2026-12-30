import * as React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Logo } from '../../components/ui/logo';
import { useAuth } from '../../store/auth';
import { CheckCircle2, Building2, User, Mail, Lock, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

const perks = [
  'Free for up to 50 employees',
  'Smart scheduling out of the box',
  'No credit card required',
];

export function SignupPage() {
  const navigate = useNavigate();
  const register = useAuth((s) => s.register);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [form, setForm] = React.useState({
    organizationName: '',
    name: '',
    email: '',
    password: '',
    confirm: '',
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (form.password !== form.confirm) {
      setError('Passwords do not match');
      return;
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }
    setLoading(true);
    try {
      await register({
        organizationName: form.organizationName,
        name: form.name,
        email: form.email,
        password: form.password,
      });
      navigate('/admin/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Could not create your workspace. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const field = (
    label: string,
    key: keyof typeof form,
    opts: { type?: string; placeholder: string; icon: React.ElementType; autoComplete?: string }
  ) => (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-charcoal-700 dark:text-charcoal-300">{label}</label>
      <div className="relative">
        <opts.icon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-400" />
        <Input
          type={opts.type || 'text'}
          placeholder={opts.placeholder}
          value={form[key]}
          onChange={set(key)}
          autoComplete={opts.autoComplete}
          className="h-11 rounded-xl pl-10"
          required
        />
      </div>
    </div>
  );

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-12 dark:bg-background-dark">
      {/* decorative SVG blobs */}
      <svg className="pointer-events-none absolute -left-32 top-10 h-96 w-96 opacity-40 dark:opacity-20" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="90" fill="none" stroke="#1B6B47" strokeWidth="1" strokeDasharray="4 8" />
        <circle cx="100" cy="100" r="60" fill="#E6F4EC" opacity="0.5" />
      </svg>
      <svg className="pointer-events-none absolute -bottom-20 -right-24 h-[28rem] w-[28rem] opacity-30 dark:opacity-15" viewBox="0 0 200 200" aria-hidden="true">
        <path d="M20 160 C60 120 90 90 140 60 C160 45 175 40 185 35" stroke="#2E9163" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M20 175 C70 140 105 105 150 80 C168 68 180 62 190 58" stroke="#7CC5A0" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>

      <div className="relative w-full max-w-lg">
        <div className="mb-8 flex flex-col items-center text-center">
          <Logo size={44} subtitle="Workforce OS" />
          <h1 className="mt-6 text-2xl font-bold tracking-tight text-charcoal-900 dark:text-charcoal-50">
            Create your workspace
          </h1>
          <p className="mt-2 text-sm text-charcoal-500 dark:text-charcoal-400">
            Set up ShiftSync for your organization in minutes.
          </p>
        </div>

        <Card className="border-border/80 shadow-elevated">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Get started</CardTitle>
            <CardDescription>You'll be the workspace admin.</CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="mb-4 rounded-xl border border-danger/30 bg-danger-light px-3 py-2 text-sm text-danger">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              {field('Organization name', 'organizationName', { placeholder: 'Acme Corp', icon: Building2, autoComplete: 'organization' })}
              <div className="grid gap-4 sm:grid-cols-2">
                {field('Your name', 'name', { placeholder: 'Jordan Lee', icon: User, autoComplete: 'name' })}
                {field('Work email', 'email', { type: 'email', placeholder: 'you@company.com', icon: Mail, autoComplete: 'email' })}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {field('Password', 'password', { type: 'password', placeholder: 'Min. 8 characters', icon: Lock, autoComplete: 'new-password' })}
                {field('Confirm password', 'confirm', { type: 'password', placeholder: 'Repeat password', icon: Lock, autoComplete: 'new-password' })}
              </div>
              <Button type="submit" className="h-11 w-full rounded-full text-[15px]" disabled={loading}>
                {loading ? 'Creating workspace…' : 'Create workspace'}
              </Button>
            </form>

            <div className="mt-5 space-y-2 border-t border-border pt-4">
              {perks.map((p) => (
                <p key={p} className="flex items-center gap-2 text-xs text-charcoal-500 dark:text-charcoal-400">
                  <CheckCircle2 className={cn('h-3.5 w-3.5 text-primary')} /> {p}
                </p>
              ))}
            </div>

            <p className="mt-6 text-center text-sm text-charcoal-500 dark:text-charcoal-400">
              Already have an account?{' '}
              <Link to="/login" className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
                <ArrowLeft className="h-3.5 w-3.5" /> Sign in
              </Link>
            </p>
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-xs text-charcoal-400">
          By creating a workspace you agree to the Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
