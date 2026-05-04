import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { FREELANCERS, BOUNTIES, STATUS_CONFIG } from "@/data/mock-data";
import { cn, formatUSDC, formatFid, timeAgo, reputationLabel, truncateAddress } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft, CheckCircle2, Award, Star, Users, Briefcase,
  Clock, MessageSquare, ExternalLink, Copy, Check, AlertCircle,
  TrendingUp, Shield, Zap, Send
} from "lucide-react";
import { useState } from "react";

export default function Profile() {
  const { fid } = useParams<{ fid: string }>();
  const freelancer = FREELANCERS.find((f) => f.fid === Number(fid));
  const [copied, setCopied] = useState(false);

  if (!freelancer) {
    return (
      <div className="mx-auto max-w-screen-xl px-4 py-24 text-center">
        <AlertCircle className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
        <h2 className="text-xl font-bold mb-2">Profile not found</h2>
        <Link href="/bounties"><Button variant="outline">Browse Bounties</Button></Link>
      </div>
    );
  }

  const completedBounties = BOUNTIES.filter(
    (b) => b.assignee?.fid === freelancer.fid && b.status === "completed"
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(freelancer.walletAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const repColor = freelancer.reputationScore >= 90 ? "text-primary" :
    freelancer.reputationScore >= 75 ? "text-violet-400" : "text-muted-foreground";

  return (
    <div className="mx-auto max-w-screen-xl px-4 md:px-6 py-8">
      <Link href="/bounties" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sidebar / Profile card */}
        <div className="flex flex-col gap-4">
          <div className="bg-card border border-border/40 rounded-2xl p-6">
            {/* Avatar + name */}
            <div className="text-center mb-5">
              <div className="relative w-20 h-20 mx-auto mb-4">
                <div className={cn("absolute inset-0 rounded-2xl", freelancer.reputationScore >= 90 ? "shadow-[0_0_24px_hsl(262,75%,65%,0.35)]" : "")} />
                <img src={freelancer.avatar} alt={freelancer.displayName} className="w-20 h-20 rounded-2xl border-2 border-border/40 relative z-10" />
                {freelancer.isVerified && (
                  <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-primary rounded-full flex items-center justify-center border-2 border-card z-20">
                    <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
                  </div>
                )}
              </div>
              <h1 className="text-xl font-bold">{freelancer.displayName}</h1>
              <p className="text-sm text-muted-foreground mb-1">@{freelancer.username}</p>
              <div className="flex items-center justify-center gap-2 mt-2 flex-wrap">
                <span className="font-mono text-xs text-muted-foreground/70 bg-muted/30 px-2 py-0.5 rounded-full border border-border/30">
                  FID:{freelancer.fid}
                </span>
                <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20", repColor)}>
                  {reputationLabel(freelancer.reputationScore)}
                </span>
                {freelancer.availability && (
                  <span className={cn("text-xs font-semibold px-2 py-0.5 rounded-full border",
                    freelancer.availability === "available" ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" :
                    freelancer.availability === "open_to_offers" ? "text-amber-400 bg-amber-500/10 border-amber-500/20" :
                    "text-red-400 bg-red-500/10 border-red-500/20")}>
                    {freelancer.availability === "available" ? "Available" : freelancer.availability === "open_to_offers" ? "Open to Offers" : "Busy"}
                  </span>
                )}
              </div>
            </div>

            {/* Reputation ring */}
            <div className="flex items-center justify-center gap-6 py-4 border-y border-border/30 mb-4">
              <div className="text-center">
                <p className={cn("font-mono text-3xl font-black", repColor)}>{freelancer.reputationScore}</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Reputation</p>
              </div>
              <div className="w-px h-10 bg-border/40" />
              <div className="text-center">
                <p className="font-mono text-xl font-bold text-amber-400">{freelancer.attestations.length}</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Attestations</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                { label: "Completed", value: freelancer.completedBounties.toString(), icon: Briefcase },
                { label: "Total Earned", value: freelancer.totalEarned, icon: TrendingUp },
                { label: "Response Rate", value: `${freelancer.responseRate}%`, icon: MessageSquare },
                { label: "Avg Delivery", value: `${freelancer.avgDeliveryDays}d`, icon: Clock },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="bg-muted/20 border border-border/30 rounded-xl p-2.5 text-center">
                    <Icon className="w-3.5 h-3.5 text-muted-foreground mx-auto mb-1" />
                    <p className="font-mono font-bold text-xs">{s.value}</p>
                    <p className="text-[9px] text-muted-foreground">{s.label}</p>
                  </div>
                );
              })}
            </div>

            {/* Reputation breakdown */}
            <div className="mb-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-2.5">Reputation Breakdown</p>
              <div className="flex flex-col gap-2">
                {[
                  { label: "Attestations", value: Math.min(100, freelancer.attestations.length * 20 + 40), color: "bg-amber-400" },
                  { label: "Completion Rate", value: Math.min(100, freelancer.completedBounties * 2 + 24), color: "bg-emerald-400" },
                  { label: "Response Rate", value: freelancer.responseRate, color: "bg-violet-400" },
                  { label: "On-Time Delivery", value: Math.max(40, 100 - freelancer.avgDeliveryDays * 2), color: "bg-blue-400" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-[10px] text-muted-foreground">{item.label}</span>
                      <span className="text-[10px] font-mono text-foreground">{item.value}%</span>
                    </div>
                    <div className="h-1.5 bg-muted/30 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hourly rate */}
            {freelancer.hourlyRate && (
              <div className="flex items-center justify-between mb-4 bg-muted/20 border border-border/30 rounded-xl px-3 py-2">
                <span className="text-xs text-muted-foreground">Hourly Rate</span>
                <span className="font-mono font-bold text-sm text-primary">{freelancer.hourlyRate}</span>
              </div>
            )}

            {/* Social */}
            <div className="flex items-center justify-between mb-4 text-xs text-muted-foreground">
              <span><span className="font-semibold text-foreground">{freelancer.followers.toLocaleString()}</span> followers</span>
              <span><span className="font-semibold text-foreground">{freelancer.following}</span> following</span>
              <span>Joined <span className="font-semibold text-foreground">{freelancer.joinedAt.slice(0, 7)}</span></span>
            </div>

            {/* Wallet */}
            <div className="flex items-center gap-2 bg-muted/20 border border-border/30 rounded-xl px-3 py-2.5 mb-4">
              <Shield className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="font-mono text-xs text-muted-foreground flex-1 truncate">{truncateAddress(freelancer.walletAddress)}</span>
              <button onClick={handleCopy} className="text-muted-foreground hover:text-foreground transition-colors">
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Channels */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {freelancer.channels.map((c) => (
                <span key={c} className="text-[10px] font-mono px-2 py-0.5 bg-muted/30 border border-border/30 rounded-full text-muted-foreground">{c}</span>
              ))}
            </div>

            <Button className="w-full gap-2 text-xs shadow-md shadow-primary/20" size="sm">
              <MessageSquare className="w-3.5 h-3.5" /> Send Message
            </Button>
          </div>

          {/* Skills */}
          <div className="bg-card border border-border/40 rounded-2xl p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Skills</p>
            <div className="flex flex-wrap gap-2">
              {freelancer.skills.map((s) => (
                <span key={s} className="text-xs px-2.5 py-1 bg-muted/30 border border-border/30 rounded-full text-muted-foreground hover:text-foreground transition-colors cursor-default">{s}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Main */}
        <div className="lg:col-span-2 flex flex-col gap-5">
          {/* Bio */}
          <div className="bg-card border border-border/40 rounded-2xl p-6">
            <h2 className="font-bold text-base mb-3">About</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{freelancer.bio}</p>
          </div>

          {/* Attestations */}
          <div className="bg-card border border-border/40 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-5">
              <h2 className="font-bold text-base">On-Chain Attestations</h2>
              <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-full px-2 py-0.5">{freelancer.attestations.length} verified</span>
            </div>
            {freelancer.attestations.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Award className="w-8 h-8 mx-auto mb-3 opacity-20" />
                <p className="text-sm">No attestations yet</p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {freelancer.attestations.map((att, i) => (
                  <motion.div key={att.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07, duration: 0.3 }}>
                    <div className="relative bg-muted/20 border border-border/40 rounded-xl p-4 hover:border-primary/20 transition-all">
                      {/* Timeline connector */}
                      {i < freelancer.attestations.length - 1 && (
                        <div className="absolute left-6 top-full h-4 w-px bg-border/40" />
                      )}
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-lg shrink-0">
                          {att.protocolLogo}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <div>
                              <p className="font-semibold text-sm">{att.protocol}</p>
                              <p className="text-xs text-muted-foreground">{att.role}</p>
                            </div>
                            <div className="text-right shrink-0">
                              <p className="font-mono text-xs font-bold text-emerald-400">{att.reward}</p>
                              <p className="text-[10px] text-muted-foreground">{att.duration}</p>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1.5 mb-2.5">
                            {att.skills.map((s) => (
                              <span key={s} className="text-[10px] px-2 py-0.5 bg-muted/30 border border-border/30 rounded-full text-muted-foreground">{s}</span>
                            ))}
                          </div>
                          <div className="flex items-center gap-4 text-[10px] text-muted-foreground/60">
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{att.completedAt}</span>
                            <span>Attested by: {att.attestedBy}</span>
                            <span className="flex items-center gap-1 text-primary/70 cursor-pointer hover:text-primary">
                              <ExternalLink className="w-2.5 h-2.5" /> tx
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Work History */}
          {completedBounties.length > 0 && (
            <div className="bg-card border border-border/40 rounded-2xl p-6">
              <h2 className="font-bold text-base mb-5">Work History</h2>
              <div className="flex flex-col gap-3">
                {completedBounties.map((b) => (
                  <Link key={b.id} href={`/bounties/${b.id}`}>
                    <div className="flex items-center gap-3 p-3 bg-muted/20 border border-border/30 rounded-xl hover:border-primary/20 transition-all cursor-pointer">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm truncate">{b.title}</p>
                        <p className="text-xs text-muted-foreground">{b.employer.displayName} · {b.deadline}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-mono text-xs font-bold text-emerald-400">{formatUSDC(b.budget)}</p>
                        <span className={cn("text-[10px] font-semibold", STATUS_CONFIG[b.status].color)}>{STATUS_CONFIG[b.status].label}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Reviews placeholder */}
          <div className="bg-card border border-border/40 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <h2 className="font-bold text-base">Reviews</h2>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map((s) => (
                  <Star key={s} className={cn("w-3.5 h-3.5", s <= 5 ? "text-amber-400 fill-amber-400" : "text-muted-foreground/30")} />
                ))}
                <span className="text-xs text-muted-foreground ml-1">5.0 · {freelancer.completedBounties} reviews</span>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              {[
                { author: "Nexus Finance", text: `Alex delivered exceptional work on our vault contract. Clean code, excellent documentation, and proactively flagged a potential edge case we hadn't considered.`, date: "2 weeks ago", rating: 5 },
                { author: "Frontier DAO", text: "Fast delivery, responsive communication, and the final contract was exactly what we needed. Will hire again.", date: "1 month ago", rating: 5 },
              ].slice(0, 2).map((r, i) => (
                <div key={i} className="bg-muted/20 border border-border/30 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold text-xs">{r.author}</p>
                    <div className="flex items-center gap-1">
                      {[1,2,3,4,5].map((s) => (
                        <Star key={s} className="w-3 h-3 text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{r.text}</p>
                  <p className="text-[10px] text-muted-foreground/50 mt-2">{r.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
