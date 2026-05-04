import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { timeAgo } from "@/lib/utils";
import {
  Briefcase, Search, Bell, Wallet, Menu, X, ChevronDown,
  LayoutDashboard, Plus, Trophy, Cpu, LogOut, User, Hash, Users,
  MessageSquare, Award, Lock, CheckCircle2, Zap, ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MY_PROFILE, NOTIFICATIONS, type Notification } from "@/data/mock-data";
import { motion, AnimatePresence } from "framer-motion";

const NOTIFICATION_ICONS: Record<Notification["type"], React.ElementType> = {
  new_application: Briefcase,
  message: MessageSquare,
  escrow_funded: Lock,
  attestation: Award,
  bounty_accepted: CheckCircle2,
  milestone_approved: CheckCircle2,
  dispute: ExternalLink,
};

export function Layout({ children }: { children: React.ReactNode }) {
  const [location, navigate] = useLocation();
  const [connected, setConnected] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [walletOpen, setWalletOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [fidInput, setFidInput] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const [searchValue, setSearchValue] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const walletRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { href: "/bounties", label: "Bounties", icon: Briefcase },
    { href: "/talent", label: "Talent", icon: Users },
    { href: "/activity", label: "Activity", icon: MessageSquare },
    { href: "/channels", label: "Channels", icon: Hash },
    { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  ];

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/bounties?q=${encodeURIComponent(searchValue.trim())}`);
      setSearchValue("");
    }
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const handleSignIn = () => {
    setSigningIn(true);
    setTimeout(() => {
      setSigningIn(false);
      setConnected(true);
      setSignInOpen(false);
      setFidInput("");
    }, 1400);
  };

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (walletRef.current && !walletRef.current.contains(e.target as Node)) setWalletOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === "Escape") { setSignInOpen(false); setNotifOpen(false); setWalletOpen(false); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur-xl">
        <div className="mx-auto max-w-screen-2xl px-4 md:px-6 h-16 flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 shrink-0 mr-1 group">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/30">
              <Cpu className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-base tracking-tight hidden sm:block">
              Cast<span className="text-primary">Work</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-0.5 ml-2">
            {navItems.map(({ href, label, icon: Icon }) => {
              const active = location === href || location.startsWith(href + "/");
              return (
                <Link key={href} href={href}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-all relative",
                    active ? "text-primary bg-primary/8" : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
                  )}>
                  <Icon className="w-3.5 h-3.5" />{label}
                  {active && <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary rounded-full" />}
                </Link>
              );
            })}
          </nav>
          <form onSubmit={handleSearch} className="flex-1 max-w-sm hidden md:flex mx-2">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/40 pointer-events-none" />
              <input ref={searchRef} type="text" placeholder="Search bounties, freelancers..."
                value={searchValue} onChange={(e) => setSearchValue(e.target.value)}
                className="w-full h-9 pl-9 pr-10 bg-muted/20 border border-border/40 rounded-xl text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/40 focus:border-primary/40 transition-all" />
              <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground/30 font-mono hidden lg:block">⌘K</kbd>
            </div>
          </form>
          <div className="flex items-center gap-2 ml-auto md:ml-0">
            <Link href="/post-bounty" className="hidden sm:block">
              <Button size="sm" variant="outline" className="h-9 gap-1.5 text-xs font-semibold border-border/50 bg-transparent hover:bg-muted/30">
                <Plus className="w-3.5 h-3.5" /> Post Bounty
              </Button>
            </Link>
            <div ref={notifRef} className="relative hidden sm:block">
              <button onClick={() => { setNotifOpen(!notifOpen); setWalletOpen(false); }} className="flex w-9 h-9 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-all relative">
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && <span className="absolute top-1 right-1 w-4 h-4 bg-primary rounded-full flex items-center justify-center text-[9px] font-bold text-primary-foreground">{unreadCount}</span>}
              </button>
              <AnimatePresence>
                {notifOpen && (
                  <motion.div initial={{ opacity: 0, y: 6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 4, scale: 0.97 }} transition={{ duration: 0.15 }} className="absolute right-0 top-11 w-80 bg-popover border border-border/50 rounded-2xl shadow-2xl z-50 overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-border/40">
                      <div className="flex items-center gap-2">
                        <Bell className="w-3.5 h-3.5 text-muted-foreground" />
                        <p className="text-sm font-semibold">Notifications</p>
                        {unreadCount > 0 && <span className="text-[10px] font-bold bg-primary/10 text-primary border border-primary/20 rounded-full px-1.5">{unreadCount} new</span>}
                      </div>
                      {unreadCount > 0 && <button onClick={markAllRead} className="text-[10px] text-muted-foreground hover:text-primary transition-colors">Mark all read</button>}
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.map((notif) => {
                        const Icon = NOTIFICATION_ICONS[notif.type];
                        return (
                          <Link key={notif.id} href={notif.linkTo} onClick={() => { setNotifications(prev => prev.map(n => n.id === notif.id ? { ...n, isRead: true } : n)); setNotifOpen(false); }}>
                            <div className={cn("flex items-start gap-3 px-4 py-3 border-b border-border/30 last:border-b-0 hover:bg-muted/20 transition-colors cursor-pointer", !notif.isRead && "bg-primary/3") }>
                              <div className="relative shrink-0">
                                <img src={notif.actorAvatar} alt="" className="w-8 h-8 rounded-lg border border-border/40" />
                                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-card border border-border/40 rounded-full flex items-center justify-center">
                                  <Icon className="w-2.5 h-2.5 text-primary" />
                                </div>
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-1">
                                  <p className="text-xs font-semibold">{notif.title}</p>
                                  {!notif.isRead && <div className="w-2 h-2 bg-primary rounded-full shrink-0 mt-1" />}
                                </div>
                                <p className="text-[10px] text-muted-foreground leading-relaxed mt-0.5 line-clamp-2">{notif.body}</p>
                                <p className="text-[10px] text-muted-foreground/50 mt-1">{timeAgo(notif.timestamp)}</p>
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                    <div className="px-4 py-2.5 border-t border-border/40 bg-muted/10">
                      <Link href="/dashboard" onClick={() => setNotifOpen(false)} className="text-xs text-primary hover:underline flex items-center gap-1 justify-center">
                        View all in Dashboard <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {connected ? (
              <div ref={walletRef} className="relative">
                <button onClick={() => { setWalletOpen(!walletOpen); setNotifOpen(false); }} className="flex items-center gap-2 h-9 px-2.5 bg-muted/30 border border-border/40 rounded-xl text-sm hover:bg-muted/50 transition-all">
                  <img src={MY_PROFILE.avatar} alt="" className="w-5 h-5 rounded-full" />
                  <span className="font-mono text-xs hidden sm:block">@{MY_PROFILE.username}</span>
                  <ChevronDown className="w-3 h-3 text-muted-foreground" />
                </button>
                <AnimatePresence>
                  {walletOpen && (
                    <motion.div initial={{ opacity: 0, y: 6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 4, scale: 0.97 }} transition={{ duration: 0.15 }} className="absolute right-0 top-11 w-56 bg-popover border border-border/50 rounded-xl shadow-2xl p-2 z-50">
                      <div className="px-3 py-2.5 mb-1 bg-muted/20 border border-border/30 rounded-lg">
                        <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5">Wallet balance</p>
                        <p className="font-mono font-bold text-sm text-primary">4,280 USDC</p>
                        <p className="font-mono text-[10px] text-muted-foreground/60 truncate mt-0.5">0x3a2b…1e2f</p>
                      </div>
                      <Link href={`/profile/${MY_PROFILE.fid}`} onClick={() => setWalletOpen(false)} className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-muted/40 transition-all text-sm"><User className="w-3.5 h-3.5 text-muted-foreground" />My Profile</Link>
                      <Link href="/dashboard" onClick={() => setWalletOpen(false)} className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-muted/40 transition-all text-sm"><LayoutDashboard className="w-3.5 h-3.5 text-muted-foreground" />Dashboard</Link>
                      <div className="border-t border-border/40 my-1" />
                      <button onClick={() => { setConnected(false); setWalletOpen(false); }} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-muted-foreground hover:text-destructive hover:bg-muted/30 transition-all"><LogOut className="w-3.5 h-3.5" />Disconnect</button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Button size="sm" className="h-9 gap-2 text-xs font-semibold shadow-lg shadow-primary/20" onClick={() => setSignInOpen(true)}>
                <Wallet className="w-3.5 h-3.5" />
                <span className="hidden sm:block">Sign in with Farcaster</span>
                <span className="sm:hidden">Connect</span>
              </Button>
            )}
            <button className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/40" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div className="md:hidden border-t border-border/40 px-4 py-3 bg-background/95 flex flex-col gap-1">
            <form onSubmit={handleSearch} className="relative mb-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input type="text" placeholder="Search bounties..." value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="w-full h-10 pl-10 pr-4 bg-muted/30 border border-border/40 rounded-xl text-sm focus:outline-none" />
            </form>
            {navItems.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} onClick={() => setMobileOpen(false)} className={cn("flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium", location === href ? "text-primary bg-primary/8" : "text-muted-foreground hover:text-foreground hover:bg-muted/30") }>
                <Icon className="w-4 h-4" />{label}
              </Link>
            ))}
            <Link href="/post-bounty" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/30">
              <Plus className="w-4 h-4" /> Post a Bounty
            </Link>
          </div>
        )}
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border/40 py-10 mt-16 bg-card/20">
        <div className="mx-auto max-w-screen-xl px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
                  <Cpu className="w-3.5 h-3.5 text-primary-foreground" />
                </div>
                <span className="font-bold text-sm">Cast<span className="text-primary">Work</span></span>
              </Link>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
                Farcaster-native hiring and verified freelance work. Reputation + escrow + discovery in the feed.
              </p>
              <div className="flex items-center gap-1.5 mt-3">
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                <span className="text-xs text-muted-foreground">Polygon · USDC Escrow</span>
              </div>
            </div>
            {[
              { title: "Platform", links: [{ href: "/bounties", l: "Browse Bounties" }, { href: "/channels", l: "Channels" }, { href: "/post-bounty", l: "Post a Bounty" }, { href: "/leaderboard", l: "Leaderboard" }, { href: "/dashboard", l: "Dashboard" }, { href: "/activity", l: "Activity Feed" }] },
              { title: "Learn", links: [{ href: "/activity", l: "How Escrow Works" }, { href: "/activity", l: "Attestation System" }, { href: "/activity", l: "Frame Integration" }, { href: "/activity", l: "Dispute Resolution" }] },
              { title: "Community", links: [{ href: "/activity", l: "/castwork on Farcaster" }, { href: "/activity", l: "Telegram" }, { href: "/activity", l: "Documentation" }, { href: "/activity", l: "Smart Contracts" }] },
            ].map((col) => (
              <div key={col.title}>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">{col.title}</p>
                <div className="flex flex-col gap-2">
                  {col.links.map((l) => (
                    <Link key={l.l} href={l.href} className="text-xs text-muted-foreground hover:text-foreground transition-colors">{l.l}</Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-border/40 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground/40">&copy; {new Date().getFullYear()} CastWork · Built on Farcaster + Polygon</p>
            <div className="flex items-center gap-4">
              {["Privacy", "Terms", "Contracts"].map((l) => (
                <span key={l} className="text-xs text-muted-foreground/40 cursor-not-allowed">{l}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>
      <AnimatePresence>
        {signInOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={(e) => { if (e.target === e.currentTarget) setSignInOpen(false); }}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} transition={{ duration: 0.18 }} className="bg-card border border-border/50 rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-border/40 bg-muted/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/30">
                    <Cpu className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Sign in with Farcaster</p>
                    <p className="text-[10px] text-muted-foreground">castwork.app</p>
                  </div>
                </div>
                <button onClick={() => setSignInOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-5">
                {!signingIn ? (
                  <>
                    <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                      Sign in with your Farcaster account to apply for bounties, track your reputation, and get paid via USDC escrow.
                    </p>
                    <div className="flex items-center justify-center bg-white rounded-xl p-4 mb-4">
                      <div className="w-36 h-36 bg-muted/20 rounded-lg flex flex-col items-center justify-center gap-2 text-foreground">
                        <div className="grid grid-cols-7 gap-0.5">
                          {Array.from({ length: 49 }).map((_, i) => (
                            <div key={i} className={cn("w-3 h-3 rounded-[1px]", [0,1,2,3,4,5,6,7,13,14,20,21,27,28,34,35,41,42,43,44,45,46,47,48, 8,15,22,29,36,10,17,24,31,38,11,18,25,32,39, 16,23,30,33,12,19,26,37,40,9].includes(i) ? "bg-black" : "bg-white")} />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-center text-[10px] text-muted-foreground mb-4">Scan with Warpcast to authenticate</p>
                    <div className="flex items-center gap-2 my-3">
                      <div className="flex-1 h-px bg-border/40" />
                      <span className="text-[10px] text-muted-foreground">or enter FID manually</span>
                      <div className="flex-1 h-px bg-border/40" />
                    </div>
                    <div className="flex gap-2">
                      <input type="number" placeholder="Your Farcaster ID (e.g. 3621)" value={fidInput} onChange={(e) => setFidInput(e.target.value)} className="flex-1 h-10 bg-muted/20 border border-border/40 rounded-xl px-3 text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/40" />
                      <Button className="h-10 gap-1.5 text-xs shadow-md shadow-primary/20" onClick={handleSignIn} disabled={fidInput.trim().length === 0}>
                        <Zap className="w-3.5 h-3.5" /> Connect
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-6">
                    <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-full flex items-center justify-center mx-auto mb-3 animate-pulse">
                      <Cpu className="w-6 h-6 text-primary" />
                    </div>
                    <p className="font-semibold text-sm">Verifying your FID…</p>
                    <p className="text-xs text-muted-foreground mt-1">Checking on-chain identity</p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
