import { Lock, CheckCircle2, GraduationCap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { lmsData } from "@/data/lmsData";
import { cn } from "@/lib/utils";

export function getYearProgress(yearIndex: number) {
  const year = lmsData[yearIndex];
  const all = year.semesters.flatMap((s) => s.subjects.flatMap((sub) => sub.modules));
  const avg = Math.round(all.reduce((sum, m) => sum + m.progress, 0) / all.length);
  return avg;
}

export function isYearUnlocked(yearIndex: number) {
  if (yearIndex === 0) return true;
  return getYearProgress(yearIndex - 1) >= 100;
}

const yearStyles = [
  {
    gradient: "from-blue-50/50 to-blue-50/10 border-blue-100/70 text-blue-700",
    progress: "bg-blue-600",
    iconBg: "bg-blue-100/70 text-blue-700",
  },
  {
    gradient: "from-emerald-50/50 to-emerald-50/10 border-emerald-100/70 text-emerald-700",
    progress: "bg-emerald-600",
    iconBg: "bg-emerald-100/70 text-emerald-700",
  },
  {
    gradient: "from-amber-50/50 to-amber-50/10 border-amber-100/70 text-amber-700",
    progress: "bg-amber-600",
    iconBg: "bg-amber-100/70 text-amber-700",
  },
  {
    gradient: "from-violet-50/50 to-violet-50/10 border-violet-100/70 text-violet-700",
    progress: "bg-violet-600",
    iconBg: "bg-violet-100/70 text-violet-700",
  },
];

export function YearOverview({ studentName }: { studentName: string }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          Welcome, <span className="text-primary">{studentName}</span>
        </h1>
        <p className="text-sm text-muted-foreground">
          Here's a quick view of your year-by-year progress.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {lmsData.map((year, idx) => {
          const unlocked = isYearUnlocked(idx);
          const progress = unlocked ? getYearProgress(idx) : 0;
          const completed = unlocked && progress >= 100;
          const style = yearStyles[idx];
          return (
            <Card
              key={year.id}
              className={cn(
                "p-5 relative overflow-hidden bg-gradient-to-br border transition-all duration-300",
                unlocked
                  ? `${style.gradient} bg-card hover:scale-[1.02] hover:shadow-sm`
                  : "from-muted/20 to-transparent border-muted/20 opacity-60 cursor-not-allowed",
              )}
            >
              <div className="flex items-center justify-between mb-3">
                <div className={cn("grid h-10 w-10 place-items-center rounded-xl", unlocked ? style.iconBg : "bg-muted/10 text-muted-foreground")}>
                  {!unlocked ? (
                    <Lock className="h-5 w-5" />
                  ) : completed ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <GraduationCap className="h-5 w-5" />
                  )}
                </div>
                <span className={cn("text-xs font-semibold px-2.5 py-0.5 rounded-full", unlocked ? style.iconBg : "bg-muted/10 text-muted-foreground")}>
                  {!unlocked ? "Locked" : completed ? "Completed" : "In Progress"}
                </span>
              </div>
              <div className="text-lg font-bold text-foreground">{year.name}</div>
              <div className="text-xs text-muted-foreground mb-3">
                {year.semesters.length} semesters ·{" "}
                {year.semesters.reduce((n, s) => n + s.subjects.length, 0)} subjects
              </div>
              <div className="flex items-end justify-between mb-1.5">
                <span className="text-xs text-muted-foreground">Course completion</span>
                <span className="text-sm font-bold text-foreground">{progress}%</span>
              </div>
              <Progress value={progress} indicatorClassName={unlocked ? style.progress : "bg-muted"} />
              {!unlocked && (
                <p className="text-[11px] mt-3 text-muted-foreground/85">
                  Complete {lmsData[idx - 1].name} to unlock.
                </p>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
