import * as React from 'react';
import { Users, UserPlus, Upload, Search } from 'lucide-react';
import { PageHeader, StatCard, StatusBadge, EmptyState, Skeleton } from '../../components/ui/data-display';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import { useFetch, apiPost } from '../../hooks/useFetch';

export function EmployeesPage() {
  const [search, setSearch] = React.useState('');
  const [showForm, setShowForm] = React.useState(false);
  const [form, setForm] = React.useState({
    employeeCode: '', firstName: '', lastName: '', email: '',
    designation: '', departmentId: '', employmentType: 'FULL_TIME',
    password: '', joiningDate: '',
  });
  const [saving, setSaving] = React.useState(false);
  const [message, setMessage] = React.useState<string | null>(null);

  const { data, loading, refetch } = useFetch<any>(
    `/employees?search=${encodeURIComponent(search)}&limit=50`
  );
  const { data: depts } = useFetch<any>('/departments');

  const employees = data?.data ?? [];
  const departments = depts?.data ?? [];

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      await apiPost('/employees', {
        ...form,
        joiningDate: form.joiningDate || new Date().toISOString(),
      });
      setMessage('Employee created successfully');
      setShowForm(false);
      setForm({ employeeCode: '', firstName: '', lastName: '', email: '', designation: '', departmentId: '', employmentType: 'FULL_TIME', password: '', joiningDate: '' });
      refetch();
    } catch (err: any) {
      setMessage(err.response?.data?.error || 'Failed to create employee');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Employees"
        description="Manage your workforce records"
        actions={
          <>
            <Button variant="outline" size="sm">
              <Upload className="mr-2 h-4 w-4" /> Import CSV
            </Button>
            <Button size="sm" onClick={() => setShowForm(!showForm)}>
              <UserPlus className="mr-2 h-4 w-4" /> Add Employee
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Employees" value={employees.length} icon={Users} accent="forest" />
        <StatCard title="Active" value={employees.filter((e: any) => e.status === 'ACTIVE').length} icon={Users} accent="success" />
        <StatCard title="Departments" value={departments.length} icon={Users} accent="primary" />
      </div>

      {showForm && (
        <Card>
          <CardContent className="p-6">
            <h3 className="text-sm font-semibold text-charcoal-900 mb-4">New Employee</h3>
            {message && <p className="text-sm text-success mb-3">{message}</p>}
            <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input placeholder="Employee Code (EMP-001)" value={form.employeeCode} onChange={(e) => setForm({ ...form, employeeCode: e.target.value })} required />
              <Input placeholder="First Name" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} required />
              <Input placeholder="Last Name" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} required />
              <Input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              <Input placeholder="Designation" value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} required />
              <select
                className="h-10 rounded-md border border-charcoal-200 bg-white px-3 text-sm"
                value={form.departmentId}
                onChange={(e) => setForm({ ...form, departmentId: e.target.value })}
                required
              >
                <option value="">Select department</option>
                {departments.map((d: any) => (
                  <option key={d._id} value={d._id}>{d.name}</option>
                ))}
              </select>
              <Input placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
              <Input type="date" value={form.joiningDate} onChange={(e) => setForm({ ...form, joiningDate: e.target.value })} />
              <div className="flex gap-2">
                <Button type="submit" disabled={saving}>{saving ? 'Creating…' : 'Create'}</Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent className="p-4">
          <div className="relative mb-4 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal-400" />
            <Input
              placeholder="Search employees…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>

          {loading ? (
            <div className="space-y-3">{[...Array(5)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : employees.length === 0 ? (
            <EmptyState title="No employees found" description="Add employees or import a CSV file to get started." icon={Users} />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Designation</TableHead>
                  <TableHead>Skills</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {employees.map((emp: any) => (
                  <TableRow key={emp._id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs">
                            {`${emp.firstName?.[0] ?? ''}${emp.lastName?.[0] ?? ''}`}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-charcoal-900">{emp.firstName} {emp.lastName}</p>
                          <p className="text-xs text-charcoal-500">{emp.employeeCode} · {emp.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{emp.departmentId?.name ?? '—'}</TableCell>
                    <TableCell>{emp.designation}</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {(emp.skills ?? []).slice(0, 3).map((s: any) => (
                          <Badge key={s._id ?? s} variant="outline" className="text-xs">{s.name ?? s}</Badge>
                        ))}
                        {(emp.skills ?? []).length > 3 && (
                          <Badge variant="outline" className="text-xs">+{emp.skills.length - 3}</Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell><StatusBadge status={emp.status} /></TableCell>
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
