import { useState, useEffect } from "react";
import {
  ChevronRight,
  BookOpen,
  ClipboardList,
  Users,
  FileText,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  Link2,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Subject, Module } from "@/data/lmsData";

// ─── Score Slider (copied here to avoid import cycle) ─────────────────────────
function ScoreSlider({
  value,
  onChange,
  disabled = false,
  label = "Score (0 – 10)",
}: {
  value: number;
  onChange: (v: number) => void;
  disabled?: boolean;
  label?: string;
}) {
  const pct = (value / 10) * 100;
  const colorClass =
    value === 0
      ? "text-muted-foreground"
      : value <= 4
        ? "text-red-500"
        : value <= 6
          ? "text-amber-500"
          : value <= 8
            ? "text-blue-500"
            : "text-emerald-500";
  const trackColor =
    value === 0
      ? "#d1d5db"
      : value <= 4
        ? "#ef4444"
        : value <= 6
          ? "#f59e0b"
          : value <= 8
            ? "#3b82f6"
            : "#10b981";

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          {label}
        </label>
        <span className={cn("text-lg font-extrabold tabular-nums transition-colors", colorClass)}>
          {value}<span className="text-xs font-semibold text-muted-foreground">/10</span>
        </span>
      </div>
      <div className="relative flex items-center h-8">
        <div className="absolute inset-y-1/2 -translate-y-1/2 left-0 right-0 h-2 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-200"
            style={{ width: `${pct}%`, backgroundColor: trackColor }}
          />
        </div>
        <input
          type="range" min={0} max={10} step={1} value={value}
          disabled={disabled}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="relative w-full h-8 cursor-pointer opacity-0 z-10 disabled:cursor-not-allowed"
          style={{ margin: 0 }}
        />
        {!disabled && (
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-white shadow-md transition-all duration-200 pointer-events-none"
            style={{ left: `${pct}%`, backgroundColor: trackColor }}
          />
        )}
      </div>
      <div className="flex justify-between text-[10px] text-muted-foreground font-semibold px-0.5">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
          <span key={n} className={cn("w-4 text-center", value === n && "font-extrabold text-foreground")}>{n}</span>
        ))}
      </div>
    </div>
  );
}

// ─── Peer Review data ─────────────────────────────────────────────────────
const DUMMY_PEERS = [
  { name: "Arun Kumar", id: "peer-1", dept: "B.Tech IT", avatar: "AK" },
  { name: "Deepika R.", id: "peer-2", dept: "B.Tech IT", avatar: "DR" },
  { name: "Siddharth S.", id: "peer-3", dept: "B.Tech ECE", avatar: "SS" },
  { name: "Priya M.", id: "peer-4", dept: "B.Tech CSE", avatar: "PM" },
  { name: "Karan T.", id: "peer-5", dept: "B.Tech ECE", avatar: "KT" },
];

const PEER_RESPONSES: Record<string, Record<string, string[]>> = {
  "Engineering Mindset": {
    ca1: [
      "Memorizing formulas is useless unless we can deconstruct real problems using root cause analysis.",
      "The activity showed me that engineering mindset is about asking 'why' five times before jumping to solutions.",
      "I learned that structured problem decomposition is more valuable than knowing every formula by heart.",
      "This session changed how I view engineering — it's about iterative thinking, not memorization.",
      "I realized engineers must empathize with the end-user first before designing any technical solution.",
    ],
    ca2: [
      "I proposed dynamic QR-code ticketing kiosks at bus terminals to cut queue wait times by 60%.",
      "Our group suggested a real-time bus tracking app integrated with a token booking system.",
      "We designed a community feedback board so commuters can report issues directly to transport authorities.",
      "I sketched an AI-based seat prediction tool that guides passengers to less crowded buses.",
      "My team proposed offline SMS-based ticket booking for rural commuters with no smartphone access.",
    ],
  },
};

function getPeerResponse(subjectName: string, isAct2: boolean, peerIdx: number): string {
  const clean = subjectName.replace(/^(?:C\d+|Course\s*\d+):\s*/i, "");
  for (const key of Object.keys(PEER_RESPONSES)) {
    if (clean.toLowerCase().includes(key.toLowerCase())) {
      const arr = PEER_RESPONSES[key][isAct2 ? "ca2" : "ca1"];
      return arr[peerIdx % arr.length];
    }
  }
  const fallbacks = isAct2
    ? [
      `For the group task in ${clean}, we built a prototype addressing last-mile delivery inefficiencies.`,
      `Our team mapped a stakeholder journey for a fictional startup in the context of ${clean}.`,
      `We designed a collaborative solution to solve recurring ${clean} challenges.`,
      `My group created a risk mitigation plan using ${clean} concepts.`,
      `I presented a case study on how ${clean} principles reduced costs by 30%.`,
    ]
    : [
      `The most impactful lesson from ${clean} was understanding that theory only makes sense after real-world application.`,
      `${clean} showed me that structured frameworks are more reliable than intuition.`,
      `I learned from ${clean} that asking better questions is more valuable than knowing all the answers.`,
      `The session on ${clean} shifted my perspective: every obstacle is a design constraint to solve.`,
      `Key takeaway from ${clean}: habits of mind, not just technical skills, define a great engineer.`,
    ];
  return fallbacks[peerIdx % fallbacks.length];
}

function peerKey(moduleId: string, peerId: string) {
  return `${moduleId}__${peerId}`;
}

// ─── Module card config ────────────────────────────────────────────────────────
type ModuleTheme = {
  icon: React.ElementType;
  color: string;       // text colour
  bg: string;          // light background
  bgMid: string;       // medium background for score/slider panel
  border: string;      // border colour
  labelColor: string;  // label text
  btnBg: string;       // submit button background
  btnHover: string;    // submit button hover
  cardBorder: string;  // content card border
  cardBg: string;      // content card tinted bg
};
const MODULE_CONFIG: Record<string, ModuleTheme> = {
  "Prerequisite": {
    icon: BookOpen,
    color: "text-violet-600", bg: "bg-violet-50", bgMid: "bg-violet-50/60",
    border: "border-violet-200", labelColor: "text-violet-700",
    btnBg: "bg-violet-600", btnHover: "hover:bg-violet-700",
    cardBorder: "border-violet-200", cardBg: "bg-violet-50/30",
  },
  "Class Activity 1": {
    icon: Users,
    color: "text-blue-600", bg: "bg-blue-50", bgMid: "bg-blue-50/60",
    border: "border-blue-200", labelColor: "text-blue-700",
    btnBg: "bg-blue-600", btnHover: "hover:bg-blue-700",
    cardBorder: "border-blue-200", cardBg: "bg-blue-50/30",
  },
  "Class Activity 2": {
    icon: ClipboardList,
    color: "text-emerald-600", bg: "bg-emerald-50", bgMid: "bg-emerald-50/60",
    border: "border-emerald-200", labelColor: "text-emerald-700",
    btnBg: "bg-emerald-600", btnHover: "hover:bg-emerald-700",
    cardBorder: "border-emerald-200", cardBg: "bg-emerald-50/30",
  },
  "Assignment": {
    icon: FileText,
    color: "text-amber-600", bg: "bg-amber-50", bgMid: "bg-amber-50/60",
    border: "border-amber-200", labelColor: "text-amber-700",
    btnBg: "bg-amber-500", btnHover: "hover:bg-amber-600",
    cardBorder: "border-amber-200", cardBg: "bg-amber-50/30",
  },
};
const DEFAULT_THEME: ModuleTheme = {
  icon: FileText, color: "text-primary", bg: "bg-primary/10", bgMid: "bg-primary/5",
  border: "border-primary/20", labelColor: "text-primary",
  btnBg: "bg-primary", btnHover: "hover:bg-primary/90",
  cardBorder: "border-primary/20", cardBg: "bg-primary/5",
};

// ─── Inline module content renderer ───────────────────────────────────────────
function ModuleContentPanel({ subject, module, theme }: { subject: Subject; module: Module; theme: ModuleTheme }) {
  const [typedResponse, setTypedResponse] = useState(module.submittedResponse ?? "");
  const [videoLink, setVideoLink] = useState("");
  const [selfScore, setSelfScore] = useState(module.selfScore ?? 0);
  const [submitted, setSubmitted] = useState(module.status === "Completed");
  const [hintOpen, setHintOpen] = useState(false);
  // Peer review state
  const [peerScores, setPeerScores] = useState<Record<string, number>>({});
  const [peerFeedback, setPeerFeedback] = useState<Record<string, string>>({});
  const [peerSubmitted, setPeerSubmitted] = useState<Record<string, boolean>>({});
  const [activePeerId, setActivePeerId] = useState<string | null>(null);

  // Reset when module changes
  useEffect(() => {
    setTypedResponse(module.submittedResponse ?? "");
    setVideoLink("");
    setSelfScore(module.selfScore ?? 0);
    setSubmitted(module.status === "Completed");
    setHintOpen(false);
    setActivePeerId(null);
  }, [module.id]);

  const handleSubmit = () => {
    setSubmitted(true);
    module.status = "Completed";
    module.progress = 100;
  };

  const isCompleted = submitted;
  const isCA = module.name === "Class Activity 1" || module.name === "Class Activity 2";
  const isCA2 = module.name === "Class Activity 2";

  // ─── Peer review panel ──────────────────────────────────────────────
  const renderPeerPanel = () => {
    // Detail view: one peer open
    if (activePeerId !== null) {
      const peerIdx = DUMMY_PEERS.findIndex((p) => p.id === activePeerId);
      const peer = DUMMY_PEERS[peerIdx];
      const key = peerKey(module.id, peer.id);
      const peerResponse = getPeerResponse(subject.name, isCA2, peerIdx);
      const isGraded = peerSubmitted[key] ?? false;
      const score = peerScores[key] ?? 0;
      const feedback = peerFeedback[key] ?? "";
      return (
        <div className={cn("p-4 rounded-xl border space-y-4", theme.bg, theme.border)}>
          <button onClick={() => setActivePeerId(null)}
            className={cn("flex items-center gap-1 text-xs font-semibold hover:underline", theme.color)}>
            <ChevronLeft className="h-3.5 w-3.5" /> Back to class
          </button>
          <div className="flex items-center gap-3 pb-3 border-b border-border/60">
            <div className={cn("w-10 h-10 rounded-full font-bold text-sm flex items-center justify-center shrink-0", theme.bg, theme.color)}>{peer.avatar}</div>
            <div>
              <p className="font-bold text-sm text-foreground">{peer.name}</p>
              <p className="text-[11px] text-muted-foreground">{peer.dept}</p>
            </div>
            {isGraded && <Badge className="ml-auto bg-emerald-500 hover:bg-emerald-500 text-white text-[10px]">Graded</Badge>}
          </div>
          <div className="space-y-1.5">
            <label className={cn("flex items-center gap-1 block text-xs font-bold uppercase tracking-wider", theme.labelColor)}>
              {peer.name}'s Submission {isCA2 && "(Video Link)"}
            </label>
            <div className="w-full p-3 text-sm rounded-lg border border-input bg-muted/20 text-foreground leading-relaxed min-h-[60px] flex flex-col gap-2">
              {isCA2 ? (
                <a href="https://drive.google.com/file/d/1EErMU9K_rksdVUUMBik11HFTs4xCjjMF/view?usp=sharing" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-emerald-600 hover:underline font-semibold bg-emerald-50 max-w-full px-3 py-1.5 rounded-md border border-emerald-100">
                  <Link2 className="w-4 h-4 shrink-0" />
                  <span className="truncate">https://drive.google.com/file/d/1EErMU9K_rksdVUUMBik11HFTs4xCjjMF/view?usp=sharing</span>
                </a>
              ) : (
                <span className="italic">"{peerResponse}"</span>
              )}
            </div>
          </div>
          {isGraded ? (
            <div className="p-4 bg-emerald-50/30 border border-emerald-100 rounded-xl space-y-2 text-center">
              <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto" />
              <p className="text-sm font-bold text-emerald-700">Evaluation Submitted!</p>
              <div className="pt-1 px-2"><ScoreSlider label="Score Given" value={score} disabled onChange={() => { }} /></div>
              {feedback.trim() && (
                <div className="text-xs text-foreground italic mt-2 bg-background p-2 rounded border text-left">Your feedback: "{feedback}"</div>
              )}
            </div>
          ) : (
            <div className="space-y-3 bg-secondary/5 p-4 rounded-xl border border-dashed border-border/80">
              <ScoreSlider label="Grade Submission (0–10)" value={score} onChange={(v) => setPeerScores((p) => ({ ...p, [key]: v }))} />
              <div className="space-y-1">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Review Comments / Feedback</label>
                <textarea value={feedback} onChange={(e) => setPeerFeedback((p) => ({ ...p, [key]: e.target.value }))}
                  placeholder="Type constructive peer feedback here..."
                  className="w-full h-20 p-2 text-sm rounded border border-input bg-background text-foreground focus:ring-1 focus:ring-primary resize-none" />
              </div>
              <Button disabled={score === 0} onClick={() => setPeerSubmitted((p) => ({ ...p, [key]: true }))}
                className={cn("w-full text-white font-semibold text-xs", theme.btnBg, theme.btnHover)}>
                Submit Peer Grade
              </Button>
            </div>
          )}
        </div>
      );
    }
    // List view
    const gradedCount = DUMMY_PEERS.filter((p) => peerSubmitted[peerKey(module.id, p.id)]).length;
    return (
      <div className={cn("p-4 rounded-xl border space-y-3", theme.bg, theme.border)}>
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <Users className={cn("h-4 w-4", theme.color)} />
            <h3 className={cn("font-bold text-sm uppercase tracking-wider", theme.labelColor)}>Classroom Peer Review</h3>
          </div>
          <p className="text-xs text-muted-foreground">Click a classmate to view their submission and give a score.</p>
          <div className="mt-1.5 text-xs text-muted-foreground">
            <span className="font-bold text-foreground">{gradedCount}/{DUMMY_PEERS.length}</span> students graded
          </div>
        </div>
        <div className="space-y-2">
          {DUMMY_PEERS.map((peer) => {
            const key = peerKey(module.id, peer.id);
            const isGraded = peerSubmitted[key] ?? false;
            const score = peerScores[key] ?? 0;
            return (
              <button key={peer.id} onClick={() => setActivePeerId(peer.id)}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all duration-150",
                  "hover:shadow-md hover:-translate-y-px active:translate-y-0",
                  isGraded ? "bg-emerald-50/30 border-emerald-100" : "bg-secondary/10 border-border/70"
                )}>
                <div className={cn("w-9 h-9 rounded-full font-bold text-xs flex items-center justify-center shrink-0",
                  isGraded ? "bg-emerald-100 text-emerald-700" : cn(theme.bg, theme.color))}>
                  {peer.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-foreground truncate">{peer.name}</p>
                  <p className="text-[11px] text-muted-foreground">{peer.dept}</p>
                </div>
                {isGraded
                  ? <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full shrink-0">{score}/10</span>
                  : <span className="text-[11px] text-muted-foreground shrink-0">Grade →</span>}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className={cn("grid gap-6 animate-in fade-in slide-in-from-top-2 duration-300", isCA ? "grid-cols-[1fr_300px]" : "grid-cols-1")}>
      <div className="space-y-5 min-w-0">

        {/* Question  */}
        {module.question && (
          <div className={cn("p-4 rounded-xl border", theme.bg, theme.border)}>
            <h4 className={cn("font-bold text-xs uppercase tracking-wider mb-1.5", theme.labelColor)}>
              {module.name === "Assignment" ? "Assignment Question" :
                module.name === "Prerequisite" ? "Prerequisite Passage / Question" :
                  "Classroom Activity "}
            </h4>
            <p className="text-sm text-foreground leading-relaxed">{module.question}</p>
          </div>
        )}

        {/* Hint (Prerequisite only) */}
        {module.hint && (
          <div className="space-y-2">
            <Button variant="outline" size="sm" onClick={() => setHintOpen((p) => !p)}
              className={cn("text-xs font-semibold border-dashed", theme.color, theme.border)}>
              {hintOpen ? "Hide Hint" : "Show Hint"}
            </Button>
            {hintOpen && (
              <div className={cn("p-3 rounded-lg border text-xs text-muted-foreground leading-relaxed", theme.bg, theme.border)}>
                💡 <strong>Hint:</strong> {module.hint}
              </div>
            )}
          </div>
        )}

        {/* Assignment links */}
        {module.links && module.links.length > 0 && (
          <div className="space-y-1.5">
            <div className={cn("text-xs font-bold uppercase tracking-wider", theme.labelColor)}>Assignment Resources:</div>
            <div className="flex flex-wrap gap-2.5">
              {module.links.map((link, idx) => (
                <a key={idx} href={link.url}
                  className={cn("inline-flex items-center gap-1.5 text-xs font-semibold hover:underline px-2.5 py-1 rounded border", theme.color, theme.bg, theme.border)}>
                  📄 {link.label}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Teacher grade badge */}
        {module.teacherScore !== undefined && (
          <div className="flex items-center gap-2">
            <div className={cn("font-extrabold text-xs px-3 py-1.5 rounded-lg border text-white", theme.btnBg, theme.border)}>
              Grade: {module.teacherScore} / 10
            </div>
          </div>
        )}

        {/* Text area — for CA2 show VIDEO LINK instead */}
        {isCA2 ? (
          <div className="space-y-2">
            <label className={cn("flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider", theme.labelColor)}>
              <Link2 className="w-3.5 h-3.5" /> Video Link Submission
            </label>
            <input
              type="url"
              value={videoLink}
              disabled={isCompleted}
              onChange={(e) => setVideoLink(e.target.value)}
              placeholder="Paste your video link here (YouTube, Drive, Loom…)"
              className={cn(
                "w-full p-3 text-sm rounded-lg border bg-background text-foreground focus:ring-1 disabled:opacity-75 disabled:bg-muted/30",
                theme.border
              )}
            />
            {videoLink && !isCompleted && (
              <a href={videoLink} target="_blank" rel="noreferrer"
                className={cn("inline-flex items-center gap-1 text-xs font-semibold hover:underline", theme.color)}>
                <Link2 className="w-3 h-3" /> Preview link
              </a>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            <label className={cn("block text-xs font-bold uppercase tracking-wider", theme.labelColor)}>
              {module.name === "Assignment" ? "Submit Solution (Text or Link)" :
                module.name === "Prerequisite" ? "Response Submission (Text Area)" :
                  "Blog Log / Text (Notes)"}
            </label>
            <textarea
              value={typedResponse}
              disabled={isCompleted}
              onChange={(e) => setTypedResponse(e.target.value)}
              placeholder={
                module.name === "Assignment"
                  ? "Submit your assignment response or share a URL..."
                  : module.name === "Prerequisite"
                    ? "Type your reflection or response here..."
                    : "Write down your class activity thoughts, discussion details, or notes..."
              }
              className={cn(
                "w-full h-32 p-3 text-sm rounded-lg border bg-background text-foreground focus:ring-1 disabled:opacity-75 disabled:bg-muted/30 resize-y",
                theme.border
              )}
            />
          </div>
        )}

        {/* Score slider + submit (non-assignment) */}
        {module.name !== "Assignment" && (
          <div className={cn("p-4 rounded-lg border space-y-3", theme.bgMid, theme.border)}>
            <ScoreSlider label="Self Score (0–10)" value={selfScore} disabled={isCompleted} onChange={(v) => setSelfScore(v)} />
            <div className="flex justify-end">
              <Button
                disabled={isCompleted || (isCA2 ? !videoLink.trim() : !typedResponse.trim()) || selfScore === 0}
                onClick={handleSubmit}
                className={cn("text-white font-semibold px-4 text-xs", theme.btnBg, theme.btnHover)}>
                {isCompleted ? "Submitted ✓" :
                  module.name === "Prerequisite" ? "Submit Response" : "Submit Activity Log"}
              </Button>
            </div>
          </div>
        )}

        {/* Assignment submit row */}
        {module.name === "Assignment" && (
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              {isCompleted ? "Submission locked. Awaiting review." : "Ensure your blueprint elements are complete."}
            </span>
            <Button disabled={isCompleted || !typedResponse.trim()} onClick={handleSubmit}
              className={cn("text-white font-semibold px-4 text-xs", theme.btnBg, theme.btnHover)}>
              {isCompleted ? "Submitted ✓" : "Submit Assignment"}
            </Button>
          </div>
        )}

        {/* Teacher feedback */}
        {module.teacherFeedback && (
          <div className={cn("p-4 rounded-xl border", theme.bg, theme.border)}>
            <h4 className={cn("font-bold text-xs uppercase tracking-wider mb-1", theme.labelColor)}>Feedback from Teacher</h4>
            <p className="text-sm text-foreground italic leading-relaxed">"{module.teacherFeedback}"</p>
          </div>
        )}

      </div>

      {/* Classroom Peer Review — Class Activity 1 & 2 */}
      {isCA && (
        <div className="border-l border-border/60 pl-6">
          {renderPeerPanel()}
        </div>
      )}

    </div>
  );
}

// ─── Main CourseOverview component ────────────────────────────────────────────
export function CourseOverview({
  year,
  semester,
  subject,
  onBack,
}: {
  year: string;
  semester: string;
  subject: Subject;
  onBack?: () => void;
}) {
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);

  const activeModule = subject.modules.find((m) => m.id === activeModuleId) ?? null;

  const completedCount = subject.modules.filter(
    (m) => m.status === "Completed"
  ).length;
  const overallProgress = Math.round(
    subject.modules.reduce((sum, m) => sum + m.progress, 0) / subject.modules.length
  );

  return (
    <div className="space-y-5">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-xs text-muted-foreground flex-wrap">
        <span>{year}</span>
        <ChevronRight className="h-3 w-3" />
        <span>{semester}</span>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground font-semibold">{subject.name}</span>
      </nav>

      {/* Course header card — hidden when a module is active */}
      {!activeModuleId && (
        <Card className="p-6 bg-card border">
          <div className="flex items-start gap-4 flex-wrap">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                {onBack && (
                  <button
                    onClick={onBack}
                    className="flex items-center gap-1 text-xs font-semibold text-primary hover:underline mr-1"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                )}
                <h2 className="text-2xl font-bold text-foreground truncate">{subject.name}</h2>
              </div>
              <p className="text-sm text-muted-foreground">
                {completedCount} of {subject.modules.length} modules completed
              </p>
            </div>
            <div className="shrink-0 text-right">
              <div className="text-2xl font-extrabold text-primary">{overallProgress}%</div>
              <div className="text-xs text-muted-foreground">Overall Progress</div>
            </div>
          </div>
          <div className="mt-4">
            <Progress value={overallProgress} />
          </div>
        </Card>
      )}

      {/* ── Row of 4 module boxes ── */}
      <div>
        <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground px-1 mb-3">
          Course Modules
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {subject.modules.map((mod) => {
            const cfg = MODULE_CONFIG[mod.name] ?? {
              icon: FileText, color: "text-primary", bg: "bg-primary/10", border: "border-primary/20",
            };
            const Icon = cfg.icon;
            const isActive = mod.id === activeModuleId;
            const isComplete = mod.status === "Completed";

            return (
              <button
                key={mod.id}
                onClick={() => setActiveModuleId(isActive ? null : mod.id)}
                className={cn(
                  "w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 group",
                  "hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0",
                  isActive
                    ? "border-primary bg-primary/5 shadow-md"
                    : `${cfg.border} bg-card hover:${cfg.border}`
                )}
              >
                {/* Top row: icon + status */}
                <div className="flex items-start justify-between mb-3">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all",
                    isActive ? "bg-primary text-primary-foreground" : `${cfg.bg} ${cfg.color}`
                  )}>
                    <Icon className="w-5 h-5" />
                  </div>
                  {isComplete ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-1" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-muted-foreground/40 mt-1" />
                  )}
                </div>

                {/* Name */}
                <div className={cn(
                  "font-bold text-sm leading-tight mb-1",
                  isActive ? "text-primary" : "text-foreground"
                )}>
                  {mod.name}
                </div>

                {/* Mini progress bar */}
                <div className="mt-2">
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-500",
                        isComplete ? "bg-emerald-500" : isActive ? "bg-primary" : cfg.color.replace("text-", "bg-")
                      )}
                      style={{ width: `${mod.progress}%` }}
                    />
                  </div>
                </div>

                {/* Active indicator arrow */}
                {isActive && (
                  <div className="mt-3 flex justify-center">
                    <ChevronDown className="w-4 h-4 text-primary" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Content panel below the row ── */}
      {activeModule ? (
        <Card className={cn(
          "p-6 border animate-in fade-in slide-in-from-top-2 duration-300",
          (MODULE_CONFIG[activeModule.name] ?? DEFAULT_THEME).cardBg,
          (MODULE_CONFIG[activeModule.name] ?? DEFAULT_THEME).cardBorder,
        )}>
          <ModuleContentPanel
            key={activeModule.id}
            subject={subject}
            module={activeModule}
            theme={MODULE_CONFIG[activeModule.name] ?? DEFAULT_THEME}
          />
        </Card>
      ) : (
        <Card className="p-10 bg-card border flex flex-col items-center justify-center text-center gap-3 min-h-[220px]">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
            <BookOpen className="w-7 h-7 text-primary/60" />
          </div>
          <div>
            <p className="font-semibold text-foreground">Select a module to get started</p>
            <p className="text-sm text-muted-foreground mt-1">
              Click any of the four boxes above to view its content.
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}
