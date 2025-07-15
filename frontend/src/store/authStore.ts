import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
}

interface AuthState {
    user: User | null;
    token: string | null;
    setUser: (user: User | null) => void;
    setToken: (token: string | null) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            token: null,
            setUser: (user) => set((state) => ({ ...state, user })),
            setToken: (token) => set((state) => ({ ...state, token })),
            logout: () => set({ user: null, token: null }),
        }),
        {
            name: 'auth-storage', // unique name for localStorage
        }
    )
);

// Hydration selector
export const useAuthHydrated = () => useAuthStore.persist.hasHydrated();

// Selector for authentication status
export const useIsAuthenticated = () => {
    const user = useAuthStore((s) => s.user);
    const token = useAuthStore((s) => s.token);
    return !!user && !!token;
};
