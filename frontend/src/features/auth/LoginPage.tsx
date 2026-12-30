import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { useAuth } from '../../store/auth';
import { Logo } from '../../components/ui/logo';
import { Link } from 'react-router-dom';

export function LoginPage() {
  const navigate = useNavigate();
  const login = useAuth((s) => s.login);
  const [userType, setUserType] = React.useState<'employee' | 'admin'>('employee');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [form, setForm] = React.useState({
    employeeCode: '',
    adminId: '',
    email: '',
    password: '',
    role: 'SUPER_ADMIN',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (userType === 'employee') {
        await login('employee', {
          employeeCode: form.employeeCode,
          email: form.email,
          password: form.password,
        });
        navigate('/employee/dashboard');
      } else {
        await login('admin', {
          adminId: form.adminId,
          email: form.email,
          password: form.password,
          role: form.role,
        });
        navigate('/admin/dashboard');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-12 dark:bg-background-dark">
      {/* decorative SVG accents */}
      <svg className="pointer-events-none absolute -left-24 top-16 h-80 w-80 opacity-40 dark:opacity-20" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="95" fill="none" stroke="#1B6B47" strokeWidth="1" strokeDasharray="4 8" />
        <circle cx="100" cy="100" r="58" fill="#E6F4EC" opacity="0.6" />
      </svg>
      <svg className="pointer-events-none absolute -bottom-24 -right-20 h-96 w-96 opacity-30 dark:opacity-15" viewBox="0 0 200 200" aria-hidden="true">
        <path d="M10 170 C50 130 90 95 150 60" stroke="#2E9163" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M10 185 C60 150 100 115 160 85" stroke="#7CC5A0" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <circle cx="160" cy="58" r="7" fill="#1B6B47" />
      </svg>

      <div className="relative w-full max-w-md">
        <Link to="/" className="mb-8 flex justify-center" aria-label="Back to home">
          <Logo size={46} subtitle="Workforce OS" />
        </Link>

        <Card>
          <CardHeader>
            <CardTitle>Sign in</CardTitle>
            <CardDescription>Access your organization workspace</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 mb-6 p-1 bg-charcoal-100 rounded-lg">
              <button
                type="button"
                onClick={() => setUserType('employee')}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
                  userType === 'employee'
                    ? 'bg-white text-charcoal-900 shadow-sm'
                    : 'text-charcoal-600'
                }`}
              >
                Employee
              </button>
              <button
                type="button"
                onClick={() => setUserType('admin')}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
                  userType === 'admin'
                    ? 'bg-white text-charcoal-900 shadow-sm'
                    : 'text-charcoal-600'
                }`}
              >
                Admin
              </button>
            </div>

            {error && (
              <div className="mb-4 rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {userType === 'employee' ? (
                <>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-700 mb-1">
                      Employee ID
                    </label>
                    <Input
                      placeholder="EMP-001"
                      value={form.employeeCode}
                      onChange={(e) => setForm({ ...form, employeeCode: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-700 mb-1">
                      Work Email
                    </label>
                    <Input
                      type="email"
                      placeholder="john@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-700 mb-1">
                      Admin ID
                    </label>
                    <Input
                      placeholder="ADM-001"
                      value={form.adminId}
                      onChange={(e) => setForm({ ...form, adminId: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-700 mb-1">
                      Work Email
                    </label>
                    <Input
                      type="email"
                      placeholder="admin@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-700 mb-1">
                      Role
                    </label>
                    <select
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                      className="flex h-10 w-full rounded-md border border-charcoal-200 bg-white px-3 py-2 text-sm"
                    >
                      <option value="SUPER_ADMIN">Super Admin</option>
                      <option value="HR_MANAGER">HR Manager</option>
                      <option value="PROJECT_MANAGER">Project Manager</option>
                      <option value="DEPARTMENT_HEAD">Department Head</option>
                      <option value="OPERATIONS_MANAGER">Operations Manager</option>
                    </select>
                  </div>
                </>
              )}
              <div>
                <label className="block text-sm font-medium text-charcoal-700 mb-1">
                  Password
                </label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Signing in…' : 'Sign in'}
              </Button>
            </form>

            <p className="mt-6 text-center text-xs text-charcoal-500 dark:text-charcoal-400">
              Secure organization access · Protected authentication
            </p>
            <p className="mt-3 text-center text-sm text-charcoal-500 dark:text-charcoal-400">
              New to ShiftSync?{' '}
              <Link to="/signup" className="font-semibold text-primary hover:underline">
                Create a workspace
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
