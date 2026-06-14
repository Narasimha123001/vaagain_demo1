import { BookOpen, CheckCircle2, ClipboardList, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { dashboardStats } from "@/data/lmsData";

const cards = [
  {
    label: "Total Subjects",
    value: dashboardStats.totalSubjects,
    icon: BookOpen,
    tint: "bg-blue-50 text-blue-700",
  },
  {
    label: "Completed Modules",
    value: dashboardStats.completedModules,
    icon: CheckCircle2,
    tint: "bg-emerald-50 text-emerald-700",
  },
  {
    label: "Pending Assignments",
    value: dashboardStats.pendingAssignments,
    icon: ClipboardList,
    tint: "bg-amber-50 text-amber-700",
  },
  {
    label: "Overall Progress",
    value: `${dashboardStats.overallProgress}%`,
    icon: TrendingUp,
    tint: "bg-primary/10 text-primary",
  },
];

export function DashboardCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((c) => (
        <Card key={c.label} className="p-5 hover:shadow-md transition">
          <div className="flex items-center gap-4">
            <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${c.tint}`}>
              <c.icon className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <div className="text-xs text-muted-foreground truncate">{c.label}</div>
              <div className="text-2xl font-bold">{c.value}</div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
