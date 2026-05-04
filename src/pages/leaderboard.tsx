import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { FREELANCERS } from "@/data/mock-data";
import { cn, formatUSDC, reputationLabel } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Trophy, Award, CheckCircle2, Star, TrendingUp,
  ChevronRight, Briefcase, ArrowUpRight
} from "lucide-react";

type SortBy = "reputation" | "attestations" | "completed" | "earned";

const SORT_OPTIONS: { value: SortBy; label: string }[] = [
  { value: "reputation", label: "Reputation Score" },
  { value: "attestations", label: "Attestations" },
  { value: "completed", label: "Bounties Completed" },
  { value: "earned", label: "Total Earned" },
];

const TROPHY_COLORS = ["text-amber-400", "text-slate-300", "text-amber-600"];

export default function Leaderboard() {
  const [sortBy, setSortBy] = useState<SortBy>("reputation");

  const sorted = [...FREELANCERS].sort((a, b) => {
    if (sortBy === "reputation") return b.reputationScore - a.reputationScore;
    if (sortBy === "attestations") return b.attestations.length - a.attestations.length;
    if (sortBy === "completed") return b.completedBounties - a.completedBounties;
    const aEarned = parseFloat(a.totalEarned.replace(/[^0-9.]/g, ""));
    const bEarned = parseFloat(b.totalEarned.replace(/[^0-9.]/g, ""));
    return bEarned - aEarned;
  });

  return (
    <div className="mx-auto max-w-screen-xl px-4 md:px-6 py-8">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center">
            <Trophy className="w-5 h-5 text-amber-400" />
          </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-3">Contributor Leaderboard</h1>
        <p className="text-muted-foreground max-w-lg mx-auto text-sm">
          The most trusted, verified, and highest-earning freelancers on CastWork — ranked by on-chain reputation.
        </p>
      </div>

      {/* Sort tabs */}
      <div className="flex items-center justify-center gap-2 mb-8 flex-wrap">
        {SORT_OPTIONS.map((s) => (
          <button key={s.value} onClick={() => setSortBy(s.value)}
            className={cn(
              "text-xs px-4 py-2 rounded-full border font-medium transition-all",
              sortBy === s.value
                ? "bg-primary/10 border-primary text-primary"
                : "bg-muted/20 border-border/40 text-muted-foreground hover:border-border/70 hover:text-foreground"
            )}>
            {s.label}
          </button>
        ))}
      </div>

      {/* Top 3 Podium */}
      <div className="flex items-end justify-center gap-3 md:gap-6 mb-10">
        {[sorted[1], sorted[0], sorted[2]].map((f, i) => {
          if (!f) return <div key={i} className="w-32" />;
          const rank = i === 0 ? 2 : i === 1 ? 1 : 3;
          const heights = ["h-28", "h-36", "h-20"];
          const podiumColors = [
            "from-slate-500/20 to-slate-600/10 border-slate-500/30",
            "from-amber-500/20 to-amber-600/10 border-amber-500/30",
            "from-amber-700/20 to-amber-800/10 border-amber-700/30",
          ];
          return (
            <motion.div key={f.fid}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i === 1 ? 0 : i === 0 ? 0.1 : 0.2, duration: 0.35 }}
              className="flex flex-col items-center gap-2">
              <Link href={`/profile/${f.fid}`}>
                <div className="flex flex-col items-center gap-2 cursor-pointer group">
                  <div className="relative">
                    <img src={f.avatar} alt={f.displayName}
                      className={cn("rounded-xl border-2 transition-all group-hover:scale-105",
                        rank === 1 ? "w-16 h-16 border-amber-400/60 shadow-lg shadow-amber-400/20" :
                          rank === 2 ? "w-12 h-12 border-slate-400/40" : "w-11 h-11 border-amber-700/40")} />
                    {f.isVerified && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center border-2 border-background">
                        <CheckCircle2 className="w-3 h-3 text-primary-foreground" />
                      </div>
                    )}
                    {rank <= 3 && (
                      <div className={cn("absolute -top-2 -left-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black border-2 border-background",
                        rank === 1 ? "bg-amber-400 text-amber-900" : rank === 2 ? "bg-slate-400 text-slate-900" : "bg-amber-700 text-amber-100")}>
                        {rank}
                      </div>
                    )}
                  </div>
                  <p className={cn("font-bold text-center", rank === 1 ? "text-sm" : "text-xs")}>{f.displayName}</p>
                  <p className={cn("font-mono font-black text-primary", rank === 1 ? "text-2xl" : "text-lg")}>{f.reputationScore}</p>
                </div>
              </Link>
              <div className={cn(
                "w-28 md:w-36 rounded-t-xl border-t border-x bg-gradient-to-b flex items-center justify-center",
                heights[i], podiumColors[i]
              )}>
                <Trophy className={cn("w-5 h-5", TROPHY_COLORS[rank - 1])} />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Full table */}
      <div className="bg-card border border-border/40 rounded-2xl overflow-hidden">
        <div className="grid grid-cols-12 gap-3 px-5 py-3 border-b border-border/40 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          <div className="col-span-1">#</div>
          <div className="col-span-4">Contributor</div>
          <div className="col-span-2 text-right">Score</div>
          <div className="col-span-1 text-center hidden sm:block">Attest.</div>
          <div className="col-span-2 text-center hidden md:block">Completed</div>
          <div className="col-span-2 text-right">Earned</div>
        </div>

        {sorted.map((f, i) => (
          <motion.div key={f.fid}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04, duration: 0.2 }}>
            <Link href={`/profile/${f.fid}`}>
              <div className="grid grid-cols-12 gap-3 px-5 py-4 border-b border-border/30 last:border-0 hover:bg-muted/10 transition-all cursor-pointer items-center group">
                {/* Rank */}
                <div className="col-span-1">
                  {i < 3 ? (
                    <div className={cn("w-7 h-7 rounded-full flex items-center justify-center text-xs font-black border",
                      i === 0 ? "bg-amber-400/10 border-amber-400/30 text-amber-400" :
                        i === 1 ? "bg-slate-400/10 border-slate-400/30 text-slate-400" :
                          "bg-amber-700/10 border-amber-700/30 text-amber-600")}>
                      {i + 1}
                    </div>
                  ) : (
                    <span className="text-sm font-mono text-muted-foreground/60">{i + 1}</span>
                  )}
                </div>

                {/* Contributor */}
                <div className="col-span-4 flex items-center gap-3">
                  <div className="relative shrink-0">
                    <img src={f.avatar} alt={f.displayName} className="w-9 h-9 rounded-xl border border-border/40 group-hover:border-primary/30 transition-all" />
                    {f.isVerified && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-primary rounded-full flex items-center justify-center border border-background">
                        <CheckCircle2 className="w-2.5 h-2.5 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-sm truncate group-hover:text-primary transition-colors">{f.displayName}</p>
                    <p className="text-[10px] text-muted-foreground truncate">@{f.username} · FID:{f.fid}</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {f.skills.slice(0, 2).map((s) => (
                        <span key={s} className="text-[9px] px-1.5 py-0.5 bg-muted/30 border border-border/20 rounded-full text-muted-foreground">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Score */}
                <div className="col-span-2 text-right">
                  <p className={cn("font-mono font-black text-base",
                    f.reputationScore >= 90 ? "text-primary" : f.reputationScore >= 75 ? "text-violet-400" : "text-muted-foreground")}>
                    {f.reputationScore}
                  </p>
                  <p className={cn("text-[10px] font-semibold",
                    f.reputationScore >= 90 ? "text-primary/70" : "text-muted-foreground/60")}>
                    {reputationLabel(f.reputationScore)}
                  </p>
                </div>

                {/* Attestations */}
                <div className="col-span-1 text-center hidden sm:block">
                  <div className="flex items-center justify-center gap-1">
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    <span className="font-mono text-sm font-bold text-amber-400">{f.attestations.length}</span>
                  </div>
                </div>

                {/* Completed */}
                <div className="col-span-2 text-center hidden md:block">
                  <div className="flex items-center justify-center gap-1">
                    <Briefcase className="w-3.5 h-3.5 text-blue-400" />
                    <span className="font-mono text-sm font-semibold">{f.completedBounties}</span>
                  </div>
                </div>

                {/* Earned */}
                <div className="col-span-2 text-right">
                  <p className="font-mono text-xs font-bold text-emerald-400 leading-tight">{f.totalEarned}</p>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-8 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-6 text-center">
        <Trophy className="w-8 h-8 text-primary mx-auto mb-3" />
        <h3 className="font-bold text-lg mb-2">Want to climb the leaderboard?</h3>
        <p className="text-sm text-muted-foreground max-w-md mx-auto mb-5">
          Complete high-quality bounties, earn on-chain attestations, and build your verifiable crypto work history.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link href="/bounties">
            <Button className="gap-1.5 shadow-lg shadow-primary/20">
              <Briefcase className="w-4 h-4" /> Browse Bounties
            </Button>
          </Link>
          <Link href="/post-bounty">
            <Button variant="outline" className="gap-1.5 border-border/50 bg-transparent">
              Post a Bounty <ArrowUpRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
