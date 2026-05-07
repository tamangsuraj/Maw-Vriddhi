import { createContext, useCallback, useContext, useMemo, useState } from "react";

type User = { email: string };

type AuthContextValue = {
  user: User | null;
  login: (params: { email: string; password: string }) => { ok: true } | { ok: false; error: string };
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = "maw-vriddhi.auth";

function readStoredUser(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { email?: unknown };
    const email = typeof parsed.email === "string" ? parsed.email : null;
    return email ? { email } : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => readStoredUser());

  const login = useCallback((params: { email: string; password: string }) => {
    const email = params.email.trim();
    const password = params.password;

    if (!email || !password) return { ok: false as const, error: "Email and password are required." };

    const okEmail = email.toLowerCase() === "admin@mawvriddhi.com";
    const okPassword = password === "admin";

    if (!okEmail || !okPassword) return { ok: false as const, error: "Invalid email or password." };

    const u = { email };
    setUser(u);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    return { ok: true as const };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const value = useMemo<AuthContextValue>(() => ({ user, login, logout }), [user, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

