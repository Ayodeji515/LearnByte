"use client";

import React from "react";
import Link from "next/link";
import { GlassNavigation } from "@/components/layout/glass-navigation";
import { Navbar } from "@/components/layout/navbar";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Users, Wallet, BookOpen, Clock, ArrowUpRight } from "lucide-react";
import { formatNaira } from "@/lib/utils";

export default function InstructorDashboard() {
  return (
    <div className="min-h-screen bg-bg text-text flex flex-col">
      <GlassNavigation role="instructor" activeItemOverride="home" />

      <div className="md:pl-24">
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
          <PageHeader
            heading="Instructor Hub"
            description="Manage your courses, view student enrollments, inspect lesson analytics, and track your NGN earnings."
            badge={{ label: "Instructor", variant: "academy" }}
            actions={
              <Button variant="primary" size="default">
                <Plus className="w-4 h-4 mr-1.5" />
                Create New Course
              </Button>
            }
          />

          {/* Instructor Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Total Earnings (NGN)"
              value={formatNaira(147000000)} // 1,470,000 NGN
              description="Paid out monthly via Paystack"
              trend={{ value: "+32% this month", isPositive: true }}
              division="academy"
              icon={<Wallet className="w-5 h-5 text-emerald-500" />}
            />
            <StatCard
              title="Active Students"
              value="420"
              description="Across 2 published courses"
              division="academy"
              icon={<Users className="w-5 h-5 text-primary" />}
            />
            <StatCard
              title="Published Courses"
              value="2"
              description="1 draft under review"
              division="academy"
              icon={<BookOpen className="w-5 h-5 text-secondary" />}
            />
            <StatCard
              title="Avg. Completion Rate"
              value="68%"
              description="+14% above platform baseline"
              division="academy"
              icon={<Clock className="w-5 h-5 text-tertiary" />}
            />
          </div>

          {/* Instructor Courses Table */}
          <Card variant="lifted" className="p-6 space-y-4">
            <h3 className="font-display font-bold text-lg text-text">Your Courses</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border text-text-muted">
                    <th className="pb-3 font-semibold">Course Title</th>
                    <th className="pb-3 font-semibold">Tuition</th>
                    <th className="pb-3 font-semibold">Students</th>
                    <th className="pb-3 font-semibold">Status</th>
                    <th className="pb-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  <tr>
                    <td className="py-4 font-semibold text-text">Full-Stack Next.js 15 & Supabase Engineering</td>
                    <td className="py-4 font-mono">₦35,000</td>
                    <td className="py-4">420 enrolled</td>
                    <td className="py-4">
                      <Badge variant="academy" size="sm">Published</Badge>
                    </td>
                    <td className="py-4 text-right">
                      <Button variant="outline" size="sm">Edit Course</Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
}

