import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { saveStudent } from "@/lib/student";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Soft Silk LMS — Student Login" },
      {
        name: "description",
        content: "Sign in to Soft Silk LMS to access your courses, modules, and assignments.",
      },
      { property: "og:title", content: "Soft Silk LMS — Student Login" },
      {
        property: "og:description",
        content: "Student Learning Management System by Soft Silk.",
      },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    saveStudent({ name: name.trim(), studentId: name.trim() });
    navigate({ to: "/dashboard" });
  };

  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-gradient-to-br from-background to-secondary">
      <section className="hidden lg:flex flex-col justify-between p-12 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/15">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <div className="font-bold text-lg">Soft Silk LMS</div>
            <div className="text-xs opacity-80">Learning Management System</div>
          </div>
        </div>
        <div className="space-y-4 relative z-10">
          <h1 className="text-4xl font-bold leading-tight">
            Welcome back to your learning journey.
          </h1>
          <p className="opacity-85 max-w-md">
            Access your subjects, track progress across semesters, and stay on top of
            assignments — all in one place.
          </p>
        </div>
        <div className="text-xs opacity-70">© 2026 Soft Silk College</div>
        <div className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      </section>

      <section className="flex items-center justify-center p-6 sm:p-12">
        <Card className="w-full max-w-md p-8 shadow-lg">
          <div className="lg:hidden flex items-center gap-2 mb-6">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <div className="font-bold">Soft Silk LMS</div>
              <div className="text-xs text-muted-foreground">Student LMS</div>
            </div>
          </div>

          <h2 className="text-2xl font-bold">Student Login</h2>
          <p className="text-sm text-muted-foreground mt-1 mb-6">
            Sign in to access your dashboard
          </p>

          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Student Name / ID</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Narasimha / SSC2026001"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="pw">Password</Label>
              <Input
                id="pw"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>
            <Button type="submit" className="w-full" size="lg">
              Login
            </Button>
          </form>
        </Card>
      </section>
    </main>
  );
}
