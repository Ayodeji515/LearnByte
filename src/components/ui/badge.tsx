import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors select-none",
  {
    variants: {
      variant: {
        default:
          "border border-border bg-surface text-text",
        academy:
          "bg-primary/10 text-primary border border-primary/20",
        community:
          "bg-secondary/15 text-emerald-700 dark:text-secondary border border-secondary/25 font-semibold",
        labs:
          "bg-tertiary/15 text-amber-700 dark:text-tertiary border border-tertiary/25 font-semibold",
        careers:
          "bg-rose/10 text-rose border border-rose/20",
        success:
          "bg-green-500/10 text-green-700 dark:text-green-400 border border-green-500/20",
        danger:
          "bg-danger/10 text-danger border border-danger/20",
        outline:
          "text-text-muted border border-border",
      },
      size: {
        default: "px-2.5 py-0.5 text-xs",
        sm: "px-2 py-0.5 text-[10px]",
        lg: "px-3.5 py-1 text-sm font-medium",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
}

function Badge({ className, variant, size, dot = false, children, ...props }: BadgeProps) {
  const dotColor = {
    default: "bg-text-muted",
    academy: "bg-primary",
    community: "bg-secondary",
    labs: "bg-tertiary",
    careers: "bg-rose",
    success: "bg-green-500",
    danger: "bg-danger",
    outline: "bg-text-muted",
  }[variant || "default"];

  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props}>
      {dot && (
        <span
          className={cn("w-1.5 h-1.5 rounded-full flex-shrink-0 animate-pulse", dotColor)}
        />
      )}
      {children}
    </div>
  );
}

export { Badge, badgeVariants };

