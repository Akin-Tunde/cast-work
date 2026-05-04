import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { CHANNELS, BOUNTIES, CATEGORY_COLORS } from "@/data/mock-data";
import { cn, formatUSDC } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Hash, Users, Briefcase, Lock, TrendingUp,
  ArrowRight, Zap, Star, ChevronRight, Search
} from "lucide-react";

export default function Channels() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "featured">("all");

  const filtered = CHANNELS.filter((c) => {
    const matchQ = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || c.featured;
    return matchQ && matchFilter;
  });

  const totalEscrowed = CHANNELS.reduce((sum, c) => sum + c.totalEscrowed, 0);
  const totalActiveBounties = CHANNELS.reduce((sum, c) => sum + c.activeBounties, 0);

  return (
    <div className="mx-auto max-w-screen-xl px-4 md:px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-primary/10 border border-primary/20 rounded-lg flex items-center justify-center">
              <Hash className="w-4 h-4 text-primary" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold">Farcaster Channels</h1>
          </div>
          <p className="text-sm text-muted-foreground max-w-xl">
            Bounties are posted to relevant Farcaster channels so the right people see them in their feed. Browse by channel to find work or post in the right community.
          </p>
        </motion.div>

        {/* Summary stats */}
        <div className="grid grid-cols-3 gap-3 mt-6 max-w-lg">
          {[
            { label: "Active Channels", value: CHANNELS.length.toString(), icon: Hash, color: "text-primary" },
            { label: "Active Bounties", value: totalActiveBounties.toString(), icon: Briefcase, color: "text-emerald-400" },
            { label: "Total Escrowed", value: `$${(totalEscrowed / 1000).toFixed(0)}K`, icon: Lock, color: "text-amber-400" },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="bg-card border border-border/40 rounded-xl p-3 text-center">
                <Icon className={cn("w-4 h-4 mx-auto mb-1.5", s.color)} />
                <p className={cn("font-mono font-bold text-lg", s.color)}>{s.value}</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{s.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filter + search bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/50" />
          <input
            placeholder="Search channels..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-9 pl-9 pr-3 bg-muted/20 border border-border/40 rounded-xl text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/40"
          />
        </div>
        <div className="flex items-center gap-1 bg-muted/20 border border-border/40 rounded-xl p-1">
          {(["all", "featured"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize",
                filter === f ? "bg-card text-foreground shadow-sm border border-border/40" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {f === "all" ? "All Channels" : "Featured"}
            </button>
          ))}
        </div>
      </div>

      {/* Featured channels (large cards) */}
      {filter === "all" && !search && (
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Star className="w-4 h-4 text-amber-400" />
            <h2 className="font-bold text-sm">Most Active</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CHANNELS.filter(c => c.featured).slice(0, 6).map((channel, i) => {
              const channelBounties = BOUNTIES.filter(b => b.channel === channel.slug && b.status === "open").slice(0, 2);
              return (
                <motion.div
                  key={channel.slug}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                >
                  <Link href={`/bounties?q=${channel.name}`}>
                    <div className="group bg-card border border-border/40 rounded-2xl p-5 hover:border-primary/30 hover:shadow-xl hover:shadow-black/20 transition-all cursor-pointer h-full flex flex-col">
                      {/* Channel header */}
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-muted/40 border border-border/40 flex items-center justify-center text-xl shrink-0">
                            {channel.icon}
                          </div>
                          <div>
                            <p className="font-bold text-sm group-hover:text-primary transition-colors">
                              <span className="text-muted-foreground/60">/</span>{channel.name}
                            </p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <Users className="w-3 h-3 text-muted-foreground/60" />
                              <span className="text-[10px] text-muted-foreground/60">{channel.memberCount.toLocaleString()} members</span>
                            </div>
                          </div>
                        </div>
                        {channel.featured && (
                          <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-full px-2 py-0.5 shrink-0">Hot</span>
                        )}
                      </div>

                      <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">{channel.description}</p>

                      {/* Category pills */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {channel.topCategories.map((cat) => (
                          <span key={cat} className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border", CATEGORY_COLORS[cat])}>
                            {cat}
                          </span>
                        ))}
                      </div>

                      {/* Preview bounties */}
                      {channelBounties.length > 0 && (
                        <div className="mb-4 flex flex-col gap-1.5">
                          {channelBounties.map((b) => (
                            <div key={b.id} className="flex items-center justify-between bg-muted/20 border border-border/30 rounded-lg px-2.5 py-1.5">
                              <p className="text-[10px] text-muted-foreground truncate flex-1">{b.title.slice(0, 38)}…</p>
                              <span className="font-mono text-[10px] text-primary font-semibold ml-2 shrink-0">{formatUSDC(b.budget)}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Stats row */}
                      <div className="flex items-center justify-between pt-3 border-t border-border/30 text-xs">
                        <div className="flex items-center gap-3 text-muted-foreground">
                          <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />{channel.activeBounties} open</span>
                          <span className="flex items-center gap-1"><Lock className="w-3 h-3 text-emerald-400" />{formatUSDC(channel.totalEscrowed)}</span>
                        </div>
                        <div className="flex items-center gap-1 text-emerald-400 text-[10px] font-semibold">
                          <TrendingUp className="w-3 h-3" />+{channel.weeklyNew} this week
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* Full channel table */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Hash className="w-4 h-4 text-muted-foreground" />
          <h2 className="font-bold text-sm">{filter === "featured" || search ? "Channels" : "All Channels"}</h2>
          <span className="text-[10px] text-muted-foreground">{filtered.length} total</span>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-border/40 rounded-xl">
            <Hash className="w-8 h-8 text-muted-foreground/20 mx-auto mb-3" />
            <p className="text-muted-foreground text-sm">No channels found.</p>
          </div>
        ) : (
          <div className="bg-card border border-border/40 rounded-2xl overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-border/40 bg-muted/10">
              <div className="col-span-4 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Channel</div>
              <div className="col-span-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground hidden sm:block">Members</div>
              <div className="col-span-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground hidden md:block">Open Bounties</div>
              <div className="col-span-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground hidden md:block">Escrowed</div>
              <div className="col-span-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground hidden lg:block">This Week</div>
              <div className="col-span-2 sm:col-span-2 md:col-span-0 lg:col-span-0"></div>
            </div>

            {filtered.map((channel, i) => (
              <motion.div
                key={channel.slug}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03, duration: 0.2 }}
              >
                <Link href={`/bounties?q=${channel.name}`}>
                  <div className="grid grid-cols-12 gap-4 px-5 py-4 border-b border-border/30 last:border-b-0 hover:bg-muted/10 transition-colors cursor-pointer items-center">
                    {/* Channel name */}
                    <div className="col-span-4 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-muted/40 border border-border/40 flex items-center justify-center text-base shrink-0">
                        {channel.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-sm truncate">
                          <span className="text-muted-foreground/50">/</span>{channel.name}
                        </p>
                        <p className="text-[10px] text-muted-foreground line-clamp-1 hidden sm:block">{channel.description.slice(0, 50)}…</p>
                      </div>
                    </div>

                    {/* Members */}
                    <div className="col-span-2 hidden sm:block">
                      <p className="font-mono text-sm font-semibold">{channel.memberCount.toLocaleString()}</p>
                      <p className="text-[10px] text-muted-foreground">members</p>
                    </div>

                    {/* Active bounties */}
                    <div className="col-span-2 hidden md:block">
                      <p className="font-mono text-sm font-semibold text-emerald-400">{channel.activeBounties}</p>
                      <p className="text-[10px] text-muted-foreground">open</p>
                    </div>

                    {/* Escrowed */}
                    <div className="col-span-2 hidden md:block">
                      <p className="font-mono text-sm font-semibold text-primary">{formatUSDC(channel.totalEscrowed)}</p>
                      <p className="text-[10px] text-muted-foreground">locked</p>
                    </div>

                    {/* Weekly new */}
                    <div className="col-span-2 hidden lg:flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="text-sm font-semibold text-emerald-400">+{channel.weeklyNew}</span>
                    </div>

                    {/* CTA */}
                    <div className="col-span-8 sm:col-span-2 md:col-span-0 lg:col-span-0 flex items-center justify-end">
                      <div className="flex items-center gap-1 text-xs text-primary font-medium">
                        View <ChevronRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* CTA banner */}
      <div className="mt-8 bg-card border border-primary/20 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gradient-to-r from-primary/5 to-transparent">
        <div>
          <p className="font-bold text-base mb-1">Post in the right channel</p>
          <p className="text-sm text-muted-foreground">Reach the exact builders who will care about your bounty. Target by channel, category, and skill.</p>
        </div>
        <Link href="/post-bounty">
          <Button className="gap-2 shrink-0 shadow-lg shadow-primary/20">
            <Zap className="w-4 h-4" /> Post a Bounty <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
