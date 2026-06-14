import { useState, useEffect } from "react";
import { ChevronRight, ChevronLeft, Users, CheckCircle2, Link2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import type { Selection } from "./Sidebar";
import { cn } from "@/lib/utils";

// ─── Score Slider ─────────────────────────────────────────────────────────────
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

      {/* Slider track */}
      <div className="relative flex items-center h-8">
        {/* Background track */}
        <div className="absolute inset-y-1/2 -translate-y-1/2 left-0 right-0 h-2 rounded-full bg-muted overflow-hidden">
          {/* Filled portion */}
          <div
            className="h-full rounded-full transition-all duration-200"
            style={{ width: `${pct}%`, backgroundColor: trackColor }}
          />
        </div>

        {/* Range input (invisible but functional, laid over) */}
        <input
          type="range"
          min={0}
          max={10}
          step={1}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="relative w-full h-8 cursor-pointer opacity-0 z-10 disabled:cursor-not-allowed"
          style={{ margin: 0 }}
        />

        {/* Thumb dot */}
        {!disabled && (
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-white shadow-md transition-all duration-200 pointer-events-none"
            style={{ left: `${pct}%`, backgroundColor: trackColor }}
          />
        )}
      </div>

      {/* Tick labels */}
      <div className="flex justify-between text-[10px] text-muted-foreground font-semibold px-0.5">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
          <span key={n} className={cn("w-4 text-center", value === n && "font-extrabold text-foreground")}>
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Dummy classmates ────────────────────────────────────────────────────────
const DUMMY_PEERS = [
  { name: "Arun Kumar", id: "peer-1", dept: "B.Tech IT", avatar: "AK" },
  { name: "Deepika R.", id: "peer-2", dept: "B.Tech IT", avatar: "DR" },
  { name: "Siddharth S.", id: "peer-3", dept: "B.Tech ECE", avatar: "SS" },
  { name: "Priya M.", id: "peer-4", dept: "B.Tech CSE", avatar: "PM" },
  { name: "Karan T.", id: "peer-5", dept: "B.Tech ECE", avatar: "KT" },
];

// Per-peer responses
const PEER_RESPONSES: Record<string, Record<string, string[]>> = {
  "Engineering Mindset": {
    ca1: [
      "Memorizing formulas is useless unless we can deconstruct real problems using root cause analysis like the 5-Whys technique.",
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
  "Art of Articulation": {
    ca1: [
      "My communication goal: eliminate filler words like 'umm' and 'like' that undermine perceived authority.",
      "I practiced the PREP framework — Point, Reason, Example, Point — for every verbal response.",
      "I realized that pausing deliberately is more powerful than filling silence with filler words.",
      "The session taught me that body language accounts for 55% of communication impact.",
      "I plan to record myself speaking weekly to track progress on clarity and pacing.",
    ],
    ca2: [
      "My group roleplayed presenting a code refactor to a financial client — we avoided database jargon and emphasized ROI.",
      "We simulated a difficult client call and practiced redirecting the conversation diplomatically.",
      "Our team debated the pros and cons of async vs sync communication styles in a cross-border team.",
      "I led a mini-presentation and received feedback on eye contact and slide density.",
      "We created a communication charter for a fictional remote startup covering meeting norms and writing standards.",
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
      `For the group task in ${clean}, we built a prototype addressing last-mile delivery inefficiencies in urban areas.`,
      `Our team mapped a stakeholder journey for a fictional startup in ${clean} — it opened our eyes to user pain points.`,
      `We designed a collaborative solution template to solve recurring ${clean} challenges using agile sprint boards.`,
      `My group created a risk mitigation plan for a mid-size company implementing ${clean} concepts.`,
      `I presented a case study on how ${clean} principles reduced operational costs by 30% in a real company.`,
    ]
    : [
      `The most impactful lesson from ${clean} was understanding that theory only makes sense after real-world application.`,
      `${clean} showed me that structured frameworks are more reliable than intuition when solving unfamiliar problems.`,
      `I learned from ${clean} that asking better questions is more valuable than knowing all the answers.`,
      `The session on ${clean} shifted my perspective: I now see every obstacle as a design constraint to solve.`,
      `Key takeaway from ${clean}: habits of mind, not just technical skills, define a great engineer.`,
    ];
  return fallbacks[peerIdx % fallbacks.length];
}

function peerKey(moduleId: string, peerId: string) {
  return `${moduleId}__${peerId}`;
}

// ─── Component ────────────────────────────────────────────────────────────────
export function SubjectContent({ selection }: { selection: Selection }) {
  const [typedResponses, setTypedResponses] = useState<Record<string, string>>({});
  const [selfScores, setSelfScores] = useState<Record<string, number>>({});
  const [submittedModules, setSubmittedModules] = useState<Record<string, boolean>>({});
  const [expandedHints, setExpandedHints] = useState<Record<string, boolean>>({});
  const [peerScores, setPeerScores] = useState<Record<string, number>>({});
  const [peerFeedback, setPeerFeedback] = useState<Record<string, string>>({});
  const [peerSubmitted, setPeerSubmitted] = useState<Record<string, boolean>>({});
  const [activePeerId, setActivePeerId] = useState<string | null>(null);
  const [videoLinks, setVideoLinks] = useState<Record<string, string>>({});

  useEffect(() => { setActivePeerId(null); }, [selection?.module?.id]);

  useEffect(() => {
    if (selection?.module) {
      const module = selection.module;
      if (module.submittedResponse !== undefined && typedResponses[module.id] === undefined) {
        setTypedResponses((prev) => ({ ...prev, [module.id]: module.submittedResponse || "" }));
      }
      if (module.selfScore !== undefined && selfScores[module.id] === undefined) {
        setSelfScores((prev) => ({ ...prev, [module.id]: module.selfScore || 0 }));
      }
    }
  }, [selection]);

  if (!selection) {
    return (
      <Card className="p-10 text-center text-muted-foreground bg-card">
        <p className="text-lg font-medium">Select a module from the sidebar</p>
        <p className="text-sm mt-1">Browse Year → Course → Module to view content.</p>
      </Card>
    );
  }

  const { year, semester, subject, module } = selection;

  const renderWorkbookContent = () => {
    const isCompleted = module.status === "Completed" || submittedModules[module.id];
    const currentResponse = typedResponses[module.id] ?? "";
    const currentScore = selfScores[module.id] ?? 0;
    const isHintExpanded = expandedHints[module.id] ?? false;

    // ── PREREQUISITE ──────────────────────────────────────────────────────────
    if (module.name === "Prerequisite") {
      return (
        <div className="space-y-4">
          <div className="bg-secondary/15 p-4 rounded-xl border border-border/80">
            <h3 className="font-bold text-xs uppercase tracking-wider text-primary mb-1.5">Prerequisite Passage / Question</h3>
            <p className="text-sm text-foreground leading-relaxed">{module.question}</p>

          </div>

          {module.hint && (
            <div className="space-y-2">
              <Button
                variant="outline" size="sm"
                onClick={() => setExpandedHints((p) => ({ ...p, [module.id]: !isHintExpanded }))}
                className="text-xs font-semibold border-dashed text-primary border-primary/30"
              >
                {isHintExpanded ? "Hide Hint" : "Show Hint"}
              </Button>
              {isHintExpanded && (
                <div className="p-3 bg-amber-50/50 border border-amber-100 rounded-lg text-xs text-muted-foreground leading-relaxed">
                  💡 <strong>Hint:</strong> {module.hint}
                </div>
              )}
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Response Submission (Text Area)
            </label>
            <textarea
              value={currentResponse}
              disabled={isCompleted}
              onChange={(e) => setTypedResponses((p) => ({ ...p, [module.id]: e.target.value }))}
              placeholder="Type your reflection or response here..."
              className="w-full h-32 p-3 text-sm rounded-lg border border-input bg-background text-foreground focus:ring-1 focus:ring-primary focus:border-primary disabled:opacity-75 disabled:bg-muted/30 resize-y"
            />
          </div>

          {/* Self score slider */}
          <div className="bg-secondary/25 p-4 rounded-lg border space-y-3">
            <ScoreSlider
              label="Self Score (0 – 10)"
              value={currentScore}
              disabled={isCompleted}
              onChange={(v) => setSelfScores((p) => ({ ...p, [module.id]: v }))}
            />
            <div className="flex justify-end">
              <Button
                disabled={isCompleted || !currentResponse.trim() || currentScore === 0}
                onClick={() => { setSubmittedModules((p) => ({ ...p, [module.id]: true })); module.status = "Completed"; module.progress = 100; }}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-4 text-xs"
              >
                {isCompleted ? "Submitted" : "Submit Response"}
              </Button>
            </div>
          </div>
        </div>
      );
    }

    // ── CLASS ACTIVITY 1 & 2 ──────────────────────────────────────────────────
    if (module.name === "Class Activity 1" || module.name === "Class Activity 2") {
      const isCA2 = module.name === "Class Activity 2";
      const currentVideoLink = videoLinks[module.id] ?? "";
      return (
        <div className="space-y-4">
          <div className="bg-secondary/15 p-4 rounded-xl border border-border/80">
            <h3 className="font-bold text-xs uppercase tracking-wider text-primary mb-1.5">Classroom Activity </h3>
            <p className="text-sm text-foreground leading-relaxed">{module.question}</p>
          </div>

          {/* CA2 → Video Link; CA1 → Text notes */}
          {isCA2 ? (
            <div className="space-y-2">
              <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <Link2 className="w-3.5 h-3.5" /> Video Link Submission
              </label>
              <input
                type="url"
                value={currentVideoLink}
                disabled={isCompleted}
                onChange={(e) => setVideoLinks((p) => ({ ...p, [module.id]: e.target.value }))}
                placeholder="Paste your video link here (YouTube, Drive, Loom…)"
                className="w-full p-3 text-sm rounded-lg border border-emerald-200 bg-background text-foreground focus:ring-1 focus:ring-emerald-500 disabled:opacity-75 disabled:bg-muted/30"
              />
              {currentVideoLink && !isCompleted && (
                <a href={currentVideoLink} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:underline">
                  <Link2 className="w-3 h-3" /> Preview link
                </a>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Blog Log / Text (Notes)
              </label>
              <textarea
                value={currentResponse}
                disabled={isCompleted}
                onChange={(e) => setTypedResponses((p) => ({ ...p, [module.id]: e.target.value }))}
                placeholder="Write down your class activity thoughts, discussion details, or notes..."
                className="w-full h-32 p-3 text-sm rounded-lg border border-input bg-background text-foreground focus:ring-1 focus:ring-primary focus:border-primary disabled:opacity-75 disabled:bg-muted/30 resize-y"
              />
            </div>
          )}

          {/* Self score slider */}
          <div className="bg-secondary/25 p-4 rounded-lg border space-y-3">
            <ScoreSlider
              label="Self Score (0 – 10)"
              value={currentScore}
              disabled={isCompleted}
              onChange={(v) => setSelfScores((p) => ({ ...p, [module.id]: v }))}
            />
            <div className="flex justify-end">
              <Button
                disabled={isCompleted || (isCA2 ? !currentVideoLink.trim() : !currentResponse.trim()) || currentScore === 0}
                onClick={() => { setSubmittedModules((p) => ({ ...p, [module.id]: true })); module.status = "Completed"; module.progress = 100; }}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-4 text-xs"
              >
                {isCompleted ? "Submitted" : "Submit Activity Log"}
              </Button>
            </div>
          </div>
        </div>
      );
    }

    // ── ASSIGNMENT ────────────────────────────────────────────────────────────
    if (module.name === "Assignment") {
      return (
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4 flex-wrap bg-secondary/15 p-4 rounded-xl border border-border/80">
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-xs uppercase tracking-wider text-primary mb-1.5">Assignment Question</h3>
              <p className="text-sm text-foreground leading-relaxed">{module.question}</p>
            </div>
            {module.teacherScore !== undefined && (
              <div className="bg-primary text-primary-foreground font-extrabold text-xs px-3 py-1.5 rounded-lg border border-primary/20 shrink-0 text-center">
                Grade: {module.teacherScore} / 10
              </div>
            )}
          </div>

          {module.links && module.links.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Assignment Resources:</div>
              <div className="flex flex-wrap gap-2.5">
                {module.links.map((link, idx) => (
                  <a key={idx} href={link.url} className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline bg-primary/5 px-2.5 py-1 rounded border border-primary/10">
                    📄 {link.label}
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Submit Solution (Text or Link)
            </label>
            <textarea
              value={currentResponse}
              disabled={isCompleted}
              onChange={(e) => setTypedResponses((p) => ({ ...p, [module.id]: e.target.value }))}
              placeholder="Submit your assignment response or share a URL..."
              className="w-full h-32 p-3 text-sm rounded-lg border border-input bg-background text-foreground focus:ring-1 focus:ring-primary focus:border-primary disabled:opacity-75 disabled:bg-muted/30 resize-y"
            />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              {isCompleted ? "Submission locked. Awaiting review." : "Ensure your blueprint elements are complete."}
            </span>
            <Button
              disabled={isCompleted || !currentResponse.trim()}
              onClick={() => { setSubmittedModules((p) => ({ ...p, [module.id]: true })); module.status = "Completed"; module.progress = 100; }}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-4 text-xs"
            >
              {isCompleted ? "Submitted" : "Submit Assignment"}
            </Button>
          </div>

          {module.teacherFeedback && (
            <div className="bg-amber-50/20 p-4 rounded-xl border border-amber-100 mt-4">
              <h4 className="font-bold text-xs uppercase tracking-wider text-amber-800 mb-1">Feedback from Teacher</h4>
              <p className="text-sm text-foreground italic leading-relaxed">"{module.teacherFeedback}"</p>
            </div>
          )}
        </div>
      );
    }

    return null;
  };

  // ─── PEER REVIEW PANEL ───────────────────────────────────────────────────────
  const renderPeerEvaluationPanel = () => {
    const isAct2 = module.name === "Class Activity 2";

    // ── Detail view: one student open ─────────────────────────────────────────
    if (activePeerId !== null) {
      const peerIdx = DUMMY_PEERS.findIndex((p) => p.id === activePeerId);
      const peer = DUMMY_PEERS[peerIdx];
      const key = peerKey(module.id, peer.id);
      const peerResponse = getPeerResponse(subject.name, isAct2, peerIdx);
      const isSubmitted = peerSubmitted[key] ?? false;
      const score = peerScores[key] ?? 0;
      const feedback = peerFeedback[key] ?? "";

      return (
        <div className="space-y-4 h-full">
          {/* Back */}
          <button
            onClick={() => setActivePeerId(null)}
            className="flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
          >
            <ChevronLeft className="h-3.5 w-3.5" /> Back to class
          </button>

          {/* Student header */}
          <div className="flex items-center gap-3 pb-3 border-b border-border/60">
            <div className="w-10 h-10 rounded-full bg-primary/15 text-primary font-bold text-sm flex items-center justify-center shrink-0">
              {peer.avatar}
            </div>
            <div>
              <p className="font-bold text-sm text-foreground">{peer.name}</p>
              <p className="text-[11px] text-muted-foreground">{peer.dept}</p>
            </div>
            {isSubmitted && (
              <Badge className="ml-auto bg-emerald-500 hover:bg-emerald-500 text-white text-[10px]">Graded</Badge>
            )}
          </div>

          {/* Same activity  */}
          <div className="bg-secondary/15 p-4 rounded-xl border border-border/80">
            <h3 className="font-bold text-xs uppercase tracking-wider text-primary mb-1.5">Classroom Activity </h3>
            <p className="text-sm text-foreground leading-relaxed">{module.question}</p>
          </div>

          <div className="space-y-1.5">
            <label className="flex items-center gap-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {peer.name}'s Submission {isAct2 && "(Video Link)"}
            </label>
            <div className="w-full p-3 text-sm rounded-lg border border-input bg-muted/20 text-foreground leading-relaxed min-h-[72px] flex flex-col gap-2">
              {isAct2 ? (
                <a href="https://drive.google.com/file/d/1EErMU9K_rksdVUUMBik11HFTs4xCjjMF/view?usp=sharing" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-emerald-600 hover:underline font-semibold bg-emerald-50 max-w-full px-3 py-1.5 rounded-md border border-emerald-100">
                  <Link2 className="w-4 h-4 shrink-0" />
                  <span className="truncate">https://drive.google.com/file/d/1EErMU9K_rksdVUUMBik11HFTs4xCjjMF/view?usp=sharing</span>
                </a>
              ) : (
                <span className="italic">"{peerResponse}"</span>
              )}
            </div>
          </div>

          {isSubmitted ? (
            /* Submitted confirmation */
            <div className="p-4 bg-emerald-50/30 border border-emerald-100 rounded-xl space-y-2 text-center">
              <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto" />
              <p className="text-sm font-bold text-emerald-700">Evaluation Submitted!</p>
              {/* Show given score as a read-only slider */}
              <div className="pt-1 px-2">
                <ScoreSlider label="Score Given" value={score} disabled onChange={() => { }} />
              </div>
              {feedback.trim() && (
                <div className="text-xs text-foreground italic mt-2 bg-background p-2 rounded border border-border text-left">
                  Your feedback: "{feedback}"
                </div>
              )}
            </div>
          ) : (
            /* Grading form with slider */
            <div className="space-y-4 bg-secondary/5 p-4 rounded-xl border border-dashed border-border/80">
              <ScoreSlider
                label="Grade Submission (0 – 10)"
                value={score}
                onChange={(v) => setPeerScores((p) => ({ ...p, [key]: v }))}
              />

              <div className="space-y-1">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Review Comments / Feedback
                </label>
                <textarea
                  value={feedback}
                  onChange={(e) => setPeerFeedback((p) => ({ ...p, [key]: e.target.value }))}
                  placeholder="Type constructive peer feedback here..."
                  className="w-full h-20 p-2 text-sm rounded border border-input bg-background text-foreground focus:ring-1 focus:ring-primary resize-none"
                />
              </div>

              <Button
                disabled={score === 0}
                onClick={() => setPeerSubmitted((p) => ({ ...p, [key]: true }))}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs"
              >
                Submit Peer Grade
              </Button>
            </div>
          )}
        </div>
      );
    }

    // ── List view ─────────────────────────────────────────────────────────────
    const gradedCount = DUMMY_PEERS.filter((p) => peerSubmitted[peerKey(module.id, p.id)]).length;

    return (
      <div className="space-y-4 h-full">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <Users className="h-4 w-4 text-primary" />
            <h3 className="font-bold text-sm uppercase tracking-wider text-primary">Classroom Peer Review</h3>
          </div>
          <p className="text-xs text-muted-foreground">
            Click a classmate to view their submission and give a score.
          </p>
          <div className="mt-1.5 text-xs text-muted-foreground">
            <span className="font-bold text-foreground">{gradedCount}/{DUMMY_PEERS.length}</span> students graded
          </div>
        </div>

        <div className="space-y-2.5">
          {DUMMY_PEERS.map((peer) => {
            const key = peerKey(module.id, peer.id);
            const isGraded = peerSubmitted[key] ?? false;
            const score = peerScores[key] ?? 0;
            return (
              <button
                key={peer.id}
                onClick={() => setActivePeerId(peer.id)}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all duration-150",
                  "hover:shadow-md hover:border-primary/40 hover:-translate-y-px active:translate-y-0",
                  isGraded
                    ? "bg-emerald-50/30 border-emerald-100"
                    : "bg-secondary/10 border-border/70"
                )}
              >
                <div className={cn(
                  "w-9 h-9 rounded-full font-bold text-xs flex items-center justify-center shrink-0",
                  isGraded ? "bg-emerald-100 text-emerald-700" : "bg-primary/10 text-primary"
                )}>
                  {peer.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-foreground truncate">{peer.name}</p>
                  <p className="text-[11px] text-muted-foreground">{peer.dept}</p>
                </div>
                {isGraded ? (
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full shrink-0">
                    {score}/10
                  </span>
                ) : (
                  <span className="text-[11px] text-muted-foreground shrink-0">Grade →</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const isClassActivity = module.name === "Class Activity 1" || module.name === "Class Activity 2";

  return (
    <div className="space-y-4">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-xs text-muted-foreground flex-wrap">
        <span>{year}</span>
        <ChevronRight className="h-3 w-3" />
        <span>{semester}</span>
        <ChevronRight className="h-3 w-3" />
        <span>{subject.name}</span>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground font-medium">{module.name}</span>
      </nav>

      <Card className="p-6 bg-card border">
        <div className="flex items-start justify-between gap-4 flex-wrap mb-4">
          <div className="min-w-0 flex-1">
            <h2 className="text-2xl font-bold text-foreground">
              {subject.name} &mdash; {module.name}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">{module.description}</p>
          </div>
          <Badge
            variant={module.status === "Completed" ? "default" : "secondary"}
            className={
              module.status === "Completed"
                ? "bg-emerald-500 hover:bg-emerald-500 text-white"
                : "bg-amber-500 text-white hover:bg-amber-500"
            }
          >
            {module.status}
          </Badge>
        </div>

        <div className="mb-5">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-muted-foreground font-semibold">Progress</span>
            <span className="font-bold text-foreground">{module.progress}%</span>
          </div>
          <Progress value={module.progress} />
        </div>

        <div className={cn("grid gap-6", isClassActivity ? "grid-cols-[1fr_300px]" : "grid-cols-1")}>
          <div className="space-y-4 min-w-0">
            {renderWorkbookContent()}
          </div>
          {isClassActivity && (
            <div className="border-l border-border/60 pl-6">
              {renderPeerEvaluationPanel()}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
