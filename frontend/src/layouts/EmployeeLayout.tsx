import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/layout/Sidebar';
import { Header } from '../components/layout/Header';
import { useUIStore } from '../store/ui';
import { cn } from '@/lib/utils';

export function EmployeeLayout() {
  const { sidebarCollapsed } = useUIStore();
  return (
    <div className="min-h-screen bg-background">
      <Sidebar variant="employee" />
      <div className={cn('transition-[margin] duration-200', sidebarCollapsed ? 'ml-[76px]' : 'ml-[264px]')}>
        <Header />
        <main className="page-enter p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
