"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/academy", label: "Academy", division: "academy" },
  { href: "/community", label: "Community", division: "community" },
  { href: "/labs", label: "Labs", division: "labs" },
  { href: "/careers", label: "Careers", division: "careers" },
  { href: "/pricing", label: "Pricing" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-border/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <Logo size="md" />

        {/* Navigation links with division hints */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium rounded-xl transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  isActive
                    ? "text-text font-semibold bg-surface-glass"
                    : "text-text-muted hover:text-text hover:bg-surface-glass/60"
                )}
              >
                {link.label}
                {isActive && (
                  <span
                    className={cn(
                      "absolute bottom-0.5 left-4 right-4 h-0.5 rounded-full",
                      link.division === "academy" && "bg-primary",
                      link.division === "community" && "bg-secondary",
                      link.division === "labs" && "bg-tertiary",
                      link.division === "careers" && "bg-rose",
                      !link.division && "bg-primary"
                    )}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right action buttons & Theme Toggle */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle collapsed={true} className="w-10 h-10 rounded-xl" />
          <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
            <Link href="/login">Sign In</Link>
          </Button>
          <Button variant="primary" size="sm" asChild>
            <Link href="/signup">Get Started</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

