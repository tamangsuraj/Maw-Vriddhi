import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/Dashboard";
import Pipeline from "@/pages/Pipeline";
import MasterSales from "@/pages/MasterSales";
import MasterStock from "@/pages/MasterStock";
import MonthPerformance from "@/pages/MonthPerformance";
import Analysis from "@/pages/Analysis";
import DailyReport from "@/pages/DailyReport";
import Login from "@/pages/Login";
import { AuthProvider, useAuth } from "@/lib/auth";

const queryClient = new QueryClient();

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  if (!user) return <Login />;
  return <>{children}</>;
}

function Router() {
  return (
    <Switch>
      <Route path="/login" component={Login} />
      <Route path="/">
        <RequireAuth>
          <Dashboard />
        </RequireAuth>
      </Route>
      <Route path="/pipeline">
        <RequireAuth>
          <Pipeline />
        </RequireAuth>
      </Route>
      <Route path="/master-sales">
        <RequireAuth>
          <MasterSales />
        </RequireAuth>
      </Route>
      <Route path="/master-stock">
        <RequireAuth>
          <MasterStock />
        </RequireAuth>
      </Route>
      <Route path="/month-performance">
        <RequireAuth>
          <MonthPerformance />
        </RequireAuth>
      </Route>
      <Route path="/analysis">
        <RequireAuth>
          <Analysis />
        </RequireAuth>
      </Route>
      <Route path="/daily-report">
        <RequireAuth>
          <DailyReport />
        </RequireAuth>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
