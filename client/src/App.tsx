import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import LoginPage from "@/pages/auth/login";
import DashboardPage from "@/pages/dashboard/index";
import AuditLogPage from "@/pages/audit/index";
import PluginsPage from "@/pages/settings/plugins";
import UnauthorizedPage from "@/pages/errors/unauthorized";
import { useAppStore } from "@/lib/store";

function ProtectedRoute({ component: Component, ...rest }: any) {
  const { isAuthenticated } = useAppStore();
  
  if (!isAuthenticated) {
    return <Redirect to="/login" />;
  }

  return <Component {...rest} />;
}

function Router() {
  const { isAuthenticated } = useAppStore();

  return (
    <Switch>
      <Route path="/login">
        {isAuthenticated ? <Redirect to="/" /> : <LoginPage />}
      </Route>
      
      <Route path="/" component={() => <ProtectedRoute component={DashboardPage} />} />
      <Route path="/audit" component={() => <ProtectedRoute component={AuditLogPage} />} />
      <Route path="/settings" component={() => <ProtectedRoute component={PluginsPage} />} />
      <Route path="/unauthorized" component={() => <ProtectedRoute component={UnauthorizedPage} />} />
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
