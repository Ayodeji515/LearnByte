"use client";

import React from "react";
import Link from "next/link";
import { GlassNavigation } from "@/components/layout/glass-navigation";
import { Navbar } from "@/components/layout/navbar";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, Award, FlaskConical, Briefcase, Play, ArrowRight, CheckCircle2 } from "lucide-react";

export default function StudentDashboard() {
  return (
    <div className="min-h-screen bg-bg text-text flex flex-col">
      <GlassNavigation role="student" activeItemOverride="home" />

      <div className="md:pl-24">
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
          <PageHeader
            heading="Welcome back, Ayodeji 👋"
            description="Track your course progress, community events, Labs squad deliverables, and job applications."
            badge={{ label: "Student Account", variant: "default" }}
            actions={
              <Button variant="primary" asChild>
                <Link href="/academy">Browse Catalog</Link>
              </Button>
            }
          />

          {/* Quick Metrics Across 4 Divisions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Enrolled Courses"
              value="3"
              description="1 completed, 2 in progress"
              division="academy"
              icon={<BookOpen className="w-5 h-5" />}
            />
            <StatCard
              title="Certificates Earned"
              value="1"
              description="Tamper-proof verifiable credential"
              division="academy"
              icon={<Award className="w-5 h-5 text-primary" />}
            />
            <StatCard
              title="Labs Squads"
              value="1"
              description="AfriPay (Backend engineer)"
              division="labs"
              icon={<FlaskConical className="w-5 h-5 text-tertiary" />}
            />
            <StatCard
              title="Job Applications"
              value="2"
              description="1 reviewing, 1 interview"
              division="careers"
              icon={<Briefcase className="w-5 h-5 text-rose" />}
            />
          </div>

          {/* Active Learning In Progress */}
          <section className="space-y-4">
            <h3 className="font-display font-semibold text-xl text-text">Continue Learning</h3>
            <Card variant="lifted" className="p-6 overflow-hidden">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="academy" size="sm">Lesson 14 of 34</Badge>
                    <span className="text-xs text-text-muted">• Next.js App Router & Server Actions</span>
                  </div>
                  <h4 className="text-xl font-display font-bold text-text">
                    Full-Stack Next.js 15 & Supabase Engineering
                  </h4>
                  <div className="w-full bg-surface-glass border border-border h-2.5 rounded-full overflow-hidden mt-3">
                    <div className="bg-primary h-full rounded-full transition-all duration-500" style={{ width: "42%" }}></div>
                  </div>
                  <div className="flex justify-between text-xs text-text-muted pt-1">
                    <span>42% completed</span>
                    <span>12.5 hrs remaining</span>
                  </div>
                </div>

                <Button variant="primary" size="lg" className="self-start md:self-auto flex items-center gap-2">
                  <Play className="w-4 h-4 fill-white" />
                  Resume Lesson
                </Button>
              </div>
            </Card>
          </section>

          {/* Connected Divisions Feed */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Labs Squad Activity */}
            <Card variant="default" className="p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h4 className="font-display font-semibold text-base text-text flex items-center gap-2">
                  <FlaskConical className="w-4 h-4 text-tertiary" />
                  My Labs Squad (AfriPay)
                </h4>
                <Badge variant="labs" size="sm">Sprint 2</Badge>
              </div>
              <p className="text-xs text-text-muted leading-relaxed">
                You are contributing as <strong className="text-text">Backend Engineer</strong>. Next demo day is scheduled for Dec 15.
              </p>
              <div className="p-3 rounded-xl bg-surface-glass border border-border text-xs space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-text">PR #12: Webhook signature verification</span>
                  <span className="text-emerald-500 font-semibold">Merged</span>
                </div>
              </div>
            </Card>

            {/* Careers Pipeline */}
            <Card variant="default" className="p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h4 className="font-display font-semibold text-base text-text flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-rose" />
                  Careers Pipeline
                </h4>
                <Badge variant="careers" size="sm">Active</Badge>
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-3 rounded-xl bg-surface-glass border border-border flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-text">PayWave Africa</p>
                    <p className="text-text-muted text-[11px]">Junior Full-Stack Engineer</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 font-semibold text-[10px]">
                    Technical Interview
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}

