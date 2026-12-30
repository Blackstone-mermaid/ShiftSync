import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from './components/ui/theme-provider';
import { AdminLayout } from './layouts/AdminLayout';
import { EmployeeLayout } from './layouts/EmployeeLayout';
import { AdminDashboard } from './features/admin/AdminDashboard';
import { EmployeesPage } from './features/admin/EmployeesPage';
import { DepartmentsPage } from './features/admin/DepartmentsPage';
import { ProjectsPage } from './features/admin/ProjectsPage';
import { TasksPage } from './features/admin/TasksPage';
import { SchedulingPage } from './features/admin/SchedulingPage';
import { LeavePage as AdminLeavePage } from './features/admin/LeavePage';
import { ApprovalsPage } from './features/admin/ApprovalsPage';
import { AnalyticsPage } from './features/admin/AnalyticsPage';
import { AIInsightsPage } from './features/admin/AIInsightsPage';
import { SettingsPage } from './features/admin/SettingsPage';
import { CalendarPage } from './features/admin/CalendarPage';
import { KanbanPage } from './features/admin/KanbanPage';
import { EmployeeDashboard } from './features/employee/EmployeeDashboard';
import { MyWorkPage } from './features/employee/MyWorkPage';
import { MySchedulePage } from './features/employee/MySchedulePage';
import { MyLeavePage } from './features/employee/MyLeavePage';
import { MyPerformancePage } from './features/employee/MyPerformancePage';
import { NotificationsPage } from './features/employee/NotificationsPage';
import { AssistantPage } from './features/employee/AssistantPage';
import { LoginPage } from './features/auth/LoginPage';
import { SignupPage } from './features/auth/SignupPage';
import { LandingPage } from './features/landing/LandingPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="shiftsync-theme">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="employees" element={<EmployeesPage />} />
              <Route path="departments" element={<DepartmentsPage />} />
              <Route path="projects" element={<ProjectsPage />} />
              <Route path="tasks" element={<TasksPage />} />
              <Route path="calendar" element={<CalendarPage />} />
              <Route path="kanban" element={<KanbanPage />} />
              <Route path="scheduling" element={<SchedulingPage />} />
              <Route path="leave" element={<AdminLeavePage />} />
              <Route path="approvals" element={<ApprovalsPage />} />
              <Route path="analytics" element={<AnalyticsPage />} />
              <Route path="ai-insights" element={<AIInsightsPage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Route>

            <Route path="/employee" element={<EmployeeLayout />}>
              <Route index element={<Navigate to="/employee/dashboard" replace />} />
              <Route path="dashboard" element={<EmployeeDashboard />} />
              <Route path="work" element={<MyWorkPage />} />
              <Route path="schedule" element={<MySchedulePage />} />
              <Route path="leave" element={<MyLeavePage />} />
              <Route path="performance" element={<MyPerformancePage />} />
              <Route path="notifications" element={<NotificationsPage />} />
              <Route path="assistant" element={<AssistantPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
