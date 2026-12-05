import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { GlassNavigation } from "@/components/layout/glass-navigation";
import { PageHeader } from "@/components/shared/page-header";
import { CourseCatalog } from "@/features/academy/course-catalog";
import { Button } from "@/components/ui/button";

export default function AcademyCatalogPage() {
  return (
    <div className="min-h-screen bg-bg text-text flex flex-col">
      <GlassNavigation activeItemOverride="academy" />
      <div className="md:pl-24">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
          <PageHeader
            heading="Academy Division"
            description="Learn practical skills through structured courses. Explore the curriculum, find the right level, and see what you will build."
            badge={{ label: "Academy (Violet)", variant: "academy" }}
            actions={<Button variant="outline" asChild><Link href="/instructor/apply">Teach on LearnByte</Link></Button>}
          />
          <section aria-label="Course catalog" className="space-y-5">
            <div className="flex items-center gap-3"><span className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center"><GraduationCap className="w-5 h-5 text-primary" /></span><div><h2 className="font-display font-bold text-xl">Find your next course</h2><p className="text-sm text-text-muted">Explore the curriculum and learning outcomes before you start.</p></div></div>
            <CourseCatalog />
          </section>
          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"><div><h2 className="font-display font-semibold">New to LearnByte?</h2><p className="text-sm text-text-muted mt-1">Create an account to keep your learning in one place.</p></div><Button asChild><Link href="/signup">Create an account<ArrowRight className="w-4 h-4 ml-2" /></Link></Button></div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
