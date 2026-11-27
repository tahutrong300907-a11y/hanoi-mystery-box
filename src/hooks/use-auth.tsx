'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import { createClient, isSupabaseConfigured } from '@/lib/supabase-client';
import type { Profile } from '@/types';
import type { User } from '@supabase/supabase-js';

export interface DemoUser {
  id: string;
  email: string;
  full_name: string;
  phone: string | null;
  role: 'user' | 'admin';
  created_at: string;
}

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  isLoading: boolean;
  isAdmin: boolean;
  isDemoAuth: boolean;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  signInDemo: (email: string, password: string) => Promise<{ error?: string }>;
  registerDemo: (payload: {
    email: string;
    full_name: string;
    phone?: string;
    password: string;
  }) => Promise<{ error?: string }>;
  updateDemoProfile: (updates: { full_name: string; phone?: string | null }) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_USERS_KEY = 'hmb-demo-users';
const DEMO_SESSION_KEY = 'hmb-demo-session';

const DEFAULT_DEMO_ACCOUNTS: (DemoUser & { password: string })[] = [
  {
    id: 'demo-user-001',
    email: 'demo@hanoimysterybox.vn',
    full_name: 'Người Khám Phá Hà Nội',
    phone: '0912345678',
    role: 'user',
    password: 'password123',
    created_at: '2025-01-01T00:00:00.000Z',
  },
  {
    id: 'demo-admin-001',
    email: 'admin@hanoimysterybox.vn',
    full_name: 'Quản Trị Viên HMB',
    phone: '0987654321',
    role: 'admin',
    password: 'admin123',
    created_at: '2025-01-01T00:00:00.000Z',
  },
];

function setDemoCookie(role: string | null) {
  if (typeof document === 'undefined') return;
  if (role) {
    document.cookie = `hmb-demo-role=${role}; path=/; max-age=604800; SameSite=Lax`;
  } else {
    document.cookie = 'hmb-demo-role=; path=/; max-age=0; SameSite=Lax';
  }
}

function toDemoUserAndProfile(demoUser: DemoUser): { user: User; profile: Profile } {
  const user = {
    id: demoUser.id,
    email: demoUser.email,
    app_metadata: {},
    user_metadata: { full_name: demoUser.full_name, phone: demoUser.phone },
    aud: 'authenticated',
    created_at: demoUser.created_at,
  } as unknown as User;

  const profile: Profile = {
    id: demoUser.id,
    email: demoUser.email,
    full_name: demoUser.full_name,
    phone: demoUser.phone,
    avatar_url: null,
    role: demoUser.role,
    created_at: demoUser.created_at,
    updated_at: demoUser.created_at,
  };

  return { user, profile };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const supabaseReady = isSupabaseConfigured();

  const loadSupabaseProfile = useCallback(async (currentUser: User) => {
    const supabase = createClient();
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', currentUser.id)
      .single();
    setProfile(data);
  }, []);

  useEffect(() => {
    if (!supabaseReady) {
      // Load local demo session if present
      try {
        const stored = localStorage.getItem(DEMO_SESSION_KEY);
        if (stored) {
          const parsed: DemoUser = JSON.parse(stored);
          const mapped = toDemoUserAndProfile(parsed);
          setUser(mapped.user);
          setProfile(mapped.profile);
          setDemoCookie(parsed.role);
        }
      } catch {
        localStorage.removeItem(DEMO_SESSION_KEY);
      }
      setIsLoading(false);
      return;
    }

    const supabase = createClient();

    const getSession = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        setUser(session?.user || null);
        if (session?.user) {
          await loadSupabaseProfile(session.user);
        }
      } catch {
        // Ignore transient network errors
      } finally {
        setIsLoading(false);
      }
    };

    getSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setUser(session?.user || null);
      if (session?.user) {
        await loadSupabaseProfile(session.user);
      } else {
        setProfile(null);
      }
      setIsLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [supabaseReady, loadSupabaseProfile]);

  const refreshProfile = useCallback(async () => {
    if (!supabaseReady) {
      const stored = localStorage.getItem(DEMO_SESSION_KEY);
      if (stored) {
        const parsed: DemoUser = JSON.parse(stored);
        const mapped = toDemoUserAndProfile(parsed);
        setUser(mapped.user);
        setProfile(mapped.profile);
      }
      return;
    }
    if (user) {
      await loadSupabaseProfile(user);
    }
  }, [supabaseReady, user, loadSupabaseProfile]);

  const signInDemo = useCallback(async (email: string, password: string) => {
    const storedUsersRaw = localStorage.getItem(DEMO_USERS_KEY);
    const customUsers: (DemoUser & { password: string })[] = storedUsersRaw
      ? JSON.parse(storedUsersRaw)
      : [];
    const allUsers = [...DEFAULT_DEMO_ACCOUNTS, ...customUsers];
    const matched = allUsers.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );

    if (!matched) {
      return { error: 'Email hoặc mật khẩu không đúng.' };
    }

    const { password: _pwd, ...safeUser } = matched;
    void _pwd;
    localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(safeUser));
    setDemoCookie(safeUser.role);
    const mapped = toDemoUserAndProfile(safeUser);
    setUser(mapped.user);
    setProfile(mapped.profile);
    return {};
  }, []);

  const registerDemo = useCallback(
    async (payload: {
      email: string;
      full_name: string;
      phone?: string;
      password: string;
    }) => {
      const storedUsersRaw = localStorage.getItem(DEMO_USERS_KEY);
      const customUsers: (DemoUser & { password: string })[] = storedUsersRaw
        ? JSON.parse(storedUsersRaw)
        : [];
      const allUsers = [...DEFAULT_DEMO_ACCOUNTS, ...customUsers];
      if (allUsers.some((u) => u.email.toLowerCase() === payload.email.toLowerCase())) {
        return { error: 'Email này đã được đăng ký.' };
      }

      const newUser: DemoUser & { password: string } = {
        id: `demo-user-${Date.now()}`,
        email: payload.email.trim(),
        full_name: payload.full_name.trim(),
        phone: payload.phone?.trim() || null,
        role: 'user',
        password: payload.password,
        created_at: new Date().toISOString(),
      };
      customUsers.push(newUser);
      localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(customUsers));
      return {};
    },
    []
  );

  const updateDemoProfile = useCallback(
    (updates: { full_name: string; phone?: string | null }) => {
      const stored = localStorage.getItem(DEMO_SESSION_KEY);
      if (!stored) return;
      const current: DemoUser = JSON.parse(stored);
      const updated: DemoUser = {
        ...current,
        full_name: updates.full_name,
        phone: updates.phone ?? null,
      };
      localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(updated));
      const mapped = toDemoUserAndProfile(updated);
      setUser(mapped.user);
      setProfile(mapped.profile);
    },
    []
  );

  const signOut = async () => {
    if (!supabaseReady) {
      localStorage.removeItem(DEMO_SESSION_KEY);
      setDemoCookie(null);
      setUser(null);
      setProfile(null);
      return;
    }
    const supabase = createClient();
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  };

  const isAdmin = profile?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isLoading,
        isAdmin,
        isDemoAuth: !supabaseReady,
        signOut,
        refreshProfile,
        signInDemo,
        registerDemo,
        updateDemoProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
