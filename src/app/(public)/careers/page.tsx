import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { GlassNavigation } from "@/components/layout/glass-navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Briefcase, MapPin, Building2, ShieldCheck, ArrowRight } from "lucide-react";

const sampleJobs = [
  {
    id: "1",
    employer: "PayWave Africa",
    title: "Junior Full-Stack Engineer (Next.js & Supabase)",
    location: "Lagos, Nigeria (Hybrid)",
    salary: "₦450,000 - ₦650,000 / month",
    type: "Full-Time",
    posted: "1 day ago",
    badge: "Verified Employer",
  },
  {
    id: "2",
    employer: "Ventures Frontier",
    title: "Frontend Developer (React & TypeScript)",
    location: "Remote (Africa)",
    salary: "$1,500 - $2,500 / month",
    type: "Remote",
    posted: "3 days ago",
    badge: "Verified Employer",
  },
];

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-bg text-text flex flex-col">
      <GlassNavigation activeItemOverride="careers" />

      <div className="md:pl-24">
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
          <PageHeader
            heading="Careers Division"
            description="Vetted job postings from employers looking for proven builders. One-click apply with your Academy certificates and Labs showcases attached."
            badge={{ label: "Careers (Rose)", variant: "careers" }}
            actions={
              <Button variant="rose" size="default">
                Post a Job
              </Button>
            }
          />

          <div className="space-y-4">
            {sampleJobs.map((job) => (
              <Card key={job.id} variant="lifted" className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-rose/40 transition-all">
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-semibold text-sm text-text flex items-center gap-1.5">
                      <Building2 className="w-4 h-4 text-text-muted" />
                      {job.employer}
                    </span>
                    <Badge variant="careers" size="sm" dot>
                      {job.badge}
                    </Badge>
                  </div>

                  <h3 className="font-display text-xl font-bold text-text">
                    {job.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-text-muted">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {job.location}
                    </span>
                    <span className="font-semibold text-text">
                      {job.salary}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-surface-glass border border-border">
                      {job.type}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Button variant="rose" size="default">
                    Apply with Profile
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

