import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  action?: {
    label: string;
    onClick?: () => void;
    href?: string;
    variant?: "primary" | "secondary" | "tertiary" | "rose" | "outline";
  };
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center p-12 rounded-2xl border border-dashed border-border bg-surface-glass",
        className
      )}
    >
      <div className="w-14 h-14 rounded-2xl bg-surface border border-border flex items-center justify-center text-text-muted shadow-sm mb-4">
        {icon || <Sparkles className="w-6 h-6 text-primary" />}
      </div>
      <h3 className="font-display text-lg font-semibold text-text mb-1">
        {title}
      </h3>
      <p className="text-sm text-text-muted max-w-sm mb-6 leading-relaxed">
        {description}
      </p>
      {action && (
        <Button
          variant={action.variant || "primary"}
          onClick={action.onClick}
          size="sm"
        >
          {action.label}
        </Button>
      )}
    </div>
  );
}

