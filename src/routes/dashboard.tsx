import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Navbar } from "@/components/lms/Navbar";
import { Sidebar, type Selection, type CourseSelection } from "@/components/lms/Sidebar";
import { RoadmapDashboard } from "@/components/lms/RoadmapDashboard";
import { SubjectContent } from "@/components/lms/SubjectContent";
import { CourseOverview } from "@/components/lms/CourseOverview";
import { Button } from "@/components/ui/button";
import { getStudent, type Student } from "@/lib/student";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Soft Silk LMS" },
      { name: "description", content: "Your courses, modules, and progress." },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  const navigate = useNavigate();
  const [student, setStudent] = useState<Student | null>(null);
  const [selection, setSelection] = useState<Selection>(null);
  const [courseSelection, setCourseSelection] = useState<CourseSelection>(null);
  const [view, setView] = useState<"dashboard" | "course" | "module">("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const s = getStudent();
    if (!s) navigate({ to: "/" });
    else setStudent(s);
  }, [navigate]);

  if (!student) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar student={student} />

      <div className="pt-16 flex">
        <div
          className={`fixed lg:static inset-y-0 left-0 top-16 lg:top-0 z-30 w-72 transition-transform lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          style={{ height: "calc(100vh - 4rem)" }}
        >
          <Sidebar
            selection={view === "module" ? selection : null}
            courseSelection={view === "course" ? courseSelection : null}
            dashboardActive={view === "dashboard"}
            onDashboard={() => {
              setView("dashboard");
              setSelection(null);
              setCourseSelection(null);
              setSidebarOpen(false);
            }}
            onSelectCourse={(cs) => {
              setCourseSelection(cs);
              setSelection(null);
              setView("course");
              setSidebarOpen(false);
            }}
            onSelect={(s) => {
              setSelection(s);
              setCourseSelection(null);
              setView("module");
              setSidebarOpen(false);
            }}
          />
        </div>

        {sidebarOpen && (
          <div
            className="lg:hidden fixed inset-0 top-16 bg-black/40 z-20"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <main className="flex-1 min-w-0 p-4 sm:p-6 space-y-6">
          <div className="flex items-center justify-end lg:hidden">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setSidebarOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>

          {view === "dashboard" && (
            <RoadmapDashboard
              studentName={student.name}
              onSelect={(s) => {
                setSelection(s);
                setCourseSelection(null);
                setView("module");
              }}
            />
          )}

          {view === "course" && courseSelection && (
            <CourseOverview
              year={courseSelection.year}
              semester={courseSelection.semester}
              subject={courseSelection.subject}
              onBack={() => {
                setView("dashboard");
                setCourseSelection(null);
              }}
            />
          )}

          {view === "module" && (
            <SubjectContent selection={selection} />
          )}
        </main>
      </div>
    </div>
  );
}
