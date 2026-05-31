import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import CheckoutPage from "@/pages/Checkout";
import SuccessPage from "@/pages/Success";
import FailedPage from "@/pages/Failed";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={CheckoutPage} />
      <Route path="/success" component={SuccessPage} />
      <Route path="/failed" component={FailedPage} />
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
