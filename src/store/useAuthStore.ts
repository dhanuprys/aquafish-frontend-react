import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string | null;
  roles: string[];
  permissions: string[];
}

interface AuthState {
  token: string | null;
  user: User | null;
  setAuth: (token: string, user: User) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
  hasRole: (role: string) => boolean;
  hasPermission: (permission: string) => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      setAuth: (token, user) => set({ token, user }),
      logout: () => set({ token: null, user: null }),
      isAuthenticated: () => !!get().token,
      hasRole: (role) => {
        const user = get().user;
        return user ? user.roles.includes(role) : false;
      },
      hasPermission: (permission) => {
        const user = get().user;
        return user ? user.permissions.includes(permission) : false;
      },
    }),
    {
      name: 'aquafish-auth-storage', // Kunci untuk localStorage
    }
  )
);
