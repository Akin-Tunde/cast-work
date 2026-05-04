import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { cn, formatUSDC } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Check, ChevronRight, ArrowLeft, Lock, Info,
  Plus, X, Zap, Shield, Clock
} from "lucide-react";
import { CATEGORIES, type BountyCategory } from "@/data/mock-data";

type BudgetType = "fixed" | "hourly" | "milestone";
type ExpLevel = "any" | "junior" | "mid" | "senior";

const STEP_LABELS = ["Describe the Work", "Requirements & Budget", "Escrow & Publish"];

export default function PostBounty() {
  const [step, setStep] = useState(1);
  const [published, setPublished] = useState(false);

  // Step 1
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<BountyCategory | "">("");
  const [channel, setChannel] = useState("/dev");
  const [deliverable, setDeliverable] = useState("");
  const [deliverables, setDeliverables] = useState<string[]>([]);

  // Step 2
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [budget, setBudget] = useState("");
  const [budgetType, setBudgetType] = useState<BudgetType>("fixed");
  const [expLevel, setExpLevel] = useState<ExpLevel>("any");
  const [deadline, setDeadline] = useState("");
  const [milestoneInput, setMilestoneInput] = useState("");
  const [milestones, setMilestones] = useState<string[]>([]);

  // Step 3
  const [agreed, setAgreed] = useState(false);

  const canNextStep1 = title.trim().length > 10 && description.trim().length > 30 && category !== "";
  const canNextStep2 = skills.length > 0 && budget.trim() !== "" && deadline !== "";

  const addSkill = () => {
    const s = skillInput.trim();
    if (s && !skills.includes(s)) setSkills([...skills, s]);
    setSkillInput("");
  };
  const addDeliverable = () => {
    const d = deliverable.trim();
    if (d) setDeliverables([...deliverables, d]);
    setDeliverable("");
  };
  const addMilestone = () => {
    const m = milestoneInput.trim();
    if (m) setMilestones([...milestones, m]);
    setMilestoneInput("");
  };

  const budgetNum = parseFloat(budget.replace(/[^0-9.]/g, "")) || 0;

  if (published) {
    return (
      <div className="mx-auto max-w-screen-md px-4 py-24 text-center">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.3 }}>
          <div className="w-16 h-16 bg-emerald-500/10 border-2 border-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-8 h-8 text-emerald-400" />
          </div>
          <h2 className="text-2xl font-bold mb-3">Bounty Posted</h2>
          <p className="text-muted-foreground mb-2">Your bounty is now live on CastWork and has been cast to <span className="font-mono text-primary">{channel}</span>.</p>
          <p className="text-sm text-muted-foreground mb-8">
            USDC escrow is funded and locked. Applicants can now apply via Farcaster Frame.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link href="/bounties">
              <Button variant="outline" className="gap-1.5">
                <ArrowLeft className="w-4 h-4" /> Browse Bounties
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button className="gap-1.5">
                View Dashboard <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-screen-md px-4 md:px-6 py-8">
      <Link href="/bounties" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back
      </Link>

      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-1">Post a Bounty</h1>
        <p className="text-sm text-muted-foreground">Define the work, fund escrow, and publish to the Farcaster feed.</p>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-0 mb-8">
        {STEP_LABELS.map((label, i) => {
          const n = i + 1;
          const active = step === n;
          const done = step > n;
          return (
            <div key={n} className={cn("flex items-center", n < 3 ? "flex-1" : "")}>
              <div className="flex items-center gap-2">
                <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all",
                  done ? "bg-primary border-primary text-primary-foreground" :
                    active ? "bg-primary/10 border-primary text-primary" :
                      "bg-muted/30 border-border/40 text-muted-foreground")}>
                  {done ? <Check className="w-4 h-4" /> : n}
                </div>
                <span className={cn("text-xs font-medium hidden sm:block", active ? "text-foreground" : "text-muted-foreground")}>{label}</span>
              </div>
              {n < 3 && <div className={cn("flex-1 h-0.5 mx-3", done ? "bg-primary" : "bg-border/40")} />}
            </div>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}
            className="flex flex-col gap-5">
            <div className="bg-card border border-border/40 rounded-2xl p-6 flex flex-col gap-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2">Bounty Title *</label>
                <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={100}
                  placeholder="e.g. Build ERC-4626 Vault with Custom Fee Logic"
                  className="w-full h-11 bg-muted/20 border border-border/40 rounded-xl px-4 text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all" />
                <p className="text-[10px] text-muted-foreground/50 mt-1 text-right">{title.length}/100</p>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2">Category *</label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((c) => (
                    <button key={c} onClick={() => setCategory(c)}
                      className={cn("text-xs px-3 py-1.5 rounded-full border transition-all font-medium",
                        category === c ? "bg-primary/10 border-primary text-primary" : "bg-muted/20 border-border/40 text-muted-foreground hover:border-border/70")}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2">Description *</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={5}
                  placeholder="Describe the work in detail. What are you building? What's the context? Include any technical requirements, existing systems, and constraints."
                  className="w-full bg-muted/20 border border-border/40 rounded-xl px-4 py-3 text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/40 resize-none transition-all" />
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2">Deliverables</label>
                <div className="flex gap-2 mb-2">
                  <input value={deliverable} onChange={(e) => setDeliverable(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") addDeliverable(); }}
                    placeholder="e.g. Audited Solidity contract"
                    className="flex-1 h-9 bg-muted/20 border border-border/40 rounded-lg px-3 text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/40" />
                  <Button size="sm" variant="outline" onClick={addDeliverable} className="text-xs border-border/40"><Plus className="w-3.5 h-3.5" /></Button>
                </div>
                {deliverables.length > 0 && (
                  <div className="flex flex-col gap-1.5">
                    {deliverables.map((d, i) => (
                      <div key={i} className="flex items-center gap-2 bg-muted/20 rounded-lg px-3 py-2">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="text-xs flex-1">{d}</span>
                        <button onClick={() => setDeliverables(deliverables.filter((_, j) => j !== i))} className="text-muted-foreground hover:text-destructive">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2">Farcaster Channel</label>
                <input value={channel} onChange={(e) => setChannel(e.target.value)} placeholder="/dev"
                  className="w-full h-10 bg-muted/20 border border-border/40 rounded-xl px-4 text-sm font-mono placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/40" />
                <p className="text-[10px] text-muted-foreground/60 mt-1">Your bounty will be cast to this channel when published.</p>
              </div>
            </div>

            <Button className="gap-2 shadow-lg shadow-primary/20" disabled={!canNextStep1} onClick={() => setStep(2)}>
              Continue <ChevronRight className="w-4 h-4" />
            </Button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}
            className="flex flex-col gap-5">
            <div className="bg-card border border-border/40 rounded-2xl p-6 flex flex-col gap-5">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2">Required Skills *</label>
                <div className="flex gap-2 mb-2">
                  <input value={skillInput} onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") addSkill(); }}
                    placeholder="e.g. Solidity"
                    className="flex-1 h-9 bg-muted/20 border border-border/40 rounded-lg px-3 text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/40" />
                  <Button size="sm" variant="outline" onClick={addSkill} className="text-xs border-border/40"><Plus className="w-3.5 h-3.5" /></Button>
                </div>
                {skills.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {skills.map((s) => (
                      <span key={s} className="flex items-center gap-1.5 text-xs px-2.5 py-1 bg-primary/8 border border-primary/20 text-primary rounded-full">
                        {s}
                        <button onClick={() => setSkills(skills.filter((x) => x !== s))} className="hover:text-destructive"><X className="w-3 h-3" /></button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2">Budget (USDC) *</label>
                  <input type="number" value={budget} onChange={(e) => setBudget(e.target.value)} min={100} placeholder="5000"
                    className="w-full h-10 bg-muted/20 border border-border/40 rounded-xl px-4 text-sm font-mono placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/40" />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2">Budget Type</label>
                  <div className="flex gap-1 h-10">
                    {(["fixed", "hourly", "milestone"] as BudgetType[]).map((t) => (
                      <button key={t} onClick={() => setBudgetType(t)}
                        className={cn("flex-1 text-[10px] font-medium rounded-lg border transition-all capitalize",
                          budgetType === t ? "bg-primary/10 border-primary text-primary" : "bg-muted/20 border-border/40 text-muted-foreground hover:border-border/70")}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2">Experience Level</label>
                  <div className="flex flex-col gap-1">
                    {(["any", "junior", "mid", "senior"] as ExpLevel[]).map((e) => (
                      <button key={e} onClick={() => setExpLevel(e)}
                        className={cn("text-left text-xs px-3 py-2 rounded-lg border transition-all capitalize",
                          expLevel === e ? "bg-primary/10 border-primary text-primary" : "bg-muted/20 border-border/40 text-muted-foreground hover:border-border/70")}>
                        {e === "any" ? "Any Level" : e.charAt(0).toUpperCase() + e.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2">Deadline *</label>
                  <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} min={new Date().toISOString().split("T")[0]}
                    className="w-full h-10 bg-muted/20 border border-border/40 rounded-xl px-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary/40" />
                </div>
              </div>

              {budgetType === "milestone" && (
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2">Milestones</label>
                  <div className="flex gap-2 mb-2">
                    <input value={milestoneInput} onChange={(e) => setMilestoneInput(e.target.value)}
                      onKeyDown={(e) => { if (e.key === "Enter") addMilestone(); }}
                      placeholder="e.g. Smart contract + tests (2,500 USDC)"
                      className="flex-1 h-9 bg-muted/20 border border-border/40 rounded-lg px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary/40" />
                    <Button size="sm" variant="outline" onClick={addMilestone} className="text-xs border-border/40"><Plus className="w-3.5 h-3.5" /></Button>
                  </div>
                  {milestones.length > 0 && (
                    <div className="flex flex-col gap-1.5">
                      {milestones.map((m, i) => (
                        <div key={i} className="flex items-center gap-2 bg-muted/20 rounded-lg px-3 py-2">
                          <div className="w-5 h-5 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                            <span className="text-[9px] font-bold text-primary">{i + 1}</span>
                          </div>
                          <span className="text-xs flex-1">{m}</span>
                          <button onClick={() => setMilestones(milestones.filter((_, j) => j !== i))} className="text-muted-foreground hover:text-destructive">
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 border-border/40 text-xs" onClick={() => setStep(1)}><ArrowLeft className="w-4 h-4" /> Back</Button>
              <Button className="flex-1 gap-2 shadow-lg shadow-primary/20 text-xs" disabled={!canNextStep2} onClick={() => setStep(3)}>Continue <ChevronRight className="w-4 h-4" /></Button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}
            className="flex flex-col gap-5">
            {/* Summary */}
            <div className="bg-card border border-border/40 rounded-2xl p-6">
              <h3 className="font-bold text-sm mb-4">Bounty Summary</h3>
              <div className="flex flex-col gap-2 text-sm mb-5">
                {[
                  { label: "Title", value: title },
                  { label: "Category", value: category },
                  { label: "Budget", value: budgetNum > 0 ? formatUSDC(budgetNum) : "—" },
                  { label: "Type", value: budgetType },
                  { label: "Experience", value: expLevel },
                  { label: "Deadline", value: deadline },
                  { label: "Channel", value: channel },
                  { label: "Skills", value: skills.join(", ") || "—" },
                ].map((r) => (
                  <div key={r.label} className="flex items-start justify-between gap-4">
                    <span className="text-muted-foreground text-xs w-20 shrink-0">{r.label}</span>
                    <span className="text-xs text-right font-medium">{r.value}</span>
                  </div>
                ))}
              </div>

              {/* Escrow info */}
              <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Lock className="w-4 h-4 text-emerald-400" />
                  <p className="text-sm font-semibold text-emerald-400">USDC Escrow Required</p>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  You'll deposit <span className="font-mono font-semibold text-emerald-400">{budgetNum > 0 ? formatUSDC(budgetNum) : "your budget amount"}</span> into a smart contract escrow. Funds are locked until you confirm delivery. A 1.5% platform fee applies.
                </p>
                {budgetNum > 0 && (
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Escrow amount</span>
                    <span className="font-mono font-semibold text-emerald-400">{formatUSDC(budgetNum)}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-3 mb-5">
                {[
                  { icon: Zap, text: "Bounty will be cast to " + channel + " via Farcaster Frame" },
                  { icon: Shield, text: "Smart contract escrow is auto-funded on publish" },
                  { icon: Clock, text: "Applicants can apply directly from the Farcaster feed" },
                  { icon: Info, text: "You can close the bounty or issue a refund before a freelancer is selected" },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <Icon className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      {item.text}
                    </div>
                  );
                })}
              </div>

              <label className="flex items-start gap-2.5 cursor-pointer">
                <div onClick={() => setAgreed(!agreed)}
                  className={cn("w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all",
                    agreed ? "bg-primary border-primary" : "border-border/60 bg-muted/20")}>
                  {agreed && <Check className="w-3 h-3 text-primary-foreground" />}
                </div>
                <span className="text-xs text-muted-foreground leading-relaxed">
                  I agree to CastWork's <span className="text-primary hover:underline cursor-pointer">Terms of Service</span>, the <span className="text-primary hover:underline cursor-pointer">Escrow Agreement</span>, and understand that funds will be locked until delivery is confirmed.
                </span>
              </label>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 border-border/40 text-xs" onClick={() => setStep(2)}><ArrowLeft className="w-4 h-4" /> Back</Button>
              <Button className="flex-1 gap-2 shadow-lg shadow-primary/20 text-xs" disabled={!agreed} onClick={() => setPublished(true)}>
                <Lock className="w-3.5 h-3.5" /> Fund Escrow & Publish
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
