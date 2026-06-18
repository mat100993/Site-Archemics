import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { CatalogueProvider } from "./contexts/CatalogueContext";
import Home from "./pages/Home";
import CostAnalysis from "./pages/CostAnalysis";
import Setup from "./pages/Setup";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/setup" component={Setup} />
      <Route path="/cost-analysis" component={CostAnalysis} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <CatalogueProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </CatalogueProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
