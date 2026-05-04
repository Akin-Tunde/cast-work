import { useState, useEffect } from "react";
import { Link, useSearch } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { BOUNTIES, CATEGORY_COLORS, STATUS_CONFIG, type BountyCategory, type BountyStatus } from "@/data/mock-data";
import { cn, formatUSDC, timeAgo } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useSavedBounties } from "@/hooks/use-saved-bounties";
import {
  Search, SlidersHorizontal, X, Briefcase, Users, Clock,
  CheckCircle2, LayoutGrid, List, ChevronDown, Lock, Zap, Shield,
  Bookmark, BookmarkCheck
} from "lucide-react";

const CATEGORIES: BountyCategory[] = ["Smart Contract", "Frontend", "Backend", "Design", "Research", "Content", "Marketing", "Security", "DevOps", "Mobile"];
const STATUSES: BountyStatus[] = ["open", "in_progress", "review", "completed"];
const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "budget_desc", label: "Highest Budget" },
  { value: "budget_asc", label: "Lowest Budget" },
  { value: "applicants", label: "Most Applicants" },
  { value: "deadline", label: "Deadline Soon" },
];

export default function Bounties() {
  const searchStr = useSearch();
  const urlParams = new URLSearchParams(searchStr);
  const urlQ = urlParams.get("q") ?? "";

  const [search, setSearch] = useState(urlQ);
  const [category, setCategory] = useState<string>("all");
  const [status, setStatus] = useState<string>("open");
  const [expLevel, setExpLevel] = useState<string>("all");
  const [sort, setSort] = useState("newest");
  const [sortOpen, setSortOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [savedOnly, setSavedOnly] = useState(false);
  const [minBudget, setMinBudget] = useState("");
  const [maxBudget, setMaxBudget] = useState("");

  const { saved, toggle, isSaved } = useSavedBounties();

  useEffect(() => { setSearch(urlQ); }, [urlQ]);

  const filtered = BOUNTIES.filter((b) => {
    const q = search.toLowerCase();
    const matchQ = !q || b.title.toLowerCase().includes(q) || b.description.toLowerCase().includes(q) || b.skills.some(s => s.toLowerCase().includes(q));
    const matchCat = category === "all" || b.category === category;
    const matchStatus = status === "all" || b.status === status;
    const matchExp = expLevel === "all" || b.experienceLevel === expLevel;
    const matchSaved = !savedOnly || isSaved(b.id);
    const matchMin = !minBudget || b.budget >= parseInt(minBudget);
    const matchMax = !maxBudget || b.budget <= parseInt(maxBudget);
    return matchQ && matchCat && matchStatus && matchExp && matchSaved && matchMin && matchMax;
  }).sort((a, b) => {
    if (sort === "budget_desc") return b.budget - a.budget;
    if (sort === "budget_asc") return a.budget - b.budget;
    if (sort === "applicants") return b.applicantCount - a.applicantCount;
    if (sort === "deadline") return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime();
  });

  const hasFilters = search !== "" || category !== "all" || status !== "open" || expLevel !== "all" || savedOnly || minBudget !== "" || maxBudget !== "";
  const clearAll = () => {
    setSearch(""); setCategory("all"); setStatus("open"); setExpLevel("all");
    setSavedOnly(false); setMinBudget(""); setMaxBudget("");
  };

  const totalEscrowed = filtered.filter(b => b.status === "open" || b.status === "in_progress")
    .reduce((sum, b) => sum + b.budget, 0);

  return (
    <div className="mx-auto max-w-screen-2xl px-4 md:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Bounty Board</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            <span className="font-mono font-semibold text-foreground">{filtered.length}</span> bounties ·{" "}
            <span className="font-mono text-primary font-semibold">{formatUSDC(totalEscrowed)}</span> escrowed
            {saved.size > 0 && (
              <span className="ml-2 text-amber-400 font-medium">{saved.size} saved</span>
            )}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-muted/30 rounded-lg p-0.5 border border-border/40">
            {(["grid", "list"] as const).map((m) => (
              <button key={m} onClick={() => setViewMode(m)}
                className={cn("p-1.5 rounded-md transition-all", viewMode === m ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}>
                {m === "grid" ? <LayoutGrid className="w-4 h-4" /> : <List className="w-4 h-4" />}
              </button>
            ))}
          </div>
          <div className="relative">
            <button onClick={() => setSortOpen(!sortOpen)}
              className="flex items-center gap-2 h-9 px-3 bg-muted/30 border border-border/40 rounded-xl text-sm hover:bg-muted/50 transition-all">
              <SlidersHorizontal className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="hidden sm:block text-xs">{SORT_OPTIONS.find(s => s.value === sort)?.label}</span>
              <ChevronDown className="w-3 h-3 text-muted-foreground" />
            </button>
            {sortOpen && (
              <div className="absolute right-0 top-11 w-44 bg-popover border border-border/50 rounded-xl shadow-2xl p-1.5 z-20">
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
        {/* ── Sidebar ── */}
        <aside className="hidden lg:flex flex-col gap-5 w-52 shrink-0">
          {/* Search */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Search</p>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/50" />
              <input placeholder="Title, skills..." value={search} onChange={(e) => setSearch(e.target.value)}
                className="w-full h-9 pl-9 pr-3 bg-muted/20 border border-border/40 rounded-lg text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all" />
            </div>
          </div>

          {/* Saved only */}
          <div>
            <button onClick={() => setSavedOnly(!savedOnly)}
              className={cn("w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all border",
                savedOnly ? "bg-primary/10 text-primary border-primary/20 font-medium" : "text-muted-foreground hover:text-foreground hover:bg-muted/30 border-transparent")}>
              {savedOnly ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              Saved Bounties
              {saved.size > 0 && (
                <span className="ml-auto text-[10px] bg-primary/15 text-primary rounded-full px-1.5 py-0.5 font-bold">{saved.size}</span>
              )}
            </button>
          </div>

          {/* Status */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Status</p>
            <div className="flex flex-col gap-0.5">
              <button onClick={() => setStatus("all")}
                className={cn("text-left px-3 py-2 rounded-lg text-sm transition-all",
                  status === "all" ? "bg-muted/60 text-foreground font-medium" : "text-muted-foreground hover:text-foreground hover:bg-muted/30")}>
                All Statuses
              </button>
              {STATUSES.map((s) => (
                <button key={s} onClick={() => setStatus(s)}
                  className={cn("flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all",
                    status === s ? "bg-muted/60 text-foreground font-medium" : "text-muted-foreground hover:text-foreground hover:bg-muted/30")}>
                  <span className="capitalize">{STATUS_CONFIG[s].label}</span>
                  <span className="font-mono text-[10px] opacity-60">{BOUNTIES.filter(b => b.status === s).length}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Budget Range */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Budget (USDC)</p>
            <div className="flex gap-2 items-center">
              <input
                type="number"
                placeholder="Min"
                value={minBudget}
                onChange={(e) => setMinBudget(e.target.value)}
                className="w-full h-8 bg-muted/20 border border-border/40 rounded-lg px-2 text-xs placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/40"
              />
              <span className="text-xs text-muted-foreground shrink-0">–</span>
              <input
                type="number"
                placeholder="Max"
                value={maxBudget}
                onChange={(e) => setMaxBudget(e.target.value)}
                className="w-full h-8 bg-muted/20 border border-border/40 rounded-lg px-2 text-xs placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/40"
              />
            </div>
            <div className="flex flex-wrap gap-1 mt-2">
              {[["< 2k", "", "2000"], ["2k–5k", "2000", "5000"], ["5k–10k", "5000", "10000"], ["> 10k", "10000", ""]].map(([label, min, max]) => (
                <button key={label}
                  onClick={() => { setMinBudget(min); setMaxBudget(max); }}
                  className={cn("text-[10px] px-2 py-0.5 rounded-full border transition-all",
                    minBudget === min && maxBudget === max
                      ? "bg-primary/15 border-primary/30 text-primary font-semibold"
                      : "bg-muted/20 border-border/30 text-muted-foreground hover:border-primary/20 hover:text-foreground")}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Category */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Category</p>
            <div className="flex flex-col gap-0.5">
              <button onClick={() => setCategory("all")}
                className={cn("text-left px-3 py-2 rounded-lg text-sm transition-all",
                  category === "all" ? "bg-muted/60 text-foreground font-medium" : "text-muted-foreground hover:text-foreground hover:bg-muted/30")}>
                All Categories
              </button>
              {CATEGORIES.map((c) => (
                <button key={c} onClick={() => setCategory(c)}
                  className={cn("flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all",
                    category === c ? "bg-muted/60 text-foreground font-medium" : "text-muted-foreground hover:text-foreground hover:bg-muted/30")}>
                  <span>{c}</span>
                  <span className="font-mono text-[10px] opacity-60">{BOUNTIES.filter(b => b.category === c).length}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Experience</p>
            <div className="flex flex-col gap-0.5">
              {[{ v: "all", l: "All Levels" }, { v: "junior", l: "Junior" }, { v: "mid", l: "Mid Level" }, { v: "senior", l: "Senior" }].map((e) => (
                <button key={e.v} onClick={() => setExpLevel(e.v)}
                  className={cn("text-left px-3 py-2 rounded-lg text-sm transition-all",
                    expLevel === e.v ? "bg-muted/60 text-foreground font-medium" : "text-muted-foreground hover:text-foreground hover:bg-muted/30")}>
                  {e.l}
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

        {/* ── Content ── */}
        <div className="flex-1 min-w-0">
          {/* Mobile search */}
          <div className="flex gap-2 mb-4 lg:hidden">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/50" />
              <input placeholder="Search bounties..." value={search} onChange={(e) => setSearch(e.target.value)}
                className="w-full h-9 pl-9 pr-3 bg-muted/20 border border-border/40 rounded-xl text-sm focus:outline-none" />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-24 border border-dashed border-border/40 rounded-xl">
              {savedOnly ? (
                <>
                  <Bookmark className="w-10 h-10 text-muted-foreground/20 mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">No saved bounties yet. Click the bookmark icon on any bounty to save it.</p>
                </>
              ) : (
                <>
                  <Briefcase className="w-10 h-10 text-muted-foreground/20 mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">No bounties match your filters.</p>
                </>
              )}
              <Button variant="outline" size="sm" onClick={clearAll}>Clear filters</Button>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div key={viewMode} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}
                className={cn("grid gap-4", viewMode === "grid" ? "grid-cols-1 xl:grid-cols-2" : "grid-cols-1")}>
                {filtered.map((b, i) => (
                  <motion.div key={b.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.25 }}>
                    <div className={cn(
                      "group bg-card border border-border/40 rounded-xl hover:border-primary/30 hover:shadow-xl hover:shadow-black/20 transition-all",
                      viewMode === "grid" ? "p-5 flex flex-col gap-3" : "p-4 flex items-center gap-4"
                    )}>
                      {viewMode === "grid" ? (
                        <>
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex flex-wrap gap-1.5">
                              <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border", CATEGORY_COLORS[b.category])}>{b.category}</span>
                              <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border", STATUS_CONFIG[b.status].color)}>{STATUS_CONFIG[b.status].label}</span>
                              {b.frameUrl && <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border text-violet-400 bg-violet-500/10 border-violet-500/20 flex items-center gap-1"><Zap className="w-2.5 h-2.5" /> Frame</span>}
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <div className="flex items-center gap-1">
                                <Lock className="w-3 h-3 text-emerald-400" />
                                <span className="text-[10px] text-emerald-400 font-semibold">Escrowed</span>
                              </div>
                              <button
                                onClick={(e) => { e.preventDefault(); toggle(b.id); }}
                                className={cn("p-1 rounded-lg transition-all", isSaved(b.id) ? "text-amber-400 hover:text-amber-300" : "text-muted-foreground/40 hover:text-amber-400")}>
                                {isSaved(b.id)
                                  ? <BookmarkCheck className="w-4 h-4 fill-amber-400" />
                                  : <Bookmark className="w-4 h-4" />}
                              </button>
                            </div>
                          </div>
                          <Link href={`/bounties/${b.id}`}>
                            <div className="flex flex-col gap-3 cursor-pointer">
                              <h3 className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2">{b.title}</h3>
                              <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{b.description}</p>
                              <div className="flex flex-wrap gap-1.5">
                                {b.skills.slice(0, 4).map((s) => (
                                  <span key={s} className="text-[10px] px-2 py-0.5 bg-muted/30 border border-border/30 rounded-full text-muted-foreground">{s}</span>
                                ))}
                                {b.skills.length > 4 && <span className="text-[10px] text-muted-foreground/60">+{b.skills.length - 4}</span>}
                              </div>
                              <div className="flex items-center justify-between pt-3 border-t border-border/30">
                                <div>
                                  <p className="font-mono text-sm font-bold text-primary">{formatUSDC(b.budget)}</p>
                                  <p className="text-[10px] text-muted-foreground capitalize">{b.budgetType}</p>
                                </div>
                                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                  <span className="flex items-center gap-1"><Users className="w-3 h-3" />{b.applicantCount}</span>
                                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{b.deadline}</span>
                                </div>
                              </div>
                            </div>
                          </Link>
                        </>
                      ) : (
                        <Link href={`/bounties/${b.id}`} className="flex items-center gap-4 flex-1">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap mb-1">
                              <h3 className="font-semibold text-sm group-hover:text-primary transition-colors">{b.title}</h3>
                              <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0", STATUS_CONFIG[b.status].color)}>{STATUS_CONFIG[b.status].label}</span>
                            </div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border", CATEGORY_COLORS[b.category])}>{b.category}</span>
                              {b.skills.slice(0, 3).map((s) => (
                                <span key={s} className="text-[10px] text-muted-foreground">{s}</span>
                              ))}
                            </div>
                          </div>
                          <div className="hidden sm:flex items-center gap-4 shrink-0">
                            <div className="text-center">
                              <p className="font-mono text-xs font-semibold">{b.applicantCount}</p>
                              <p className="text-[9px] text-muted-foreground">applicants</p>
                            </div>
                            <div className="text-right">
                              <p className="font-mono text-sm font-bold text-primary">{formatUSDC(b.budget)}</p>
                              <p className="text-[10px] text-muted-foreground capitalize">{b.budgetType}</p>
                            </div>
                            <button onClick={(e) => { e.preventDefault(); toggle(b.id); }}
                              className={cn("p-1.5 rounded-lg transition-all", isSaved(b.id) ? "text-amber-400" : "text-muted-foreground/30 hover:text-amber-400")}>
                              {isSaved(b.id) ? <BookmarkCheck className="w-4 h-4 fill-amber-400" /> : <Bookmark className="w-4 h-4" />}
                            </button>
                          </div>
                        </Link>
                      )}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}
