'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { SafeUser } from '@/lib/users';

interface AuthContextType {
    user: SafeUser | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<{ error?: string }>;
    register: (name: string, email: string, password: string, whatsapp: string) => Promise<{ error?: string }>;
    logout: () => Promise<void>;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    loading: true,
    login: async () => ({}),
    register: async () => ({}),
    logout: async () => { },
    refreshUser: async () => { },
});

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<SafeUser | null>(null);
    const [loading, setLoading] = useState(true);

    const refreshUser = useCallback(async () => {
        try {
            const res = await fetch('/api/auth/me');
            const data = await res.json();
            setUser(data.user || null);
        } catch {
            setUser(null);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        refreshUser();
    }, [refreshUser]);

    const login = async (email: string, password: string) => {
        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });
            const data = await res.json();
            if (!res.ok) return { error: data.error };
            setUser(data.user);
            return {};
        } catch {
            return { error: 'Erreur de connexion.' };
        }
    };

    const register = async (name: string, email: string, password: string, whatsapp: string) => {
        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password, whatsapp }),
            });
            const data = await res.json();
            if (!res.ok) return { error: data.error };
            setUser(data.user);
            return {};
        } catch {
            return { error: 'Erreur de connexion.' };
        }
    };

    const logout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
