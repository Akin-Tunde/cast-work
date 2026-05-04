import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  BOUNTIES, FREELANCERS, ACTIVITY_FEED, PLATFORM_STATS,
  CATEGORY_COLORS, STATUS_CONFIG
} from "@/data/mock-data";
import { cn, formatUSDC, timeAgo, reputationLabel } from "@/lib/utils";
import {
  Briefcase, ArrowRight, Shield, Zap, Lock, CheckCircle2,
  Star, Users, TrendingUp, MessageSquare, ChevronRight,
  Award, Clock, Cpu, ExternalLink
} from "lucide-react";

const FEATURED = BOUNTIES.filter(b => b.status === "open").slice(0, 4);

const ACTIVITY_ICONS: Record<string, React.ElementType> = {
  bounty_posted: Briefcase,
  application_submitted: MessageSquare,
  work_started: Zap,
  escrow_funded: Lock,
  work_delivered: CheckCircle2,
  escrow_released: Award,
  attestation_issued: Star,
  dispute_opened: Shield,
};

const ACTIVITY_LABELS: Record<string, string> = {
  bounty_posted: "posted a bounty",
  application_submitted: "applied to",
  work_started: "started work on",
  escrow_funded: "funded escrow for",
  work_delivered: "delivered work on",
  escrow_released: "received payment for",
  attestation_issued: "got an attestation from",
  dispute_opened: "opened a dispute on",
};

export default function Home() {
  return (
    <div className="w-full">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(ellipse 70% 50% at 50% -10%, hsl(262 75% 65% / 0.15), transparent), linear-gradient(hsl(255 14% 16% / 0.35) 1px, transparent 1px), linear-gradient(90deg, hsl(255 14% 16% / 0.35) 1px, transparent 1px)",
            backgroundSize: "auto, 64px 64px, 64px 64px"
          }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[radial-gradient(circle,hsl(262_75%_65%/0.07),transparent_65%)]" />

        <div className="relative z-10 mx-auto max-w-screen-xl px-4 md:px-6 pt-20 pb-16 md:pt-28 md:pb-24">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1 text-center lg:text-left">
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                <div className="inline-flex items-center gap-2 mb-6 text-xs font-semibold text-primary bg-primary/8 border border-primary/20 rounded-full px-4 py-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                  Farcaster-Native · Verified Work · USDC Escrow
                </div>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="text-4xl md:text-6xl lg:text-[3.8rem] font-bold tracking-tight mb-5 leading-[1.05]"
              >
                Hire verified crypto
                <br />
                <span className="text-primary">talent from the feed</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="text-base text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
              >
                Post bounties, get verified attestations for your work history, and get paid in USDC via smart contract escrow — all native to Farcaster.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.24 }}
                className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
              >
                <Link href="/bounties">
                  <Button size="lg" className="h-12 px-8 font-semibold text-base gap-2 shadow-lg shadow-primary/25">
                    <Briefcase className="w-4 h-4" /> Browse Bounties
                  </Button>
                </Link>
                <Link href="/post-bounty">
                  <Button size="lg" variant="outline" className="h-12 px-8 font-semibold text-base gap-2 border-border/50 bg-transparent hover:bg-muted/30">
                    Post a Bounty <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap items-center gap-3 mt-8 justify-center lg:justify-start"
              >
                {[
                  { icon: Shield, text: "USDC Escrow" },
                  { icon: CheckCircle2, text: "FID Attestations" },
                  { icon: Zap, text: "Frame Apply" },
                  { icon: Lock, text: "On-chain Reputation" },
                ].map((f) => {
                  const Icon = f.icon;
                  return (
                    <div key={f.text} className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/20 border border-border/40 rounded-full px-3 py-1.5">
                      <Icon className="w-3 h-3 text-primary" />{f.text}
                    </div>
                  );
                })}
              </motion.div>
            </div>

            {/* Live activity feed preview */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-full lg:w-80 shrink-0"
            >
              <div className="bg-card border border-border/50 rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-border/40 bg-muted/10">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <span className="text-xs font-semibold">Live Activity</span>
                  <span className="text-[10px] text-muted-foreground ml-auto">castwork feed</span>
                </div>
                <div className="divide-y divide-border/30">
                  {ACTIVITY_FEED.slice(0, 5).map((event, i) => {
                    const Icon = ACTIVITY_ICONS[event.type] ?? Briefcase;
                    return (
                      <motion.div key={event.id}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.07, duration: 0.3 }}
                        className="flex items-start gap-3 px-4 py-3 hover:bg-muted/10 transition-colors">
                        <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                          <Icon className="w-3.5 h-3.5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs leading-relaxed">
                            <span className="font-semibold">@{event.actor.username}</span>
                            {" "}<span className="text-muted-foreground">{ACTIVITY_LABELS[event.type]}</span>
                            {" "}<span className="font-medium truncate">{event.target}</span>
                          </p>
                          {event.amount && (
                            <span className="text-[10px] font-mono text-emerald-400 font-semibold">{event.amount}</span>
                          )}
                          <p className="text-[10px] text-muted-foreground/60 mt-0.5">{timeAgo(event.timestamp)}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
                <div className="px-4 py-3 border-t border-border/40">
                  <Link href="/bounties" className="text-xs text-primary hover:underline flex items-center gap-1">
                    View all activity <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative z-10 border-t border-border/40 bg-card/20">
          <div className="mx-auto max-w-screen-xl px-4 md:px-6 py-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
              {[
                { label: "Active Bounties", value: PLATFORM_STATS.activeBounties.toString() },
                { label: "Escrowed", value: `$${(PLATFORM_STATS.totalEscrowedUSDC / 1000).toFixed(0)}K` },
                { label: "Freelancers", value: PLATFORM_STATS.totalFreelancers.toLocaleString() },
                { label: "Attestations", value: PLATFORM_STATS.totalAttestation.toLocaleString() },
                { label: "Total Volume", value: `$${(PLATFORM_STATS.totalVolumeUSDC / 1000000).toFixed(1)}M` },
                { label: "Avg Bounty", value: `$${PLATFORM_STATS.avgBountySize.toLocaleString()}` },
                { label: "Completion", value: `${PLATFORM_STATS.completionRate}%` },
                { label: "Total Bounties", value: PLATFORM_STATS.totalBounties.toString() },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <p className="font-mono font-bold text-lg text-primary">{s.value}</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Bounties ── */}
      <section className="py-16 border-b border-border/40">
        <div className="mx-auto max-w-screen-xl px-4 md:px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Open Bounties</h2>
              <p className="text-sm text-muted-foreground mt-1">High-value work opportunities — apply via Frame</p>
            </div>
            <Link href="/bounties">
              <Button variant="ghost" size="sm" className="gap-1.5 text-xs text-muted-foreground">
                All bounties <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FEATURED.map((b, i) => (
              <motion.div key={b.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.3 }}>
                <Link href={`/bounties/${b.id}`}>
                  <div className="group bg-card border border-border/40 rounded-xl p-5 hover:border-primary/30 hover:shadow-xl hover:shadow-black/20 transition-all cursor-pointer h-full flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0", CATEGORY_COLORS[b.category])}>
                        {b.category}
                      </span>
                      <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0", STATUS_CONFIG[b.status].color)}>
                        {STATUS_CONFIG[b.status].label}
                      </span>
                    </div>
                    <h3 className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2">{b.title}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{b.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {b.skills.slice(0, 3).map((s) => (
                        <span key={s} className="text-[10px] px-2 py-0.5 bg-muted/30 border border-border/30 rounded-full text-muted-foreground">{s}</span>
                      ))}
                      {b.skills.length > 3 && <span className="text-[10px] text-muted-foreground/60">+{b.skills.length - 3}</span>}
                    </div>
                    <div className="flex items-center justify-between mt-auto pt-3 border-t border-border/30">
                      <div>
                        <p className="font-mono text-base font-bold text-primary">{formatUSDC(b.budget)}</p>
                        <p className="text-[10px] text-muted-foreground capitalize">{b.budgetType}</p>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Users className="w-3 h-3" />{b.applicantCount}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{b.deadline}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Top Freelancers ── */}
      <section className="py-16 border-b border-border/40">
        <div className="mx-auto max-w-screen-xl px-4 md:px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Top Verified Contributors</h2>
              <p className="text-sm text-muted-foreground mt-1">Ranked by on-chain attestations and reputation</p>
            </div>
            <Link href="/leaderboard">
              <Button variant="ghost" size="sm" className="gap-1.5 text-xs text-muted-foreground">
                Full leaderboard <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FREELANCERS.slice(0, 3).map((f, i) => (
              <motion.div key={f.fid}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.3 }}>
                <Link href={`/profile/${f.fid}`}>
                  <div className="group bg-card border border-border/40 rounded-xl p-5 hover:border-primary/30 hover:shadow-xl hover:shadow-black/20 transition-all cursor-pointer">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="relative">
                        <img src={f.avatar} alt={f.displayName} className="w-11 h-11 rounded-xl border border-border/40" />
                        {f.isVerified && (
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center border-2 border-card">
                            <CheckCircle2 className="w-3 h-3 text-primary-foreground" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm group-hover:text-primary transition-colors truncate">{f.displayName}</p>
                        <p className="text-xs text-muted-foreground">@{f.username}</p>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded",
                            f.reputationScore >= 90 ? "text-primary bg-primary/10" : "text-muted-foreground bg-muted/40")}>
                            {reputationLabel(f.reputationScore)}
                          </span>
                          <span className="font-mono text-[10px] text-muted-foreground">FID:{f.fid}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-lg font-bold text-primary">{f.reputationScore}</p>
                        <p className="text-[10px] text-muted-foreground">score</p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-3 leading-relaxed">{f.bio}</p>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {f.skills.slice(0, 3).map((s) => (
                        <span key={s} className="text-[10px] px-2 py-0.5 bg-muted/30 border border-border/30 rounded-full text-muted-foreground">{s}</span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-border/30 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Award className="w-3 h-3 text-amber-400" />{f.attestations.length} attestations</span>
                      <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-400" />{f.completedBounties} completed</span>
                      {f.hourlyRate && <span className="font-semibold text-foreground">{f.hourlyRate}/hr</span>}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-16 border-b border-border/40">
        <div className="mx-auto max-w-screen-xl px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold mb-3">How CastWork Works</h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-sm">
              The missing hiring layer for crypto — pseudonymous, verifiable, and paid instantly on delivery.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: "For Employers",
                steps: [
                  { n: 1, title: "Post a Bounty", desc: "Describe the work, required skills, and budget. Your post appears in relevant Farcaster channels." },
                  { n: 2, title: "Fund Escrow", desc: "Deposit USDC into a smart contract escrow. Funds are locked until delivery — no rugging possible." },
                  { n: 3, title: "Review Applications", desc: "Browse applicants' FID profiles, on-chain work history, and attestations from past protocols." },
                  { n: 4, title: "Release Payment", desc: "Confirm delivery and release escrowed USDC. An attestation is automatically issued to the worker's FID." },
                ],
                cta: "Post a Bounty", href: "/post-bounty",
              },
              {
                title: "For Freelancers",
                steps: [
                  { n: 1, title: "Build Your Profile", desc: "Connect your Farcaster account. Your FID becomes your verified identity — pseudonymous or named." },
                  { n: 2, title: "Apply via Frame", desc: "Browse bounties and apply directly from the Farcaster feed using Frame actions — no context switching." },
                  { n: 3, title: "Deliver Work", desc: "Complete the agreed deliverables and submit via the platform. Milestone tracking and messaging included." },
                  { n: 4, title: "Get Attested", desc: "Once payment is released, an on-chain attestation is tied to your FID — permanent, portable proof of work." },
                ],
                cta: "Browse Bounties", href: "/bounties",
              },
            ].map((side) => (
              <div key={side.title} className="bg-card border border-border/40 rounded-2xl p-6">
                <h3 className="font-bold text-base mb-5">{side.title}</h3>
                <div className="flex flex-col gap-4 mb-6">
                  {side.steps.map((step) => (
                    <div key={step.n} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-[10px] font-bold text-primary">{step.n}</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{step.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link href={side.href}>
                  <Button size="sm" className="gap-1.5 text-xs w-full">
                    {side.cta} <ChevronRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why CastWork ── */}
      <section className="py-16">
        <div className="mx-auto max-w-screen-xl px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold mb-3">Why CastWork, not Discord?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: CheckCircle2, title: "Verifiable Work History", desc: "Attestations are tied to your FID on-chain. Employers can verify every past engagement — no more lying CVs.", color: "text-primary" },
              { icon: Lock, title: "Smart Contract Escrow", desc: "USDC locked in audited contracts. Payment is guaranteed on delivery. No chargebacks, no late payments, no rugs.", color: "text-violet-400" },
              { icon: Zap, title: "Frame-Native Apply", desc: "Apply to bounties directly from the Farcaster feed with a single frame action. Zero context switching.", color: "text-amber-400" },
              { icon: Users, title: "Pseudonymous Pro Network", desc: "Work with your FID, ENS, or real name. Reputation travels with your crypto identity across every protocol.", color: "text-emerald-400" },
              { icon: TrendingUp, title: "Reputation Compound", desc: "Every completed bounty and attestation raises your score. High-reputation freelancers get premium visibility.", color: "text-cyan-400" },
              { icon: MessageSquare, title: "Discovery in the Feed", desc: "Bounties posted to relevant Farcaster channels. Employers find talent organically, not via expensive ads.", color: "text-pink-400" },
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div key={f.title}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}>
                  <div className="bg-card border border-border/40 rounded-xl p-5 hover:border-border/70 transition-all">
                    <Icon className={cn("w-5 h-5 mb-3", f.color)} />
                    <h3 className="font-semibold text-sm mb-1.5">{f.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
