import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/Dashboard";
import DailyReport from "@/pages/DailyReport";
import Pipeline from "@/pages/Pipeline";
import Dealers from "@/pages/Dealers";
import Agents from "@/pages/Agents";
import Stock from "@/pages/Stock";
import Targets from "@/pages/Targets";
import Analysis from "@/pages/Analysis";
import Reports from "@/pages/Reports";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/daily-report" component={DailyReport} />
      <Route path="/pipeline" component={Pipeline} />
      <Route path="/dealers" component={Dealers} />
      <Route path="/agents" component={Agents} />
      <Route path="/stock" component={Stock} />
      <Route path="/targets" component={Targets} />
      <Route path="/analysis" component={Analysis} />
      <Route path="/reports" component={Reports} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
