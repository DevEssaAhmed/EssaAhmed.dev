"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import type { User, Session } from "@supabase/supabase-js";
import { hasStoredSupabaseAuthToken } from "@/lib/auth-storage";

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isAdmin: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const pathname = usePathname();
  const isAdminRoute = Boolean(pathname?.startsWith("/admin"));

  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [authInitialized, setAuthInitialized] = useState(false);

  const mountedRef = useRef(true);
  const subscriptionRef = useRef<{ unsubscribe: () => void } | null>(null);
  const initPromiseRef = useRef<Promise<void> | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      subscriptionRef.current?.unsubscribe();
      subscriptionRef.current = null;
      initPromiseRef.current = null;
    };
  }, []);

  const initializeAuth = useCallback(async () => {
    if (initPromiseRef.current) {
      return initPromiseRef.current;
    }

    initPromiseRef.current = (async () => {
      try {
        const { supabase } = await import("@/integrations/supabase/client");
        if (!mountedRef.current) return;

        if (!subscriptionRef.current) {
          const {
            data: { subscription },
          } = supabase.auth.onAuthStateChange((_event, nextSession) => {
            if (!mountedRef.current) return;
            setSession(nextSession);
            setUser(nextSession?.user ?? null);
            setLoading(false);
            setAuthInitialized(true);
          });

          if (!mountedRef.current) {
            subscription.unsubscribe();
            return;
          }
          subscriptionRef.current = subscription;
        }

        const {
          data: { session: initialSession },
        } = await supabase.auth.getSession();

        if (!mountedRef.current) return;
        setSession(initialSession);
        setUser(initialSession?.user ?? null);
      } catch {
        if (!mountedRef.current) return;
        setSession(null);
        setUser(null);
      } finally {
        if (mountedRef.current) {
          setLoading(false);
          setAuthInitialized(true);
        }
      }
    })();

    return initPromiseRef.current;
  }, []);

  useEffect(() => {
    if (isAdminRoute || hasStoredSupabaseAuthToken()) {
      void initializeAuth();
      return;
    }

    if (!initPromiseRef.current) {
      setSession(null);
      setUser(null);
      setLoading(false);
    }
  }, [isAdminRoute, initializeAuth]);

  const signIn = async (email: string, password: string) => {
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        return { error: error.message };
      }

      if (data.session) {
        setSession(data.session);
        setUser(data.session.user ?? data.user ?? null);
      } else if (data.user) {
        setUser(data.user);
      }
      setLoading(false);
      setAuthInitialized(true);

      if (!subscriptionRef.current) {
        await initializeAuth();
      }

      return {};
    } catch {
      return { error: "An unexpected error occurred" };
    }
  };

  const signOut = async () => {
    const { supabase } = await import("@/integrations/supabase/client");
    await supabase.auth.signOut();
    setSession(null);
    setUser(null);
  };

  const isAdmin = Boolean(user);

  const value = {
    user,
    session,
    loading: isAdminRoute ? !authInitialized || loading : loading,
    isAdmin,
    signIn,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
