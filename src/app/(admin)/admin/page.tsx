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
import { ShieldCheck, Users, DollarSign, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
import { formatNaira } from "@/lib/utils";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-bg text-text flex flex-col">
      <GlassNavigation role="admin" activeItemOverride="home" />

      <div className="md:pl-24">
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
          <PageHeader
            heading="Platform Administration"
            description="Manage users, approve instructor applications, audit Paystack webhook events, and oversee all 4 divisions."
            badge={{ label: "Admin Console", variant: "default" }}
          />

          {/* Admin Platform Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Total Platform Revenue"
              value={formatNaira(435750000)} // 4,357,500 NGN
              description="Paystack NGN volume"
              trend={{ value: "+44% MoM", isPositive: true }}
              division="academy"
              icon={<DollarSign className="w-5 h-5 text-emerald-500" />}
            />
            <StatCard
              title="Registered Users"
              value="12,450"
              description="Role-separated profiles"
              division="default"
              icon={<Users className="w-5 h-5 text-primary" />}
            />
            <StatCard
              title="Pending Instructors"
              value="3"
              description="Awaiting admin approval"
              division="labs"
              icon={<AlertTriangle className="w-5 h-5 text-amber-500" />}
            />
            <StatCard
              title="Webhook Success Rate"
              value="99.98%"
              description="Zero RLS bypasses"
              division="community"
              icon={<ShieldCheck className="w-5 h-5 text-secondary" />}
            />
          </div>

          {/* Pending Instructor Applications Queue */}
          <Card variant="lifted" className="p-6 space-y-4">
            <h3 className="font-display font-bold text-lg text-text">Instructor Approval Queue</h3>
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-surface-glass border border-border flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-text">Damilola Taylor</span>
                    <Badge variant="labs" size="sm">Pending Review</Badge>
                  </div>
                  <p className="text-xs text-text-muted mt-1">
                    Senior Cloud Architect at AWS Partner. Proposing course: "Distributed Systems with Go & GCP".
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="text-danger border-danger/30 hover:bg-danger/10">Reject</Button>
                  <Button variant="primary" size="sm">Approve Instructor</Button>
                </div>
              </div>
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
}

