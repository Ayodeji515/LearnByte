"use client";

import * as React from "react";
import Link from "next/link";
import {
  GraduationCap,
  Users,
  FlaskConical,
  Briefcase,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Search,
  Laptop,
  Check,
  Copy,
} from "lucide-react";
import { GlassNavigation, DivisionType } from "@/components/layout/glass-navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { StatCard } from "@/components/shared/stat-card";
import { cn } from "@/lib/utils";

type ProductDivision = Extract<DivisionType, "academy" | "community" | "labs" | "careers">;

export default function HomePage() {
  const [selectedDivision, setSelectedDivision] = React.useState<ProductDivision>("academy");
  const [copiedToken, setCopiedToken] = React.useState<string | null>(null);

  const copyToClipboard = (text: string, token: string) => {
    navigator.clipboard.writeText(text);
    setCopiedToken(token);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  const divisions = [
    {
      id: "academy" as ProductDivision,
      name: "Academy",
      role: "Learn",
      color: "var(--primary)",
      colorName: "Violet (#5B3DF5 / #8C79FF)",
      icon: GraduationCap,
      description: "Structured courses, video lessons, real progress tracking, and verifiable completion certificates.",
      badge: "Academy Division",
      buttonVariant: "primary" as const,
      subtleVariant: "subtlePrimary" as const,
      metric: "12,450+ Enrolled Learners",
      features: ["Modular video & text curriculum", "Automated progress tracking", "Verifiable tamper-proof certificates"],
    },
    {
      id: "community" as ProductDivision,
      name: "Community",
      role: "Belong",
      color: "var(--secondary)",
      colorName: "Teal (#0E9F8E / #2DD4BF)",
      icon: Users,
      description: "Discussion boards by topic, peer support, virtual meetups, and local events with RSVP.",
      badge: "Community Division",
      buttonVariant: "secondary" as const,
      subtleVariant: "subtleSecondary" as const,
      metric: "850+ Weekly Discussions",
      features: ["Topic-specific study channels", "Events directory with 1-click RSVP", "Admin-moderated peer feedback"],
    },
    {
      id: "labs" as ProductDivision,
      name: "Labs",
      role: "Build",
      color: "var(--tertiary)",
      colorName: "Amber (#F59E0B / #FBBF24)",
      icon: FlaskConical,
      description: "Real-world team projects and showcases that produce an undeniable, reviewable portfolio.",
      badge: "Labs Division",
      buttonVariant: "tertiary" as const,
      subtleVariant: "subtleTertiary" as const,
      metric: "140+ Projects Shipped",
      features: ["Cross-functional product teams", "Live portfolio showcase links", "Team recruitment and applications"],
    },
    {
      id: "careers" as ProductDivision,
      name: "Careers",
      role: "Launch",
      color: "var(--rose)",
      colorName: "Rose (#E11D48 / #FB7185)",
      icon: Briefcase,
      description: "Vetted tech job board and employer applications fed directly by Academy certificates and Labs projects.",
      badge: "Careers Division",
      buttonVariant: "rose" as const,
      subtleVariant: "subtleRose" as const,
      metric: "320+ Tech Placements",
      features: ["Admin-verified employer postings", "1-click apply with verified proof of work", "Seamless mentorship connections"],
    },
  ];

  const currentDiv = divisions.find((d) => d.id === selectedDivision) || divisions[0];

  return (
    <div className="min-h-screen bg-bg text-text flex flex-col transition-colors selection:bg-primary/20 selection:text-primary">
      {/* 1. GLASS SIDEWAYS NAVIGATION (Desktop floating vertical rail & Mobile dock) */}
      <GlassNavigation
        activeItemOverride={selectedDivision}
        onSelect={(id) => {
          if (["academy", "community", "labs", "careers"].includes(id)) {
            setSelectedDivision(id as ProductDivision);
          }
        }}
      />

      {/* 2. TOP PUBLIC NAVBAR */}
      <div className="md:pl-24">
        <Navbar />

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
          {/* STAGE 1 BADGE & BANNER */}
          <div className="flex items-center justify-between p-4 rounded-2xl glass-panel border border-border/80">
            <div className="flex items-center gap-3">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <div>
                <p className="text-sm font-semibold text-text">
                  LearnByte V2 — Stage 1 Scaffold & Design System
                </p>
                <p className="text-xs text-text-muted">
                  Design tokens, typography (Sora, Plus Jakarta Sans, JetBrains Mono), glass navigation rail, lifted pixel & UI kit.
                </p>
              </div>
            </div>
            <Badge variant="academy" size="sm" dot>
              Stage 1 Active
            </Badge>
          </div>

          {/* HERO SECTION */}
          <section className="text-center space-y-6 pt-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-glass border border-border text-xs font-semibold text-text-muted shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>One account. Four divisions. Zero friction.</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-display font-extrabold tracking-tight text-text max-w-4xl mx-auto leading-[1.1]">
              Go from learning to earning without{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-rose">
                leaving the product.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-text-muted max-w-2xl mx-auto leading-relaxed">
              LearnByte V2 integrates four essential pillars for tech talent across Africa:
              <strong className="text-text font-semibold"> Academy</strong>,
              <strong className="text-text font-semibold"> Community</strong>,
              <strong className="text-text font-semibold"> Labs</strong>, and
              <strong className="text-text font-semibold"> Careers</strong>.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button size="lg" variant="primary" asChild>
                <Link href="/signup" className="flex items-center gap-2">
                  Get Started Free
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="glass" asChild>
                <Link href="/academy">Explore Courses</Link>
              </Button>
            </div>
          </section>

          {/* 4 DIVISIONS SHOWCASE TABS */}
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-border">
              <div>
                <h2 className="text-2xl font-display font-bold text-text">
                  The Four Product Divisions
                </h2>
                <p className="text-sm text-text-muted">
                  Each division owns one brand token so learners always know where they are.
                </p>
              </div>

              {/* Division Selector Pills */}
              <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-surface border border-border">
                {divisions.map((div) => {
                  const isActive = selectedDivision === div.id;
                  return (
                    <button
                      key={div.id}
                      onClick={() => setSelectedDivision(div.id)}
                      className={cn(
                        "flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary",
                        isActive
                          ? "bg-surface-glass text-text shadow-sm border border-border"
                          : "text-text-muted hover:text-text hover:bg-surface-hover"
                      )}
                    >
                      <div
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: div.color }}
                      />
                      {div.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Division Feature Card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="md:col-span-2 overflow-hidden border-2" variant="lifted">
                <div
                  className="h-1.5 w-full"
                  style={{ backgroundColor: currentDiv.color }}
                />
                <CardHeader className="p-8">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant={currentDiv.id} size="lg" dot>
                      {currentDiv.badge}
                    </Badge>
                    <span className="text-xs font-mono text-text-muted">
                      {currentDiv.colorName}
                    </span>
                  </div>

                  <CardTitle className="text-3xl font-display mt-2">
                    {currentDiv.name}: {currentDiv.role}
                  </CardTitle>
                  <CardDescription className="text-base mt-2">
                    {currentDiv.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="px-8 pb-8 space-y-4">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-text-muted font-display">
                    Core Capabilities in V2 MVP
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {currentDiv.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-surface-glass border border-border/80 flex items-start gap-2.5"
                      >
                        <CheckCircle2
                          className="w-4 h-4 flex-shrink-0 mt-0.5"
                          style={{ color: currentDiv.color }}
                        />
                        <span className="text-xs font-medium text-text leading-relaxed">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="px-8 py-4 bg-surface-glass border-t border-border flex items-center justify-between">
                  <p className="text-xs text-text-muted">
                    Active Token: <code className="text-primary font-mono font-semibold">var(--{currentDiv.id === "academy" ? "primary" : currentDiv.id === "community" ? "secondary" : currentDiv.id === "labs" ? "tertiary" : "rose"})</code>
                  </p>
                  <Button variant={currentDiv.buttonVariant} size="sm">
                    Enter {currentDiv.name}
                  </Button>
                </CardFooter>
              </Card>

              {/* Division Metric & Preview */}
              <div className="space-y-6">
                <StatCard
                  title={`${currentDiv.name} Impact`}
                  value={currentDiv.metric}
                  description="Live platform benchmark"
                  trend={{ value: "+28% mo/mo", isPositive: true }}
                  division={currentDiv.id}
                  icon={<currentDiv.icon className="w-5 h-5" />}
                />

                <Card variant="glass" className="p-6 space-y-4">
                  <h4 className="font-display font-semibold text-sm text-text flex items-center gap-2">
                    <Laptop className="w-4 h-4 text-text-muted" />
                    Glass Sideways Navigation
                  </h4>
                  <p className="text-xs text-text-muted leading-relaxed">
                    Hover the vertical rail on the left (or inspect the bottom dock on mobile) to see
                    <strong className="text-text font-medium"> The Lifted Pixel </strong>
                    slide dynamically to the {currentDiv.name} division color!
                  </p>
                  <div className="p-3 rounded-xl bg-surface border border-border text-xs flex items-center justify-between">
                    <span className="text-text-muted">Corner Radius</span>
                    <span className="font-mono text-text">28px (detached rail)</span>
                  </div>
                  <div className="p-3 rounded-xl bg-surface border border-border text-xs flex items-center justify-between">
                    <span className="text-text-muted">Backdrop Filter</span>
                    <span className="font-mono text-text">blur(24px) saturate(160%)</span>
                  </div>
                </Card>
              </div>
            </div>
          </section>

          {/* DESIGN SYSTEM TOKEN SPECIFICATION */}
          <section className="space-y-6">
            <div>
              <h2 className="text-2xl font-display font-bold text-text">
                Design System & CSS Variable Tokens
              </h2>
              <p className="text-sm text-text-muted">
                Strict WCAG 2.2 AA compliant tokens for light and dark modes per PRD specifications.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { name: "--bg", light: "#F6F7FB", dark: "#080A12", label: "Page Background" },
                { name: "--surface", light: "#FFFFFF", dark: "#11141F", label: "Cards & Surfaces" },
                { name: "--primary", light: "#5B3DF5", dark: "#8C79FF", label: "Academy Violet" },
                { name: "--secondary", light: "#0E9F8E", dark: "#2DD4BF", label: "Community Teal" },
                { name: "--tertiary", light: "#F59E0B", dark: "#FBBF24", label: "Labs Amber" },
                { name: "--rose", light: "#E11D48", dark: "#FB7185", label: "Careers Rose" },
              ].map((token) => (
                <div
                  key={token.name}
                  onClick={() => copyToClipboard(`var(${token.name})`, token.name)}
                  className="p-3.5 rounded-2xl bg-surface border border-border hover:border-primary/50 transition-all cursor-pointer group space-y-2 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="w-5 h-5 rounded-lg border border-black/10 shadow-xs"
                      style={{ backgroundColor: `var(${token.name})` }}
                    />
                    {copiedToken === token.name ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </div>
                  <div>
                    <p className="font-mono text-xs font-bold text-text">{token.name}</p>
                    <p className="text-[10px] text-text-muted">{token.label}</p>
                  </div>
                  <div className="pt-1 border-t border-border/50 text-[10px] font-mono text-text-muted flex justify-between">
                    <span>L: {token.light}</span>
                    <span>D: {token.dark}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* REUSABLE UI KIT COMPONENT SHOWCASE */}
          <section className="space-y-6">
            <div>
              <h2 className="text-2xl font-display font-bold text-text">
                Base UI Kit Components
              </h2>
              <p className="text-sm text-text-muted">
                Built with Radix primitives & class-variance-authority in the shadcn/ui style.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* BUTTON VARIANTS */}
              <Card className="p-6 space-y-4" variant="default">
                <h3 className="font-display font-semibold text-base text-text">
                  Button Variants (Division Colors & States)
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  <Button variant="primary">Academy Primary</Button>
                  <Button variant="secondary">Community Teal</Button>
                  <Button variant="tertiary">Labs Amber</Button>
                  <Button variant="rose">Careers Rose</Button>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="glass">Glass Panel</Button>
                  <Button variant="danger">Danger</Button>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <Button variant="subtlePrimary" size="sm">Subtle Academy</Button>
                  <Button variant="subtleSecondary" size="sm">Subtle Community</Button>
                  <Button variant="subtleTertiary" size="sm">Subtle Labs</Button>
                  <Button variant="subtleRose" size="sm">Subtle Careers</Button>
                </div>
              </Card>

              {/* INPUTS & BADGES */}
              <Card className="p-6 space-y-4" variant="default">
                <h3 className="font-display font-semibold text-base text-text">
                  Inputs & Division Badges
                </h3>
                <div className="space-y-3">
                  <Input
                    placeholder="Search courses, discussions, projects, or jobs..."
                    icon={<Search className="w-4 h-4" />}
                  />
                  <div className="flex flex-wrap gap-2 pt-2">
                    <Badge variant="academy" dot>Academy (Violet)</Badge>
                    <Badge variant="community" dot>Community (Teal)</Badge>
                    <Badge variant="labs" dot>Labs (Amber)</Badge>
                    <Badge variant="careers" dot>Careers (Rose)</Badge>
                    <Badge variant="success" dot>Payment Verified</Badge>
                  </div>
                </div>
              </Card>
            </div>
          </section>

          {/* VERIFIABLE CERTIFICATES PREVIEW (From PRD) */}
          <section className="rounded-2xl glass-panel p-8 border border-border/80 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Tamper-Proof Verification Page</span>
              </div>
              <h3 className="text-xl font-display font-bold text-text">
                Every certificate issued has a public verifiable code
              </h3>
              <p className="text-sm text-text-muted max-w-xl leading-relaxed">
                Employers in Careers can verify any certificate code directly. Progress and proof of skill never get lost between learning and hiring.
              </p>
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <Input
                placeholder="Enter Code (e.g. LB-2026-X89)"
                className="w-full md:w-56"
              />
              <Button variant="primary">Verify</Button>
            </div>
          </section>
        </main>

        {/* 3. FOOTER */}
        <Footer />
      </div>
    </div>
  );
}

