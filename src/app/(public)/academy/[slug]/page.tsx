import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Award, BookOpen, CheckCircle2, Clock } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { GlassNavigation } from "@/components/layout/glass-navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { academyCourses } from "@/features/academy/courses";
import { formatNaira } from "@/lib/utils";

export function generateStaticParams() {
  return academyCourses.map((course) => ({ slug: course.slug }));
}

export default async function CourseDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = academyCourses.find((item) => item.slug === slug);
  if (!course) notFound();

  return (
    <div className="min-h-screen bg-bg text-text flex flex-col">
      <GlassNavigation activeItemOverride="academy" />
      <div className="md:pl-24">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
          <Link href="/academy" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-primary"><ArrowLeft className="w-4 h-4" />Back to courses</Link>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 items-start">
            <div className="space-y-7">
              <section className="space-y-4"><div className="flex items-center gap-2"><Badge variant="academy">{course.level}</Badge><Badge variant="outline">{course.badge}</Badge></div><h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">{course.title}</h1><p className="text-lg text-text-muted leading-relaxed">{course.description}</p><p className="text-sm text-text-muted">Taught by <span className="font-semibold text-text">{course.instructor}</span></p></section>
              <Card variant="lifted" className="p-6 sm:p-8 space-y-5"><div><h2 className="font-display text-xl font-bold">What you will learn</h2><p className="text-sm text-text-muted mt-1">By the end of this course, you will be able to:</p></div><ul className="space-y-4">{course.outcomes.map((outcome) => <li key={outcome} className="flex gap-3 text-sm leading-relaxed"><CheckCircle2 className="w-5 h-5 shrink-0 text-primary" />{outcome}</li>)}</ul></Card>
              <section className="space-y-3"><h2 className="font-display text-xl font-bold">Course overview</h2><div className="grid grid-cols-1 sm:grid-cols-3 gap-3"><div className="p-4 rounded-2xl border border-border bg-surface flex items-center gap-3"><BookOpen className="w-5 h-5 text-primary" /><div><p className="font-semibold">{course.lessonsCount} lessons</p><p className="text-xs text-text-muted">Self-paced modules</p></div></div><div className="p-4 rounded-2xl border border-border bg-surface flex items-center gap-3"><Clock className="w-5 h-5 text-primary" /><div><p className="font-semibold">{course.hours} hours</p><p className="text-xs text-text-muted">Estimated study time</p></div></div><div className="p-4 rounded-2xl border border-border bg-surface flex items-center gap-3"><Award className="w-5 h-5 text-primary" /><div><p className="font-semibold">Certificate</p><p className="text-xs text-text-muted">On completion</p></div></div></div></section>
            </div>
              <Card variant="lifted" className="lg:sticky lg:top-6 overflow-hidden"><div className="h-2 bg-primary" /><CardContent className="p-6 space-y-5"><div><p className="text-xs text-text-muted">Course tuition</p><p className="font-display text-3xl font-bold mt-1">{course.priceKobo === 0 ? "Free" : formatNaira(course.priceKobo)}</p></div><Button className="w-full" asChild><Link href={`/signup?course=${course.slug}`}>Create an account<ArrowRight className="w-4 h-4 ml-2" /></Link></Button><p className="text-xs text-center text-text-muted">Course enrollment and lesson access are not connected yet.</p><div className="border-t border-border pt-4 space-y-2 text-sm"><p className="font-semibold">Course details</p><p className="text-text-muted">{course.lessonsCount} guided lessons</p><p className="text-text-muted">{course.hours} hours of material</p><p className="text-text-muted">Certificate listed for completion</p></div></CardContent></Card>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
