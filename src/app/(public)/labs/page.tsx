import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { GlassNavigation } from "@/components/layout/glass-navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FlaskConical, Users, Github, Globe, ArrowUpRight, Plus } from "lucide-react";

const sampleProjects = [
  {
    id: "1",
    title: "AfriPay - Cross-Border Remittance Protocol",
    description: "Decentralized payment routing with low-fee rails across West Africa. Built by a team of 4 LearnByte learners.",
    status: "In Progress",
    members: 4,
    tags: ["Next.js", "TypeScript", "Paystack", "Smart Contracts"],
    repo: "https://github.com/learnbyte/afripay",
  },
  {
    id: "2",
    title: "AgriScan AI - Crop Disease Diagnostic Tool",
    description: "Mobile-responsive web app helping local farmers identify plant leaf diseases with offline computer vision support.",
    status: "Recruiting",
    members: 2,
    tags: ["React", "TensorFlow.js", "Tailwind CSS"],
    repo: "https://github.com/learnbyte/agriscan",
  },
];

export default function LabsPage() {
  return (
    <div className="min-h-screen bg-bg text-text flex flex-col">
      <GlassNavigation activeItemOverride="labs" />

      <div className="md:pl-24">
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
          <PageHeader
            heading="Labs Division"
            description="Bridge the gap between courses and employment. Collaborate on real team projects and build an undeniable portfolio."
            badge={{ label: "Labs (Amber)", variant: "labs" }}
            actions={
              <Button variant="tertiary" size="default">
                <Plus className="w-4 h-4 mr-1.5" />
                Submit Project
              </Button>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sampleProjects.map((project) => (
              <Card key={project.id} variant="lifted" className="overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="h-1.5 w-full bg-tertiary" />
                  <CardHeader className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="labs" size="sm">
                        {project.status}
                      </Badge>
                      <span className="text-xs text-text-muted flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        {project.members} Collaborators
                      </span>
                    </div>
                    <CardTitle className="text-xl">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="mt-2 text-sm">
                      {project.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="px-6 py-0">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-surface-glass border border-border text-text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </div>

                <CardFooter className="p-6 pt-6 flex items-center justify-between border-t border-border mt-6 bg-surface-glass">
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-text-muted hover:text-text transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    Source Code
                  </a>
                  <Button variant="tertiary" size="sm">
                    Apply to Join
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

