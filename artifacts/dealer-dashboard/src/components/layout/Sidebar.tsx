import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  GitBranch,
  Package,
  Target,
  FileText,
  BarChart3,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/master-sales", label: "Master Sales", icon: Target },
  { href: "/master-stock", label: "Master Stock", icon: Package },
  { href: "/pipeline", label: "Pipeline", icon: GitBranch },
  { href: "/month-performance", label: "Month Performance", icon: FileText },
  { href: "/daily-report", label: "Daily Report", icon: CalendarDays },
  { href: "/analysis", label: "Analysis", icon: BarChart3 },
];

export function Sidebar() {
  const [location] = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "h-screen flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300 shrink-0",
        collapsed ? "w-16" : "w-60"
      )}
    >
      <div className="flex items-center gap-3 px-4 py-4 border-b border-sidebar-border h-16">
        <div className={cn("flex items-center gap-3 min-w-0", collapsed && "justify-center w-full")}>
          <div className={cn("rounded-md", collapsed ? "w-9 h-9 flex items-center justify-center" : "py-0.5")}>
            <BrandLogo height={collapsed ? 24 : 26} className={cn(collapsed ? "max-w-[34px]" : "max-w-[180px]")} />
          </div>
          {!collapsed && (
            <div className="flex flex-col min-w-0 leading-tight">
              <span className="text-sidebar-foreground font-semibold text-sm truncate">MAW Vriddhi</span>
              <span className="text-sidebar-foreground/60 text-[11px] truncate">Corporate MIS</span>
            </div>
          )}
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = href === "/" ? location === "/" : location.startsWith(href);
          return (
            <Link key={href} href={href}>
              <div
                data-testid={`nav-${label.toLowerCase().replace(/\s/g, "-")}`}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md cursor-pointer transition-all text-sm font-medium",
                  isActive
                    ? "text-white bg-brand-gradient shadow-soft"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {!collapsed && <span className="truncate">{label}</span>}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-2">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center w-full p-2 rounded-md text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
          data-testid="button-toggle-sidebar"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </aside>
  );
}
