"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, Mail, User } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [message, setMessage] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const router = useRouter();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);
    setIsSubmitting(true);
    try {
      const supabase = createClient();
      const { data, error: signUpError } = await supabase.auth.signUp({ email, password, options: { data: { full_name: fullName.trim() } } });
      if (signUpError) throw signUpError;
      if (!data.session) {
        setMessage("Check your email for a confirmation link. After confirming, sign in to continue.");
        return;
      }
      const course = new URLSearchParams(window.location.search).get("course");
      router.replace(course ? `/academy/${encodeURIComponent(course)}` : "/student");
      router.refresh();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "We couldn't create your account. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-bg flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="w-full max-w-md space-y-6 relative z-10">
        <div className="text-center space-y-2"><div className="inline-block mb-2"><Logo size="lg" /></div><h1 className="text-2xl font-display font-bold text-text">Join LearnByte</h1><p className="text-sm text-text-muted">Start learning, connect with the community, and build your career.</p></div>
        <Card variant="lifted"><form onSubmit={handleSubmit}>
          <CardContent className="space-y-4 pt-6">
            <div className="space-y-1.5"><label htmlFor="full-name" className="text-xs font-semibold text-text">Full name</label><Input id="full-name" type="text" autoComplete="name" placeholder="Your name" icon={<User className="w-4 h-4" />} value={fullName} onChange={(event) => setFullName(event.target.value)} required /></div>
            <div className="space-y-1.5"><label htmlFor="email" className="text-xs font-semibold text-text">Email address</label><Input id="email" type="email" autoComplete="email" placeholder="name@example.com" icon={<Mail className="w-4 h-4" />} value={email} onChange={(event) => setEmail(event.target.value)} required /></div>
            <div className="space-y-1.5"><label htmlFor="password" className="text-xs font-semibold text-text">Password</label><Input id="password" type="password" autoComplete="new-password" placeholder="At least 8 characters" minLength={8} icon={<Lock className="w-4 h-4" />} value={password} onChange={(event) => setPassword(event.target.value)} required /></div>
            {error && <p role="alert" className="rounded-xl bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>}
            {message && <p role="status" className="rounded-xl bg-success/10 px-3 py-2 text-sm text-text">{message}</p>}
            <Button type="submit" variant="primary" className="w-full mt-2" disabled={isSubmitting}>{isSubmitting ? "Creating account…" : "Create account"}<ArrowRight className="w-4 h-4 ml-1.5" /></Button>
          </CardContent>
          <CardFooter className="p-6 pt-0 flex justify-center border-t border-border mt-4 text-xs text-text-muted">Already have an account?<Link href="/login" className="text-primary font-semibold ml-1 hover:underline">Sign in</Link></CardFooter>
        </form></Card>
      </div>
    </main>
  );
}
