import { Link, useNavigate } from "@tanstack/react-router";
import { Bell, GraduationCap, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { dashboardStats } from "@/data/lmsData";
import { clearStudent, type Student } from "@/lib/student";

export function Navbar({ student }: { student: Student }) {
  const navigate = useNavigate();
  const logout = () => {
    clearStudent();
    navigate({ to: "/" });
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 h-16 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="flex h-full items-center gap-4 px-4 sm:px-6">
        <Link to="/dashboard" className="flex items-center gap-2 min-w-0">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="min-w-0 hidden sm:block">
            <div className="font-bold text-sm truncate">Soft Silk LMS</div>
            <div className="text-[10px] text-muted-foreground truncate">
              Student Learning Management System
            </div>
          </div>
        </Link>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-xs text-muted-foreground">Overall Score</span>
            <span className="font-bold text-primary">{dashboardStats.overallProgress}%</span>
          </div>
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-xs text-muted-foreground">Welcome,</span>
            <span className="text-sm font-semibold truncate max-w-[140px]">{student.name}</span>
          </div>
          <Button size="icon" variant="ghost" aria-label="Notifications">
            <Bell className="h-5 w-5" />
          </Button>
          <Button size="icon" variant="ghost" aria-label="Profile">
            <User className="h-5 w-5" />
          </Button>
          <Button size="icon" variant="ghost" aria-label="Logout" onClick={logout}>
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
