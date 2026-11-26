import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { GlassNavigation } from "@/components/layout/glass-navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, Video, Award, Clock, ArrowRight } from "lucide-react";
import { formatNaira } from "@/lib/utils";

const sampleCourses = [
  {
    id: "1",
    title: "Full-Stack Next.js 15 & Supabase Engineering",
    slug: "fullstack-nextjs-supabase",
    description: "Build production apps with Next.js App Router, PostgreSQL RLS, TypeScript, and Paystack integration.",
    instructor: "Babajide Adeyemi",
    lessonsCount: 34,
    hours: 22,
    priceKobo: 3500000, // 35,000 NGN
    level: "Intermediate",
    badge: "Bestseller",
  },
  {
    id: "2",
    title: "Cloud Infrastructure & DevOps with GCP & Terraform",
    slug: "cloud-devops-gcp-terraform",
    description: "Deploy scalable, automated cloud architecture on Google Cloud with CI/CD pipelines and Docker containers.",
    instructor: "Chioma Okonkwo",
    lessonsCount: 28,
    hours: 18,
    priceKobo: 4500000, // 45,000 NGN
    level: "Advanced",
    badge: "New",
  },
  {
    id: "3",
    title: "Modern React & Design Systems Architecture",
    slug: "modern-react-design-systems",
    description: "Master Tailwind CSS, accessible component libraries with Radix UI, micro-animations, and glassmorphism.",
    instructor: "Ayodeji Peters",
    lessonsCount: 20,
    hours: 14,
    priceKobo: 0, // Free
    level: "All Levels",
    badge: "Free",
  },
];

export default function AcademyCatalogPage() {
  return (
    <div className="min-h-screen bg-bg text-text flex flex-col">
      <GlassNavigation activeItemOverride="academy" />

      <div className="md:pl-24">
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
          <PageHeader
            heading="Academy Division"
            description="Structured courses designed by industry engineers. Complete hands-on modules, track your progress, and earn verified credentials."
            badge={{ label: "Academy (Violet)", variant: "academy" }}
            actions={
              <Button variant="outline" asChild>
                <Link href="/instructor/apply">Teach on LearnByte</Link>
              </Button>
            }
          />

          {/* Courses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sampleCourses.map((course) => (
              <Card key={course.id} variant="lifted" className="flex flex-col justify-between overflow-hidden">
                <div>
                  <div className="h-2 w-full bg-primary" />
                  <CardHeader className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="academy" size="sm">
                        {course.level}
                      </Badge>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-surface-glass border border-border">
                        {course.badge}
                      </span>
                    </div>
                    <CardTitle className="text-xl line-clamp-2">
                      {course.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-2 mt-2">
                      {course.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="px-6 py-0 space-y-3">
                    <div className="flex items-center gap-4 text-xs text-text-muted">
                      <span className="flex items-center gap-1">
                        <Video className="w-3.5 h-3.5" />
                        {course.lessonsCount} lessons
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {course.hours}h total
                      </span>
                      <span className="flex items-center gap-1">
                        <Award className="w-3.5 h-3.5 text-primary" />
                        Certificate
                      </span>
                    </div>
                    <p className="text-xs text-text-muted">
                      Instructor: <strong className="text-text">{course.instructor}</strong>
                    </p>
                  </CardContent>
                </div>

                <CardFooter className="p-6 pt-6 flex items-center justify-between border-t border-border mt-6 bg-surface-glass">
                  <div>
                    <span className="text-xs text-text-muted block">Tuition</span>
                    <span className="font-display font-bold text-lg text-text">
                      {course.priceKobo === 0 ? "Free" : formatNaira(course.priceKobo)}
                    </span>
                  </div>
                  <Button variant="primary" size="sm" asChild>
                    <Link href={`/academy/${course.slug}`}>
                      Enroll Now
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Link>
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

