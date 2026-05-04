import { useMemo, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ActivityEvent, ACTIVITY_EVENTS } from "@/data/mock-data";
import { cn, formatUSDC, timeAgo, truncateAddress } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowRight, Filter, Briefcase, Send, Lock, Award, Shield, CircleDot } from "lucide-react";

const FILTERS = [
  { id: "all", label: "All Events" },
  { id: "bounty_posted", label: "Bounties" },
  { id: "application_submitted", label: "Applications" },
  { id: "escrow_funded", label: "Escrows" },
  { id: "attestation_issued", label: "Attestations" },
  { id: "dispute_opened", label: "Disputes" },
] as const;

const EVENT_META: Record<ActivityEvent["type"], { label: string; icon: React.ElementType; tone: string }> = {
  bounty_posted: { label: "Bounty Posted", icon: Briefcase, tone: "text-violet-400 bg-violet-500/10 border-violet-500/20" },
  application_submitted: { label: "Application", icon: Send, tone: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20" },
  escrow_funded: { label: "Escrow Funded", icon: Lock, tone: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
  attestation_issued: { label: "Attestation", icon: Award, tone: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
  dispute_opened: { label: "Dispute", icon: Shield, tone: "text-red-400 bg-red-500/10 border-red-500/20" },
  work_started: { label: "Work Started", icon: CircleDot, tone: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
  work_delivered: { label: "Work Delivered", icon: CircleDot, tone: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20" },
  escrow_released: { label: "Escrow Released", icon: Lock, tone: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
};

export default function Activity() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const events = useMemo(
    () => (filter === "all" ? ACTIVITY_EVENTS : ACTIVITY_EVENTS.filter((event) => event.type === filter)),
    [filter]
  );

  return (
    <div className="mx-auto max-w-screen-xl px-4 md:px-6 py-10 md:py-14">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3">Live Feed</p>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2">Activity Feed</h1>
          <p className="text-muted-foreground">Real-time platform events across bounty posting, applications, escrow, and attestations.</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/10 border border-border/30 rounded-xl px-3 py-2.5">
          <Filter className="w-3.5 h-3.5 text-primary/60" />
          {events.length} event{events.length !== 1 ? "s" : ""} shown
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            onClick={() => setFilter(item.id)}
            className={cn(
              "px-3 py-2 rounded-full text-sm border transition-all",
              filter === item.id
                ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20"
                : "bg-muted/20 text-muted-foreground border-border/40 hover:text-foreground hover:bg-muted/30"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {events.map((event, index) => {
          const meta = EVENT_META[event.type];
          const Icon = meta.icon;
          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
              className="bg-card border border-border/40 rounded-2xl p-4 md:p-5 hover:border-primary/20 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className={cn("w-11 h-11 rounded-xl border flex items-center justify-center shrink-0", meta.tone)}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <p className="font-semibold">{meta.label}</p>
                    <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border", meta.tone)}>{event.actor.displayName}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {event.actor.username} {event.target ? <>→ {event.target}</> : null}
                    {event.amount ? <span className="text-foreground font-medium"> · {formatUSDC(Number(event.amount.replace(/[^\d.]/g, "")))} USDC</span> : null}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-muted-foreground">
                    <span>{timeAgo(event.timestamp)}</span>
                    <span className="font-mono">FID:{event.actor.fid}</span>
                    {event.castHash && <span className="font-mono">{truncateAddress(event.castHash)}</span>}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link href={event.type === "bounty_posted" ? "/bounties" : event.type === "application_submitted" ? "/dashboard" : "/dashboard"}>
                    <Button variant="outline" size="sm" className="text-xs border-border/40 h-9">
                      View
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          );
        })}
        {events.length === 0 && (
          <div className="text-center py-20 border border-dashed border-border/40 rounded-2xl">
            <p className="text-muted-foreground text-sm">No events for this filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
