import { Bell, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useAuth } from "@/lib/auth";
import { useLocation } from "wouter";

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  const formatted = now.toLocaleDateString("en-NP", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  const time = now.toLocaleTimeString("en-NP", { hour: "2-digit", minute: "2-digit" });

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-border bg-card shrink-0">
      <div className="flex items-center gap-4 min-w-0">
        <div className="hidden md:flex items-center gap-3">
          <BrandLogo height={24} className="max-w-[180px]" />
          <div className="h-6 w-px bg-border" />
        </div>
        <div className="min-w-0">
          <h1 className="text-lg font-semibold text-foreground truncate" data-testid="header-title">{title}</h1>
          {subtitle && <p className="text-xs text-muted-foreground truncate">{subtitle}</p>}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs text-muted-foreground hidden sm:block">{formatted} · {time}</span>
        <div className="relative">
          <Button variant="ghost" size="icon" className="w-8 h-8" data-testid="button-notifications">
            <Bell className="w-4 h-4" />
          </Button>
          <Badge className="absolute -top-1 -right-1 h-4 min-w-4 px-1 text-[10px] bg-destructive text-destructive-foreground border-0">3</Badge>
        </div>
        {user ? (
          <Button
            variant="ghost"
            size="icon"
            className="w-8 h-8"
            onClick={() => {
              logout();
              setLocation("/login");
            }}
            data-testid="button-logout"
            title="Sign out"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        ) : null}
      </div>
    </header>
  );
}
