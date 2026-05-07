import { BrandLogo } from "@/components/brand/BrandLogo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";
import { Lock, Mail } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export default function Login() {
  const { login } = useAuth();
  const [, setLocation] = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = login({ email, password });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setLocation("/");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <Card className="border-card-border bg-card shadow-soft">
          <CardHeader className="pb-0">
            <div className="flex flex-col items-center text-center pt-6">
              <div className="flex items-center justify-center">
                  <div className="h-16 w-[280px] overflow-hidden">
                    <BrandLogo fit="cover" height={64} width={280} className="h-full w-full" />
                  </div>
              </div>
              <div className="mt-4">
                <div className="text-sm font-semibold text-foreground">MAW Vriddhi</div>
                <div className="text-xs text-muted-foreground">Corporate MIS Dashboard</div>
              </div>
              <div className="mt-5 h-[3px] w-24 rounded-full bg-brand-gradient" />
            </div>
          </CardHeader>
          <CardContent className="pt-6 pb-8">
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    className="pl-9 h-10 bg-white border-border focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ring"
                    autoComplete="username"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    className="pl-9 h-10 bg-white border-border focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ring"
                    autoComplete="current-password"
                  />
                </div>
              </div>

              {error ? (
                <div className={cn("text-xs rounded-md border px-3 py-2", "border-red-200 bg-red-50 text-red-700")}>
                  {error}
                </div>
              ) : null}

              <Button type="submit" className="w-full h-10" disabled={submitting}>
                {submitting ? "Signing in…" : "Sign in"}
              </Button>

              <div className="text-[11px] text-muted-foreground text-center pt-2">
                Protected access · MAW Vriddhi Management Information System
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

