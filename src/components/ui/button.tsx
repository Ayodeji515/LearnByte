import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-2xl text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-white hover:opacity-95 shadow-sm shadow-primary/25 focus-visible:ring-primary",
        secondary:
          "bg-secondary text-neutral-950 font-semibold hover:opacity-95 shadow-sm shadow-secondary/25 focus-visible:ring-secondary",
        tertiary:
          "bg-tertiary text-neutral-950 font-semibold hover:opacity-95 shadow-sm shadow-tertiary/25 focus-visible:ring-tertiary",
        rose:
          "bg-rose text-white hover:opacity-95 shadow-sm shadow-rose/25 focus-visible:ring-rose",
        outline:
          "border border-border bg-surface text-text hover:bg-surface-hover hover:border-text-muted/30 focus-visible:ring-primary",
        ghost:
          "text-text-muted hover:text-text hover:bg-surface-hover focus-visible:ring-primary",
        glass:
          "glass-panel text-text hover:bg-surface hover:border-primary/40 focus-visible:ring-primary",
        subtlePrimary:
          "bg-primary/10 text-primary hover:bg-primary/20 focus-visible:ring-primary",
        subtleSecondary:
          "bg-secondary/15 text-secondary hover:bg-secondary/25 focus-visible:ring-secondary",
        subtleTertiary:
          "bg-tertiary/15 text-amber-700 dark:text-tertiary hover:bg-tertiary/25 focus-visible:ring-tertiary",
        subtleRose:
          "bg-rose/10 text-rose hover:bg-rose/20 focus-visible:ring-rose",
        danger:
          "bg-danger text-white hover:opacity-90 shadow-sm shadow-danger/25 focus-visible:ring-danger",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 rounded-xl px-3.5 text-xs",
        lg: "h-13 rounded-2xl px-8 text-base font-semibold",
        icon: "h-11 w-11 p-0",
        iconSm: "h-9 w-9 rounded-xl p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

