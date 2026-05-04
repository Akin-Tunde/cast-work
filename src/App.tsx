import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/layout";
import Home from "@/pages/home";
import Bounties from "@/pages/bounties";
import BountyDetail from "@/pages/bounty-detail";
import PostBounty from "@/pages/post-bounty";
import Profile from "@/pages/profile";
import Dashboard from "@/pages/dashboard";
import Leaderboard from "@/pages/leaderboard";
import Channels from "@/pages/channels";
import Talent from "@/pages/talent";
import Activity from "@/pages/activity";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/bounties" component={Bounties} />
        <Route path="/bounties/:id" component={BountyDetail} />
        <Route path="/post-bounty" component={PostBounty} />
        <Route path="/profile/:fid" component={Profile} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/leaderboard" component={Leaderboard} />
        <Route path="/channels" component={Channels} />
        <Route path="/talent" component={Talent} />
        <Route path="/activity" component={Activity} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "") }>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
