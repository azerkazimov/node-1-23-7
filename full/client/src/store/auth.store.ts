import { create } from 'zustand';
import { authAPI, userAPI } from '../service/api';
import type { User } from '../types/user.types';

interface AuthState {
    isAuthenticated: boolean;
    token: string | null;
    user: User | null;
    isActive: boolean;
    error: string | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (username: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    updateProfile: (data: { bio?: string, sosialLinks?: { facebook?: string, twitter?: string, instagram?: string } }) => Promise<void>;
    deleteProfile: () => Promise<void>;
    initialize: () => Promise<void>;
}

const useAuthStore = create<AuthState>((set, get) => ({
    isAuthenticated: false,
    isActive: false,
    user: null,
    token: null,
    error: null,
    loading: true,
    login: async (email: string, password: string) => {
        set({ isActive: true });
        try {
            const response = await authAPI.login(email, password);
            localStorage.setItem('token', response.data.token);
            set({ token: response.data.token });
            const user = await userAPI.getProfile();
            set({ user: user.data });
            set({ isAuthenticated: true });
        } catch (error) {
            set({ error: error instanceof Error ? error.message : 'An unknown error occurred' });
            set({ isActive: false });
            return;
        } finally {
            set({ loading: false });
        }
    },
    register: async (username: string, email: string, password: string) => {
        set({ isActive: true });
        try {
            await authAPI.register(username, email, password);
            await get().login(email, password);
        } catch (error) {
            set({ error: error instanceof Error ? error.message : 'An unknown error occurred' });
            set({ isActive: false });
            return;
        } finally {
            set({ loading: false });
        }
    },
    logout: () => {
        set({ isActive: false });
        localStorage.removeItem('token');
        set({ user: null, token: null, isAuthenticated: false });
    },
    updateProfile: async (data: { bio?: string, sosialLinks?: { facebook?: string, twitter?: string, instagram?: string } }) => {
        set({ isActive: true });
        try {
            const response = await userAPI.updateProfile(data);
            set({ user: { ...get().user, ...response.data } });
        } catch (error) {
            set({ error: error instanceof Error ? error.message : 'An unknown error occurred' });
            set({ isActive: false });
            return;
        } finally {
            set({ loading: false });
        }
    },
    deleteProfile: async () => {
        set({ isActive: true });
        try {
            await userAPI.deleteProfile();
            localStorage.removeItem('token');
            set({ user: null, token: null, isAuthenticated: false });
        } catch (error) {
            set({ error: error instanceof Error ? error.message : 'An unknown error occurred' });
            set({ isActive: false });
            return;
        } finally {
            set({ loading: false });
        }
    },
    initialize: async () => {
        const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

        if (!token) {
            set({ isActive: false });
            return;
        }

        try {
            const user = await userAPI.getProfile();
            set({ user: user.data });
            set({ token: token });
            set({ isAuthenticated: true });
        } catch (error) {
            set({ error: error instanceof Error ? error.message : 'An unknown error occurred' });
            set({ isActive: false });
            return;
        } finally {
            set({ loading: false });
        }

    },
}));

export default useAuthStore;