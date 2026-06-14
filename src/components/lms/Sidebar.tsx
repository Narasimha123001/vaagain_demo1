import { useState } from "react";
import { BookOpen, LayoutDashboard, ChevronDown, ChevronRight } from "lucide-react";
import { lmsData, type Module, type Subject } from "@/data/lmsData";
import { isYearUnlocked } from "./YearOverview";
import { cn } from "@/lib/utils";

export type Selection = {
  year: string;
  semester: string;
  subject: Subject;
  module: Module;
} | null;

export type CourseSelection = {
  year: string;
  semester: string;
  subject: Subject;
} | null;

export function Sidebar({
  selection,
  courseSelection,
  onSelect,
  onSelectCourse,
  onDashboard,
  dashboardActive,
}: {
  selection: Selection;
  courseSelection: CourseSelection;
  onSelect: (s: NonNullable<Selection>) => void;
  onSelectCourse: (s: NonNullable<CourseSelection>) => void;
  onDashboard: () => void;
  dashboardActive: boolean;
}) {
  const [openYears, setOpenYears] = useState<Record<string, boolean>>({ y1: true });
  const [openSubs, setOpenSubs] = useState<Record<string, boolean>>({});

  const toggle = (
    setter: React.Dispatch<React.SetStateAction<Record<string, boolean>>>,
    id: string,
  ) => setter((p) => ({ ...p, [id]: !p[id] }));

  return (
    <aside className="h-full overflow-y-auto border-r bg-sidebar text-sidebar-foreground">
      <nav className="p-3 space-y-1">
        <button
          onClick={onDashboard}
          className={cn(
            "w-full flex items-center gap-2 px-3 py-2 rounded-lg font-semibold transition",
            dashboardActive
              ? "bg-primary text-primary-foreground hover:bg-primary"
              : "hover:bg-sidebar-accent",
          )}
        >
          <LayoutDashboard className="h-4 w-4" />
          Dashboard
        </button>

        <div className="h-px bg-sidebar-border my-2" />

        {lmsData.map((year, idx) => {
          const unlocked = isYearUnlocked(idx);
          // Only show years that are unlocked — locked years are hidden entirely
          if (!unlocked) return null;
          return (
            <div key={year.id}>
              {/* Year label — always expanded, bold, no toggle */}
              <div className="px-3 py-2 font-bold text-sm text-foreground">
                {year.name}
              </div>

              <div className="ml-3 mt-1 space-y-1 border-l border-sidebar-border pl-2">
                  {year.semesters
                    .flatMap((sem) =>
                      sem.subjects.map((sub) => ({ ...sub, semName: sem.name }))
                    )
                    .map((sub) => {
                      const isCourseActive =
                        !dashboardActive && courseSelection?.subject.id === sub.id && !selection;
                      return (
                        <div key={sub.id}>
                          <button
                            onClick={() => {
                              // Clicking subject title opens CourseOverview
                              onSelectCourse({
                                year: year.name,
                                semester: sub.semName,
                                subject: sub,
                              });
                              toggle(setOpenSubs, sub.id);
                            }}
                            className={cn(
                              "w-full flex items-center gap-2 px-3 py-1.5 rounded-md text-sm hover:bg-sidebar-accent transition",
                              isCourseActive && "bg-primary/10 text-primary font-semibold"
                            )}
                          >
                            {openSubs[sub.id] ? (
                              <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                            ) : (
                              <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                            )}
                            <BookOpen className="h-3.5 w-3.5 text-primary shrink-0" />
                            <span className="truncate text-left">{sub.name}</span>
                          </button>

                          {openSubs[sub.id] && (
                            <div className="ml-6 mt-0.5 space-y-0.5">
                              {sub.modules.map((mod) => {
                                const active =
                                  !dashboardActive && selection?.module.id === mod.id;
                                return (
                                  <button
                                    key={mod.id}
                                    onClick={() =>
                                      onSelect({
                                        year: year.name,
                                        semester: sub.semName,
                                        subject: sub,
                                        module: mod,
                                      })
                                    }
                                    className={cn(
                                      "w-full text-left px-3 py-1 rounded-md text-xs hover:bg-sidebar-accent transition",
                                      active &&
                                        "bg-primary text-primary-foreground hover:bg-primary",
                                    )}
                                  >
                                    {mod.name}
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
              </div>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
