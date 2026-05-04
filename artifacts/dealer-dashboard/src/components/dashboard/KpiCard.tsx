import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Card } from "@/components/ui/card";

interface KpiCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  trend?: number;
  trendLabel?: string;
  icon?: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger";
  "data-testid"?: string;
}

export function KpiCard({ label, value, subValue, trend, trendLabel, icon, variant = "default", "data-testid": testId }: KpiCardProps) {
  const isPositive = trend !== undefined && trend > 0;
  const isNegative = trend !== undefined && trend < 0;

  return (
    <Card
      className="p-4 flex flex-col gap-3 border-card-border bg-card"
      data-testid={testId || `kpi-card-${label.toLowerCase().replace(/\s/g, "-")}`}
    >
      <div className="flex items-start justify-between">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</span>
        {icon && (
          <div className={cn(
            "w-8 h-8 rounded-md flex items-center justify-center",
            variant === "success" && "bg-emerald-500/10 text-emerald-500",
            variant === "warning" && "bg-amber-500/10 text-amber-500",
            variant === "danger" && "bg-red-500/10 text-red-500",
            variant === "default" && "bg-primary/10 text-primary",
          )}>
            {icon}
          </div>
        )}
      </div>
      <div>
        <div className={cn(
          "text-2xl font-bold tracking-tight",
          variant === "success" && "text-emerald-500",
          variant === "warning" && "text-amber-500",
          variant === "danger" && "text-red-500",
          variant === "default" && "text-foreground",
        )}>
          {value}
        </div>
        {subValue && <div className="text-xs text-muted-foreground mt-0.5">{subValue}</div>}
      </div>
      {trend !== undefined && (
        <div className="flex items-center gap-1.5">
          <div className={cn(
            "flex items-center gap-1 text-xs font-medium",
            isPositive && "text-emerald-500",
            isNegative && "text-red-500",
            !isPositive && !isNegative && "text-muted-foreground",
          )}>
            {isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : isNegative ? <TrendingDown className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}
            {Math.abs(trend).toFixed(1)}%
          </div>
          {trendLabel && <span className="text-xs text-muted-foreground">{trendLabel}</span>}
        </div>
      )}
    </Card>
  );
}
