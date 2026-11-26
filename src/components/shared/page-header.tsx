import React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export interface PageHeaderProps {
  heading: string;
  description?: string;
  badge?: {
    label: string;
    variant?: "default" | "academy" | "community" | "labs" | "careers" | "success";
  };
  actions?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  heading,
  description,
  badge,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 md:flex-row md:items-center md:justify-between pb-8 border-b border-border/60",
        className
      )}
    >
      <div className="space-y-1.5">
        <div className="flex items-center gap-3">
          <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-text">
            {heading}
          </h1>
          {badge && (
            <Badge variant={badge.variant} dot>
              {badge.label}
            </Badge>
          )}
        </div>
        {description && (
          <p className="text-sm md:text-base text-text-muted max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex items-center gap-3 flex-shrink-0">{actions}</div>
      )}
    </div>
  );
}

