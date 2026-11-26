"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  GraduationCap,
  Users,
  FlaskConical,
  Briefcase,
  LayoutDashboard,
  BookOpen,
  Bell,
  User,
  ShieldAlert,
  FolderGit2,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "./theme-toggle";

export type DivisionType = "academy" | "community" | "labs" | "careers" | "platform" | "admin";

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  division: DivisionType;
  badge?: string;
  role?: "student" | "instructor" | "admin" | "all";
}

const defaultNavItems: NavItem[] = [
  // Platform / Home
  {
    id: "home",
    label: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
    division: "platform",
  },
  // Academy Division (Violet)
  {
    id: "academy",
    label: "Academy",
    href: "/academy",
    icon: GraduationCap,
    division: "academy",
    badge: "Courses",
  },
  // Community Division (Teal)
  {
    id: "community",
    label: "Community",
    href: "/community",
    icon: Users,
    division: "community",
    badge: "Live",
  },
  // Labs Division (Amber)
  {
    id: "labs",
    label: "Labs",
    href: "/labs",
    icon: FlaskConical,
    division: "labs",
  },
  // Careers Division (Rose)
  {
    id: "careers",
    label: "Careers",
    href: "/careers",
    icon: Briefcase,
    division: "careers",
    badge: "Hiring",
  },
];

const divisionColorMap: Record<DivisionType, { pixel: string; glow: string; text: string; tick: string }> = {
  platform: {
    pixel: "bg-blue-600",
    glow: "shadow-blue-500/50",
    text: "text-blue-600 dark:text-blue-400",
    tick: "bg-blue-500",
  },
  academy: {
    pixel: "bg-primary",
    glow: "shadow-primary/50",
    text: "text-primary",
    tick: "bg-primary",
  },
  community: {
    pixel: "bg-secondary",
    glow: "shadow-secondary/50",
    text: "text-secondary",
    tick: "bg-secondary",
  },
  labs: {
    pixel: "bg-tertiary",
    glow: "shadow-tertiary/50",
    text: "text-amber-600 dark:text-tertiary",
    tick: "bg-tertiary",
  },
  careers: {
    pixel: "bg-rose",
    glow: "shadow-rose/50",
    text: "text-rose",
    tick: "bg-rose",
  },
  admin: {
    pixel: "bg-purple-600",
    glow: "shadow-purple-500/50",
    text: "text-purple-600 dark:text-purple-400",
    tick: "bg-purple-600",
  },
};

interface GlassNavigationProps {
  items?: NavItem[];
  role?: "student" | "instructor" | "admin";
  className?: string;
  activeItemOverride?: string;
  onSelect?: (id: string) => void;
}

export function GlassNavigation({
  items = defaultNavItems,
  role = "student",
  className,
  activeItemOverride,
  onSelect,
}: GlassNavigationProps) {
  const pathname = usePathname();
  const [isHovered, setIsHovered] = React.useState(false);
  const [activeItem, setActiveItem] = React.useState<string>(activeItemOverride || "home");

  // Keep active item in sync with route or override
  React.useEffect(() => {
    if (activeItemOverride) {
      setActiveItem(activeItemOverride);
      return;
    }
    const matched = items.find((item) => {
      if (item.href === "/" && pathname === "/") return true;
      if (item.href !== "/" && pathname?.startsWith(item.href)) return true;
      return false;
    });
    if (matched) {
      setActiveItem(matched.id);
    }
  }, [pathname, activeItemOverride, items]);

  const activeIndex = items.findIndex((item) => item.id === activeItem);
  const currentItem = items[activeIndex] || items[0];
  const activeDivision = currentItem?.division || "platform";
  const divisionStyle = divisionColorMap[activeDivision];

  return (
    <>
      {/* DESKTOP FLOATING VERTICAL RAIL */}
      <aside
        aria-label="Sidebar Navigation"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn(
          "hidden md:flex fixed left-4 top-4 bottom-4 z-50 flex-col justify-between rounded-2xl glass-panel transition-all duration-300 ease-out select-none",
          isHovered ? "w-64 px-4 py-5" : "w-[76px] px-3 py-5",
          className
        )}
      >
        {/* TOP: Brand & Logo Tile */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center h-12 px-2 overflow-hidden">
            <Link
              href="/"
              className="flex items-center gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
            >
              <Logo showWordmark={isHovered} size="md" href="" />
            </Link>
          </div>

          <div className="w-full h-[1px] bg-border/60" />

          {/* MAIN NAV ITEMS */}
          <nav aria-label="Main" className="relative flex flex-col gap-1.5 mt-2">
            {/* The Lifted Pixel Active Indicator (Spring sliding indicator) */}
            <div
              className={cn(
                "absolute -left-1 w-1.5 h-7 rounded-full transition-all duration-300 ease-out shadow-sm",
                divisionStyle.pixel,
                divisionStyle.glow
              )}
              style={{
                top: `${Math.max(0, activeIndex) * 52 + 10}px`,
                transform: "translateZ(0)",
              }}
            />

            {items.map((item, index) => {
              const Icon = item.icon;
              const isActive = item.id === activeItem;
              const divColors = divisionColorMap[item.division];

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveItem(item.id);
                    onSelect?.(item.id);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group relative flex items-center h-12 w-full rounded-2xl px-3 transition-all duration-200 text-left outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    isActive
                      ? "bg-surface-glass text-text font-semibold shadow-sm border border-border/80"
                      : "text-text-muted hover:text-text hover:bg-surface-glass/60"
                  )}
                >
                  {/* Division Color Tick Indicator */}
                  <div
                    className={cn(
                      "w-1 h-3 rounded-full transition-all mr-2.5 flex-shrink-0",
                      isActive ? divColors.tick : "bg-transparent group-hover:bg-border"
                    )}
                  />

                  {/* Icon with Lifted Pixel accent on active */}
                  <div className="relative flex-shrink-0">
                    <Icon
                      className={cn(
                        "w-5 h-5 transition-transform duration-200 group-hover:scale-110",
                        isActive ? divColors.text : "text-text-muted group-hover:text-text"
                      )}
                    />
                    {/* The small lifted pixel square echoing the logo */}
                    {isActive && (
                      <span
                        className={cn(
                          "absolute -top-1 -right-1 w-2 h-2 rounded-[2px] transition-transform duration-300 shadow-xs",
                          divColors.pixel
                        )}
                      />
                    )}
                  </div>

                  {/* Label (fades in on expand) */}
                  <span
                    className={cn(
                      "ml-3.5 text-sm whitespace-nowrap overflow-hidden transition-all duration-200 flex-1",
                      isHovered ? "opacity-100 max-w-[140px]" : "opacity-0 max-w-0"
                    )}
                  >
                    {item.label}
                  </span>

                  {/* Division Badge */}
                  {item.badge && isHovered && (
                    <span
                      className={cn(
                        "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full flex-shrink-0 transition-opacity duration-200",
                        item.division === "academy" && "bg-primary/10 text-primary",
                        item.division === "community" && "bg-secondary/15 text-secondary",
                        item.division === "labs" && "bg-tertiary/15 text-tertiary",
                        item.division === "careers" && "bg-rose/10 text-rose"
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* BOTTOM: System Controls, Theme Toggle, Profile */}
        <div className="flex flex-col gap-2 pt-4 border-t border-border/60">
          <ThemeToggle collapsed={!isHovered} />

          {/* User profile button */}
          <button
            className={cn(
              "group relative flex items-center h-12 w-full rounded-2xl px-3 transition-colors text-text-muted hover:text-text hover:bg-surface-glass outline-none focus-visible:ring-2 focus-visible:ring-primary"
            )}
            title="User Profile"
          >
            <div className="relative w-8 h-8 rounded-xl bg-gradient-to-tr from-primary to-secondary p-[1.5px] flex-shrink-0">
              <div className="w-full h-full rounded-[10px] bg-surface flex items-center justify-center font-display font-semibold text-xs text-text">
                LB
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-surface" />
            </div>

            <div
              className={cn(
                "ml-3 text-left overflow-hidden transition-all duration-200 flex-1",
                isHovered ? "opacity-100 max-w-[140px]" : "opacity-0 max-w-0"
              )}
            >
              <p className="text-xs font-semibold text-text truncate">Ayodeji</p>
              <p className="text-[10px] text-text-muted capitalize">{role}</p>
            </div>
          </button>
        </div>
      </aside>

      {/* MOBILE FLOATING BOTTOM DOCK */}
      <nav
        aria-label="Mobile Bottom Dock"
        className="md:hidden fixed bottom-4 left-4 right-4 z-50 h-16 rounded-2xl glass-panel px-3 flex items-center justify-around shadow-glass border border-white/20 dark:border-white/10"
      >
        {/* Floating lifted pixel indicator on mobile */}
        <div
          className={cn(
            "absolute bottom-1.5 h-1 rounded-full transition-all duration-300 ease-out",
            divisionStyle.pixel
          )}
          style={{
            width: "32px",
            left: `calc(${(activeIndex / Math.max(1, items.length)) * 100}% + 8px)`,
          }}
        />

        {items.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = item.id === activeItem;
          const divColors = divisionColorMap[item.division];

          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveItem(item.id);
                onSelect?.(item.id);
              }}
              aria-label={item.label}
              className={cn(
                "relative flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all outline-none",
                isActive ? divColors.text : "text-text-muted hover:text-text"
              )}
            >
              <Icon className="w-5 h-5" />
              {/* Lifted Pixel dot indicator */}
              {isActive && (
                <span
                  className={cn(
                    "absolute top-2 right-2 w-1.5 h-1.5 rounded-full",
                    divColors.pixel
                  )}
                />
              )}
            </button>
          );
        })}
      </nav>
    </>
  );
}

