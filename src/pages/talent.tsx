import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { FREELANCERS, PLATFORM_STATS } from "@/data/mock-data";
import { cn, formatUSDC, reputationLabel } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Search, Users, Star, Briefcase, TrendingUp, CheckCircle2,
  MessageSquare, Clock, Zap, X, SlidersHorizontal, ChevronDown,
  Send, Shield
} from "lucide-react";

const ALL_SKILLS = Array.from(new Set(FREELANCERS.flatMap((f) => f.skills))).sort();

const SORT_OPTIONS = [
  { value: "reputation", label: "Highest Reputation" },
  { value: "earned", label: "Most Earned" },
  { value: "completed", label: "Most Completed" },
  { value: "response", label: "Response Rate" },
  { value: "rate_asc", label: "Lowest Rate" },
  { value: "rate_desc", label: "Highest Rate" },
];

const AVAILABILITY_CONFIG = {
  available: { label: "Available", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
  open_to_offers: { label: "Open to Offers", color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
  busy: { label: "Busy", color: "text-red-400 bg-red-500/10 border-red-500/20" },
};

export default function Talent() {
  const [search, setSearch] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [availability, setAvailability] = useState<string>("all");
  const [minRep, setMinRep] = useState(0);
  const [sort, setSort] = useState("reputation");
  const [sortOpen, setSortOpen] = useState(false);
  const [hireTarget, setHireTarget] = useState<(typeof FREELANCERS)[0] | null>(null);
  const [offerMessage, setOfferMessage] = useState("");
  const [offerBudget, setOfferBudget] = useState("");
  const [offerSent, setOfferSent] = useState(false);

  const toggleSkill = (s: string) =>
    setSelectedSkills((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);

  const filtered = FREELANCERS.filter((f) => {
    const q = search.toLowerCase();
    const matchQ = !q || f.displayName.toLowerCase().includes(q) || f.username.toLowerCase().includes(q) || f.skills.some((s) => s.toLowerCase().includes(q)) || f.bio.toLowerCase().includes(q);
    const matchSkills = selectedSkills.length === 0 || selectedSkills.every((s) => f.skills.includes(s));
    const matchAvail = availability === "all" || f.availability === availability;
    const matchRep = f.reputationScore >= minRep;
    return matchQ && matchSkills && matchAvail && matchRep;
  }).sort((a, b) => {
    if (sort === "earned") return parseFloat(b.totalEarned.replace(/[^0-9.]/g, "")) - parseFloat(a.totalEarned.replace(/[^0-9.]/g, ""));
    if (sort === "completed") return b.completedBounties - a.completedBounties;
    if (sort === "response") return b.responseRate - a.responseRate;
    if (sort === "rate_asc") return parseFloat((a.hourlyRate ?? "$0").replace(/\D/g, "")) - parseFloat((b.hourlyRate ?? "$0").replace(/\D/g, ""));
    if (sort === "rate_desc") return parseFloat((b.hourlyRate ?? "$0").replace(/\D/g, "")) - parseFloat((a.hourlyRate ?? "$0").replace(/\D/g, ""));
    return b.reputationScore - a.reputationScore;
  });

  const hasFilters = search !== "" || selectedSkills.length > 0 || availability !== "all" || minRep > 0;
  const clearAll = () => { setSearch(""); setSelectedSkills([]); setAvailability("all"); setMinRep(0); };

  const handleSendOffer = () => {
    setOfferSent(true);
    setTimeout(() => {
      setHireTarget(null);
      setOfferSent(false);
      setOfferMessage("");
      setOfferBudget("");
    }, 1800);
  };

  return (
    <div className="mx-auto max-w-screen-2xl px-4 md:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Talent</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            <span className="font-mono font-semibold text-foreground">{filtered.length}</span> verified freelancers ·{" "}
            <span className="font-mono text-primary font-semibold">{PLATFORM_STATS.totalFreelancers.toLocaleString()}</span> total on platform
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <button onClick={() => setSortOpen(!sortOpen)}
              className="flex items-center gap-2 h-9 px-3 bg-muted/30 border border-border/40 rounded-xl text-sm hover:bg-muted/50 transition-all">
              <SlidersHorizontal className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="hidden sm:block text-xs">{SORT_OPTIONS.find((s) => s.value === sort)?.label}</span>
              <ChevronDown className="w-3 h-3 text-muted-foreground" />
            </button>
            {sortOpen && (
              <div className="absolute right-0 top-11 w-48 bg-popover border border-border/50 rounded-xl shadow-2xl p-1.5 z-20">
                {SORT_OPTIONS.map((s) => (
                  <button key={s.value} onClick={() => { setSort(s.value); setSortOpen(false); }}
                    className={cn("w-full text-left px-3 py-2 rounded-lg text-xs transition-all",
                      sort === s.value ? "bg-primary/10 text-primary font-medium" : "hover:bg-muted/40 text-muted-foreground")}>
                    {s.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <Link href="/post-bounty">
            <Button size="sm" className="gap-1.5 text-xs font-semibold shadow-md shadow-primary/20">
              + Post Bounty
            </Button>
          </Link>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col gap-5 w-56 shrink-0">
          {/* Search */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Search</p>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/50" />
              <input placeholder="Name, skill, bio..." value={search} onChange={(e) => setSearch(e.target.value)}
                className="w-full h-9 pl-9 pr-3 bg-muted/20 border border-border/40 rounded-lg text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all" />
            </div>
          </div>

          {/* Availability */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Availability</p>
            <div className="flex flex-col gap-0.5">
              {[{ v: "all", l: "All" }, { v: "available", l: "Available" }, { v: "open_to_offers", l: "Open to Offers" }, { v: "busy", l: "Busy" }].map((a) => (
                <button key={a.v} onClick={() => setAvailability(a.v)}
                  className={cn("text-left px-3 py-2 rounded-lg text-sm transition-all flex items-center gap-2",
                    availability === a.v ? "bg-muted/60 text-foreground font-medium" : "text-muted-foreground hover:text-foreground hover:bg-muted/30")}>
                  {a.v !== "all" && (
                    <span className={cn("w-2 h-2 rounded-full shrink-0",
                      a.v === "available" ? "bg-emerald-400" : a.v === "open_to_offers" ? "bg-amber-400" : "bg-red-400")} />
                  )}
                  {a.l}
                </button>
              ))}
            </div>
          </div>

          {/* Min Reputation */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Min. Reputation</p>
            <div className="flex flex-col gap-1.5">
              {[0, 70, 80, 90].map((r) => (
                <button key={r} onClick={() => setMinRep(r)}
                  className={cn("text-left px-3 py-2 rounded-lg text-sm transition-all",
                    minRep === r ? "bg-muted/60 text-foreground font-medium" : "text-muted-foreground hover:text-foreground hover:bg-muted/30")}>
                  {r === 0 ? "Any Score" : r === 90 ? "90+ (Elite)" : r === 80 ? "80+ (Expert)" : "70+ (Solid)"}
                </button>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Skills</p>
            <div className="flex flex-wrap gap-1.5">
              {ALL_SKILLS.slice(0, 20).map((s) => (
                <button key={s} onClick={() => toggleSkill(s)}
                  className={cn("text-[10px] px-2 py-0.5 rounded-full border transition-all",
                    selectedSkills.includes(s) ? "bg-primary/15 border-primary/30 text-primary font-semibold" : "bg-muted/20 border-border/30 text-muted-foreground hover:border-primary/20 hover:text-foreground")}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          {hasFilters && (
            <Button variant="outline" size="sm" onClick={clearAll} className="gap-1.5 text-xs border-border/40">
              <X className="w-3 h-3" /> Clear filters
            </Button>
          )}
        </aside>

        {/* Grid */}
        <div className="flex-1 min-w-0">
          {/* Mobile search */}
          <div className="flex gap-2 mb-4 lg:hidden">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/50" />
              <input placeholder="Search talent..." value={search} onChange={(e) => setSearch(e.target.value)}
                className="w-full h-9 pl-9 pr-3 bg-muted/20 border border-border/40 rounded-xl text-sm focus:outline-none" />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-24 border border-dashed border-border/40 rounded-xl">
              <Users className="w-10 h-10 text-muted-foreground/20 mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">No freelancers match your filters.</p>
              <Button variant="outline" size="sm" onClick={clearAll}>Clear filters</Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              {filtered.map((f, i) => {
                const avail = AVAILABILITY_CONFIG[f.availability ?? "available"];
                const repColor = f.reputationScore >= 90 ? "text-primary" : f.reputationScore >= 80 ? "text-violet-400" : "text-muted-foreground";
                return (
                  <motion.div key={f.fid}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.25 }}>
                    <div className="bg-card border border-border/40 rounded-xl p-5 hover:border-primary/30 hover:shadow-xl hover:shadow-black/20 transition-all flex flex-col gap-4">
                      {/* Top row */}
                      <div className="flex items-start gap-3">
                        <div className="relative shrink-0">
                          <img src={f.avatar} alt={f.displayName}
                            className={cn("w-14 h-14 rounded-xl border-2",
                              f.reputationScore >= 90 ? "border-primary/40 shadow-[0_0_16px_hsl(262,75%,65%,0.25)]" : "border-border/40")} />
                          {f.isVerified && (
                            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center border-2 border-card">
                              <CheckCircle2 className="w-3 h-3 text-primary-foreground" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-bold text-sm leading-tight">{f.displayName}</p>
                              <p className="text-xs text-muted-foreground">@{f.username}</p>
                            </div>
                            <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0", avail.color)}>
                              {avail.label}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-1.5">
                            <span className="font-mono text-xs text-muted-foreground/60 bg-muted/30 border border-border/30 px-1.5 py-0.5 rounded-full">FID:{f.fid}</span>
                            <span className={cn("font-mono text-xs font-bold", repColor)}>{f.reputationScore}</span>
                            <span className={cn("text-[10px] font-medium", repColor)}>{reputationLabel(f.reputationScore)}</span>
                          </div>
                        </div>
                      </div>

                      {/* Bio */}
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{f.bio}</p>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-1.5">
                        {f.skills.slice(0, 5).map((s) => (
                          <span key={s} className={cn(
                            "text-[10px] px-2 py-0.5 rounded-full border transition-all",
                            selectedSkills.includes(s) ? "bg-primary/15 border-primary/30 text-primary font-semibold" : "bg-muted/20 border-border/30 text-muted-foreground"
                          )}>{s}</span>
                        ))}
                        {f.skills.length > 5 && <span className="text-[10px] text-muted-foreground/50">+{f.skills.length - 5}</span>}
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-4 gap-2 py-3 border-y border-border/30">
                        {[
                          { label: "Completed", value: f.completedBounties.toString(), icon: Briefcase, color: "text-blue-400" },
                          { label: "Earned", value: f.totalEarned.split(" ")[0], icon: TrendingUp, color: "text-emerald-400" },
                          { label: "Response", value: `${f.responseRate}%`, icon: MessageSquare, color: "text-violet-400" },
                          { label: "Delivery", value: `${f.avgDeliveryDays}d`, icon: Clock, color: "text-amber-400" },
                        ].map((s) => {
                          const Icon = s.icon;
                          return (
                            <div key={s.label} className="text-center">
                              <Icon className={cn("w-3.5 h-3.5 mx-auto mb-0.5", s.color)} />
                              <p className={cn("font-mono font-bold text-xs", s.color)}>{s.value}</p>
                              <p className="text-[9px] text-muted-foreground">{s.label}</p>
                            </div>
                          );
                        })}
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {f.hourlyRate && (
                            <span className="font-mono text-sm font-bold text-primary">{f.hourlyRate}<span className="text-[10px] font-normal text-muted-foreground">/hr</span></span>
                          )}
                          <span className="flex items-center gap-1 text-[10px] text-amber-400">
                            <Zap className="w-3 h-3" />{f.attestations.length} attestations
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Link href={`/profile/${f.fid}`}>
                            <Button variant="outline" size="sm" className="text-xs border-border/40 h-8 px-3">Profile</Button>
                          </Link>
                          <Button size="sm" className="text-xs h-8 px-3 gap-1.5 shadow-sm shadow-primary/20"
                            onClick={() => { setHireTarget(f); setOfferSent(false); }}>
                            <Send className="w-3 h-3" /> Hire
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Hire / Offer modal */}
      <AnimatePresence>
        {hireTarget && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setHireTarget(null)} />
            <motion.div
              className="relative bg-card border border-border/50 rounded-2xl p-6 w-full max-w-md shadow-2xl"
              initial={{ scale: 0.95, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 16 }}>
              <button onClick={() => setHireTarget(null)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-4 h-4" />
              </button>

              {offerSent ? (
                <div className="text-center py-8">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }}>
                    <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                    </div>
                  </motion.div>
                  <h3 className="font-bold text-lg mb-1">Offer Sent!</h3>
                  <p className="text-sm text-muted-foreground">Your offer was cast to {hireTarget.displayName} via Farcaster.</p>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 mb-5">
                    <img src={hireTarget.avatar} alt="" className="w-12 h-12 rounded-xl border-2 border-border/40" />
                    <div>
                      <h3 className="font-bold text-base">Hire {hireTarget.displayName}</h3>
                      <p className="text-sm text-muted-foreground">@{hireTarget.username} · FID:{hireTarget.fid}</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4">
                    <div>
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1.5">Budget (USDC)</label>
                      <input
                        className="w-full h-10 bg-muted/20 border border-border/40 rounded-xl px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary/40"
                        placeholder="e.g. 5000"
                        value={offerBudget}
                        onChange={(e) => setOfferBudget(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1.5">Message</label>
                      <textarea
                        className="w-full h-28 bg-muted/20 border border-border/40 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary/40 resize-none"
                        placeholder="Describe the project, scope, and what you need..."
                        value={offerMessage}
                        onChange={(e) => setOfferMessage(e.target.value)}
                      />
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground/60 bg-muted/10 border border-border/30 rounded-xl px-3 py-2">
                      <Shield className="w-3.5 h-3.5 text-primary/60 shrink-0" />
                      Offer will be sent as a Farcaster cast. Escrow can be funded once accepted.
                    </div>
                    <Button className="w-full gap-2 shadow-md shadow-primary/20"
                      disabled={!offerMessage.trim() || !offerBudget.trim()}
                      onClick={handleSendOffer}>
                      <Send className="w-4 h-4" /> Send Offer
                    </Button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
