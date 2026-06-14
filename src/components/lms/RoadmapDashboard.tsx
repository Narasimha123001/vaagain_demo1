import { Lock, CheckCircle2, GraduationCap, Circle, PlayCircle, ChevronRight, BookOpen } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { lmsData, type Subject, type Module } from "@/data/lmsData";
import { getYearProgress, isYearUnlocked } from "./YearOverview";
import { cn } from "@/lib/utils";
import type { Selection } from "./Sidebar";

// Helper to calculate subject progress
function getSubjectProgress(subject: Subject) {
  const all = subject.modules;
  return Math.round(all.reduce((sum, m) => sum + m.progress, 0) / all.length);
}

// Year metadata for subtitles
const yearMeta = [
  { subtitle: "Foundations" },
  { subtitle: "Exploration" },
  { subtitle: "Specialisation" },
  { subtitle: "Placement" },
];

export function RoadmapDashboard({
  studentName,
  onSelect,
}: {
  studentName: string;
  onSelect: (s: NonNullable<Selection>) => void;
}) {
  // Calculate overall progress across all subjects
  const allModules = lmsData.flatMap((y) =>
    y.semesters.flatMap((s) => s.subjects.flatMap((sub) => sub.modules))
  );
  const overallProgress = Math.round(
    allModules.reduce((sum, m) => sum + m.progress, 0) / allModules.length
  );

  // Find the current active/incomplete module for the student to continue
  const getActiveModule = () => {
    for (let yIdx = 0; yIdx < lmsData.length; yIdx++) {
      const year = lmsData[yIdx];
      const unlocked = isYearUnlocked(yIdx);
      if (!unlocked) continue;

      for (const sem of year.semesters) {
        for (const sub of sem.subjects) {
          for (const mod of sub.modules) {
            if (mod.progress < 100) {
              return {
                year: year.name,
                semester: sem.name,
                subject: sub,
                module: mod,
              };
            }
          }
        }
      }
    }

    // Default to first module of first subject if none found
    return {
      year: lmsData[0].name,
      semester: lmsData[0].semesters[0].name,
      subject: lmsData[0].semesters[0].subjects[0],
      module: lmsData[0].semesters[0].subjects[0].modules[0],
    };
  };

  const active = getActiveModule();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
          II Year · B.Tech IT · Your four-year learning roadmap
        </div>
        <h1 className="text-3xl font-extrabold text-foreground mt-1">My Journey</h1>
      </div>

      {/* Overall Progress Banner */}
      <Card className="p-5 border border-border bg-card shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-foreground">Overall Roadmap Completion</span>
          <span className="text-sm font-bold text-primary">{overallProgress}%</span>
        </div>
        <Progress value={overallProgress} indicatorClassName="bg-primary" />
      </Card>

      {/* Year-wise Roadmap Columns */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-foreground">Year-wise Roadmap</h2>
          <span className="text-xs text-muted-foreground">Locked stages unlock as you complete the previous one</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {lmsData.map((year, idx) => {
            const unlocked = isYearUnlocked(idx);
            const progress = unlocked ? getYearProgress(idx) : 0;
            const meta = yearMeta[idx];

            return (
              <Card
                key={year.id}
                className={cn(
                  "flex flex-col border overflow-hidden transition-all duration-300 bg-card",
                  unlocked
                    ? "border-primary/25 shadow-sm shadow-primary/5 hover:shadow-md hover:border-primary/40"
                    : "border-border/60 opacity-70"
                )}
              >
                {/* Column Header */}
                <div
                  className={cn(
                    "p-3.5 border-b flex flex-col gap-0.5",
                    unlocked
                      ? "bg-primary text-primary-foreground border-primary/20"
                      : "bg-muted text-muted-foreground border-border/50"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm">{year.name}</span>
                    <span className="font-bold text-xs">
                      {progress}%
                    </span>
                  </div>
                  <span className={cn("text-[10px] font-medium", unlocked ? "text-primary-foreground/80" : "text-muted-foreground/80")}>
                    {meta.subtitle}
                  </span>
                </div>

                {/* Subject List Container */}
                <div className="h-[285px] overflow-y-auto custom-scrollbar divide-y divide-border/40">
                  {year.semesters
                    .flatMap((sem) =>
                      sem.subjects.map((sub) => ({ ...sub, semName: sem.name }))
                    )
                    .map((sub) => {
                      const subProgress = getSubjectProgress(sub);
                      const isSubCompleted = subProgress >= 100;
                      const targetModule = sub.modules.find((m) => m.progress < 100) || sub.modules[0];

                      return (
                        <button
                          key={sub.id}
                          disabled={!unlocked}
                          onClick={() =>
                            unlocked &&
                            onSelect({
                              year: year.name,
                              semester: sub.semName,
                              subject: sub,
                              module: targetModule,
                            })
                          }
                          className={cn(
                            "w-full text-left flex items-start justify-between py-3 px-3.5 transition-colors",
                            unlocked
                              ? "hover:bg-accent/40 text-foreground cursor-pointer"
                              : "text-muted-foreground/60 cursor-not-allowed"
                          )}
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            {isSubCompleted ? (
                              <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                            ) : unlocked && subProgress > 0 ? (
                              <PlayCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                            ) : !unlocked ? (
                              <Lock className="h-5 w-5 text-muted-foreground/40 shrink-0 mt-0.5" />
                            ) : (
                              <Circle className="h-5 w-5 text-muted-foreground/30 shrink-0 mt-0.5" />
                            )}
                            <span className="font-semibold text-sm leading-snug break-words pr-1">
                              {sub.name}
                            </span>
                          </div>
                          <span className="text-xs font-bold text-muted-foreground shrink-0 mt-0.5 ml-2">
                            {unlocked ? `${subProgress}%` : "0%"}
                          </span>
                        </button>
                      );
                    })}
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Active Course Banner */}
      <div>
        <h2 className="text-lg font-bold text-foreground mb-3">Active Course</h2>
        <Card className="p-5 border border-border bg-gradient-to-r from-primary/5 via-secondary/10 to-transparent shadow-sm flex items-center justify-between gap-6 flex-wrap">
          <div className="flex items-center gap-4 min-w-0">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
              <BookOpen className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground">
                {active.year} · {active.semester} · {active.subject.name}
              </div>
              <h3 className="text-lg font-bold text-foreground mt-0.5 truncate">
                {active.module.name}
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5 truncate">
                {active.module.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="text-right hidden sm:block">
              <div className="text-xs text-muted-foreground">Progress</div>
              <div className="text-sm font-bold text-foreground">{active.module.progress}% Complete</div>
            </div>
            <Button
              onClick={() => onSelect(active)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-4 py-2 rounded-lg"
            >
              Continue <ChevronRight className="ml-1.5 h-4 w-4" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
