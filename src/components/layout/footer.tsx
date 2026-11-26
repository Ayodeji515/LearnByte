import React from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface text-text-muted mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand info */}
          <div className="col-span-2 space-y-4">
            <Logo size="md" />
            <p className="text-sm text-text-muted max-w-sm leading-relaxed">
              LearnByte V2 is the all-in-one ecosystem for tech talent in Africa.
              Learn structured skills, engage with peers, build production projects in Labs, and get hired.
            </p>
            <p className="text-xs text-text-muted/60">
              © {new Date().getFullYear()} LearnByte Technologies Ltd. Built for Africa.
            </p>
          </div>

          {/* Division: Academy */}
          <div className="space-y-3">
            <p className="font-display text-sm font-semibold text-text flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              Academy
            </p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/academy" className="hover:text-text transition-colors">Course Catalog</Link></li>
              <li><Link href="/academy" className="hover:text-text transition-colors">Learning Paths</Link></li>
              <li><Link href="/academy" className="hover:text-text transition-colors">Certificates</Link></li>
              <li><Link href="/instructor/apply" className="hover:text-text transition-colors">Become an Instructor</Link></li>
            </ul>
          </div>

          {/* Division: Community & Labs */}
          <div className="space-y-3">
            <p className="font-display text-sm font-semibold text-text flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              Community & Labs
            </p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/community" className="hover:text-text transition-colors">Discussions</Link></li>
              <li><Link href="/community/events" className="hover:text-text transition-colors">Events & RSVPs</Link></li>
              <li><Link href="/labs" className="hover:text-text transition-colors">Labs Projects</Link></li>
              <li><Link href="/labs/showcase" className="hover:text-text transition-colors">Portfolio Showcase</Link></li>
            </ul>
          </div>

          {/* Division: Careers & Platform */}
          <div className="space-y-3">
            <p className="font-display text-sm font-semibold text-text flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose" />
              Careers & Trust
            </p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/careers" className="hover:text-text transition-colors">Job Board</Link></li>
              <li><Link href="/verify" className="hover:text-text transition-colors">Verify Certificate</Link></li>
              <li><Link href="/privacy" className="hover:text-text transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-text transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

