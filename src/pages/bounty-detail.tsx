import { useState } from "react";
import { useParams, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { BOUNTIES, FREELANCERS, CATEGORY_COLORS, STATUS_CONFIG } from "@/data/mock-data";
import { cn, formatUSDC, timeAgo, reputationLabel } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft, Lock, Users, Clock, Award, CheckCircle2,
  Zap, Shield, ExternalLink, Star, X, Send, ChevronRight,
  Globe, MessageSquare, Wallet, Copy, Check, AlertCircle,
  Bookmark, BookmarkCheck, Share2
} from "lucide-react";
import { useSavedBounties } from "@/hooks/use-saved-bounties";

export default function BountyDetail() {
  const { id } = useParams<{ id: string }>();
  const bounty = BOUNTIES.find((b) => b.id === id);
  const [frameOpen, setFrameOpen] = useState(false);
  const [frameStep, setFrameStep] = useState<1 | 2 | 3>(1);
  const [coverNote, setCoverNote] = useState("");
  const [timeline, setTimeline] = useState("");
  const [applied, setApplied] = useState(false);
  const [copied, setCopied] = useState(false);
  const [disputeOpen, setDisputeOpen] = useState(false);
  const [disputeReason, setDisputeReason] = useState("");
  const [evidence, setEvidence] = useState("");
  const [disputeFiled, setDisputeFiled] = useState(false);
  const { toggle, isSaved } = useSavedBounties();

  if (!bounty) {
    return (
      <div className="mx-auto max-w-screen-xl px-4 py-24 text-center">
        <AlertCircle className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
        <h2 className="text-xl font-bold mb-2">Bounty not found</h2>
        <Link href="/bounties"><Button variant="outline">Back to Bounties</Button></Link>
      </div>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(`https://castwork.app/bounties/${bounty.id}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleApply = () => {
    if (frameStep < 3) {
      setFrameStep((prev) => (prev === 1 ? 2 : 3) as 1 | 2 | 3);
    } else {
      setApplied(true);
      setFrameOpen(false);
    }
  };

  const suggestedFreelancers = FREELANCERS.filter((f) =>
    f.skills.some((s) => bounty.skills.includes(s))
  ).slice(0, 3);
  const similarBounties = BOUNTIES.filter((b) => b.id !== bounty.id && b.category === bounty.category).slice(0, 3);

  return (
    <div className="mx-auto max-w-screen-xl px-4 md:px-6 py-8">
      {/* Back */}
      <Link href="/bounties" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Bounties
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main */}
        <div className="lg:col-span-2 flex flex-col gap-5">
          {/* Header card */}
          <div className="bg-card border border-border/40 rounded-2xl p-6">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border", CATEGORY_COLORS[bounty.category])}>{bounty.category}</span>
              <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border", STATUS_CONFIG[bounty.status].color)}>{STATUS_CONFIG[bounty.status].label}</span>
              {bounty.frameUrl && (
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border text-violet-400 bg-violet-500/10 border-violet-500/20 flex items-center gap-1">
                  <Zap className="w-2.5 h-2.5" /> Frame Apply
                </span>
              )}
              <span className="ml-auto text-xs text-muted-foreground">{timeAgo(bounty.postedAt)}</span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold leading-tight mb-3">{bounty.title}</h1>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5">{bounty.description}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Budget", value: formatUSDC(bounty.budget), sub: bounty.budgetType, icon: Wallet },
                { label: "Applicants", value: bounty.applicantCount.toString(), sub: "applied", icon: Users },
                { label: "Deadline", value: bounty.deadline, sub: "due date", icon: Clock },
                { label: "Experience", value: bounty.experienceLevel === "any" ? "Any level" : bounty.experienceLevel.charAt(0).toUpperCase() + bounty.experienceLevel.slice(1), sub: "required", icon: Award },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="bg-muted/20 border border-border/30 rounded-xl p-3">
                    <Icon className="w-3.5 h-3.5 text-muted-foreground mb-2" />
                    <p className="font-mono font-bold text-sm">{s.value}</p>
                    <p className="text-[10px] text-muted-foreground capitalize">{s.sub}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Description */}
          <div className="bg-card border border-border/40 rounded-2xl p-6">
            <h2 className="font-bold text-base mb-4">Full Brief</h2>
            <div className="prose prose-sm prose-invert max-w-none text-muted-foreground leading-relaxed whitespace-pre-line text-sm">
              {bounty.longDescription}
            </div>
          </div>

          {/* Deliverables */}
          <div className="bg-card border border-border/40 rounded-2xl p-6">
            <h2 className="font-bold text-base mb-4">Deliverables</h2>
            <div className="flex flex-col gap-2">
              {bounty.deliverables.map((d, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-sm">{d}</span>
                </div>
              ))}
            </div>
            {bounty.milestones && (
              <div className="mt-5">
                <h3 className="font-semibold text-sm mb-3">Milestones</h3>
                <div className="flex flex-col gap-2">
                  {bounty.milestones.map((m, i) => (
                    <div key={i} className="flex items-center gap-3 bg-muted/20 border border-border/30 rounded-lg px-3 py-2.5">
                      <div className="w-5 h-5 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                        <span className="text-[9px] font-bold text-primary">{i + 1}</span>
                      </div>
                      <span className="text-xs">{m}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Skills */}
          <div className="bg-card border border-border/40 rounded-2xl p-6">
            <h2 className="font-bold text-base mb-4">Required Skills</h2>
            <div className="flex flex-wrap gap-2">
              {bounty.skills.map((s) => (
                <span key={s} className="text-xs px-3 py-1.5 bg-muted/40 border border-border/40 rounded-full font-medium">{s}</span>
              ))}
            </div>
          </div>

          {/* Suggested Freelancers */}
          {suggestedFreelancers.length > 0 && (
            <div className="bg-card border border-border/40 rounded-2xl p-6">
              <h2 className="font-bold text-base mb-4">Suggested Talent</h2>
              <p className="text-xs text-muted-foreground mb-4">Verified contributors matching the required skills</p>
              <div className="flex flex-col gap-3">
                {suggestedFreelancers.map((f) => (
                  <Link key={f.fid} href={`/profile/${f.fid}`}>
                    <div className="flex items-center gap-3 p-3 bg-muted/20 border border-border/30 rounded-xl hover:border-primary/30 hover:bg-muted/30 transition-all cursor-pointer">
                      <div className="relative">
                        <img src={f.avatar} alt={f.displayName} className="w-9 h-9 rounded-lg border border-border/40" />
                        {f.isVerified && (
                          <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-primary rounded-full flex items-center justify-center border border-card">
                            <CheckCircle2 className="w-2.5 h-2.5 text-primary-foreground" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm">{f.displayName}</p>
                        <p className="text-xs text-muted-foreground">@{f.username}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-sm font-bold text-primary">{f.reputationScore}</p>
                        <p className="text-[10px] text-muted-foreground">{reputationLabel(f.reputationScore)}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground/40" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {similarBounties.length > 0 && (
            <div className="bg-card border border-border/40 rounded-2xl p-6">
              <h2 className="font-bold text-base mb-4">Similar Bounties</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {similarBounties.map((item) => (
                  <Link key={item.id} href={`/bounties/${item.id}`}>
                    <div className="h-full rounded-xl border border-border/30 bg-muted/20 p-4 hover:border-primary/30 hover:bg-muted/30 transition-all cursor-pointer">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border", CATEGORY_COLORS[item.category])}>{item.category}</span>
                        <span className="text-[10px] text-emerald-400 font-semibold">{STATUS_CONFIG[item.status].label}</span>
                      </div>
                      <p className="text-sm font-semibold leading-snug mb-2 line-clamp-2">{item.title}</p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{formatUSDC(item.budget)}</span>
                        <span>{item.applicantCount} applicants</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-4">
          {/* Apply / status CTA */}
          <div className="bg-card border border-border/40 rounded-2xl p-5 sticky top-24">
            {applied ? (
              <div className="text-center py-4">
                <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                </div>
                <p className="font-bold text-sm mb-1">Application Submitted</p>
                <p className="text-xs text-muted-foreground">Your application has been sent via Farcaster Frame. The employer will review it shortly.</p>
              </div>
            ) : (
              <>
                <div className="text-center mb-4">
                  <p className="font-mono text-2xl font-bold text-primary mb-0.5">{formatUSDC(bounty.budget)}</p>
                  <p className="text-xs text-muted-foreground capitalize">{bounty.budgetType} · USDC Escrow</p>
                </div>

                <div className="flex items-center gap-2 bg-emerald-500/8 border border-emerald-500/20 rounded-lg px-3 py-2.5 mb-4">
                  <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-emerald-400">Funds Escrowed</p>
                    <p className="text-[10px] text-emerald-400/70">Protected by smart contract</p>
                  </div>
                </div>

                {bounty.status === "open" ? (
                  <Button className="w-full gap-2 mb-3 shadow-lg shadow-primary/20" onClick={() => setFrameOpen(true)}>
                    <Zap className="w-4 h-4" /> Apply via Frame
                  </Button>
                ) : (
                  <Button className="w-full gap-2 mb-3" disabled variant="outline">
                    {bounty.status === "in_progress" ? "Bounty In Progress" : STATUS_CONFIG[bounty.status].label}
                  </Button>
                )}

                <div className="flex gap-2">
                  <button onClick={handleCopy}
                    className="flex-1 flex items-center justify-center gap-1.5 h-9 text-xs text-muted-foreground border border-border/40 rounded-lg hover:bg-muted/30 transition-all">
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? "Copied!" : "Copy Link"}
                  </button>
                  <button
                    onClick={() => toggle(bounty.id)}
                    className={cn("flex items-center justify-center gap-1.5 h-9 px-3 text-xs border rounded-lg transition-all",
                      isSaved(bounty.id)
                        ? "text-amber-400 border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/15"
                        : "text-muted-foreground border-border/40 hover:bg-muted/30 hover:text-amber-400")}>
                    {isSaved(bounty.id) ? <BookmarkCheck className="w-3.5 h-3.5 fill-amber-400" /> : <Bookmark className="w-3.5 h-3.5" />}
                    {isSaved(bounty.id) ? "Saved" : "Save"}
                  </button>
                  <a
                    href={`https://warpcast.com/~/compose?text=${encodeURIComponent(`Check out this bounty on CastWork: ${bounty.title} — ${formatUSDC(bounty.budget)} USDC\nhttps://castwork.app/bounties/${bounty.id}`)}`}
                    target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-center h-9 w-9 text-xs text-muted-foreground border border-border/40 rounded-lg hover:bg-muted/30 hover:text-violet-400 transition-all shrink-0">
                    <Share2 className="w-3.5 h-3.5" />
                  </a>
                </div>
              </>
            )}

            <div className="border-t border-border/40 mt-4 pt-4 flex flex-col gap-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground flex items-center gap-1.5"><Globe className="w-3.5 h-3.5" />Remote</span>
                <span className="font-medium">{bounty.isRemote ? "Yes" : "No"}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground flex items-center gap-1.5"><MessageSquare className="w-3.5 h-3.5" />Channel</span>
                <span className="font-medium font-mono">{bounty.channel}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground flex items-center gap-1.5"><Users className="w-3.5 h-3.5" />Applicants</span>
                <span className="font-mono font-medium">{bounty.applicantCount}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground flex items-center gap-1.5"><ExternalLink className="w-3.5 h-3.5" />Views</span>
                <span className="font-mono font-medium">{bounty.viewCount}</span>
              </div>
            </div>
          </div>

          {/* Employer */}
          <div className="bg-card border border-border/40 rounded-2xl p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Posted by</p>
            <Link href={`/profile/${bounty.employer.fid}`}>
              <div className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
                <img src={bounty.employer.avatar} alt={bounty.employer.displayName} className="w-10 h-10 rounded-xl border border-border/40" />
                <div>
                  <p className="font-semibold text-sm">{bounty.employer.displayName}</p>
                  <p className="text-xs text-muted-foreground">@{bounty.employer.username}</p>
                  <p className="text-[10px] font-mono text-muted-foreground/60 mt-0.5">FID:{bounty.employer.fid}</p>
                </div>
              </div>
            </Link>
            {bounty.employer.isVerified && (
              <div className="flex items-center gap-1.5 mt-3 text-xs text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" /> Verified Employer
              </div>
            )}
          </div>

          {/* Escrow info */}
          <div className="bg-card border border-border/40 rounded-2xl p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Escrow Contract</p>
            <div className="flex flex-col gap-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Amount</span>
                <span className="font-mono font-semibold text-emerald-400">{formatUSDC(bounty.escrow.amount)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Status</span>
                <span className={cn("font-semibold capitalize", bounty.escrow.status === "locked" ? "text-emerald-400" : bounty.escrow.status === "released" ? "text-blue-400" : "text-red-400")}>
                  {bounty.escrow.status}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Contract</span>
                <span className="font-mono text-[10px] text-muted-foreground truncate max-w-[120px]">{bounty.escrow.contractAddress}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Tx Hash</span>
                <span className="font-mono text-[10px] text-primary/70 hover:text-primary cursor-pointer flex items-center gap-1">
                  {bounty.escrow.txHash.slice(0, 12)}... <ExternalLink className="w-2.5 h-2.5" />
                </span>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-border/30 flex items-start gap-2">
              <Shield className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
              <p className="text-[10px] text-muted-foreground leading-relaxed">
                Funds are locked in an audited smart contract until both parties confirm delivery. Disputes are resolved via a 3-of-5 arbitration panel.
              </p>
            </div>

            {!disputeFiled ? (
              <Button variant="outline" size="sm" className="w-full mt-4 text-xs border-border/40" onClick={() => setDisputeOpen(true)}>
                Open Dispute
              </Button>
            ) : (
              <div className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/8 p-3">
                <p className="text-xs font-semibold text-amber-400 mb-1">Dispute filed</p>
                <p className="text-[10px] text-amber-400/70">Escrow is frozen until arbitration completes.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Frame Apply Modal ── */}
      <AnimatePresence>
        {frameOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={(e) => { if (e.target === e.currentTarget) setFrameOpen(false); }}>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-card border border-border/50 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">

              {/* Frame header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-border/40 bg-muted/10">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-primary/10 border border-primary/20 rounded-lg flex items-center justify-center">
                    <Zap className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-bold">Apply via Farcaster Frame</p>
                    <p className="text-[10px] text-muted-foreground">castwork.app · {bounty.channel}</p>
                  </div>
                </div>
                <button onClick={() => setFrameOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Progress */}
              <div className="flex items-center gap-0 px-5 py-3 bg-muted/10 border-b border-border/30">
                {[1, 2, 3].map((step) => (
                  <div key={step} className="flex items-center flex-1 last:flex-none">
                    <div className={cn("w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 border",
                      frameStep >= step ? "bg-primary border-primary text-primary-foreground" : "bg-muted/30 border-border/40 text-muted-foreground")}>
                      {frameStep > step ? <Check className="w-3 h-3" /> : step}
                    </div>
                    {step < 3 && <div className={cn("flex-1 h-0.5 mx-1", frameStep > step ? "bg-primary" : "bg-border/40")} />}
                  </div>
                ))}
              </div>

              <div className="p-5">
                {frameStep === 1 && (
                  <div>
                    <p className="font-semibold text-sm mb-1">Your Cover Note</p>
                    <p className="text-xs text-muted-foreground mb-3">Briefly explain why you're the right person for this bounty. This will be cast to {bounty.channel}.</p>
                    <textarea value={coverNote} onChange={(e) => setCoverNote(e.target.value)}
                      placeholder={`I'm interested in "${bounty.title}" because...`}
                      className="w-full h-28 bg-muted/20 border border-border/40 rounded-xl p-3 text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/40 resize-none" />
                    <p className="text-[10px] text-muted-foreground/60 mt-1 text-right">{coverNote.length}/280</p>
                  </div>
                )}
                {frameStep === 2 && (
                  <div>
                    <p className="font-semibold text-sm mb-1">Proposed Timeline</p>
                    <p className="text-xs text-muted-foreground mb-3">How long will it take? Any milestone split?</p>
                    <input type="text" value={timeline} onChange={(e) => setTimeline(e.target.value)}
                      placeholder="e.g. 2 weeks, 3 milestones"
                      className="w-full h-10 bg-muted/20 border border-border/40 rounded-xl px-3 text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/40 mb-3" />
                    <div className="bg-muted/20 border border-border/30 rounded-xl p-3">
                      <p className="text-xs font-semibold mb-2">Your profile attestations will be attached:</p>
                      <div className="flex flex-col gap-1.5">
                        {FREELANCERS[0].attestations.slice(0, 2).map((att) => (
                          <div key={att.id} className="flex items-center gap-2 text-xs">
                            <span className="w-4 h-4 flex items-center justify-center">{att.protocolLogo}</span>
                            <span>{att.protocol} · {att.role}</span>
                            <Star className="w-3 h-3 text-amber-400 ml-auto" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                {frameStep === 3 && (
                  <div>
                    <p className="font-semibold text-sm mb-3">Confirm Application</p>
                    <div className="flex flex-col gap-2 bg-muted/20 border border-border/30 rounded-xl p-4 mb-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Bounty</span>
                        <span className="font-medium truncate max-w-[180px]">{bounty.title.slice(0, 30)}...</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Budget</span>
                        <span className="font-mono font-semibold text-primary">{formatUSDC(bounty.budget)}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Timeline</span>
                        <span className="font-medium">{timeline || "Not specified"}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Will cast to</span>
                        <span className="font-mono text-muted-foreground">{bounty.channel}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 text-[10px] text-muted-foreground">
                      <Shield className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      Your application will be signed with your Farcaster key and cast publicly to {bounty.channel}.
                    </div>
                  </div>
                )}
              </div>

              <div className="px-5 pb-5 flex gap-2">
                {frameStep > 1 && (
                  <Button variant="outline" size="sm" className="flex-1 border-border/40 text-xs" onClick={() => setFrameStep((prev) => (prev - 1) as 1 | 2 | 3)}>
                    Back
                  </Button>
                )}
                <Button size="sm" className="flex-1 gap-1.5 text-xs shadow-md shadow-primary/20" onClick={handleApply}
                  disabled={frameStep === 1 && coverNote.trim().length === 0}>
                  {frameStep < 3 ? "Next" : <><Send className="w-3.5 h-3.5" /> Submit Application</>}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {disputeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={(e) => { if (e.target === e.currentTarget) setDisputeOpen(false); }}>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-card border border-border/50 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-border/40 bg-muted/10">
                <div>
                  <p className="font-bold text-sm">Open Dispute</p>
                  <p className="text-[10px] text-muted-foreground">Freeze escrow and request arbitration</p>
                </div>
                <button onClick={() => setDisputeOpen(false)} className="text-muted-foreground hover:text-foreground">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-5 flex flex-col gap-3">
                <div>
                  <p className="text-xs font-semibold mb-2">Reason</p>
                  <textarea value={disputeReason} onChange={(e) => setDisputeReason(e.target.value)}
                    className="w-full h-24 bg-muted/20 border border-border/40 rounded-xl p-3 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-primary/40"
                    placeholder="Describe what went wrong and what you need resolved…" />
                </div>
                <div>
                  <p className="text-xs font-semibold mb-2">Evidence</p>
                  <input value={evidence} onChange={(e) => setEvidence(e.target.value)}
                    className="w-full h-10 bg-muted/20 border border-border/40 rounded-xl px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary/40"
                    placeholder="Link to cast, frame, Figma, or tx hash" />
                </div>
                <div className="bg-muted/20 border border-border/30 rounded-xl p-3">
                  <p className="text-[10px] text-muted-foreground mb-1">Arbitration panel</p>
                  <p className="text-xs">@auditops · @frontierdao · @basebuilder</p>
                </div>
                <Button className="w-full gap-2" onClick={() => { setDisputeFiled(true); setDisputeOpen(false); }}>
                  <Shield className="w-4 h-4" /> File Dispute
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
