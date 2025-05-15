// src/features/auth/store.ts
import type { User } from '@/core/websocket';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Acciones
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setError: (error: string | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,
      get isAuthenticated() {
        return !!get().token && !!get().user;
      },

      setUser: (user) => set({ user }),

      setToken: (token) => {
        set({ token });
      },

      setError: (error) => set({ error }),

      setLoading: (isLoading) => set({ isLoading }),

      logout: () => {
        set({ user: null, token: null, error: null });
      }
    }),
    {
      name: 'auth-storage', // Nombre de la clave en el almacenamiento local
      partialize: (state) => ({ token: state.token, user: state.user }), // Solo persistir el token
      onRehydrateStorage: () => (state) => {
        // Validar datos al rehidratar
        if (state?.token && !isValidToken(state.token)) {
          state.token = null;
          state.user = null;
        }
      }
    }
  )
);

// Ejemplo de validación de token (ajusta según tus necesidades)
function isValidToken(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const exp = payload.exp * 1000;
    return Date.now() < exp;
  } catch {
    return false;
  }
}

// Sincronización entre pestañas
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === 'auth-storage') {
      const newValue = event.newValue ? JSON.parse(event.newValue) : null;
      useAuthStore.setState({
        token: newValue?.state?.token ?? null,
        user: newValue?.state?.user ?? null,
      });
    }
  });
}