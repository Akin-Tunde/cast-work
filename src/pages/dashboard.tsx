import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  MY_PROFILE, MY_APPLICATIONS, MY_ACTIVE_BOUNTIES, MY_ESCROWS,
  BOUNTIES, STATUS_CONFIG, CHAT_THREADS, DISPUTES
} from "@/data/mock-data";
import { useSavedBounties } from "@/hooks/use-saved-bounties";
import { cn, formatUSDC, reputationLabel, timeAgo } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Briefcase, Award, Lock, TrendingUp, CheckCircle2, Clock,
  ChevronRight, Plus, AlertCircle, ArrowUpRight, Shield,
  MessageSquare, Users, Star, BarChart3, Send, Bookmark,
  BookmarkCheck, AlertTriangle
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const EARNINGS_DATA = [
  { month: "Jul", earned: 8200 },
  { month: "Aug", earned: 12500 },
  { month: "Sep", earned: 9800 },
  { month: "Oct", earned: 15200 },
  { month: "Nov", earned: 11000 },
  { month: "Dec", earned: 18500 },
];

const TAB_ITEMS = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "applications", label: "Applications", icon: MessageSquare },
  { id: "active", label: "Active Work", icon: Briefcase },
  { id: "escrows", label: "Escrows", icon: Lock },
  { id: "attestations", label: "Attestations", icon: Award },
  { id: "disputes", label: "Disputes", icon: Shield },
  { id: "saved", label: "Saved", icon: Bookmark },
  { id: "messages", label: "Messages", icon: Send },
];

export default function Dashboard() {
  const [tab, setTab] = useState("overview");
  const [selectedThreadId, setSelectedThreadId] = useState(CHAT_THREADS[0].id);
  const [messageText, setMessageText] = useState("");
  const [threads, setThreads] = useState(CHAT_THREADS);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { saved, isSaved, toggle } = useSavedBounties();

  const selectedThread = threads.find((t) => t.id === selectedThreadId) ?? threads[0];

  const totalEarned = MY_ESCROWS.filter(e => e.status === "released").reduce((sum, e) => sum + e.amount, 0);
  const pendingEscrow = MY_ESCROWS.filter(e => e.status === "locked").reduce((sum, e) => sum + e.amount, 0);

  // Scroll to bottom when switching threads or new message
  useEffect(() => {
    if (tab === "messages") {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [selectedThreadId, tab, selectedThread?.messages.length]);

  const handleSend = () => {
    const text = messageText.trim();
    if (!text) return;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === selectedThreadId
          ? {
              ...t,
              unreadCount: 0,
              updatedAt: new Date().toISOString(),
              messages: [
                ...t.messages,
                {
                  id: `new-${Date.now()}`,
                  sender: "freelancer" as const,
                  senderName: MY_PROFILE.displayName,
                  senderAvatar: MY_PROFILE.avatar,
                  text,
                  timestamp: new Date().toISOString(),
                  isRead: true,
                },
              ],
            }
          : t
      )
    );
    setMessageText("");
  };

  const selectThread = (id: string) => {
    setSelectedThreadId(id);
    setThreads((prev) =>
      prev.map((t) => (t.id === id ? { ...t, unreadCount: 0 } : t))
    );
  };

  return (
    <div className="mx-auto max-w-screen-xl px-4 md:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img src={MY_PROFILE.avatar} alt={MY_PROFILE.displayName} className="w-14 h-14 rounded-2xl border-2 border-primary/30" />
            {MY_PROFILE.isVerified && (
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center border-2 border-background">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary-foreground" />
              </div>
            )}
          </div>
          <div>
            <h1 className="text-xl font-bold">{MY_PROFILE.displayName}</h1>
            <p className="text-sm text-muted-foreground">@{MY_PROFILE.username} · FID:{MY_PROFILE.fid}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[10px] font-bold text-primary bg-primary/10 border border-primary/20 rounded-full px-2 py-0.5">
                {reputationLabel(MY_PROFILE.reputationScore)}
              </span>
              <span className="font-mono text-sm font-bold text-primary">{MY_PROFILE.reputationScore}</span>
              <span className="text-[10px] text-muted-foreground">reputation score</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link href={`/profile/${MY_PROFILE.fid}`}>
            <Button variant="outline" size="sm" className="gap-1.5 text-xs border-border/40">
              View Profile <ArrowUpRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
          <Link href="/post-bounty">
            <Button size="sm" className="gap-1.5 text-xs shadow-md shadow-primary/20">
              <Plus className="w-3.5 h-3.5" /> Post Bounty
            </Button>
          </Link>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Total Earned", value: MY_PROFILE.totalEarned, icon: TrendingUp, color: "text-emerald-400" },
          { label: "Pending Escrow", value: formatUSDC(pendingEscrow), icon: Lock, color: "text-amber-400" },
          { label: "Completed", value: MY_PROFILE.completedBounties.toString(), icon: Briefcase, color: "text-blue-400" },
          { label: "Attestations", value: MY_PROFILE.attestations.length.toString(), icon: Award, color: "text-violet-400" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-card border border-border/40 rounded-xl p-4">
              <Icon className={cn("w-4 h-4 mb-2", s.color)} />
              <p className={cn("font-mono font-bold text-lg", s.color)}>{s.value}</p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider mt-0.5">{s.label}</p>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-0.5 mb-6 overflow-x-auto pb-1 scrollbar-hide">
        {TAB_ITEMS.map(({ id, label, icon: Icon }) => {
          const badge = id === "messages" ? threads.reduce((s, t) => s + t.unreadCount, 0) : 0;
          return (
            <button key={id} onClick={() => setTab(id)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap relative",
                tab === id ? "bg-primary/10 text-primary border border-primary/20" : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
              )}>
              <Icon className="w-3.5 h-3.5" />{label}
              {badge > 0 && (
                <span className="ml-0.5 text-[9px] font-bold bg-primary text-primary-foreground rounded-full px-1.5 py-0.5">{badge}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <div>
        {tab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Earnings chart */}
            <div className="bg-card border border-border/40 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-sm">Earnings (USDC)</h3>
                  <p className="text-xs text-muted-foreground">Last 6 months</p>
                </div>
                <div className="text-right">
                  <p className="font-mono font-bold text-base text-emerald-400">{formatUSDC(EARNINGS_DATA.reduce((s, d) => s + d.earned, 0))}</p>
                  <p className="text-[10px] text-muted-foreground">total period</p>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={160}>
                <AreaChart data={EARNINGS_DATA} margin={{ top: 0, right: 0, left: -24, bottom: 0 }}>
                  <defs>
                    <linearGradient id="earnGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(262 75% 65%)" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="hsl(262 75% 65%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: "hsl(255 10% 48%)" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: "hsl(255 10% 48%)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip
                    contentStyle={{ background: "hsl(248 18% 6%)", border: "1px solid hsl(255 14% 16%)", borderRadius: "8px", fontSize: "11px", color: "hsl(260 20% 96%)" }}
                    formatter={(v: number) => [formatUSDC(v), "Earned"]}
                  />
                  <Area type="monotone" dataKey="earned" stroke="hsl(262 75% 65%)" fill="url(#earnGrad)" strokeWidth={2} dot={false} activeDot={{ r: 4, fill: "hsl(262 75% 65%)" }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Activity feed */}
            <div className="bg-card border border-border/40 rounded-2xl p-5">
              <h3 className="font-bold text-sm mb-4">Recent Activity</h3>
              <div className="flex flex-col gap-3">
                {[
                  { icon: Award, text: "Attestation received from Compound Finance", date: "2 weeks ago", color: "text-amber-400", bg: "bg-amber-500/10" },
                  { icon: CheckCircle2, text: "Completed: Restaking Research Report", date: "1 month ago", color: "text-emerald-400", bg: "bg-emerald-500/10" },
                  { icon: Lock, text: "Escrow released: 2,800 USDC", date: "1 month ago", color: "text-violet-400", bg: "bg-violet-500/10" },
                  { icon: MessageSquare, text: "Applied to: Farcaster Mini App", date: "2 days ago", color: "text-blue-400", bg: "bg-blue-500/10" },
                  { icon: Briefcase, text: "Active: React Dashboard in progress", date: "3 weeks ago", color: "text-primary", bg: "bg-primary/10" },
                ].map((a, i) => {
                  const Icon = a.icon;
                  return (
                    <div key={i} className="flex items-start gap-3">
                      <div className={cn("w-7 h-7 rounded-lg flex items-center justify-center shrink-0", a.bg)}>
                        <Icon className={cn("w-3.5 h-3.5", a.color)} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs">{a.text}</p>
                        <p className="text-[10px] text-muted-foreground/60 mt-0.5">{a.date}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick links */}
            <div className="bg-card border border-border/40 rounded-2xl p-5">
              <h3 className="font-bold text-sm mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { href: "/bounties", label: "Browse Bounties", icon: Briefcase },
                  { href: "/post-bounty", label: "Post a Bounty", icon: Plus },
                  { href: `/profile/${MY_PROFILE.fid}`, label: "My Profile", icon: Users },
                  { href: "/leaderboard", label: "Leaderboard", icon: Star },
                ].map((a) => {
                  const Icon = a.icon;
                  return (
                    <Link key={a.href} href={a.href}>
                      <div className="flex items-center gap-2.5 p-3 bg-muted/20 border border-border/30 rounded-xl hover:border-primary/20 hover:bg-muted/30 transition-all cursor-pointer">
                        <Icon className="w-4 h-4 text-muted-foreground" />
                        <span className="text-xs font-medium">{a.label}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/40 ml-auto" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Profile strength */}
            <div className="bg-card border border-border/40 rounded-2xl p-5">
              <h3 className="font-bold text-sm mb-4">Profile Strength</h3>
              <div className="flex flex-col gap-3">
                {[
                  { label: "Connected Wallet", done: true },
                  { label: "FID Verified", done: true },
                  { label: "Bio & Skills Added", done: true },
                  { label: "1+ Attestation", done: MY_PROFILE.attestations.length > 0 },
                  { label: "3+ Completed Bounties", done: MY_PROFILE.completedBounties >= 3 },
                  { label: "100% Response Rate", done: MY_PROFILE.responseRate >= 100 },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2.5">
                    <div className={cn("w-5 h-5 rounded-full flex items-center justify-center shrink-0",
                      item.done ? "bg-emerald-500/10 border border-emerald-500/20" : "bg-muted/30 border border-border/40")}>
                      {item.done ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <div className="w-1.5 h-1.5 bg-muted-foreground/20 rounded-full" />}
                    </div>
                    <span className={cn("text-xs", item.done ? "text-foreground" : "text-muted-foreground")}>{item.label}</span>
                    {!item.done && <span className="text-[10px] text-amber-400 ml-auto">Incomplete</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "applications" && (
          <div className="flex flex-col gap-3">
            {MY_APPLICATIONS.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-border/40 rounded-xl">
                <MessageSquare className="w-8 h-8 text-muted-foreground/20 mx-auto mb-3" />
                <p className="text-muted-foreground text-sm mb-3">No applications yet.</p>
                <Link href="/bounties"><Button size="sm">Browse Bounties</Button></Link>
              </div>
            ) : (
              MY_APPLICATIONS.map((app) => (
                <motion.div key={app.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
                  <div className="bg-card border border-border/40 rounded-xl p-5 flex items-center gap-4">
                    <Briefcase className="w-9 h-9 p-2 bg-muted/30 rounded-xl text-muted-foreground shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate">{app.bountyTitle}</p>
                      <p className="text-xs text-muted-foreground">{app.employer} · Applied {timeAgo(app.appliedAt)}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <p className="font-mono text-sm font-bold text-primary hidden sm:block">{formatUSDC(app.budget)}</p>
                      <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border capitalize",
                        app.status === "pending" ? "text-amber-400 bg-amber-500/10 border-amber-500/20" :
                          app.status === "accepted" ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" :
                            "text-red-400 bg-red-500/10 border-red-500/20")}>
                        {app.status}
                      </span>
                      <Link href={`/bounties/${app.bountyId}`}>
                        <Button variant="ghost" size="sm" className="text-xs gap-1"><ChevronRight className="w-3.5 h-3.5" /></Button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        )}

        {tab === "active" && (
          <div className="flex flex-col gap-3">
            {MY_ACTIVE_BOUNTIES.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-border/40 rounded-xl">
                <Briefcase className="w-8 h-8 text-muted-foreground/20 mx-auto mb-3" />
                <p className="text-muted-foreground text-sm">No active work.</p>
              </div>
            ) : (
              MY_ACTIVE_BOUNTIES.map((b) => (
                <div key={b.id} className="bg-card border border-border/40 rounded-xl p-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <p className="font-semibold text-sm">{b.title}</p>
                      <p className="text-xs text-muted-foreground">{b.employer}</p>
                    </div>
                    <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0", STATUS_CONFIG[b.status].color)}>
                      {STATUS_CONFIG[b.status].label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 bg-amber-500/8 border border-amber-500/20 rounded-lg px-3 py-2 mb-3">
                    <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <p className="text-xs text-amber-400">{b.nextMilestone}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="font-mono font-bold text-sm text-primary">{formatUSDC(b.budget)}</p>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline" className="gap-1.5 text-xs border-border/40"
                        onClick={() => setTab("messages")}>
                        <Send className="w-3.5 h-3.5" /> Message
                      </Button>
                      <Link href={`/bounties/${b.id}`}>
                        <Button size="sm" variant="outline" className="gap-1.5 text-xs border-border/40">
                          View <ChevronRight className="w-3.5 h-3.5" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {tab === "escrows" && (
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-2">
              <div className="bg-card border border-border/40 rounded-xl p-4">
                <Lock className="w-4 h-4 text-amber-400 mb-2" />
                <p className="font-mono font-bold text-xl text-amber-400">{formatUSDC(pendingEscrow)}</p>
                <p className="text-xs text-muted-foreground">Locked in escrow</p>
              </div>
              <div className="bg-card border border-border/40 rounded-xl p-4">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mb-2" />
                <p className="font-mono font-bold text-xl text-emerald-400">{formatUSDC(totalEarned)}</p>
                <p className="text-xs text-muted-foreground">Released to wallet</p>
              </div>
            </div>
            {MY_ESCROWS.map((e) => (
              <div key={e.id} className="bg-card border border-border/40 rounded-xl p-4 flex items-center gap-4">
                <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center shrink-0",
                  e.status === "locked" ? "bg-amber-500/10" : "bg-emerald-500/10")}>
                  <Lock className={cn("w-4 h-4", e.status === "locked" ? "text-amber-400" : "text-emerald-400")} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{e.bountyTitle}</p>
                  <p className="text-xs text-muted-foreground capitalize">{e.status}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className={cn("font-mono font-bold text-sm", e.status === "locked" ? "text-amber-400" : "text-emerald-400")}>{formatUSDC(e.amount)}</p>
                  {e.releasable && <Button size="sm" className="mt-1 text-xs h-7">Release</Button>}
                </div>
              </div>
            ))}
            <div className="flex items-start gap-2 mt-2 text-[10px] text-muted-foreground/60 bg-muted/10 border border-border/30 rounded-xl px-3 py-2.5">
              <Shield className="w-3.5 h-3.5 text-primary/60 shrink-0 mt-0.5" />
              Escrows are secured by audited smart contracts on Polygon. Funds release automatically when both parties confirm delivery, or via arbitration in disputed cases.
            </div>
          </div>
        )}

        {tab === "attestations" && (
          <div className="flex flex-col gap-4">
            {MY_PROFILE.attestations.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-border/40 rounded-xl">
                <Award className="w-8 h-8 text-muted-foreground/20 mx-auto mb-3" />
                <p className="text-muted-foreground text-sm mb-3">No attestations yet. Complete a bounty to earn your first one.</p>
                <Link href="/bounties"><Button size="sm">Find Work</Button></Link>
              </div>
            ) : (
              MY_PROFILE.attestations.map((att, i) => (
                <motion.div key={att.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06, duration: 0.25 }}>
                  <div className="bg-card border border-border/40 rounded-2xl p-5 hover:border-primary/20 transition-all">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-2xl shrink-0">
                        {att.protocolLogo}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <div>
                            <p className="font-bold">{att.protocol}</p>
                            <p className="text-sm text-muted-foreground">{att.role}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-mono font-bold text-sm text-emerald-400">{att.reward}</p>
                            <p className="text-[10px] text-muted-foreground">{att.duration}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {att.skills.map((s) => (
                            <span key={s} className="text-[10px] px-2 py-0.5 bg-muted/30 border border-border/30 rounded-full text-muted-foreground">{s}</span>
                          ))}
                        </div>
                        <div className="flex items-center gap-4 text-[10px] text-muted-foreground/60">
                          <span>Completed: {att.completedAt}</span>
                          <span>Attested by: {att.attestedBy}</span>
                          <span className="text-primary/70 cursor-pointer hover:text-primary flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> On-chain
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        )}

        {tab === "disputes" && (
          <div className="flex flex-col gap-4">
            {DISPUTES.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-border/40 rounded-xl">
                <Shield className="w-8 h-8 text-muted-foreground/20 mx-auto mb-3" />
                <p className="text-muted-foreground text-sm">No active disputes.</p>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/10 border border-border/30 rounded-xl px-3 py-2.5">
                  <Shield className="w-3.5 h-3.5 text-primary/60 shrink-0" />
                  Disputes are reviewed by the CastWork Arbitration Panel, typically resolved within 3–5 business days.
                </div>
                {DISPUTES.map((d, i) => {
                  const steps = ["Filed", "Under Review", "Resolved"];
                  const stepIdx = d.status === "pending" ? 0 : d.status === "under_review" ? 1 : 2;
                  const statusColor = d.status === "resolved_freelancer" ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" :
                    d.status === "resolved_employer" ? "text-red-400 bg-red-500/10 border-red-500/20" :
                    d.status === "under_review" ? "text-amber-400 bg-amber-500/10 border-amber-500/20" :
                    "text-muted-foreground bg-muted/30 border-border/40";
                  const statusLabel = d.status === "resolved_freelancer" ? "Resolved: Freelancer" :
                    d.status === "resolved_employer" ? "Resolved: Employer" :
                    d.status === "under_review" ? "Under Review" : "Pending";
                  return (
                    <motion.div key={d.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                      <div className="bg-card border border-border/40 rounded-2xl p-5 hover:border-primary/20 transition-all">
                        <div className="flex items-start justify-between gap-3 mb-4">
                          <div>
                            <p className="font-bold text-sm">{d.bountyTitle}</p>
                            <p className="text-xs text-muted-foreground">{d.employer} · Filed {d.filedAt}</p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="font-mono font-bold text-sm text-primary">{formatUSDC(d.amount)}</span>
                            <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border", statusColor)}>{statusLabel}</span>
                          </div>
                        </div>

                        {/* Timeline */}
                        <div className="flex items-center gap-0 mb-4">
                          {steps.map((step, si) => (
                            <div key={step} className="flex items-center flex-1">
                              <div className={cn("flex flex-col items-center gap-1 flex-1",)}>
                                <div className={cn("w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all",
                                  si < stepIdx ? "bg-primary border-primary" :
                                  si === stepIdx ? "border-primary bg-primary/20" :
                                  "border-border/40 bg-muted/20")}>
                                  {si < stepIdx ? <CheckCircle2 className="w-3.5 h-3.5 text-primary-foreground" /> :
                                   si === stepIdx ? <div className="w-2 h-2 rounded-full bg-primary animate-pulse" /> :
                                   <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/20" />}
                                </div>
                                <span className={cn("text-[9px] font-medium text-center leading-tight",
                                  si <= stepIdx ? "text-foreground" : "text-muted-foreground/50")}>{step}</span>
                              </div>
                              {si < steps.length - 1 && (
                                <div className={cn("h-0.5 flex-1 mx-1 rounded-full mb-4",
                                  si < stepIdx ? "bg-primary" : "bg-border/40")} />
                              )}
                            </div>
                          ))}
                        </div>

                        <div className="bg-muted/20 border border-border/30 rounded-xl p-3 mb-3">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1">Reason</p>
                          <p className="text-xs">{d.reason}</p>
                        </div>

                        {d.arbitratorNotes && (
                          <div className={cn("rounded-xl p-3 border text-xs",
                            d.status === "resolved_freelancer" ? "bg-emerald-500/8 border-emerald-500/20 text-emerald-300" :
                            d.status === "resolved_employer" ? "bg-red-500/8 border-red-500/20 text-red-300" :
                            "bg-amber-500/8 border-amber-500/20 text-amber-300")}>
                            <p className="font-semibold text-[10px] uppercase tracking-wider mb-1 opacity-70">Arbitrator Note</p>
                            {d.arbitratorNotes}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </>
            )}
          </div>
        )}

        {tab === "saved" && (
          <div className="flex flex-col gap-3">
            {saved.size === 0 ? (
              <div className="text-center py-20 border border-dashed border-border/40 rounded-xl">
                <Bookmark className="w-8 h-8 text-muted-foreground/20 mx-auto mb-3" />
                <p className="text-muted-foreground text-sm mb-3">No saved bounties yet.</p>
                <Link href="/bounties"><Button size="sm">Browse Bounties</Button></Link>
              </div>
            ) : (
              <>
                <p className="text-xs text-muted-foreground">{saved.size} bounty{saved.size !== 1 ? "s" : ""} saved</p>
                {BOUNTIES.filter((b) => isSaved(b.id)).map((b, i) => (
                  <motion.div key={b.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                    <div className="bg-card border border-border/40 rounded-xl p-4 flex items-center gap-4 hover:border-primary/20 transition-all">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1.5">
                          <p className="font-semibold text-sm truncate">{b.title}</p>
                          <span className={cn("text-[10px] font-semibold px-1.5 py-0.5 rounded-full border shrink-0", STATUS_CONFIG[b.status].color)}>{STATUS_CONFIG[b.status].label}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{b.employer.displayName} · {b.deadline}</p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <div className="text-right hidden sm:block">
                          <p className="font-mono text-sm font-bold text-primary">{formatUSDC(b.budget)}</p>
                          <p className="text-[10px] text-muted-foreground capitalize">{b.budgetType}</p>
                        </div>
                        <button onClick={() => toggle(b.id)} className="text-amber-400 hover:text-amber-300 p-1.5 rounded-lg hover:bg-amber-500/10 transition-all">
                          <BookmarkCheck className="w-4 h-4 fill-amber-400" />
                        </button>
                        <Link href={`/bounties/${b.id}`}>
                          <Button variant="outline" size="sm" className="text-xs border-border/40 h-8">View</Button>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </>
            )}
          </div>
        )}

        {tab === "messages" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Thread list */}
            <div className="bg-card border border-border/40 rounded-2xl p-4 lg:col-span-1">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-sm">Threads</h3>
                <span className="text-[10px] text-muted-foreground">{threads.length} active</span>
              </div>
              <div className="flex flex-col gap-2">
                {threads.map((thread) => (
                  <button
                    key={thread.id}
                    onClick={() => selectThread(thread.id)}
                    className={cn(
                      "w-full text-left p-3 rounded-xl border transition-all",
                      thread.id === selectedThreadId
                        ? "border-primary/30 bg-primary/5"
                        : "border-border/30 bg-muted/20 hover:border-primary/20 hover:bg-muted/30"
                    )}>
                    <div className="flex items-start gap-2.5 mb-1.5">
                      <img src={thread.employer.avatar} alt="" className="w-7 h-7 rounded-lg border border-border/40 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <p className="text-xs font-semibold truncate">{thread.bountyTitle}</p>
                          {thread.unreadCount > 0 && (
                            <span className="text-[9px] font-bold bg-primary text-primary-foreground rounded-full px-1.5 py-0.5 shrink-0">{thread.unreadCount}</span>
                          )}
                        </div>
                        <p className="text-[10px] text-muted-foreground truncate">{thread.freelancer.displayName}</p>
                      </div>
                    </div>
                    <p className="text-[10px] text-muted-foreground/70 truncate">{thread.milestone}</p>
                    <p className="text-[10px] text-muted-foreground/50 mt-0.5">{timeAgo(thread.updatedAt)}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Conversation panel */}
            <div className="bg-card border border-border/40 rounded-2xl p-5 lg:col-span-2 flex flex-col">
              {/* Thread header */}
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-border/40">
                <div className="flex items-center gap-3 min-w-0">
                  <img src={selectedThread.employer.avatar} alt="" className="w-9 h-9 rounded-xl border border-border/40 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-bold text-sm truncate">{selectedThread.bountyTitle}</p>
                    <p className="text-xs text-muted-foreground">{selectedThread.freelancer.displayName} · {selectedThread.milestone}</p>
                  </div>
                </div>
                <div className="text-right shrink-0 ml-3">
                  <p className="font-mono text-sm font-bold text-primary">{formatUSDC(selectedThread.escrowAmount)}</p>
                  <p className="text-[10px] text-muted-foreground">escrowed</p>
                </div>
              </div>

              {/* Messages */}
              <div className="flex flex-col gap-3 flex-1 max-h-[400px] overflow-y-auto pr-1 mb-4">
                {selectedThread.messages.map((msg) => (
                  <div key={msg.id} className={cn("flex gap-3", msg.sender === "freelancer" ? "justify-end" : "")}>
                    {msg.sender !== "freelancer" && (
                      <img src={msg.senderAvatar} alt="" className="w-8 h-8 rounded-lg border border-border/40 shrink-0" />
                    )}
                    <div className={cn(
                      "max-w-[78%] rounded-2xl px-4 py-3 border",
                      msg.sender === "freelancer" ? "bg-primary/10 border-primary/20" :
                        msg.sender === "system" ? "bg-muted/30 border-border/40 text-center w-full max-w-full" :
                          "bg-card border-border/40"
                    )}>
                      {msg.sender !== "system" && (
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{msg.senderName}</p>
                          <p className="text-[10px] text-muted-foreground/60">{timeAgo(msg.timestamp)}</p>
                        </div>
                      )}
                      {msg.sender === "system" && (
                        <p className="text-[10px] text-muted-foreground/60 mb-0.5">{timeAgo(msg.timestamp)}</p>
                      )}
                      <p className={cn("text-xs leading-relaxed", msg.sender === "system" && "text-muted-foreground")}>{msg.text}</p>
                    </div>
                    {msg.sender === "freelancer" && (
                      <img src={msg.senderAvatar} alt="" className="w-8 h-8 rounded-lg border border-border/40 shrink-0" />
                    )}
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Compose */}
              <div className="flex items-center gap-2 border-t border-border/40 pt-4">
                <input
                  className="flex-1 h-10 bg-muted/20 border border-border/40 rounded-xl px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary/40"
                  placeholder="Write a message…"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                />
                <Button className="h-10 px-4 gap-2" onClick={handleSend} disabled={!messageText.trim()}>
                  <Send className="w-4 h-4" /> Send
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
