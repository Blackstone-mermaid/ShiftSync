import { create } from 'zustand';
import { api } from '../services/api';

export type UserRole =
  | 'SUPER_ADMIN'
  | 'HR_MANAGER'
  | 'PROJECT_MANAGER'
  | 'DEPARTMENT_HEAD'
  | 'OPERATIONS_MANAGER'
  | 'EMPLOYEE';

interface User {
  id: string;
  email: string;
  role: UserRole;
  organizationId: string;
  employeeId?: string;
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  portal: 'admin' | 'employee' | null;
  login: (portal: 'admin' | 'employee', credentials: Record<string, string>) => Promise<void>;
  register: (data: Record<string, string>) => Promise<void>;
  logout: () => void;
  loadFromStorage: () => void;
}

export const useAuth = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  portal: null,

  login: async (portal, credentials) => {
    const endpoint =
      portal === 'admin' ? '/auth/admin/login' : '/auth/employee/login';
    const { data } = await api.post(endpoint, credentials);

    const { accessToken, refreshToken, user } = data.data;
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('portal', portal);

    set({ user, accessToken, portal });
  },

  register: async (data) => {
    const { data: res } = await api.post('/auth/register', data);
    const { accessToken, refreshToken, user } = res.data;
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('portal', 'admin');
    set({ user, accessToken, portal: 'admin' });
  },

  logout: () => {
    api.post('/auth/logout').catch(() => {});
    localStorage.clear();
    set({ user: null, accessToken: null, portal: null });
    window.location.href = '/login';
  },

  loadFromStorage: () => {
    const token = localStorage.getItem('accessToken');
    const userStr = localStorage.getItem('user');
    const portal = localStorage.getItem('portal') as 'admin' | 'employee' | null;
    if (token && userStr) {
      set({ accessToken: token, user: JSON.parse(userStr), portal });
    }
  },
}));
