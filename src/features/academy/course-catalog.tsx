"use client";

import * as React from "react";
import Link from "next/link";
import { Award, ArrowRight, Clock, Search, Video } from "lucide-react";
import { academyCourses } from "@/features/academy/courses";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { formatNaira } from "@/lib/utils";

const levels = ["All levels", "All Levels", "Intermediate", "Advanced"];

export function CourseCatalog() {
  const [query, setQuery] = React.useState("");
  const [level, setLevel] = React.useState("All levels");
  const filteredCourses = academyCourses.filter((course) => {
    const matchesQuery = `${course.title} ${course.description} ${course.instructor}`.toLowerCase().includes(query.trim().toLowerCase());
    return matchesQuery && (level === "All levels" || course.level === level);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
        <div className="flex-1">
          <Input aria-label="Search courses" placeholder="Search courses or instructors" icon={<Search className="w-4 h-4" />} value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>
        <label className="sr-only" htmlFor="course-level">Filter by level</label>
        <select id="course-level" value={level} onChange={(event) => setLevel(event.target.value)} className="h-11 rounded-2xl border border-border bg-surface px-4 text-sm text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          {levels.map((option) => <option key={option}>{option}</option>)}
        </select>
        <p className="text-xs text-text-muted sm:min-w-24 sm:text-right" aria-live="polite">{filteredCourses.length} {filteredCourses.length === 1 ? "course" : "courses"}</p>
      </div>

      {filteredCourses.length ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <Card key={course.id} variant="lifted" className="flex flex-col justify-between overflow-hidden">
              <div>
                <div className="h-2 w-full bg-primary" />
                <CardHeader className="p-6">
                  <div className="flex items-center justify-between mb-2"><Badge variant="academy" size="sm">{course.level}</Badge><span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-surface-glass border border-border">{course.badge}</span></div>
                  <CardTitle className="text-xl min-h-14">{course.title}</CardTitle>
                  <CardDescription className="mt-2 min-h-12">{course.description}</CardDescription>
                </CardHeader>
                <CardContent className="px-6 py-0 space-y-3">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-text-muted"><span className="flex items-center gap-1"><Video className="w-3.5 h-3.5" />{course.lessonsCount} lessons</span><span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{course.hours}h total</span><span className="flex items-center gap-1"><Award className="w-3.5 h-3.5 text-primary" />Certificate</span></div>
                  <p className="text-xs text-text-muted">Instructor: <strong className="text-text">{course.instructor}</strong></p>
                </CardContent>
              </div>
              <CardFooter className="p-6 pt-6 flex items-center justify-between border-t border-border mt-6 bg-surface-glass">
                <div><span className="text-xs text-text-muted block">Tuition</span><span className="font-display font-bold text-lg text-text">{course.priceKobo === 0 ? "Free" : formatNaira(course.priceKobo)}</span></div>
                <Button variant="primary" size="sm" asChild><Link href={`/academy/${course.slug}`}>View course<ArrowRight className="w-3.5 h-3.5 ml-1" /></Link></Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-10 text-center"><h2 className="font-display font-semibold text-lg">No courses match that search</h2><p className="text-sm text-text-muted mt-2">Try another title, instructor, or level.</p><Button className="mt-5" variant="outline" onClick={() => { setQuery(""); setLevel("All levels"); }}>Clear filters</Button></Card>
      )}
    </div>
  );
}
