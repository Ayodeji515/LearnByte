import React from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  division?: "academy" | "community" | "labs" | "careers" | "default";
  icon?: React.ReactNode;
  className?: string;
}

export function StatCard({
  title,
  value,
  description,
  trend,
  division = "default",
  icon,
  className,
}: StatCardProps) {
  const divisionTick = {
    default: "bg-primary",
    academy: "bg-primary",
    community: "bg-secondary",
    labs: "bg-tertiary",
    careers: "bg-rose",
  }[division];

  return (
    <Card className={cn("overflow-hidden relative group", className)} variant="lifted">
      {/* Top accent line */}
      <div className={cn("h-1 w-full", divisionTick)} />
      
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-text-muted">{title}</p>
          {icon && (
            <div className="p-2.5 rounded-xl bg-surface-glass border border-border/60 text-text-muted group-hover:text-text transition-colors">
              {icon}
            </div>
          )}
        </div>

        <div className="mt-4 flex items-baseline justify-between">
          <h4 className="font-display text-3xl font-bold tracking-tight text-text">
            {value}
          </h4>
          {trend && (
            <div
              className={cn(
                "inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full",
                trend.isPositive
                  ? "text-emerald-600 bg-emerald-500/10 dark:text-emerald-400"
                  : "text-rose bg-rose/10"
              )}
            >
              {trend.isPositive ? (
                <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
              ) : (
                <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />
              )}
              {trend.value}
            </div>
          )}
        </div>

        {description && (
          <p className="mt-1 text-xs text-text-muted">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}

