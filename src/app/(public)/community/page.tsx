import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { GlassNavigation } from "@/components/layout/glass-navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageSquare, Calendar, Users, Heart, Share2, Plus } from "lucide-react";

const sampleDiscussions = [
  {
    id: "1",
    author: "Tunde Ednut",
    topic: "Next.js 15 Server Actions best practices for Paystack webhook callbacks",
    replies: 24,
    likes: 56,
    time: "2 hours ago",
    tag: "Next.js",
  },
  {
    id: "2",
    author: "Zainab Bello",
    topic: "Securing multi-tenant PostgreSQL with Supabase RLS and custom JWT claims",
    replies: 18,
    likes: 42,
    time: "5 hours ago",
    tag: "Database",
  },
  {
    id: "3",
    author: "Emeka Okafor",
    topic: "Looking for 2 frontend engineers for a Fintech Open Source Labs project",
    replies: 31,
    likes: 89,
    time: "1 day ago",
    tag: "Labs Collab",
  },
];

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-bg text-text flex flex-col">
      <GlassNavigation activeItemOverride="community" />

      <div className="md:pl-24">
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
          <PageHeader
            heading="Community Division"
            description="Engage in technical discussions, attend meetups, find study partners, and get help from experienced mentors."
            badge={{ label: "Community (Teal)", variant: "community" }}
            actions={
              <Button variant="secondary" size="default">
                <Plus className="w-4 h-4 mr-1.5" />
                New Discussion
              </Button>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <h3 className="font-display font-semibold text-lg text-text">
                Trending Discussions
              </h3>
              {sampleDiscussions.map((post) => (
                <Card key={post.id} variant="lifted" className="p-6 transition-all hover:border-secondary/40">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-secondary/20 flex items-center justify-center text-xs font-bold text-secondary">
                        {post.author[0]}
                      </div>
                      <span className="text-xs font-semibold text-text">{post.author}</span>
                      <span className="text-xs text-text-muted">• {post.time}</span>
                    </div>
                    <Badge variant="community" size="sm">
                      {post.tag}
                    </Badge>
                  </div>

                  <h4 className="text-base font-medium text-text hover:text-secondary cursor-pointer transition-colors leading-snug mb-4">
                    {post.topic}
                  </h4>

                  <div className="flex items-center gap-4 text-xs text-text-muted border-t border-border/60 pt-3">
                    <span className="flex items-center gap-1.5 hover:text-text cursor-pointer">
                      <MessageSquare className="w-3.5 h-3.5 text-secondary" />
                      {post.replies} Replies
                    </span>
                    <span className="flex items-center gap-1.5 hover:text-text cursor-pointer">
                      <Heart className="w-3.5 h-3.5 text-rose" />
                      {post.likes} Likes
                    </span>
                  </div>
                </Card>
              ))}
            </div>

            {/* Upcoming Community Events Sidebar */}
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-lg text-text flex items-center gap-2">
                <Calendar className="w-4 h-4 text-secondary" />
                Upcoming Events
              </h3>
              <Card variant="glass" className="p-6 space-y-4">
                <div className="border-l-2 border-secondary pl-3 space-y-1">
                  <p className="text-xs font-mono text-secondary">SAT, DEC 5 • 4:00 PM WAT</p>
                  <h4 className="text-sm font-semibold text-text">Building Scalable Apps with Supabase & Next.js</h4>
                  <p className="text-xs text-text-muted">Live Workshop with Q&A session</p>
                </div>
                <Button variant="secondary" size="sm" className="w-full">
                  RSVP for Free
                </Button>
              </Card>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

